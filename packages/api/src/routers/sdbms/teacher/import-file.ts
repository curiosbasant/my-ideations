import { alias, unionAll } from 'drizzle-orm/pg-core'

import { schema } from '@my/db'
import { aliasExcluded, extractFirstName, extractLastName } from '@my/db/helpers'
import {
  and,
  caseWhen,
  coalesce,
  eq,
  isDistinctFrom,
  isNotNull,
  nextVal,
  now,
  or,
  pgGetSerialSequence,
  sql,
} from '@my/db/sql'
import { extractDataFromSheet } from '@my/lib/file'
import { z } from '@my/lib/zod'

import { getSchoolDetailsByNicCode } from '../../../lib/shaladarpan'
import { dateSchema, genderSchema, trimmedString } from '../../../lib/utils/sd-schema'
import { adminProcedure } from '../../../trpc'

type RawKeyTeacher =
  | 'Name'
  | 'EmployeeID'
  | 'FatherName'
  | 'Gender'
  | 'DOB'
  | 'Post'
  | 'Subject'
  | 'Date Of Joining'
  | 'Address'
  | 'Aadhar No'
  | 'PAN No'
  | 'Mobile No'
  | 'Blood Group'

const transformRawTeacher = (raw: Record<RawKeyTeacher, string>) => ({
  name: raw.Name,
  employeeId: raw.EmployeeID,
  fName: raw.FatherName.replace(/^(Lt.|Late|L.SHRI|SHRI)/, ''),
  gender: raw.Gender,
  dob: raw.DOB,
  post: raw.Post,
  subject: raw.Subject.replace(/\-+/, ''),
  joiningDate: raw['Date Of Joining'],
  bloodGroup: raw['Blood Group'],
})

const SchemaTeacher = z.object({
  name: trimmedString,
  fName: trimmedString.nullable().catch(null),
  gender: genderSchema,
  dob: dateSchema,
  bloodGroup: trimmedString.nullable().catch(null),
  employeeId: trimmedString,
  post: trimmedString.nullable().catch(null),
  subject: trimmedString.nullable().catch(null),
  joiningDate: dateSchema.nullable().catch(null),
})

type SchemaTeacher = z.infer<typeof SchemaTeacher>

const schemaTeacherArray = z.preprocess(transformRawTeacher, SchemaTeacher).array().nonempty()

