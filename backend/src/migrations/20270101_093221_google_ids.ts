import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "analytics_id" varchar;
  ALTER TABLE "settings" ADD COLUMN "ads_id" varchar;
  ALTER TABLE "settings" ADD COLUMN "ad_slot" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN "analytics_id";
  ALTER TABLE "settings" DROP COLUMN "ads_id";
  ALTER TABLE "settings" DROP COLUMN "ad_slot";`)
}
