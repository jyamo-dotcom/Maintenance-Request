import { bigint, pgTable, text, timestamp, varchar } from 'drizzle-orm/pg-core'

export const maintenanceRequests = pgTable('maintenance_requests', {
  id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
  requesterName: varchar('requester_name', { length: 120 }).notNull(),
  requesterEmail: varchar('requester_email', { length: 254 }).notNull(),
  propertyAddress: varchar('property_address', { length: 240 }).notNull(),
  unitNumber: varchar('unit_number', { length: 80 }).notNull(),
  category: varchar('category', { length: 40 }).notNull(),
  urgency: varchar('urgency', { length: 20 }).notNull(),
  description: text('description').notNull(),
  status: varchar('status', { length: 20 }).notNull().default('submitted'),
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' })
    .notNull()
    .defaultNow(),
})
