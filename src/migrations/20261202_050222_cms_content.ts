import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_settings_stats_source" AS ENUM('manual', 'lecturers', 'units', 'labs', 'posts');
  CREATE TYPE "public"."enum_posts_category" AS ENUM('community-service', 'news', 'research', 'award');
  CREATE TYPE "public"."enum_posts_article_language" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_category" AS ENUM('community-service', 'news', 'research', 'award');
  CREATE TYPE "public"."enum__posts_v_version_article_language" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('id', 'en');
  CREATE TYPE "public"."enum_lecturers_status" AS ENUM('active', 'hidden');
  CREATE TYPE "public"."enum_units_color" AS ENUM('maroon', 'gold', 'slate', 'teal', 'navy');
  CREATE TABLE "site_settings_home_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL
  );
  
  CREATE TABLE "site_settings_home_slides_locales" (
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_home_suggestions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_site_settings_stats_source" DEFAULT 'manual' NOT NULL,
  	"value" numeric
  );
  
  CREATE TABLE "site_settings_stats_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"category" "enum_posts_category" DEFAULT 'news',
  	"article_language" "enum_posts_article_language" DEFAULT 'id',
  	"cover_id" integer,
  	"external_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_tenant_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_category" "enum__posts_v_version_category" DEFAULT 'news',
  	"version_article_language" "enum__posts_v_version_article_language" DEFAULT 'id',
  	"version_cover_id" integer,
  	"version_external_url" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "lecturers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"name" varchar NOT NULL,
  	"code" varchar,
  	"unit_id" integer,
  	"status" "enum_lecturers_status" DEFAULT 'active' NOT NULL,
  	"order" numeric DEFAULT 0,
  	"photo_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "lecturers_locales" (
  	"expertise" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "units" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"code" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"color" "enum_units_color" DEFAULT 'maroon',
  	"head_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "units_locales" (
  	"name" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "labs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"tenant_id" integer,
  	"name" varchar NOT NULL,
  	"unit_id" integer NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "labs_locales" (
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "site_settings" ADD COLUMN "cta_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "theme_brand_color" varchar;
  ALTER TABLE "site_settings" ADD COLUMN "theme_accent_color" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_news_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_news_subtitle" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_people_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_people_subtitle" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_groups_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "sections_groups_subtitle" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "cta_title" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "cta_body" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "cta_primary_label" varchar;
  ALTER TABLE "site_settings_locales" ADD COLUMN "cta_secondary_label" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "posts_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "lecturers_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "units_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "labs_id" integer;
  ALTER TABLE "site_settings_home_slides" ADD CONSTRAINT "site_settings_home_slides_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_home_slides" ADD CONSTRAINT "site_settings_home_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_home_slides_locales" ADD CONSTRAINT "site_settings_home_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_home_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_home_suggestions" ADD CONSTRAINT "site_settings_home_suggestions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_stats" ADD CONSTRAINT "site_settings_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_stats_locales" ADD CONSTRAINT "site_settings_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_tenant_id_sites_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sites"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_tenant_id_sites_id_fk" FOREIGN KEY ("version_tenant_id") REFERENCES "public"."sites"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lecturers" ADD CONSTRAINT "lecturers_tenant_id_sites_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sites"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lecturers" ADD CONSTRAINT "lecturers_unit_id_units_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."units"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lecturers" ADD CONSTRAINT "lecturers_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "lecturers_locales" ADD CONSTRAINT "lecturers_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."lecturers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "units" ADD CONSTRAINT "units_tenant_id_sites_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sites"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "units" ADD CONSTRAINT "units_head_id_lecturers_id_fk" FOREIGN KEY ("head_id") REFERENCES "public"."lecturers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "units_locales" ADD CONSTRAINT "units_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."units"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "labs" ADD CONSTRAINT "labs_tenant_id_sites_id_fk" FOREIGN KEY ("tenant_id") REFERENCES "public"."sites"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "labs" ADD CONSTRAINT "labs_unit_id_units_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."units"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "labs_locales" ADD CONSTRAINT "labs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_home_slides_order_idx" ON "site_settings_home_slides" USING btree ("_order");
  CREATE INDEX "site_settings_home_slides_parent_id_idx" ON "site_settings_home_slides" USING btree ("_parent_id");
  CREATE INDEX "site_settings_home_slides_image_idx" ON "site_settings_home_slides" USING btree ("image_id");
  CREATE UNIQUE INDEX "site_settings_home_slides_locales_locale_parent_id_unique" ON "site_settings_home_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_home_slides_locales_parent_id_idx" ON "site_settings_home_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "site_settings_home_suggestions_order_idx" ON "site_settings_home_suggestions" USING btree ("_order");
  CREATE INDEX "site_settings_home_suggestions_parent_id_idx" ON "site_settings_home_suggestions" USING btree ("_parent_id");
  CREATE INDEX "site_settings_home_suggestions_locale_idx" ON "site_settings_home_suggestions" USING btree ("_locale");
  CREATE INDEX "site_settings_stats_order_idx" ON "site_settings_stats" USING btree ("_order");
  CREATE INDEX "site_settings_stats_parent_id_idx" ON "site_settings_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "site_settings_stats_locales_locale_parent_id_unique" ON "site_settings_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "site_settings_stats_locales_parent_id_idx" ON "site_settings_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_tenant_idx" ON "posts" USING btree ("tenant_id");
  CREATE INDEX "posts_cover_idx" ON "posts" USING btree ("cover_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_tenant_idx" ON "_posts_v" USING btree ("version_tenant_id");
  CREATE INDEX "_posts_v_version_version_cover_idx" ON "_posts_v" USING btree ("version_cover_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "lecturers_tenant_idx" ON "lecturers" USING btree ("tenant_id");
  CREATE INDEX "lecturers_code_idx" ON "lecturers" USING btree ("code");
  CREATE INDEX "lecturers_unit_idx" ON "lecturers" USING btree ("unit_id");
  CREATE INDEX "lecturers_photo_idx" ON "lecturers" USING btree ("photo_id");
  CREATE INDEX "lecturers_updated_at_idx" ON "lecturers" USING btree ("updated_at");
  CREATE INDEX "lecturers_created_at_idx" ON "lecturers" USING btree ("created_at");
  CREATE UNIQUE INDEX "lecturers_locales_locale_parent_id_unique" ON "lecturers_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "lecturers_locales_parent_id_idx" ON "lecturers_locales" USING btree ("_parent_id");
  CREATE INDEX "units_tenant_idx" ON "units" USING btree ("tenant_id");
  CREATE INDEX "units_slug_idx" ON "units" USING btree ("slug");
  CREATE INDEX "units_head_idx" ON "units" USING btree ("head_id");
  CREATE INDEX "units_updated_at_idx" ON "units" USING btree ("updated_at");
  CREATE INDEX "units_created_at_idx" ON "units" USING btree ("created_at");
  CREATE UNIQUE INDEX "units_locales_locale_parent_id_unique" ON "units_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "units_locales_parent_id_idx" ON "units_locales" USING btree ("_parent_id");
  CREATE INDEX "labs_tenant_idx" ON "labs" USING btree ("tenant_id");
  CREATE INDEX "labs_unit_idx" ON "labs" USING btree ("unit_id");
  CREATE INDEX "labs_updated_at_idx" ON "labs" USING btree ("updated_at");
  CREATE INDEX "labs_created_at_idx" ON "labs" USING btree ("created_at");
  CREATE UNIQUE INDEX "labs_locales_locale_parent_id_unique" ON "labs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "labs_locales_parent_id_idx" ON "labs_locales" USING btree ("_parent_id");
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_cta_image_id_media_id_fk" FOREIGN KEY ("cta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_lecturers_fk" FOREIGN KEY ("lecturers_id") REFERENCES "public"."lecturers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_units_fk" FOREIGN KEY ("units_id") REFERENCES "public"."units"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_labs_fk" FOREIGN KEY ("labs_id") REFERENCES "public"."labs"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_settings_cta_cta_image_idx" ON "site_settings" USING btree ("cta_image_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_lecturers_id_idx" ON "payload_locked_documents_rels" USING btree ("lecturers_id");
  CREATE INDEX "payload_locked_documents_rels_units_id_idx" ON "payload_locked_documents_rels" USING btree ("units_id");
  CREATE INDEX "payload_locked_documents_rels_labs_id_idx" ON "payload_locked_documents_rels" USING btree ("labs_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings_home_slides" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_home_slides_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_home_suggestions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_stats" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_settings_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "lecturers" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "lecturers_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "units" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "units_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "labs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "labs_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_settings_home_slides" CASCADE;
  DROP TABLE "site_settings_home_slides_locales" CASCADE;
  DROP TABLE "site_settings_home_suggestions" CASCADE;
  DROP TABLE "site_settings_stats" CASCADE;
  DROP TABLE "site_settings_stats_locales" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "lecturers" CASCADE;
  DROP TABLE "lecturers_locales" CASCADE;
  DROP TABLE "units" CASCADE;
  DROP TABLE "units_locales" CASCADE;
  DROP TABLE "labs" CASCADE;
  DROP TABLE "labs_locales" CASCADE;
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_cta_image_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_posts_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_lecturers_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_units_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_labs_fk";
  
  DROP INDEX "site_settings_cta_cta_image_idx";
  DROP INDEX "payload_locked_documents_rels_posts_id_idx";
  DROP INDEX "payload_locked_documents_rels_lecturers_id_idx";
  DROP INDEX "payload_locked_documents_rels_units_id_idx";
  DROP INDEX "payload_locked_documents_rels_labs_id_idx";
  ALTER TABLE "site_settings" DROP COLUMN "cta_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "theme_brand_color";
  ALTER TABLE "site_settings" DROP COLUMN "theme_accent_color";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_news_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_news_subtitle";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_people_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_people_subtitle";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_groups_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "sections_groups_subtitle";
  ALTER TABLE "site_settings_locales" DROP COLUMN "cta_title";
  ALTER TABLE "site_settings_locales" DROP COLUMN "cta_body";
  ALTER TABLE "site_settings_locales" DROP COLUMN "cta_primary_label";
  ALTER TABLE "site_settings_locales" DROP COLUMN "cta_secondary_label";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "posts_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "lecturers_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "units_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "labs_id";
  DROP TYPE "public"."enum_site_settings_stats_source";
  DROP TYPE "public"."enum_posts_category";
  DROP TYPE "public"."enum_posts_article_language";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_category";
  DROP TYPE "public"."enum__posts_v_version_article_language";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_lecturers_status";
  DROP TYPE "public"."enum_units_color";`)
}
