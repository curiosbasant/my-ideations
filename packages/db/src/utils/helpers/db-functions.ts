import { sql } from 'drizzle-orm/sql'

export const authUserId = sql<string>`auth.uid()`
export const selectUserId = sql<string>`(select ${authUserId})`
export const selectAuthRole = sql<string>`(select auth.role())`

/**
 * Note: Remember to also update this file on rename.
 * @see {@link supabase/migrations/20261207180029_private-functions.sql}
 */
export const userPersonId = sql<string>`private.get_user_person_id()`
export const selectPersonId = sql<string>`(select ${userPersonId} as ${sql.identifier('personId')})`

/**
 * Note: Remember to also update this file on rename.
 * @see {@link supabase/migrations/20261207180029_private-functions.sql}
 */
export const userProfileId = sql<string>`private.get_user_profile_id()`
export const selectProfileId = sql<string>`(select ${userProfileId})`
