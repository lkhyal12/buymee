import { pgTable, unique, check, uuid, text, timestamp, foreignKey, jsonb, integer, boolean } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const users = pgTable("users", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	clerkUserId: text("clerk_user_id").notNull(),
	email: text().default(').notNull(),
	displayName: text("display_name"),
	role: text().default('customer').notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("users_clerk_user_id_unique").on(table.clerkUserId),
	check("users_id_not_null", sql`NOT NULL id`),
	check("users_clerk_user_id_not_null", sql`NOT NULL clerk_user_id`),
	check("users_email_not_null", sql`NOT NULL email`),
	check("users_role_not_null", sql`NOT NULL role`),
	check("users_created_at_not_null", sql`NOT NULL created_at`),
	check("users_updated_at_not_null", sql`NOT NULL updated_at`),
]);

export const checkoutSessions = pgTable("checkout_sessions", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	polarCheckoutId: text("polar_checkout_id"),
	lines: jsonb().notNull(),
	totalCents: integer("total_cents").notNull(),
	currency: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "checkout_sessions_user_id_users_id_fk"
		}).onDelete("cascade"),
	unique("checkout_sessions_polar_checkout_id_unique").on(table.polarCheckoutId),
	check("checkout_sessions_id_not_null", sql`NOT NULL id`),
	check("checkout_sessions_user_id_not_null", sql`NOT NULL user_id`),
	check("checkout_sessions_lines_not_null", sql`NOT NULL lines`),
	check("checkout_sessions_total_cents_not_null", sql`NOT NULL total_cents`),
	check("checkout_sessions_currency_not_null", sql`NOT NULL currency`),
	check("checkout_sessions_created_at_not_null", sql`NOT NULL created_at`),
]);

export const orders = pgTable("orders", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	status: text().default('pending').notNull(),
	polarCheckoutId: text("polar_checkout_id"),
	polarOrderId: text("polar_order_id"),
	totalCents: integer("total_cents").default(0).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [users.id],
			name: "orders_user_id_users_id_fk"
		}).onDelete("cascade"),
	unique("orders_polar_order_id_unique").on(table.polarOrderId),
	check("orders_id_not_null", sql`NOT NULL id`),
	check("orders_user_id_not_null", sql`NOT NULL user_id`),
	check("orders_status_not_null", sql`NOT NULL status`),
	check("orders_total_cents_not_null", sql`NOT NULL total_cents`),
	check("orders_created_at_not_null", sql`NOT NULL created_at`),
	check("orders_updated_at_not_null", sql`NOT NULL updated_at`),
]);

export const orderItems = pgTable("order_items", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	orderId: uuid("order_id").notNull(),
	productId: uuid("product_id").notNull(),
	quantity: integer().notNull(),
	unitPriceCents: integer("unit_price_cents").notNull(),
}, (table) => [
	foreignKey({
			columns: [table.orderId],
			foreignColumns: [orders.id],
			name: "order_items_order_id_orders_id_fk"
		}).onDelete("cascade"),
	foreignKey({
			columns: [table.productId],
			foreignColumns: [products.id],
			name: "order_items_product_id_products_id_fk"
		}).onDelete("restrict"),
	check("order_items_id_not_null", sql`NOT NULL id`),
	check("order_items_order_id_not_null", sql`NOT NULL order_id`),
	check("order_items_product_id_not_null", sql`NOT NULL product_id`),
	check("order_items_quantity_not_null", sql`NOT NULL quantity`),
	check("order_items_unit_price_cents_not_null", sql`NOT NULL unit_price_cents`),
]);

export const products = pgTable("products", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	slug: text().notNull(),
	name: text().notNull(),
	category: text().default('general').notNull(),
	description: text().default(').notNull(),
	priceCents: integer("price_cents").notNull(),
	currency: text().default('usd').notNull(),
	imageUrl: text("image_url"),
	imageKitFileId: text("image_kit_file_id"),
	active: boolean().default(true).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("products_slug_unique").on(table.slug),
	check("products_id_not_null", sql`NOT NULL id`),
	check("products_slug_not_null", sql`NOT NULL slug`),
	check("products_name_not_null", sql`NOT NULL name`),
	check("products_category_not_null", sql`NOT NULL category`),
	check("products_description_not_null", sql`NOT NULL description`),
	check("products_price_cents_not_null", sql`NOT NULL price_cents`),
	check("products_currency_not_null", sql`NOT NULL currency`),
	check("products_active_not_null", sql`NOT NULL active`),
	check("products_created_at_not_null", sql`NOT NULL created_at`),
]);
