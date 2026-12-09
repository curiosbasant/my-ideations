import {
  getColumnTable,
  getTableUniqueName,
  type AnyColumn,
  type ColumnBaseConfig,
} from 'drizzle-orm'
import { PgDialect } from 'drizzle-orm/pg-core'
import { isSQLWrapper, SQL, sql, type SQLWrapper } from 'drizzle-orm/sql'
import type { SQLValue } from 'drizzle-plus/types'

export * from 'drizzle-orm/sql'
export {
  caseWhen,
  coalesce,
  concatWithSeparator as concatWs,
  nullif as nullIf,
  substring,
} from 'drizzle-plus'
export { cast, jsonAgg, jsonBuildObject, position } from 'drizzle-plus/pg'

type Expression = AnyColumn | SQLWrapper
type MinRequiredArg<T, N extends number, _Acc extends T[] = []> =
  _Acc['length'] extends N ? [..._Acc, ...T[]] : MinRequiredArg<T, N, [..._Acc, T]>

const sqlComma = sql`, `

function pgFn<N extends number, T = unknown>(fnName: string) {
  const rawFnName = sql.raw(fnName)

  return <U = T>(...expressions: MinRequiredArg<Expression, N>) =>
    sql<U>`${rawFnName}(${sql.join(expressions, sqlComma)})`
}

export const numNonnulls = pgFn<1, number>('num_nonnulls')

export function concat(...args: MinRequiredArg<SQLValue<string | null>, 2>) {
  return sql<string>`concat(${sql.join(args.map(toSQL), sqlComma)})`
}
function toSQL<T>(value: T) {
  return (
    isSQLWrapper(value) ? value
    : typeof value === 'string' ? sql.raw(`'${value}'`)
    : sql`${value}`
  )
}

export const length = (column: Expression) => sql<number>`length(${column})`

export function splitPart(column: Expression, delimiter: string, position: number | SQL) {
  return sql<string>`split_part(${column}, ${sql.raw(`'${delimiter}'`)}, ${position})`
}

export const now = () => sql`now()`

export function isDistinctFrom(left: AnyColumn | SQLWrapper, right: AnyColumn | SQLWrapper) {
  return sql`${left} is distinct from ${right}`
}

export function extractJson<T>(
  json: AnyColumn<ColumnBaseConfig<'object json'>>,
  key: string | number,
) {
  return sql<T>`${json} ->> ${typeof key === 'string' ? sql.raw(`'${key}'`) : key}`
}

// pg specific
export function pgGetSerialSequence(column: AnyColumn) {
  const tableName = getTableUniqueName(getColumnTable(column))
  return sql<string | null>`pg_get_serial_sequence(${tableName}, ${column.name})`.inlineParams()
}

export function nextVal(arg: SQL) {
  return sql`nextval(${arg})`
}

export const ST_DWithin = (
  column: AnyColumn,
  otherColumn: AnyColumn,
  distance: SQLWrapper<number> | number,
) => sql`ST_DWithin(${column}::geography, ${otherColumn}::geography, ${distance})`

export function sqlify(s: SQLWrapper) {
  const dialect = new PgDialect()
  const sql = s.getSQL().inlineParams()

  return dialect.sqlToQuery(sql).sql
}

export function any<T extends SQLWrapper>(array: T) {
  return sql`any(${array})`
}

export function cardinality(array: SQLWrapper) {
  return sql<number>`cardinality(${array})`
}

export function mod(dividend: SQLWrapper | number, divisor: SQLWrapper | number) {
  return sql<number>`mod(${dividend}, ${divisor})`
}

export function random(): SQL<number>
export function random(max: SQLWrapper | number): SQL<number>
export function random(minOrMax?: SQLWrapper | number, max?: SQLWrapper | number) {
  if (max === undefined) {
    return minOrMax === undefined ? sql<number>`random()` : sql<number>`random(0, ${minOrMax} - 1)`
  }

  return sql<number>`random(${minOrMax}, ${max})`
}
