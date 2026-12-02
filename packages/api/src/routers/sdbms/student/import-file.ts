import { unionAll } from 'drizzle-orm/pg-core'

import { schema } from '@my/db'
import { aliasExcluded, extractFirstName, extractLastName } from '@my/db/helpers'
import {
  and,
  caseWhen,
  cast,
  coalesce,
  concat,
  eq,
  gt,
  isDistinctFrom,
  nextVal,
  now,
  or,
  pgGetSerialSequence,
  sql,
} from '@my/db/sql'
import { extractDataFromSheet } from '@my/lib/file'
import { extractTrailingParenthesisNumber } from '@my/lib/utils'
import { z } from '@my/lib/zod'

import {
  categorySchema,
  coerceNumber,
  coerceString,
  dateSchema,
  genderSchema,
  trimmedString,
} from '../../../lib/utils/sd-schema'
import { adminProcedure } from '../../../trpc'

type RawKeyStudent =
  | 'Class'
  | 'Section'
  | 'SRNO'
  | 'DOA'
  | 'Name'
  | 'Late Status'
  | 'FatherName'
  | 'MotherName'
  | 'Gender'
  | 'Dob'
  | 'ClassRollNo'
  | 'ExamRollNumber'
  | 'School Total Working Days'
  | 'Student Total Attendence'
  | 'Category'
  | 'Religion'
  | 'Previous Year Marks'
  | 'Name Of School'
  | 'School UDise Code'
  | 'Aadhar No of Student'
  | 'Bhamashash Card'
  | 'Mobile No Student(Father/Mother/Guardian'
  | 'Student Permanent Address'
  | 'Annual Parental Income'
  | 'CWSN Status'
  | 'BPL Status'
  | 'Minority Status'
  | 'Age On Present(In Years)'
  | 'Co-Curricular Activity'
  | 'Distance From School'

const transformRawStudent = (raw: Record<RawKeyStudent, string>) => ({
  // class specific
  standard: raw.Class,
  section: raw.Section,
  srNo: raw.SRNO,
  doa: raw.DOA,
  rollNo: raw.ClassRollNo,

  // student specific
  name: raw.Name,
  fName: raw.FatherName,
  mName: raw.MotherName,
  dob: raw.Dob,
  gender: raw.Gender,
  category: raw.Category,
  religion: raw.Religion,
  bpl: raw['BPL Status'],
  minority: raw['Minority Status'],
  mobileNo: raw['Mobile No Student(Father/Mother/Guardian'],
  schoolDistance: raw['Distance From School'],
  schoolName: raw['Name Of School'],
  schoolNicCode: extractTrailingParenthesisNumber(raw['Name Of School']),
})

const SchemaStudent = z.object({
  standard: coerceNumber,
  section: trimmedString,
  srNo: coerceString,
  doa: dateSchema.nullable().catch(null),
  rollNo: coerceNumber.nullable().catch(null),

  name: trimmedString,
  fName: trimmedString,
  mName: trimmedString,
  dob: dateSchema,
  gender: genderSchema,
  category: categorySchema,
  bpl: z
    .literal(['Y', 'N'])
    .transform((v) => v === 'Y')
    .nullable()
    .catch(null),
  minority: z
    .literal(['Yes', 'No'])
    .transform((v) => v === 'Yes')
    .nullable()
    .catch(null),

  religion: trimmedString.nullable().catch(null),
  mobileNo: coerceString
    .refine((s) => s.length === 10 && !isNaN(+s))
    .nullable()
    .catch(null),
  schoolDistance: coerceNumber.transform(Math.round).nullable().catch(null),
  schoolName: trimmedString,
  schoolNicCode: trimmedString.nullable(),
})
type SchemaStudent = z.infer<typeof SchemaStudent>

const schemaStudentArray = z.preprocess(transformRawStudent, SchemaStudent).array().nonempty()

