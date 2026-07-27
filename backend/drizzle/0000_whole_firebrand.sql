-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"clerk_user_id" text NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"display_name" text,
	"role" text DEFAULT 'customer' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_clerk_user_id_unique" UNIQUE("clerk_user_id"),
	CONSTRAINT "users_id_not_null" CHECK (NOT NULL id),
	CONSTRAINT "users_clerk_user_id_not_null" CHECK (NOT NULL clerk_user_id),
	CONSTRAINT "users_email_not_null" CHECK (NOT NULL email),
	CONSTRAINT "users_role_not_null" CHECK (NOT NULL role),
	CONSTRAINT "users_created_at_not_null" CHECK (NOT NULL created_at),
	CONSTRAINT "users_updated_at_not_null" CHECK (NOT NULL updated_at)
);
--> statement-breakpoint
CREATE TABLE "checkout_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"polar_checkout_id" text,
	"lines" jsonb NOT NULL,
	"total_cents" integer NOT NULL,
	"currency" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "checkout_sessions_polar_checkout_id_unique" UNIQUE("polar_checkout_id"),
	CONSTRAINT "checkout_sessions_id_not_null" CHECK (NOT NULL id),
	CONSTRAINT "checkout_sessions_user_id_not_null" CHECK (NOT NULL user_id),
	CONSTRAINT "checkout_sessions_lines_not_null" CHECK (NOT NULL lines),
	CONSTRAINT "checkout_sessions_total_cents_not_null" CHECK (NOT NULL total_cents),
	CONSTRAINT "checkout_sessions_currency_not_null" CHECK (NOT NULL currency),
	CONSTRAINT "checkout_sessions_created_at_not_null" CHECK (NOT NULL created_at)
);
--> statement-breakpoint
CREATE TABLE "orders" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"status" text DEFAULT 'pending' NOT NULL,
	"polar_checkout_id" text,
	"polar_order_id" text,
	"total_cents" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "orders_polar_order_id_unique" UNIQUE("polar_order_id"),
	CONSTRAINT "orders_id_not_null" CHECK (NOT NULL id),
	CONSTRAINT "orders_user_id_not_null" CHECK (NOT NULL user_id),
	CONSTRAINT "orders_status_not_null" CHECK (NOT NULL status),
	CONSTRAINT "orders_total_cents_not_null" CHECK (NOT NULL total_cents),
	CONSTRAINT "orders_created_at_not_null" CHECK (NOT NULL created_at),
	CONSTRAINT "orders_updated_at_not_null" CHECK (NOT NULL updated_at)
);
--> statement-breakpoint
CREATE TABLE "order_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"order_id" uuid NOT NULL,
	"product_id" uuid NOT NULL,
	"quantity" integer NOT NULL,
	"unit_price_cents" integer NOT NULL,
	CONSTRAINT "order_items_id_not_null" CHECK (NOT NULL id),
	CONSTRAINT "order_items_order_id_not_null" CHECK (NOT NULL order_id),
	CONSTRAINT "order_items_product_id_not_null" CHECK (NOT NULL product_id),
	CONSTRAINT "order_items_quantity_not_null" CHECK (NOT NULL quantity),
	CONSTRAINT "order_items_unit_price_cents_not_null" CHECK (NOT NULL unit_price_cents)
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"category" text DEFAULT 'general' NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"price_cents" integer NOT NULL,
	"currency" text DEFAULT 'usd' NOT NULL,
	"image_url" text,
	"image_kit_file_id" text,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "products_slug_unique" UNIQUE("slug"),
	CONSTRAINT "products_id_not_null" CHECK (NOT NULL id),
	CONSTRAINT "products_slug_not_null" CHECK (NOT NULL slug),
	CONSTRAINT "products_name_not_null" CHECK (NOT NULL name),
	CONSTRAINT "products_category_not_null" CHECK (NOT NULL category),
	CONSTRAINT "products_description_not_null" CHECK (NOT NULL description),
	CONSTRAINT "products_price_cents_not_null" CHECK (NOT NULL price_cents),
	CONSTRAINT "products_currency_not_null" CHECK (NOT NULL currency),
	CONSTRAINT "products_active_not_null" CHECK (NOT NULL active),
	CONSTRAINT "products_created_at_not_null" CHECK (NOT NULL created_at)
);
--> statement-breakpoint
ALTER TABLE "checkout_sessions" ADD CONSTRAINT "checkout_sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "orders" ADD CONSTRAINT "orders_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_order_id_orders_id_fk" FOREIGN KEY ("order_id") REFERENCES "public"."orders"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "order_items" ADD CONSTRAINT "order_items_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE restrict ON UPDATE no action;
*/