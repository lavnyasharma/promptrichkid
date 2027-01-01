import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "swaps" ADD COLUMN "checked" timestamp(3) with time zone;
  ALTER TABLE "_swaps_v" ADD COLUMN "version_checked" timestamp(3) with time zone;
  ALTER TABLE "pages" ADD COLUMN "hide" boolean DEFAULT false;
  ALTER TABLE "_pages_v" ADD COLUMN "version_hide" boolean DEFAULT false;
  ALTER TABLE "settings" ADD COLUMN "counter_token" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "swaps" DROP COLUMN "checked";
  ALTER TABLE "_swaps_v" DROP COLUMN "version_checked";
  ALTER TABLE "pages" DROP COLUMN "hide";
  ALTER TABLE "_pages_v" DROP COLUMN "version_hide";
  ALTER TABLE "settings" DROP COLUMN "counter_token";`)
}
