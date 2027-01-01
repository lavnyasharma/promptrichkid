import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "mcp_servers" ADD COLUMN "guide" varchar;
  ALTER TABLE "_mcp_servers_v" ADD COLUMN "version_guide" varchar;
  ALTER TABLE "skills" ADD COLUMN "maker" varchar;
  ALTER TABLE "skills" ADD COLUMN "folder" varchar;
  ALTER TABLE "skills" ADD COLUMN "install" varchar;
  ALTER TABLE "_skills_v" ADD COLUMN "version_maker" varchar;
  ALTER TABLE "_skills_v" ADD COLUMN "version_folder" varchar;
  ALTER TABLE "_skills_v" ADD COLUMN "version_install" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "mcp_servers" DROP COLUMN "guide";
  ALTER TABLE "_mcp_servers_v" DROP COLUMN "version_guide";
  ALTER TABLE "skills" DROP COLUMN "maker";
  ALTER TABLE "skills" DROP COLUMN "folder";
  ALTER TABLE "skills" DROP COLUMN "install";
  ALTER TABLE "_skills_v" DROP COLUMN "version_maker";
  ALTER TABLE "_skills_v" DROP COLUMN "version_folder";
  ALTER TABLE "_skills_v" DROP COLUMN "version_install";`)
}
