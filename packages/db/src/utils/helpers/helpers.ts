import type { AnyColumn, SQLWrapper } from 'drizzle-orm'
import { alias, type BuildAliasTable, type PgTable } from 'drizzle-orm/pg-core'
import { eq, ne, sql } from 'drizzle-orm/sql'

import { person } from '../../schema/person'
import { profile } from '../../schema/profile'
import {
  caseWhen,
  coalesce,
  concat,
  concatWs,
  nullIf,
  numNonnulls,
  position,
  splitPart,
  substring,
} from './sql'

export const personFullName = () =>
  nullIf(concatWs(sql<string>`' '`, person.firstName, person.lastName), sql.raw("''"))

export const profileDisplayName = () =>
  coalesce(
    nullIf(concatWs(sql<string>`' '`, profile.firstName, profile.lastName), sql.raw("''")),
    profile.username,
    concat('profile_', sql`${profile.id}::text`),
  )

export function extractFirstName(column: SQLWrapper<string | null>) {
  return splitPart(column, ' ', sql.raw('1'))
}

export function extractLastName(column: SQLWrapper<string | null>) {
  const p = position(sql<string>`' '`, column)
  return caseWhen(ne(p, sql.raw('0')), substring(column, sql<number>`${p} + 1`)).elseNull()
}

export const aliasExcluded = aliasedTableCreator('excluded')
export const aliasNew = aliasedTableCreator('new')
function aliasedTableCreator<TAlias extends string>(name: TAlias) {
  return <TTable extends PgTable, TReturn>(
    table: TTable,
    cb: (excluded: BuildAliasTable<TTable, TAlias>) => TReturn,
  ) => cb(alias(table, name))
}

export const isAllNotNull = (
  ...expressions: [arg: AnyColumn | SQLWrapper, ...(AnyColumn | SQLWrapper)[]]
) => eq(numNonnulls(...expressions), expressions.length)
