import { index, pgTableCreator, uniqueIndex } from 'drizzle-orm/pg-core'

import {
  bigId,
  getDefaultTimezone,
  getProfileRef,
  withCommonColumns,
} from '../utils/helpers/column'
import {
  policyAllowAnyoneSelect,
  policyAllowAuthenticatedInsert,
  policyAllowProfileUpdateOwn,
} from '../utils/helpers/policy'

const pgTable = pgTableCreator((tableName) => `dc__${tableName}`, 'snake_case')

export const dc__serverGroup = pgTable(
  'server_group',
  withCommonColumns((c) => ({
    name: c.varchar().notNull(),
    position: c.integer().notNull().default(0),
    color: c.varchar(),
  })),
  (t) => [
    policyAllowAnyoneSelect,
    policyAllowAuthenticatedInsert,
    policyAllowProfileUpdateOwn(t.createdBy),
  ],
)

export const dc__server = pgTable(
  'server',
  withCommonColumns((c) => ({
    name: c.varchar().notNull(),
    iconUrl: c.text(),
    description: c.text(),
    position: c.integer().notNull().default(0),
    pingCount: c.integer().notNull().default(0),
    groupId: bigId.references(() => dc__serverGroup.id, { onDelete: 'set null' }),
  })),
  (t) => [
    index().on(t.position),
    policyAllowAnyoneSelect,
    policyAllowAuthenticatedInsert,
    policyAllowProfileUpdateOwn(t.createdBy),
  ],
)

export const dc__channel = pgTable(
  'channel',
  withCommonColumns((c) => ({
    serverId: bigId.references(() => dc__server.id).notNull(),
    name: c.varchar().notNull(),
    description: c.text(),
    position: c.integer().notNull().default(0),
    pingCount: c.integer().notNull().default(0),
    type: c.varchar({ enum: ['text', 'voice', 'category'] }).notNull().default('text'),
  })),
  (t) => [
    index().on(t.serverId, t.position),
    policyAllowAnyoneSelect,
    policyAllowAuthenticatedInsert,
    policyAllowProfileUpdateOwn(t.createdBy),
  ],
)

export const dc__member = pgTable(
  'member',
  (c) => ({
    id: bigId.primaryKey(),
    serverId: bigId.references(() => dc__server.id).notNull(),
    userId: getProfileRef().notNull(),
    nickname: c.varchar(),
    status: c.varchar(),
    description: c.text(),
    joinedAt: getDefaultTimezone(),
  }),
  (t) => [
    uniqueIndex().on(t.serverId, t.userId),
    policyAllowAnyoneSelect,
    policyAllowAuthenticatedInsert,
    policyAllowProfileUpdateOwn(t.userId),
  ],
)

export const dc__message = pgTable(
  'message',
  withCommonColumns((c) => ({
    channelId: bigId.references(() => dc__channel.id).notNull(),
    content: c.text().notNull(),
    description: c.text(),
  })),
  (t) => [
    index().on(t.channelId, t.createdAt),
    policyAllowAnyoneSelect,
    policyAllowAuthenticatedInsert,
    policyAllowProfileUpdateOwn(t.createdBy),
  ],
)
