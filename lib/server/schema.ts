// Mirrors db/schema.sql, which creates the tables and turns on row level security.
import { bigint, integer, jsonb, pgTable, primaryKey, text, timestamp } from 'drizzle-orm/pg-core';
import type { Reminders } from '../types';

const id = () => bigint('id', { mode: 'number' }).generatedAlwaysAsIdentity().primaryKey();
const userId = () => bigint('user_id', { mode: 'number' }).notNull().references(() => users.id, { onDelete: 'cascade' });
const time = (name: string) => timestamp(name, { withTimezone: true });

export const users = pgTable('users', {
  id: id(),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  recoveryHash: text('recovery_hash').notNull(),
  // no longer used: readers are not tied to a topic. Kept so the live table needs no migration.
  track: text('track').notNull().default('networking'),
  // what the reader chose to read: tech, biz or both
  mode: text('mode').notNull().default('tech'),
  timezone: text('timezone').notNull().default('Asia/Kolkata'),
  reminders: jsonb('reminders').$type<Reminders>().notNull(),
  lastSeenAt: time('last_seen_at').notNull().defaultNow(),
  createdAt: time('created_at').notNull().defaultNow(),
});
export const sessions = pgTable('sessions', {
  tokenHash: text('token_hash').primaryKey(),
  userId: userId(),
  expiresAt: time('expires_at').notNull(),
});
export const loginAttempts = pgTable('login_attempts', {
  username: text('username').notNull(),
  attemptedAt: time('attempted_at').notNull().defaultNow(),
});
export const reads = pgTable('reads', {
  userId: userId(),
  eventId: text('event_id').notNull(),
  slug: text('slug').notNull(),
  completedAt: time('completed_at').notNull(),
  localDay: text('local_day').notNull(),
  seconds: integer('seconds').notNull(),
  quizScore: integer('quiz_score').notNull(),
}, (t) => [primaryKey({ columns: [t.userId, t.eventId] })]);
export const weak = pgTable('weak', {
  userId: userId(),
  slug: text('slug').notNull(),
  questionIndex: integer('question_index').notNull(),
  wrongAt: time('wrong_at').notNull(),
}, (t) => [primaryKey({ columns: [t.userId, t.slug, t.questionIndex] })]);
export const pushSubscriptions = pgTable('push_subscriptions', {
  endpoint: text('endpoint').primaryKey(),
  userId: userId(),
  p256dh: text('p256dh').notNull(),
  auth: text('auth').notNull(),
  createdAt: time('created_at').notNull().defaultNow(),
});
export const notificationLog = pgTable('notification_log', {
  userId: userId(),
  slot: text('slot').notNull(),
  localDay: text('local_day').notNull(),
  sentAt: time('sent_at').notNull().defaultNow(),
}, (t) => [primaryKey({ columns: [t.userId, t.slot, t.localDay] })]);
export const errorReports = pgTable('error_reports', {
  id: id(),
  userId: bigint('user_id', { mode: 'number' }),
  slug: text('slug').notNull(),
  note: text('note').notNull(),
  createdAt: time('created_at').notNull().defaultNow(),
});