export const importFileProcedure = adminProcedure
  .input(
    z.object({
      nicCode: z.string(),
      file: z.instanceof(File),
    }),
  )
  .query(async ({ input, ctx: { rls } }) => {
    const [sdRecords, { schoolName }] = await Promise.all([
      extractDataFromSheet(input.file).then(schemaTeacherArray.parse),
      getSchoolDetailsByNicCode(input.nicCode),
    ])

    return rls(async (tx) => {
      const recordsCte = tx.$withValues('sd_records', sdRecords, {
        name: 'varchar',
        fName: 'varchar',
        gender: 'smallint',
        dob: 'date',
        bloodGroup: 'varchar',
        employeeId: 'varchar',
        post: 'varchar',
        subject: 'varchar',
        joiningDate: 'date',
      })

      const insertedInstitutes = tx.$with('inserted_institutes').as(
        tx
          .insert(schema.sd__institute)
          .values({
            name: schoolName,
            nicCode: input.nicCode,
          })
          .onConflictDoUpdate(
            aliasExcluded(schema.sd__institute, (excluded) => ({
              target: schema.sd__institute.nicCode,
              set: {
                name: excluded.name,
                updatedAt: caseWhen(
                  isDistinctFrom(schema.sd__institute.name, excluded.name),
                  now(),
                ).else(schema.sd__institute.updatedAt),
              },
            })),
          )
          .returning({
            instituteId: schema.sd__institute.id,
          }),
      )

      const personMapping = tx.$with('person_mapping').as((qb) => {
        const newPersonId = nextVal(pgGetSerialSequence(schema.person.id))
        const fPerson = alias(schema.personRelation, 'f_person')

        return qb
          .select({
            instituteId: insertedInstitutes.instituteId,
            employeeId: sql`${recordsCte.employeeId}`.as('employee_id'),
            personId: coalesce(schema.sd__teacher.personId, newPersonId).as('person_id'),
            fPersonId: caseWhen(
              isNotNull(recordsCte.fName),
              coalesce(fPerson.relativeId, newPersonId),
            )
              .elseNull()
              .as('f_person_id'),
          })
          .from(recordsCte)
          .crossJoin(insertedInstitutes)
          .leftJoin(
            schema.sd__teacher,
            and(
              eq(schema.sd__teacher.instituteId, insertedInstitutes.instituteId),
              eq(schema.sd__teacher.employeeId, recordsCte.employeeId),
            ),
          )
          .leftJoin(
            fPerson,
            and(
              eq(fPerson.personId, schema.sd__teacher.personId),
              eq(fPerson.relation, sql.raw('1')),
            ),
          )
      })

      const insertedPersons = tx.$with('inserted_persons').as(
        tx
          .insert(schema.person)
          .overridingSystemValue()
          .select((qb) => {
            const cond = eq(personMapping.employeeId, recordsCte.employeeId)
            return unionAll(
              qb
                .select({
                  id: personMapping.personId,
                  firstName: extractFirstName(recordsCte.name).as('first_name'),
                  lastName: extractLastName(recordsCte.name).as('last_name'),
                  gender: recordsCte.gender,
                  dob: recordsCte.dob,
                  bloodGroup: sql`${recordsCte.bloodGroup}`.as('t_bg'),
                })
                .from(recordsCte)
                .innerJoin(personMapping, cond),
              qb
                .select({
                  id: personMapping.fPersonId,
                  firstName: extractFirstName(recordsCte.fName).as('f_fn'),
                  lastName: extractLastName(recordsCte.fName).as('f_ln'),
                  gender: sql<string>`1`.as('f_g'),
                  dob: sql<string>`null`.as('f_dob'),
                  bloodGroup: sql<string>`null`.as('f_bg'),
                })
                .from(recordsCte)
                .innerJoin(personMapping, and(isNotNull(personMapping.personId), cond)),
            )
          })
          .onConflictDoUpdate(
            aliasExcluded(schema.person, (excluded) => ({
              target: schema.person.id,
              set: {
                firstName: excluded.firstName,
                lastName: excluded.lastName,
                dob: excluded.dob,
                gender: excluded.gender,
                bloodGroup: excluded.bloodGroup,
                updatedAt: caseWhen(
                  or(
                    isDistinctFrom(schema.person.firstName, excluded.firstName),
                    isDistinctFrom(schema.person.lastName, excluded.lastName),
                    isDistinctFrom(schema.person.dob, excluded.dob),
                    isDistinctFrom(schema.person.gender, excluded.gender),
                    isDistinctFrom(schema.person.bloodGroup, excluded.bloodGroup),
                  ),
                  now(),
                ).else(schema.person.updatedAt),
              },
            })),
          ),
      )

      const insertedPersonRelations = tx.$with('inserted_person_relations').as(
        tx
          .insert(schema.personRelation)
          .select((qb) =>
            qb
              .select({
                personId: personMapping.personId,
                relativeId: personMapping.fPersonId,
                relation: sql`1`.as('f_rel'),
              })
              .from(recordsCte)
              .innerJoin(personMapping, eq(personMapping.employeeId, recordsCte.employeeId)),
          )
          .onConflictDoNothing(),
      )

      await tx
        .with(
          recordsCte,
          insertedInstitutes,
          personMapping,
          insertedPersons,
          insertedPersonRelations,
        )
        .insert(schema.sd__teacher)
        .select((qb) =>
          qb
            .selectDistinct({
              personId: personMapping.personId,
              instituteId: personMapping.instituteId,
              employeeId: recordsCte.employeeId,
              joiningDate: recordsCte.joiningDate,
            })
            .from(recordsCte)
            .innerJoin(personMapping, eq(personMapping.employeeId, recordsCte.employeeId)),
        )
        .onConflictDoUpdate(
          aliasExcluded(schema.sd__teacher, (excluded) => ({
            target: schema.sd__teacher.employeeId,
            set: {
              personId: excluded.personId,
              joiningDate: excluded.joiningDate,
              updatedAt: now(),
            },
            setWhere: or(
              isDistinctFrom(schema.sd__teacher.personId, excluded.personId),
              isDistinctFrom(schema.sd__teacher.joiningDate, excluded.joiningDate),
            ),
          })),
        )
    })
  })
