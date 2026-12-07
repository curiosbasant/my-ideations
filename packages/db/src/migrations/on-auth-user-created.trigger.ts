import { db } from '../client'
import * as schema from '../schema'
import {
  aliasExcluded,
  aliasNew,
  extractFirstName,
  extractLastName,
} from '../utils/helpers/helpers'
import { coalesce, extractJson, now, sql } from '../utils/helpers/sql'
import { authUser } from '../utils/helpers/supabase'

export const queryProfileInsert = db
  .insert(schema.profile)
  .values(
    aliasNew(authUser, (new_) => ({
      username: extractJson(new_.rawUserMetaData, 'username'),
      firstName: extractFirstName(extractJson(new_.rawUserMetaData, 'full_name')),
      lastName: extractLastName(extractJson(new_.rawUserMetaData, 'full_name')),
      email: new_.email.getSQL(),
      avatarUrl: extractJson(new_.rawUserMetaData, 'avatar_url'),
      createdBy: new_.id.getSQL(),
    })),
  )
  .onConflictDoUpdate({
    target: schema.profile.email,
    set: aliasExcluded(schema.profile, (excluded) => ({
      username: coalesce(schema.profile.username, excluded.username),
      firstName: coalesce(schema.profile.firstName, excluded.firstName),
      lastName: coalesce(schema.profile.lastName, excluded.lastName),
      avatarUrl: coalesce(schema.profile.avatarUrl, excluded.avatarUrl),
      createdBy: excluded.createdBy,
      updatedAt: now(),
    })),
  })

const createUserProfile = sql.raw(`private.create_user_profile()`)

/**
 * Create a profile for every user registered
 */
const fn = sql`
  create or replace function ${createUserProfile}
  returns trigger as $$
    begin
      ${queryProfileInsert.getSQL()};
      return new;
    end;
  $$ language plpgsql security definer
  set search_path = public;

  create or replace trigger on_auth_user_created
  after insert on ${authUser} for each row
  execute function ${createUserProfile};
`

export default () => db.execute(fn)
