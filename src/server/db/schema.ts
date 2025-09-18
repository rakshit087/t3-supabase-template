import { sql } from "drizzle-orm";
import { pgTableCreator } from "drizzle-orm/pg-core";
import { pgEnum, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const createTable = pgTableCreator((name) => `${name}`);

export const userRoleEnum = pgEnum("user_role", ["USER", "ADMIN"]);

export const posts = createTable("post", (d) => ({
	id: d.uuid().default(sql`uuid_generate_v4()`).primaryKey().notNull(),
	name: d.varchar({ length: 256 }),
	createdAt: d.timestamp({ withTimezone: true }).defaultNow().notNull(),
	updatedAt: d.timestamp({ withTimezone: true }).$onUpdate(() => new Date()),
}));

export const users = createTable(
	"users",
	(d) => ({
		id: uuid("id").primaryKey().notNull(),
		email: text("email").notNull(),
		fullName: text("full_name"),
		userRole: userRoleEnum("user_role").default("USER"),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
		updatedAt: d
			.timestamp("updated_at", { withTimezone: true })
			.$onUpdate(() => new Date()),
	}),
	(t) => [],
);

export const USER_ROLE = {
	USER: "USER" as const,
	ADMIN: "ADMIN" as const,
} as const;
export type UserRole = (typeof USER_ROLE)[keyof typeof USER_ROLE];
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