export const importFileProcedure = adminProcedure
  .input(
    z.object({
      sessionId: z.string(),
      file: z.instanceof(File),
    }),
  )
  .query(async ({ input, ctx: { rls } }) => {
    const sdRecords = await extractDataFromSheet(input.file).then(schemaStudentArray.parse)

    return rls(async (tx) => {
      const recordsCte = tx.$withValues('sd_records', sdRecords, {
        standard: 'smallint',
        section: 'varchar',
        srNo: 'varchar',
        doa: 'date',
        rollNo: 'smallint',
        name: 'varchar',
        fName: 'varchar',
        mName: 'varchar',
        dob: 'date',
        gender: 'smallint',
        category: 'smallint',
        bpl: 'bool',
        minority: 'bool',
        religion: 'varchar',
        mobileNo: 'varchar',
        schoolDistance: 'smallint',
        schoolName: 'varchar',
        schoolNicCode: 'varchar',
      })

      const insertedInstitutes = tx.$with('inserted_institutes').as(
        tx
          .insert(schema.sd__institute)
          .select(
            tx
              .selectDistinct({
                name: recordsCte.schoolName,
                nicCode: recordsCte.schoolNicCode,
              })
              .from(recordsCte),
          )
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
            nicCode: schema.sd__institute.nicCode,
          }),
      )

      const insertedClasses = tx.$with('inserted_classes').as(
        tx
          .insert(schema.sd__class)
          .select(
            tx
              .selectDistinct({
                instituteId: insertedInstitutes.instituteId,
                numeral: recordsCte.standard,
                name: concat('Class ', cast(recordsCte.standard, 'text')).as('class_name'),
                stream: caseWhen(gt(recordsCte.standard, sql.raw('10')), sql.raw('1'))
                  .elseNull()
                  .as('stream'),
              })
              .from(recordsCte)
              .innerJoin(
                insertedInstitutes,
                eq(insertedInstitutes.nicCode, recordsCte.schoolNicCode),
              ),
          )
          .onConflictDoUpdate(
            aliasExcluded(schema.sd__class, (excluded) => ({
              target: [schema.sd__class.instituteId, schema.sd__class.numeral],
              set: {
                name: excluded.name,
                stream: excluded.stream,
                updatedAt: caseWhen(
                  or(
                    isDistinctFrom(schema.sd__class.name, excluded.name),
                    isDistinctFrom(schema.sd__class.stream, excluded.stream),
                  ),
                  now(),
                ).else(schema.sd__class.updatedAt),
              },
            })),
          )
          .returning({
            instituteId: schema.sd__class.instituteId,
            classId: schema.sd__class.id,
            numeral: schema.sd__class.numeral,
          }),
      )

      const insertedSections = tx.$with('inserted_sections').as(
        tx
          .insert(schema.sd__classSection)
          .select(
            tx
              .selectDistinct({
                classId: insertedClasses.classId,
                name: recordsCte.section,
              })
              .from(recordsCte)
              .innerJoin(
                insertedInstitutes,
                eq(insertedInstitutes.nicCode, recordsCte.schoolNicCode),
              )
              .innerJoin(
                insertedClasses,
                and(
                  eq(insertedClasses.instituteId, insertedInstitutes.instituteId),
                  eq(insertedClasses.numeral, recordsCte.standard),
                ),
              ),
          )
          .onConflictDoUpdate(
            aliasExcluded(schema.sd__classSection, (excluded) => ({
              target: [schema.sd__classSection.classId, schema.sd__classSection.name],
              set: {
                name: excluded.name,
                updatedAt: caseWhen(
                  isDistinctFrom(schema.sd__classSection.name, excluded.name),
                  now(),
                ).else(schema.sd__classSection.updatedAt),
              },
            })),
          )
          .returning({
            classId: schema.sd__classSection.classId,
            sectionId: schema.sd__classSection.id,
            sectionName: schema.sd__classSection.name,
          }),
      )

      const newPersonId = nextVal(pgGetSerialSequence(schema.person.id))

      const personMapping = tx.$with('person_mapping').as(
        tx
          .select({
            instituteId: insertedInstitutes.instituteId,
            nicCode: sql`${recordsCte.schoolNicCode}`.as('nicCode'),
            admissionNo: sql`${recordsCte.srNo}`.as('srNo'),
            personId: coalesce(schema.sd__student.personId, newPersonId).as('person_id'),
          })
          .from(recordsCte)
          .innerJoin(insertedInstitutes, eq(insertedInstitutes.nicCode, recordsCte.schoolNicCode))
          .leftJoin(
            schema.sd__student,
            and(
              eq(schema.sd__student.instituteId, insertedInstitutes.instituteId),
              eq(schema.sd__student.admissionNo, recordsCte.srNo),
            ),
          ),
      )

      const personFatherMapping = tx.$with('person_father_mapping').as(
        tx
          .select({
            nicCode: personMapping.nicCode,
            admissionNo: personMapping.admissionNo,
            personId: personMapping.personId,
            relativeId: coalesce(schema.personRelation.relativeId, newPersonId).as('f_person_id'),
          })
          .from(personMapping)
          .leftJoin(
            schema.personRelation,
            and(
              eq(schema.personRelation.personId, personMapping.personId),
              eq(schema.personRelation.relation, sql.raw('1')),
            ),
          ),
      )

      const personMotherMapping = tx.$with('person_mother_mapping').as(
        tx
          .select({
            nicCode: personMapping.nicCode,
            admissionNo: personMapping.admissionNo,
            personId: personMapping.personId,
            relativeId: coalesce(schema.personRelation.relativeId, newPersonId).as('m_person_id'),
          })
          .from(personMapping)
          .leftJoin(
            schema.personRelation,
            and(
              eq(schema.personRelation.personId, personMapping.personId),
              eq(schema.personRelation.relation, sql.raw('2')),
            ),
          ),
      )

      const insertedPersons = tx.$with('inserted_persons').as(
        tx
          .insert(schema.person)
          .overridingSystemValue()
          // TODO: select distinct on (id) -- coz, multiple students can have same parents
          .select(
            unionAll(
              tx
                .select({
                  id: personMapping.personId,
                  firstName: extractFirstName(recordsCte.name).as('first_name'),
                  lastName: extractLastName(recordsCte.name).as('last_name'),
                  gender: recordsCte.gender,
                  category: sql`${recordsCte.category}`.as('s_cat'),
                  dob: recordsCte.dob,
                  bpl: sql`${recordsCte.bpl}`.as('s_bpl'),
                  minority: sql`${recordsCte.minority}`.as('s_min'),
                  contactNo: sql`null`.as('s_mob'),
                })
                .from(recordsCte)
                .innerJoin(
                  personMapping,
                  and(
                    eq(personMapping.nicCode, recordsCte.schoolNicCode),
                    eq(personMapping.admissionNo, recordsCte.srNo),
                  ),
                ),
              tx
                .select({
                  id: personFatherMapping.relativeId,
                  firstName: extractFirstName(recordsCte.fName).as('f_fn'),
                  lastName: extractLastName(recordsCte.fName).as('f_ln'),
                  gender: sql<string>`1`.as('f_g'),
                  category: sql`${recordsCte.category}`.as('f_cat'),
                  dob: sql<string>`null`.as('f_dob'),
                  bpl: sql`${recordsCte.bpl}`.as('f_bpl'),
                  minority: sql`${recordsCte.minority}`.as('f_min'),
                  contactNo: sql`${recordsCte.mobileNo}`.as('f_mob'),
                })
                .from(recordsCte)
                .innerJoin(
                  personFatherMapping,
                  and(
                    eq(personFatherMapping.nicCode, recordsCte.schoolNicCode),
                    eq(personFatherMapping.admissionNo, recordsCte.srNo),
                  ),
                ),
              tx
                .select({
                  id: personMotherMapping.relativeId,
                  firstName: extractFirstName(recordsCte.mName).as('m_fn'),
                  lastName: extractLastName(recordsCte.mName).as('m_ln'),
                  gender: sql<string>`2`.as('m_g'),
                  category: sql`${recordsCte.category}`.as('m_cat'),
                  dob: sql<string>`null`.as('m_dob'),
                  bpl: sql`${recordsCte.bpl}`.as('m_bpl'),
                  minority: sql`${recordsCte.minority}`.as('m_min'),
                  contactNo: sql`null`.as('m_mob'),
                })
                .from(recordsCte)
                .innerJoin(
                  personMotherMapping,
                  and(
                    eq(personMotherMapping.nicCode, recordsCte.schoolNicCode),
                    eq(personMotherMapping.admissionNo, recordsCte.srNo),
                  ),
                ),
            ),
          )
          .onConflictDoUpdate(
            aliasExcluded(schema.person, (excluded) => ({
              target: schema.person.id,
              set: {
                firstName: excluded.firstName,
                lastName: excluded.lastName,
                dob: excluded.dob,
                gender: excluded.gender,
                category: excluded.category,
                bpl: excluded.bpl,
                minority: excluded.minority,
                contactNo: excluded.contactNo,
                updatedAt: caseWhen(
                  or(
                    isDistinctFrom(schema.person.firstName, excluded.firstName),
                    isDistinctFrom(schema.person.lastName, excluded.lastName),
                    isDistinctFrom(schema.person.dob, excluded.dob),
                    isDistinctFrom(schema.person.gender, excluded.gender),
                    isDistinctFrom(schema.person.category, excluded.category),
                    isDistinctFrom(schema.person.bpl, excluded.bpl),
                    isDistinctFrom(schema.person.minority, excluded.minority),
                    isDistinctFrom(schema.person.contactNo, excluded.contactNo),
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
          .select(
            unionAll(
              tx
                .select({
                  personId: personFatherMapping.personId,
                  relativeId: personFatherMapping.relativeId,
                  relation: sql`1`.as('f_rel'),
                })
                .from(personFatherMapping),
              tx
                .select({
                  personId: personMotherMapping.personId,
                  relativeId: personMotherMapping.relativeId,
                  relation: sql`2`.as('m_rel'),
                })
                .from(personMotherMapping),
            ),
          )
          .onConflictDoNothing(),
      )

      const insertedStudents = tx.$with('inserted_students').as(
        tx
          .insert(schema.sd__student)
          .select(
            tx
              .selectDistinct({
                personId: personMapping.personId,
                instituteId: personMapping.instituteId,
                admissionDate: recordsCte.doa,
                admissionNo: recordsCte.srNo,
                distanceKm: recordsCte.schoolDistance,
                status: sql`1`.as('status'),
              })
              .from(recordsCte)
              .innerJoin(
                personMapping,
                and(
                  eq(personMapping.nicCode, recordsCte.schoolNicCode),
                  eq(personMapping.admissionNo, recordsCte.srNo),
                ),
              ),
          )
          .onConflictDoUpdate({
            target: [schema.sd__student.instituteId, schema.sd__student.admissionNo],
            set: aliasExcluded(schema.sd__student, (excluded) => ({
              personId: excluded.personId,
              admissionDate: excluded.admissionDate,
              distanceKm: excluded.distanceKm,
              updatedAt: caseWhen(
                or(
                  isDistinctFrom(schema.sd__student.personId, excluded.personId),
                  isDistinctFrom(schema.sd__student.admissionDate, excluded.admissionDate),
                  isDistinctFrom(schema.sd__student.distanceKm, excluded.distanceKm),
                ),
                now(),
              ).else(schema.sd__student.updatedAt),
            })),
          })
          .returning({
            instituteId: schema.sd__student.instituteId,
            studentId: schema.sd__student.id,
            admissionNo: schema.sd__student.admissionNo,
          }),
      )

      await tx
        .with(
          recordsCte,
          insertedInstitutes,
          insertedClasses,
          insertedSections,
          personMapping,
          personFatherMapping,
          personMotherMapping,
          insertedPersons,
          insertedPersonRelations,
          insertedStudents,
        )
        .insert(schema.sd__classStudent)
        .select(
          tx
            .select({
              sessionId: sql`${input.sessionId}`.as('session'),
              instituteId: insertedInstitutes.instituteId,
              classId: insertedSections.classId,
              sectionId: insertedSections.sectionId,
              studentId: insertedStudents.studentId,
              rollNo: recordsCte.rollNo,
            })
            .from(recordsCte)
            .innerJoin(insertedInstitutes, eq(insertedInstitutes.nicCode, recordsCte.schoolNicCode))
            .innerJoin(
              insertedClasses,
              and(
                eq(insertedClasses.instituteId, insertedInstitutes.instituteId),
                eq(insertedClasses.numeral, recordsCte.standard),
              ),
            )
            .innerJoin(
              insertedSections,
              and(
                eq(insertedSections.classId, insertedClasses.classId),
                eq(insertedSections.sectionName, recordsCte.section),
              ),
            )
            .innerJoin(
              insertedStudents,
              and(
                eq(insertedStudents.instituteId, insertedInstitutes.instituteId),
                eq(insertedStudents.admissionNo, recordsCte.srNo),
              ),
            ),
        )
        .onConflictDoUpdate(
          aliasExcluded(schema.sd__classStudent, (excluded) => ({
            target: [
              schema.sd__classStudent.sessionId,
              schema.sd__classStudent.instituteId,
              schema.sd__classStudent.classId,
              schema.sd__classStudent.sectionId,
              schema.sd__classStudent.studentId,
            ],
            set: {
              rollNo: excluded.rollNo,
              updatedAt: now(),
            },
            setWhere: isDistinctFrom(schema.sd__classStudent.rollNo, excluded.rollNo),
          })),
        )
    })
  })
