import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_tools_price" AS ENUM('Free', 'Freemium');
  CREATE TYPE "public"."enum_tools_level" AS ENUM('Easy', 'Medium', 'Hard');
  CREATE TYPE "public"."enum_tools_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__tools_v_version_price" AS ENUM('Free', 'Freemium');
  CREATE TYPE "public"."enum__tools_v_version_level" AS ENUM('Easy', 'Medium', 'Hard');
  CREATE TYPE "public"."enum__tools_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_swaps_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__swaps_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_comparisons_verdict" AS ENUM('Stay Free', 'Pay If…', 'Worth It');
  CREATE TYPE "public"."enum_comparisons_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__comparisons_v_version_verdict" AS ENUM('Stay Free', 'Pay If…', 'Worth It');
  CREATE TYPE "public"."enum__comparisons_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_categories_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__categories_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_sets_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__sets_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_deals_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__deals_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_prompts_level" AS ENUM('Easy', 'Medium', 'Hard');
  CREATE TYPE "public"."enum_prompts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__prompts_v_version_level" AS ENUM('Easy', 'Medium', 'Hard');
  CREATE TYPE "public"."enum__prompts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_reels_cover" AS ENUM('wow', 'wink', 'think');
  CREATE TYPE "public"."enum_reels_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__reels_v_version_cover" AS ENUM('wow', 'wink', 'think');
  CREATE TYPE "public"."enum__reels_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_courses_type" AS ENUM('Course', 'Guide', 'Play');
  CREATE TYPE "public"."enum_courses_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__courses_v_version_type" AS ENUM('Course', 'Guide', 'Play');
  CREATE TYPE "public"."enum__courses_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_mcp_servers_runs" AS ENUM('Online', 'On your computer');
  CREATE TYPE "public"."enum_mcp_servers_auth" AS ENUM('Sign in', 'Optional', 'None');
  CREATE TYPE "public"."enum_mcp_servers_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__mcp_servers_v_version_runs" AS ENUM('Online', 'On your computer');
  CREATE TYPE "public"."enum__mcp_servers_v_version_auth" AS ENUM('Sign in', 'Optional', 'None');
  CREATE TYPE "public"."enum__mcp_servers_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_skills_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__skills_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_github_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__github_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_device_ai_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__device_ai_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_motion_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__motion_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_videos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__videos_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_ideas_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__ideas_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_pages_blocks_form_kind" AS ENUM('Submit a tool', 'Feedback', 'Report a mistake');
  CREATE TYPE "public"."enum_pages_mood" AS ENUM('none', 'wow', 'wink', 'think');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_form_kind" AS ENUM('Submit a tool', 'Feedback', 'Report a mistake');
  CREATE TYPE "public"."enum__pages_v_version_mood" AS ENUM('none', 'wow', 'wink', 'think');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_topics_kind" AS ENUM('tools', 'swaps', 'prompts', 'articles', 'mcp', 'skills', 'videos', 'github', 'ideas');
  CREATE TYPE "public"."enum_messages_kind" AS ENUM('Submit a tool', 'Feedback', 'Report a mistake');
  CREATE TYPE "public"."enum_home_sections_type" AS ENUM('swaps', 'picks', 'categories', 'reels', 'collections', 'surprise', 'compare', 'agents', 'prompts', 'articles', 'motion', 'new', 'ask');
  CREATE TYPE "public"."enum_settings_social_network" AS ENUM('Instagram', 'YouTube', 'TikTok', 'X', 'LinkedIn');
  CREATE TABLE "tools" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"name" varchar,
  	"url" varchar,
  	"topic_id" integer,
  	"price" "enum_tools_price" DEFAULT 'Free',
  	"level" "enum_tools_level" DEFAULT 'Easy',
  	"line" varchar,
  	"free" varchar,
  	"best_for" varchar,
  	"verdict" varchar,
  	"pick" boolean DEFAULT false,
  	"ai" boolean DEFAULT false,
  	"added" timestamp(3) with time zone,
  	"checked" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_tools_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "tools_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "tools_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer
  );
  
  CREATE TABLE "_tools_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_name" varchar,
  	"version_url" varchar,
  	"version_topic_id" integer,
  	"version_price" "enum__tools_v_version_price" DEFAULT 'Free',
  	"version_level" "enum__tools_v_version_level" DEFAULT 'Easy',
  	"version_line" varchar,
  	"version_free" varchar,
  	"version_best_for" varchar,
  	"version_verdict" varchar,
  	"version_pick" boolean DEFAULT false,
  	"version_ai" boolean DEFAULT false,
  	"version_added" timestamp(3) with time zone,
  	"version_checked" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__tools_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_tools_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_tools_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"platforms_id" integer
  );
  
  CREATE TABLE "swaps_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar,
  	"type" varchar,
  	"where" varchar,
  	"line" varchar,
  	"catch" varchar
  );
  
  CREATE TABLE "swaps" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"paid" varchar,
  	"best" varchar,
  	"job" varchar,
  	"topic_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_swaps_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_swaps_v_version_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar,
  	"type" varchar,
  	"where" varchar,
  	"line" varchar,
  	"catch" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_swaps_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_paid" varchar,
  	"version_best" varchar,
  	"version_job" varchar,
  	"version_topic_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__swaps_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "comparisons_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"feature" varchar,
  	"free" varchar,
  	"paid" varchar
  );
  
  CREATE TABLE "comparisons" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"title" varchar,
  	"tool_id" integer,
  	"alternative_id" integer,
  	"paid_name" varchar,
  	"price" varchar,
  	"verdict" "enum_comparisons_verdict" DEFAULT 'Stay Free',
  	"price_note" varchar,
  	"short" varchar,
  	"benefits" varchar,
  	"advice" varchar,
  	"checked" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_comparisons_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_comparisons_v_version_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"feature" varchar,
  	"free" varchar,
  	"paid" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_comparisons_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_title" varchar,
  	"version_tool_id" integer,
  	"version_alternative_id" integer,
  	"version_paid_name" varchar,
  	"version_price" varchar,
  	"version_verdict" "enum__comparisons_v_version_verdict" DEFAULT 'Stay Free',
  	"version_price_note" varchar,
  	"version_short" varchar,
  	"version_benefits" varchar,
  	"version_advice" varchar,
  	"version_checked" timestamp(3) with time zone,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__comparisons_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "categories_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"name" varchar,
  	"line" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_categories_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "categories_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "_categories_v_version_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_categories_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_name" varchar,
  	"version_line" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__categories_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_categories_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "sets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"title" varchar,
  	"line" varchar,
  	"tip" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_sets_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "sets_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "_sets_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_title" varchar,
  	"version_line" varchar,
  	"version_tip" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__sets_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_sets_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "platforms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"name" varchar NOT NULL,
  	"line" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "deals" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"who" varchar,
  	"line" varchar,
  	"url" varchar,
  	"code" varchar,
  	"partner" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_deals_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_deals_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_who" varchar,
  	"version_line" varchar,
  	"version_url" varchar,
  	"version_code" varchar,
  	"version_partner" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__deals_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "prompts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"title" varchar,
  	"topic_id" integer,
  	"level" "enum_prompts_level" DEFAULT 'Easy',
  	"text" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_prompts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_prompts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_title" varchar,
  	"version_topic_id" integer,
  	"version_level" "enum__prompts_v_version_level" DEFAULT 'Easy',
  	"version_text" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__prompts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "articles_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"to" varchar
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"title" varchar,
  	"line" varchar,
  	"topic_id" integer,
  	"date" timestamp(3) with time zone,
  	"mins" numeric DEFAULT 3,
  	"body" jsonb,
  	"cover" varchar,
  	"picture_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "articles_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "_articles_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"to" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_title" varchar,
  	"version_line" varchar,
  	"version_topic_id" integer,
  	"version_date" timestamp(3) with time zone,
  	"version_mins" numeric DEFAULT 3,
  	"version_body" jsonb,
  	"version_cover" varchar,
  	"version_picture_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__articles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_articles_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "reels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"title" varchar,
  	"instagram" varchar,
  	"cover" "enum_reels_cover" DEFAULT 'wow',
  	"steps" varchar,
  	"prompt_id" integer,
  	"swap_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_reels_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "reels_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "_reels_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_title" varchar,
  	"version_instagram" varchar,
  	"version_cover" "enum__reels_v_version_cover" DEFAULT 'wow',
  	"version_steps" varchar,
  	"version_prompt_id" integer,
  	"version_swap_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__reels_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_reels_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer
  );
  
  CREATE TABLE "courses" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"type" "enum_courses_type" DEFAULT 'Course',
  	"by" varchar,
  	"url" varchar,
  	"line" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_courses_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_courses_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_type" "enum__courses_v_version_type" DEFAULT 'Course',
  	"version_by" varchar,
  	"version_url" varchar,
  	"version_line" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__courses_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "mcp_servers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"name" varchar,
  	"by" varchar,
  	"topic_id" integer,
  	"runs" "enum_mcp_servers_runs" DEFAULT 'Online',
  	"auth" "enum_mcp_servers_auth" DEFAULT 'Sign in',
  	"line" varchar,
  	"at" varchar,
  	"ask" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_mcp_servers_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_mcp_servers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_name" varchar,
  	"version_by" varchar,
  	"version_topic_id" integer,
  	"version_runs" "enum__mcp_servers_v_version_runs" DEFAULT 'Online',
  	"version_auth" "enum__mcp_servers_v_version_auth" DEFAULT 'Sign in',
  	"version_line" varchar,
  	"version_at" varchar,
  	"version_ask" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__mcp_servers_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "skills" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"name" varchar,
  	"topic_id" integer,
  	"repo" varchar,
  	"line" varchar,
  	"ask" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_skills_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_skills_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_name" varchar,
  	"version_topic_id" integer,
  	"version_repo" varchar,
  	"version_line" varchar,
  	"version_ask" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__skills_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "github" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"owner" varchar,
  	"repo" varchar,
  	"topic_id" integer,
  	"stars" numeric,
  	"line" varchar,
  	"best_for" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_github_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_github_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_owner" varchar,
  	"version_repo" varchar,
  	"version_topic_id" integer,
  	"version_stars" numeric,
  	"version_line" varchar,
  	"version_best_for" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__github_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "device_ai" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"url" varchar,
  	"device" varchar,
  	"cost" varchar,
  	"internet" varchar,
  	"beginner" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_device_ai_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_device_ai_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_url" varchar,
  	"version_device" varchar,
  	"version_cost" varchar,
  	"version_internet" varchar,
  	"version_beginner" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__device_ai_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "motion" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"line" varchar,
  	"class_name" varchar,
  	"letter" varchar,
  	"css" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_motion_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_motion_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_line" varchar,
  	"version_class_name" varchar,
  	"version_letter" varchar,
  	"version_css" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__motion_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "videos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"by" varchar,
  	"topic_id" integer,
  	"youtube" varchar,
  	"look" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_videos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_videos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_by" varchar,
  	"version_topic_id" integer,
  	"version_youtube" varchar,
  	"version_look" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__videos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "ideas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar,
  	"url" varchar,
  	"topic_id" integer,
  	"line" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_ideas_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_ideas_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_name" varchar,
  	"version_url" varchar,
  	"version_topic_id" integer,
  	"version_line" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__ideas_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "pages_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"points" varchar
  );
  
  CREATE TABLE "pages_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_note" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_badge" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_buttons_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"to" varchar,
  	"light" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mascot_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"to" varchar,
  	"light" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_mascot" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_countdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"before" varchar,
  	"after" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_swaps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"line" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_agents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"servers_text" varchar,
  	"skills_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_form_kind" DEFAULT 'Submit a tool',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sample_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"body" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"slug" varchar,
  	"title" varchar,
  	"line" varchar,
  	"mood" "enum_pages_mood" DEFAULT 'none',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"swaps_id" integer,
  	"articles_id" integer,
  	"mcp_servers_id" integer,
  	"skills_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"points" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_note" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_badge" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_buttons_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"to" varchar,
  	"light" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mascot_buttons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"to" varchar,
  	"light" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mascot" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_countdown" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"date" timestamp(3) with time zone,
  	"before" varchar,
  	"after" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_swaps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_articles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"line" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_agents" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"servers_text" varchar,
  	"skills_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_form_kind" DEFAULT 'Submit a tool',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sample_listing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"body" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_slug" varchar,
  	"version_title" varchar,
  	"version_line" varchar,
  	"version_mood" "enum__pages_v_version_mood" DEFAULT 'none',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"swaps_id" integer,
  	"articles_id" integer,
  	"mcp_servers_id" integer,
  	"skills_id" integer
  );
  
  CREATE TABLE "topics" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar NOT NULL,
  	"kind" "enum_topics_kind" NOT NULL,
  	"line" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"subject" varchar NOT NULL,
  	"kind" "enum_messages_kind" DEFAULT 'Submit a tool' NOT NULL,
  	"message" varchar,
  	"link" varchar,
  	"email" varchar,
  	"mine" boolean DEFAULT false,
  	"done" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tools_id" integer,
  	"swaps_id" integer,
  	"comparisons_id" integer,
  	"categories_id" integer,
  	"sets_id" integer,
  	"platforms_id" integer,
  	"deals_id" integer,
  	"prompts_id" integer,
  	"articles_id" integer,
  	"reels_id" integer,
  	"courses_id" integer,
  	"mcp_servers_id" integer,
  	"skills_id" integer,
  	"github_id" integer,
  	"device_ai_id" integer,
  	"motion_id" integer,
  	"videos_id" integer,
  	"ideas_id" integer,
  	"pages_id" integer,
  	"topics_id" integer,
  	"media_id" integer,
  	"messages_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "home_play" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"job" varchar NOT NULL
  );
  
  CREATE TABLE "home_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_home_sections_type" NOT NULL,
  	"show" boolean DEFAULT false,
  	"title" varchar NOT NULL,
  	"line" varchar,
  	"link_label" varchar,
  	"link_to" varchar
  );
  
  CREATE TABLE "home" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar NOT NULL,
  	"search_hint" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"swaps_id" integer,
  	"mcp_servers_id" integer,
  	"skills_id" integer
  );
  
  CREATE TABLE "navigation_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"to" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_phone" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"to" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_groups_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"to" varchar NOT NULL,
  	"line" varchar
  );
  
  CREATE TABLE "navigation_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"in_more" boolean DEFAULT false
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "start_here_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"line" varchar NOT NULL,
  	"tool_id" integer NOT NULL,
  	"prompt_id" integer
  );
  
  CREATE TABLE "start_here" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"done_title" varchar NOT NULL,
  	"done_line" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings_social" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"network" "enum_settings_social_network" NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"tagline" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"footer_line" varchar NOT NULL,
  	"fine_print" varchar NOT NULL,
  	"ask_url" varchar NOT NULL,
  	"ask_label" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "tools" ADD CONSTRAINT "tools_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tools_texts" ADD CONSTRAINT "tools_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tools_rels" ADD CONSTRAINT "tools_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tools_rels" ADD CONSTRAINT "tools_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tools_v" ADD CONSTRAINT "_tools_v_parent_id_tools_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tools_v" ADD CONSTRAINT "_tools_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_tools_v_texts" ADD CONSTRAINT "_tools_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tools_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tools_v_rels" ADD CONSTRAINT "_tools_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_tools_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tools_v_rels" ADD CONSTRAINT "_tools_v_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "swaps_options" ADD CONSTRAINT "swaps_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."swaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "swaps" ADD CONSTRAINT "swaps_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_swaps_v_version_options" ADD CONSTRAINT "_swaps_v_version_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_swaps_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_swaps_v" ADD CONSTRAINT "_swaps_v_parent_id_swaps_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."swaps"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_swaps_v" ADD CONSTRAINT "_swaps_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "comparisons_rows" ADD CONSTRAINT "comparisons_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."comparisons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "comparisons" ADD CONSTRAINT "comparisons_tool_id_tools_id_fk" FOREIGN KEY ("tool_id") REFERENCES "public"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "comparisons" ADD CONSTRAINT "comparisons_alternative_id_tools_id_fk" FOREIGN KEY ("alternative_id") REFERENCES "public"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_comparisons_v_version_rows" ADD CONSTRAINT "_comparisons_v_version_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_comparisons_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_comparisons_v" ADD CONSTRAINT "_comparisons_v_parent_id_comparisons_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."comparisons"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_comparisons_v" ADD CONSTRAINT "_comparisons_v_version_tool_id_tools_id_fk" FOREIGN KEY ("version_tool_id") REFERENCES "public"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_comparisons_v" ADD CONSTRAINT "_comparisons_v_version_alternative_id_tools_id_fk" FOREIGN KEY ("version_alternative_id") REFERENCES "public"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "categories_groups" ADD CONSTRAINT "categories_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_rels" ADD CONSTRAINT "categories_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_rels" ADD CONSTRAINT "categories_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_version_groups" ADD CONSTRAINT "_categories_v_version_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v" ADD CONSTRAINT "_categories_v_parent_id_categories_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_categories_v_rels" ADD CONSTRAINT "_categories_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_categories_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_categories_v_rels" ADD CONSTRAINT "_categories_v_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sets_rels" ADD CONSTRAINT "sets_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sets_rels" ADD CONSTRAINT "sets_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sets_v" ADD CONSTRAINT "_sets_v_parent_id_sets_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."sets"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_sets_v_rels" ADD CONSTRAINT "_sets_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_sets_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_sets_v_rels" ADD CONSTRAINT "_sets_v_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_deals_v" ADD CONSTRAINT "_deals_v_parent_id_deals_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."deals"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "prompts" ADD CONSTRAINT "prompts_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_prompts_v" ADD CONSTRAINT "_prompts_v_parent_id_prompts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."prompts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_prompts_v" ADD CONSTRAINT "_prompts_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_links" ADD CONSTRAINT "articles_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_picture_id_media_id_fk" FOREIGN KEY ("picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_rels" ADD CONSTRAINT "articles_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_version_links" ADD CONSTRAINT "_articles_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_picture_id_media_id_fk" FOREIGN KEY ("version_picture_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_rels" ADD CONSTRAINT "_articles_v_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reels" ADD CONSTRAINT "reels_prompt_id_prompts_id_fk" FOREIGN KEY ("prompt_id") REFERENCES "public"."prompts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reels" ADD CONSTRAINT "reels_swap_id_swaps_id_fk" FOREIGN KEY ("swap_id") REFERENCES "public"."swaps"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "reels_rels" ADD CONSTRAINT "reels_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."reels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "reels_rels" ADD CONSTRAINT "reels_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reels_v" ADD CONSTRAINT "_reels_v_parent_id_reels_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."reels"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reels_v" ADD CONSTRAINT "_reels_v_version_prompt_id_prompts_id_fk" FOREIGN KEY ("version_prompt_id") REFERENCES "public"."prompts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reels_v" ADD CONSTRAINT "_reels_v_version_swap_id_swaps_id_fk" FOREIGN KEY ("version_swap_id") REFERENCES "public"."swaps"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_reels_v_rels" ADD CONSTRAINT "_reels_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_reels_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_reels_v_rels" ADD CONSTRAINT "_reels_v_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_courses_v" ADD CONSTRAINT "_courses_v_parent_id_courses_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."courses"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "mcp_servers" ADD CONSTRAINT "mcp_servers_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_mcp_servers_v" ADD CONSTRAINT "_mcp_servers_v_parent_id_mcp_servers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."mcp_servers"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_mcp_servers_v" ADD CONSTRAINT "_mcp_servers_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "skills" ADD CONSTRAINT "skills_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skills_v" ADD CONSTRAINT "_skills_v_parent_id_skills_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."skills"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_skills_v" ADD CONSTRAINT "_skills_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "github" ADD CONSTRAINT "github_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_github_v" ADD CONSTRAINT "_github_v_parent_id_github_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."github"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_github_v" ADD CONSTRAINT "_github_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_device_ai_v" ADD CONSTRAINT "_device_ai_v_parent_id_device_ai_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."device_ai"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_motion_v" ADD CONSTRAINT "_motion_v_parent_id_motion_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."motion"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "videos" ADD CONSTRAINT "videos_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_videos_v" ADD CONSTRAINT "_videos_v_parent_id_videos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."videos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_videos_v" ADD CONSTRAINT "_videos_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "ideas" ADD CONSTRAINT "ideas_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ideas_v" ADD CONSTRAINT "_ideas_v_parent_id_ideas_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."ideas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_ideas_v" ADD CONSTRAINT "_ideas_v_version_topic_id_topics_id_fk" FOREIGN KEY ("version_topic_id") REFERENCES "public"."topics"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text" ADD CONSTRAINT "pages_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns_columns" ADD CONSTRAINT "pages_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns" ADD CONSTRAINT "pages_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_note" ADD CONSTRAINT "pages_blocks_note_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_badge" ADD CONSTRAINT "pages_blocks_badge_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_buttons_buttons" ADD CONSTRAINT "pages_blocks_buttons_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_buttons" ADD CONSTRAINT "pages_blocks_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mascot_buttons" ADD CONSTRAINT "pages_blocks_mascot_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_mascot"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mascot" ADD CONSTRAINT "pages_blocks_mascot_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_countdown" ADD CONSTRAINT "pages_blocks_countdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_swaps" ADD CONSTRAINT "pages_blocks_swaps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_articles" ADD CONSTRAINT "pages_blocks_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_agents" ADD CONSTRAINT "pages_blocks_agents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form" ADD CONSTRAINT "pages_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sample_listing" ADD CONSTRAINT "pages_blocks_sample_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_list" ADD CONSTRAINT "pages_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_swaps_fk" FOREIGN KEY ("swaps_id") REFERENCES "public"."swaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_mcp_servers_fk" FOREIGN KEY ("mcp_servers_id") REFERENCES "public"."mcp_servers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text" ADD CONSTRAINT "_pages_v_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns_columns" ADD CONSTRAINT "_pages_v_blocks_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns" ADD CONSTRAINT "_pages_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_note" ADD CONSTRAINT "_pages_v_blocks_note_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_badge" ADD CONSTRAINT "_pages_v_blocks_badge_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_buttons_buttons" ADD CONSTRAINT "_pages_v_blocks_buttons_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_buttons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_buttons" ADD CONSTRAINT "_pages_v_blocks_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mascot_buttons" ADD CONSTRAINT "_pages_v_blocks_mascot_buttons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_mascot"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mascot" ADD CONSTRAINT "_pages_v_blocks_mascot_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_countdown" ADD CONSTRAINT "_pages_v_blocks_countdown_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_swaps" ADD CONSTRAINT "_pages_v_blocks_swaps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_articles" ADD CONSTRAINT "_pages_v_blocks_articles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_agents" ADD CONSTRAINT "_pages_v_blocks_agents_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form" ADD CONSTRAINT "_pages_v_blocks_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sample_listing" ADD CONSTRAINT "_pages_v_blocks_sample_listing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_list" ADD CONSTRAINT "_pages_v_blocks_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_swaps_fk" FOREIGN KEY ("swaps_id") REFERENCES "public"."swaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_mcp_servers_fk" FOREIGN KEY ("mcp_servers_id") REFERENCES "public"."mcp_servers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tools_fk" FOREIGN KEY ("tools_id") REFERENCES "public"."tools"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_swaps_fk" FOREIGN KEY ("swaps_id") REFERENCES "public"."swaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_comparisons_fk" FOREIGN KEY ("comparisons_id") REFERENCES "public"."comparisons"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_sets_fk" FOREIGN KEY ("sets_id") REFERENCES "public"."sets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_platforms_fk" FOREIGN KEY ("platforms_id") REFERENCES "public"."platforms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_deals_fk" FOREIGN KEY ("deals_id") REFERENCES "public"."deals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_prompts_fk" FOREIGN KEY ("prompts_id") REFERENCES "public"."prompts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_reels_fk" FOREIGN KEY ("reels_id") REFERENCES "public"."reels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_courses_fk" FOREIGN KEY ("courses_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_mcp_servers_fk" FOREIGN KEY ("mcp_servers_id") REFERENCES "public"."mcp_servers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_github_fk" FOREIGN KEY ("github_id") REFERENCES "public"."github"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_device_ai_fk" FOREIGN KEY ("device_ai_id") REFERENCES "public"."device_ai"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_motion_fk" FOREIGN KEY ("motion_id") REFERENCES "public"."motion"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_videos_fk" FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_ideas_fk" FOREIGN KEY ("ideas_id") REFERENCES "public"."ideas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_topics_fk" FOREIGN KEY ("topics_id") REFERENCES "public"."topics"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_messages_fk" FOREIGN KEY ("messages_id") REFERENCES "public"."messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_play" ADD CONSTRAINT "home_play_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_sections" ADD CONSTRAINT "home_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_swaps_fk" FOREIGN KEY ("swaps_id") REFERENCES "public"."swaps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_mcp_servers_fk" FOREIGN KEY ("mcp_servers_id") REFERENCES "public"."mcp_servers"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_header" ADD CONSTRAINT "navigation_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_phone" ADD CONSTRAINT "navigation_phone_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_groups_links" ADD CONSTRAINT "navigation_groups_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_groups" ADD CONSTRAINT "navigation_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "start_here_steps" ADD CONSTRAINT "start_here_steps_tool_id_tools_id_fk" FOREIGN KEY ("tool_id") REFERENCES "public"."tools"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "start_here_steps" ADD CONSTRAINT "start_here_steps_prompt_id_prompts_id_fk" FOREIGN KEY ("prompt_id") REFERENCES "public"."prompts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "start_here_steps" ADD CONSTRAINT "start_here_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."start_here"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_social" ADD CONSTRAINT "settings_social_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "tools_slug_idx" ON "tools" USING btree ("slug");
  CREATE INDEX "tools_topic_idx" ON "tools" USING btree ("topic_id");
  CREATE INDEX "tools_updated_at_idx" ON "tools" USING btree ("updated_at");
  CREATE INDEX "tools_created_at_idx" ON "tools" USING btree ("created_at");
  CREATE INDEX "tools__status_idx" ON "tools" USING btree ("_status");
  CREATE INDEX "tools_texts_order_parent" ON "tools_texts" USING btree ("order","parent_id");
  CREATE INDEX "tools_rels_order_idx" ON "tools_rels" USING btree ("order");
  CREATE INDEX "tools_rels_parent_idx" ON "tools_rels" USING btree ("parent_id");
  CREATE INDEX "tools_rels_path_idx" ON "tools_rels" USING btree ("path");
  CREATE INDEX "tools_rels_platforms_id_idx" ON "tools_rels" USING btree ("platforms_id");
  CREATE INDEX "_tools_v_parent_idx" ON "_tools_v" USING btree ("parent_id");
  CREATE INDEX "_tools_v_version_version_slug_idx" ON "_tools_v" USING btree ("version_slug");
  CREATE INDEX "_tools_v_version_version_topic_idx" ON "_tools_v" USING btree ("version_topic_id");
  CREATE INDEX "_tools_v_version_version_updated_at_idx" ON "_tools_v" USING btree ("version_updated_at");
  CREATE INDEX "_tools_v_version_version_created_at_idx" ON "_tools_v" USING btree ("version_created_at");
  CREATE INDEX "_tools_v_version_version__status_idx" ON "_tools_v" USING btree ("version__status");
  CREATE INDEX "_tools_v_created_at_idx" ON "_tools_v" USING btree ("created_at");
  CREATE INDEX "_tools_v_updated_at_idx" ON "_tools_v" USING btree ("updated_at");
  CREATE INDEX "_tools_v_latest_idx" ON "_tools_v" USING btree ("latest");
  CREATE INDEX "_tools_v_texts_order_parent" ON "_tools_v_texts" USING btree ("order","parent_id");
  CREATE INDEX "_tools_v_rels_order_idx" ON "_tools_v_rels" USING btree ("order");
  CREATE INDEX "_tools_v_rels_parent_idx" ON "_tools_v_rels" USING btree ("parent_id");
  CREATE INDEX "_tools_v_rels_path_idx" ON "_tools_v_rels" USING btree ("path");
  CREATE INDEX "_tools_v_rels_platforms_id_idx" ON "_tools_v_rels" USING btree ("platforms_id");
  CREATE INDEX "swaps_options_order_idx" ON "swaps_options" USING btree ("_order");
  CREATE INDEX "swaps_options_parent_id_idx" ON "swaps_options" USING btree ("_parent_id");
  CREATE INDEX "swaps__order_idx" ON "swaps" USING btree ("_order");
  CREATE UNIQUE INDEX "swaps_slug_idx" ON "swaps" USING btree ("slug");
  CREATE INDEX "swaps_topic_idx" ON "swaps" USING btree ("topic_id");
  CREATE INDEX "swaps_updated_at_idx" ON "swaps" USING btree ("updated_at");
  CREATE INDEX "swaps_created_at_idx" ON "swaps" USING btree ("created_at");
  CREATE INDEX "swaps__status_idx" ON "swaps" USING btree ("_status");
  CREATE INDEX "_swaps_v_version_options_order_idx" ON "_swaps_v_version_options" USING btree ("_order");
  CREATE INDEX "_swaps_v_version_options_parent_id_idx" ON "_swaps_v_version_options" USING btree ("_parent_id");
  CREATE INDEX "_swaps_v_parent_idx" ON "_swaps_v" USING btree ("parent_id");
  CREATE INDEX "_swaps_v_version_version__order_idx" ON "_swaps_v" USING btree ("version__order");
  CREATE INDEX "_swaps_v_version_version_slug_idx" ON "_swaps_v" USING btree ("version_slug");
  CREATE INDEX "_swaps_v_version_version_topic_idx" ON "_swaps_v" USING btree ("version_topic_id");
  CREATE INDEX "_swaps_v_version_version_updated_at_idx" ON "_swaps_v" USING btree ("version_updated_at");
  CREATE INDEX "_swaps_v_version_version_created_at_idx" ON "_swaps_v" USING btree ("version_created_at");
  CREATE INDEX "_swaps_v_version_version__status_idx" ON "_swaps_v" USING btree ("version__status");
  CREATE INDEX "_swaps_v_created_at_idx" ON "_swaps_v" USING btree ("created_at");
  CREATE INDEX "_swaps_v_updated_at_idx" ON "_swaps_v" USING btree ("updated_at");
  CREATE INDEX "_swaps_v_latest_idx" ON "_swaps_v" USING btree ("latest");
  CREATE INDEX "comparisons_rows_order_idx" ON "comparisons_rows" USING btree ("_order");
  CREATE INDEX "comparisons_rows_parent_id_idx" ON "comparisons_rows" USING btree ("_parent_id");
  CREATE INDEX "comparisons__order_idx" ON "comparisons" USING btree ("_order");
  CREATE UNIQUE INDEX "comparisons_slug_idx" ON "comparisons" USING btree ("slug");
  CREATE INDEX "comparisons_tool_idx" ON "comparisons" USING btree ("tool_id");
  CREATE INDEX "comparisons_alternative_idx" ON "comparisons" USING btree ("alternative_id");
  CREATE INDEX "comparisons_updated_at_idx" ON "comparisons" USING btree ("updated_at");
  CREATE INDEX "comparisons_created_at_idx" ON "comparisons" USING btree ("created_at");
  CREATE INDEX "comparisons__status_idx" ON "comparisons" USING btree ("_status");
  CREATE INDEX "_comparisons_v_version_rows_order_idx" ON "_comparisons_v_version_rows" USING btree ("_order");
  CREATE INDEX "_comparisons_v_version_rows_parent_id_idx" ON "_comparisons_v_version_rows" USING btree ("_parent_id");
  CREATE INDEX "_comparisons_v_parent_idx" ON "_comparisons_v" USING btree ("parent_id");
  CREATE INDEX "_comparisons_v_version_version__order_idx" ON "_comparisons_v" USING btree ("version__order");
  CREATE INDEX "_comparisons_v_version_version_slug_idx" ON "_comparisons_v" USING btree ("version_slug");
  CREATE INDEX "_comparisons_v_version_version_tool_idx" ON "_comparisons_v" USING btree ("version_tool_id");
  CREATE INDEX "_comparisons_v_version_version_alternative_idx" ON "_comparisons_v" USING btree ("version_alternative_id");
  CREATE INDEX "_comparisons_v_version_version_updated_at_idx" ON "_comparisons_v" USING btree ("version_updated_at");
  CREATE INDEX "_comparisons_v_version_version_created_at_idx" ON "_comparisons_v" USING btree ("version_created_at");
  CREATE INDEX "_comparisons_v_version_version__status_idx" ON "_comparisons_v" USING btree ("version__status");
  CREATE INDEX "_comparisons_v_created_at_idx" ON "_comparisons_v" USING btree ("created_at");
  CREATE INDEX "_comparisons_v_updated_at_idx" ON "_comparisons_v" USING btree ("updated_at");
  CREATE INDEX "_comparisons_v_latest_idx" ON "_comparisons_v" USING btree ("latest");
  CREATE INDEX "categories_groups_order_idx" ON "categories_groups" USING btree ("_order");
  CREATE INDEX "categories_groups_parent_id_idx" ON "categories_groups" USING btree ("_parent_id");
  CREATE INDEX "categories__order_idx" ON "categories" USING btree ("_order");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "categories__status_idx" ON "categories" USING btree ("_status");
  CREATE INDEX "categories_rels_order_idx" ON "categories_rels" USING btree ("order");
  CREATE INDEX "categories_rels_parent_idx" ON "categories_rels" USING btree ("parent_id");
  CREATE INDEX "categories_rels_path_idx" ON "categories_rels" USING btree ("path");
  CREATE INDEX "categories_rels_tools_id_idx" ON "categories_rels" USING btree ("tools_id");
  CREATE INDEX "_categories_v_version_groups_order_idx" ON "_categories_v_version_groups" USING btree ("_order");
  CREATE INDEX "_categories_v_version_groups_parent_id_idx" ON "_categories_v_version_groups" USING btree ("_parent_id");
  CREATE INDEX "_categories_v_parent_idx" ON "_categories_v" USING btree ("parent_id");
  CREATE INDEX "_categories_v_version_version__order_idx" ON "_categories_v" USING btree ("version__order");
  CREATE INDEX "_categories_v_version_version_slug_idx" ON "_categories_v" USING btree ("version_slug");
  CREATE INDEX "_categories_v_version_version_updated_at_idx" ON "_categories_v" USING btree ("version_updated_at");
  CREATE INDEX "_categories_v_version_version_created_at_idx" ON "_categories_v" USING btree ("version_created_at");
  CREATE INDEX "_categories_v_version_version__status_idx" ON "_categories_v" USING btree ("version__status");
  CREATE INDEX "_categories_v_created_at_idx" ON "_categories_v" USING btree ("created_at");
  CREATE INDEX "_categories_v_updated_at_idx" ON "_categories_v" USING btree ("updated_at");
  CREATE INDEX "_categories_v_latest_idx" ON "_categories_v" USING btree ("latest");
  CREATE INDEX "_categories_v_rels_order_idx" ON "_categories_v_rels" USING btree ("order");
  CREATE INDEX "_categories_v_rels_parent_idx" ON "_categories_v_rels" USING btree ("parent_id");
  CREATE INDEX "_categories_v_rels_path_idx" ON "_categories_v_rels" USING btree ("path");
  CREATE INDEX "_categories_v_rels_tools_id_idx" ON "_categories_v_rels" USING btree ("tools_id");
  CREATE INDEX "sets__order_idx" ON "sets" USING btree ("_order");
  CREATE UNIQUE INDEX "sets_slug_idx" ON "sets" USING btree ("slug");
  CREATE INDEX "sets_updated_at_idx" ON "sets" USING btree ("updated_at");
  CREATE INDEX "sets_created_at_idx" ON "sets" USING btree ("created_at");
  CREATE INDEX "sets__status_idx" ON "sets" USING btree ("_status");
  CREATE INDEX "sets_rels_order_idx" ON "sets_rels" USING btree ("order");
  CREATE INDEX "sets_rels_parent_idx" ON "sets_rels" USING btree ("parent_id");
  CREATE INDEX "sets_rels_path_idx" ON "sets_rels" USING btree ("path");
  CREATE INDEX "sets_rels_tools_id_idx" ON "sets_rels" USING btree ("tools_id");
  CREATE INDEX "_sets_v_parent_idx" ON "_sets_v" USING btree ("parent_id");
  CREATE INDEX "_sets_v_version_version__order_idx" ON "_sets_v" USING btree ("version__order");
  CREATE INDEX "_sets_v_version_version_slug_idx" ON "_sets_v" USING btree ("version_slug");
  CREATE INDEX "_sets_v_version_version_updated_at_idx" ON "_sets_v" USING btree ("version_updated_at");
  CREATE INDEX "_sets_v_version_version_created_at_idx" ON "_sets_v" USING btree ("version_created_at");
  CREATE INDEX "_sets_v_version_version__status_idx" ON "_sets_v" USING btree ("version__status");
  CREATE INDEX "_sets_v_created_at_idx" ON "_sets_v" USING btree ("created_at");
  CREATE INDEX "_sets_v_updated_at_idx" ON "_sets_v" USING btree ("updated_at");
  CREATE INDEX "_sets_v_latest_idx" ON "_sets_v" USING btree ("latest");
  CREATE INDEX "_sets_v_rels_order_idx" ON "_sets_v_rels" USING btree ("order");
  CREATE INDEX "_sets_v_rels_parent_idx" ON "_sets_v_rels" USING btree ("parent_id");
  CREATE INDEX "_sets_v_rels_path_idx" ON "_sets_v_rels" USING btree ("path");
  CREATE INDEX "_sets_v_rels_tools_id_idx" ON "_sets_v_rels" USING btree ("tools_id");
  CREATE INDEX "platforms__order_idx" ON "platforms" USING btree ("_order");
  CREATE UNIQUE INDEX "platforms_slug_idx" ON "platforms" USING btree ("slug");
  CREATE INDEX "platforms_updated_at_idx" ON "platforms" USING btree ("updated_at");
  CREATE INDEX "platforms_created_at_idx" ON "platforms" USING btree ("created_at");
  CREATE INDEX "deals__order_idx" ON "deals" USING btree ("_order");
  CREATE INDEX "deals_updated_at_idx" ON "deals" USING btree ("updated_at");
  CREATE INDEX "deals_created_at_idx" ON "deals" USING btree ("created_at");
  CREATE INDEX "deals__status_idx" ON "deals" USING btree ("_status");
  CREATE INDEX "_deals_v_parent_idx" ON "_deals_v" USING btree ("parent_id");
  CREATE INDEX "_deals_v_version_version__order_idx" ON "_deals_v" USING btree ("version__order");
  CREATE INDEX "_deals_v_version_version_updated_at_idx" ON "_deals_v" USING btree ("version_updated_at");
  CREATE INDEX "_deals_v_version_version_created_at_idx" ON "_deals_v" USING btree ("version_created_at");
  CREATE INDEX "_deals_v_version_version__status_idx" ON "_deals_v" USING btree ("version__status");
  CREATE INDEX "_deals_v_created_at_idx" ON "_deals_v" USING btree ("created_at");
  CREATE INDEX "_deals_v_updated_at_idx" ON "_deals_v" USING btree ("updated_at");
  CREATE INDEX "_deals_v_latest_idx" ON "_deals_v" USING btree ("latest");
  CREATE INDEX "prompts__order_idx" ON "prompts" USING btree ("_order");
  CREATE UNIQUE INDEX "prompts_slug_idx" ON "prompts" USING btree ("slug");
  CREATE INDEX "prompts_topic_idx" ON "prompts" USING btree ("topic_id");
  CREATE INDEX "prompts_updated_at_idx" ON "prompts" USING btree ("updated_at");
  CREATE INDEX "prompts_created_at_idx" ON "prompts" USING btree ("created_at");
  CREATE INDEX "prompts__status_idx" ON "prompts" USING btree ("_status");
  CREATE INDEX "_prompts_v_parent_idx" ON "_prompts_v" USING btree ("parent_id");
  CREATE INDEX "_prompts_v_version_version__order_idx" ON "_prompts_v" USING btree ("version__order");
  CREATE INDEX "_prompts_v_version_version_slug_idx" ON "_prompts_v" USING btree ("version_slug");
  CREATE INDEX "_prompts_v_version_version_topic_idx" ON "_prompts_v" USING btree ("version_topic_id");
  CREATE INDEX "_prompts_v_version_version_updated_at_idx" ON "_prompts_v" USING btree ("version_updated_at");
  CREATE INDEX "_prompts_v_version_version_created_at_idx" ON "_prompts_v" USING btree ("version_created_at");
  CREATE INDEX "_prompts_v_version_version__status_idx" ON "_prompts_v" USING btree ("version__status");
  CREATE INDEX "_prompts_v_created_at_idx" ON "_prompts_v" USING btree ("created_at");
  CREATE INDEX "_prompts_v_updated_at_idx" ON "_prompts_v" USING btree ("updated_at");
  CREATE INDEX "_prompts_v_latest_idx" ON "_prompts_v" USING btree ("latest");
  CREATE INDEX "articles_links_order_idx" ON "articles_links" USING btree ("_order");
  CREATE INDEX "articles_links_parent_id_idx" ON "articles_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" USING btree ("slug");
  CREATE INDEX "articles_topic_idx" ON "articles" USING btree ("topic_id");
  CREATE INDEX "articles_picture_idx" ON "articles" USING btree ("picture_id");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE INDEX "articles_rels_order_idx" ON "articles_rels" USING btree ("order");
  CREATE INDEX "articles_rels_parent_idx" ON "articles_rels" USING btree ("parent_id");
  CREATE INDEX "articles_rels_path_idx" ON "articles_rels" USING btree ("path");
  CREATE INDEX "articles_rels_tools_id_idx" ON "articles_rels" USING btree ("tools_id");
  CREATE INDEX "_articles_v_version_links_order_idx" ON "_articles_v_version_links" USING btree ("_order");
  CREATE INDEX "_articles_v_version_links_parent_id_idx" ON "_articles_v_version_links" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_parent_idx" ON "_articles_v" USING btree ("parent_id");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v" USING btree ("version_slug");
  CREATE INDEX "_articles_v_version_version_topic_idx" ON "_articles_v" USING btree ("version_topic_id");
  CREATE INDEX "_articles_v_version_version_picture_idx" ON "_articles_v" USING btree ("version_picture_id");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "_articles_v_rels_order_idx" ON "_articles_v_rels" USING btree ("order");
  CREATE INDEX "_articles_v_rels_parent_idx" ON "_articles_v_rels" USING btree ("parent_id");
  CREATE INDEX "_articles_v_rels_path_idx" ON "_articles_v_rels" USING btree ("path");
  CREATE INDEX "_articles_v_rels_tools_id_idx" ON "_articles_v_rels" USING btree ("tools_id");
  CREATE INDEX "reels__order_idx" ON "reels" USING btree ("_order");
  CREATE UNIQUE INDEX "reels_slug_idx" ON "reels" USING btree ("slug");
  CREATE INDEX "reels_prompt_idx" ON "reels" USING btree ("prompt_id");
  CREATE INDEX "reels_swap_idx" ON "reels" USING btree ("swap_id");
  CREATE INDEX "reels_updated_at_idx" ON "reels" USING btree ("updated_at");
  CREATE INDEX "reels_created_at_idx" ON "reels" USING btree ("created_at");
  CREATE INDEX "reels__status_idx" ON "reels" USING btree ("_status");
  CREATE INDEX "reels_rels_order_idx" ON "reels_rels" USING btree ("order");
  CREATE INDEX "reels_rels_parent_idx" ON "reels_rels" USING btree ("parent_id");
  CREATE INDEX "reels_rels_path_idx" ON "reels_rels" USING btree ("path");
  CREATE INDEX "reels_rels_tools_id_idx" ON "reels_rels" USING btree ("tools_id");
  CREATE INDEX "_reels_v_parent_idx" ON "_reels_v" USING btree ("parent_id");
  CREATE INDEX "_reels_v_version_version__order_idx" ON "_reels_v" USING btree ("version__order");
  CREATE INDEX "_reels_v_version_version_slug_idx" ON "_reels_v" USING btree ("version_slug");
  CREATE INDEX "_reels_v_version_version_prompt_idx" ON "_reels_v" USING btree ("version_prompt_id");
  CREATE INDEX "_reels_v_version_version_swap_idx" ON "_reels_v" USING btree ("version_swap_id");
  CREATE INDEX "_reels_v_version_version_updated_at_idx" ON "_reels_v" USING btree ("version_updated_at");
  CREATE INDEX "_reels_v_version_version_created_at_idx" ON "_reels_v" USING btree ("version_created_at");
  CREATE INDEX "_reels_v_version_version__status_idx" ON "_reels_v" USING btree ("version__status");
  CREATE INDEX "_reels_v_created_at_idx" ON "_reels_v" USING btree ("created_at");
  CREATE INDEX "_reels_v_updated_at_idx" ON "_reels_v" USING btree ("updated_at");
  CREATE INDEX "_reels_v_latest_idx" ON "_reels_v" USING btree ("latest");
  CREATE INDEX "_reels_v_rels_order_idx" ON "_reels_v_rels" USING btree ("order");
  CREATE INDEX "_reels_v_rels_parent_idx" ON "_reels_v_rels" USING btree ("parent_id");
  CREATE INDEX "_reels_v_rels_path_idx" ON "_reels_v_rels" USING btree ("path");
  CREATE INDEX "_reels_v_rels_tools_id_idx" ON "_reels_v_rels" USING btree ("tools_id");
  CREATE INDEX "courses__order_idx" ON "courses" USING btree ("_order");
  CREATE INDEX "courses_updated_at_idx" ON "courses" USING btree ("updated_at");
  CREATE INDEX "courses_created_at_idx" ON "courses" USING btree ("created_at");
  CREATE INDEX "courses__status_idx" ON "courses" USING btree ("_status");
  CREATE INDEX "_courses_v_parent_idx" ON "_courses_v" USING btree ("parent_id");
  CREATE INDEX "_courses_v_version_version__order_idx" ON "_courses_v" USING btree ("version__order");
  CREATE INDEX "_courses_v_version_version_updated_at_idx" ON "_courses_v" USING btree ("version_updated_at");
  CREATE INDEX "_courses_v_version_version_created_at_idx" ON "_courses_v" USING btree ("version_created_at");
  CREATE INDEX "_courses_v_version_version__status_idx" ON "_courses_v" USING btree ("version__status");
  CREATE INDEX "_courses_v_created_at_idx" ON "_courses_v" USING btree ("created_at");
  CREATE INDEX "_courses_v_updated_at_idx" ON "_courses_v" USING btree ("updated_at");
  CREATE INDEX "_courses_v_latest_idx" ON "_courses_v" USING btree ("latest");
  CREATE INDEX "mcp_servers__order_idx" ON "mcp_servers" USING btree ("_order");
  CREATE UNIQUE INDEX "mcp_servers_slug_idx" ON "mcp_servers" USING btree ("slug");
  CREATE INDEX "mcp_servers_topic_idx" ON "mcp_servers" USING btree ("topic_id");
  CREATE INDEX "mcp_servers_updated_at_idx" ON "mcp_servers" USING btree ("updated_at");
  CREATE INDEX "mcp_servers_created_at_idx" ON "mcp_servers" USING btree ("created_at");
  CREATE INDEX "mcp_servers__status_idx" ON "mcp_servers" USING btree ("_status");
  CREATE INDEX "_mcp_servers_v_parent_idx" ON "_mcp_servers_v" USING btree ("parent_id");
  CREATE INDEX "_mcp_servers_v_version_version__order_idx" ON "_mcp_servers_v" USING btree ("version__order");
  CREATE INDEX "_mcp_servers_v_version_version_slug_idx" ON "_mcp_servers_v" USING btree ("version_slug");
  CREATE INDEX "_mcp_servers_v_version_version_topic_idx" ON "_mcp_servers_v" USING btree ("version_topic_id");
  CREATE INDEX "_mcp_servers_v_version_version_updated_at_idx" ON "_mcp_servers_v" USING btree ("version_updated_at");
  CREATE INDEX "_mcp_servers_v_version_version_created_at_idx" ON "_mcp_servers_v" USING btree ("version_created_at");
  CREATE INDEX "_mcp_servers_v_version_version__status_idx" ON "_mcp_servers_v" USING btree ("version__status");
  CREATE INDEX "_mcp_servers_v_created_at_idx" ON "_mcp_servers_v" USING btree ("created_at");
  CREATE INDEX "_mcp_servers_v_updated_at_idx" ON "_mcp_servers_v" USING btree ("updated_at");
  CREATE INDEX "_mcp_servers_v_latest_idx" ON "_mcp_servers_v" USING btree ("latest");
  CREATE INDEX "skills__order_idx" ON "skills" USING btree ("_order");
  CREATE UNIQUE INDEX "skills_slug_idx" ON "skills" USING btree ("slug");
  CREATE INDEX "skills_topic_idx" ON "skills" USING btree ("topic_id");
  CREATE INDEX "skills_updated_at_idx" ON "skills" USING btree ("updated_at");
  CREATE INDEX "skills_created_at_idx" ON "skills" USING btree ("created_at");
  CREATE INDEX "skills__status_idx" ON "skills" USING btree ("_status");
  CREATE INDEX "_skills_v_parent_idx" ON "_skills_v" USING btree ("parent_id");
  CREATE INDEX "_skills_v_version_version__order_idx" ON "_skills_v" USING btree ("version__order");
  CREATE INDEX "_skills_v_version_version_slug_idx" ON "_skills_v" USING btree ("version_slug");
  CREATE INDEX "_skills_v_version_version_topic_idx" ON "_skills_v" USING btree ("version_topic_id");
  CREATE INDEX "_skills_v_version_version_updated_at_idx" ON "_skills_v" USING btree ("version_updated_at");
  CREATE INDEX "_skills_v_version_version_created_at_idx" ON "_skills_v" USING btree ("version_created_at");
  CREATE INDEX "_skills_v_version_version__status_idx" ON "_skills_v" USING btree ("version__status");
  CREATE INDEX "_skills_v_created_at_idx" ON "_skills_v" USING btree ("created_at");
  CREATE INDEX "_skills_v_updated_at_idx" ON "_skills_v" USING btree ("updated_at");
  CREATE INDEX "_skills_v_latest_idx" ON "_skills_v" USING btree ("latest");
  CREATE INDEX "github__order_idx" ON "github" USING btree ("_order");
  CREATE INDEX "github_topic_idx" ON "github" USING btree ("topic_id");
  CREATE INDEX "github_updated_at_idx" ON "github" USING btree ("updated_at");
  CREATE INDEX "github_created_at_idx" ON "github" USING btree ("created_at");
  CREATE INDEX "github__status_idx" ON "github" USING btree ("_status");
  CREATE INDEX "_github_v_parent_idx" ON "_github_v" USING btree ("parent_id");
  CREATE INDEX "_github_v_version_version__order_idx" ON "_github_v" USING btree ("version__order");
  CREATE INDEX "_github_v_version_version_topic_idx" ON "_github_v" USING btree ("version_topic_id");
  CREATE INDEX "_github_v_version_version_updated_at_idx" ON "_github_v" USING btree ("version_updated_at");
  CREATE INDEX "_github_v_version_version_created_at_idx" ON "_github_v" USING btree ("version_created_at");
  CREATE INDEX "_github_v_version_version__status_idx" ON "_github_v" USING btree ("version__status");
  CREATE INDEX "_github_v_created_at_idx" ON "_github_v" USING btree ("created_at");
  CREATE INDEX "_github_v_updated_at_idx" ON "_github_v" USING btree ("updated_at");
  CREATE INDEX "_github_v_latest_idx" ON "_github_v" USING btree ("latest");
  CREATE INDEX "device_ai__order_idx" ON "device_ai" USING btree ("_order");
  CREATE INDEX "device_ai_updated_at_idx" ON "device_ai" USING btree ("updated_at");
  CREATE INDEX "device_ai_created_at_idx" ON "device_ai" USING btree ("created_at");
  CREATE INDEX "device_ai__status_idx" ON "device_ai" USING btree ("_status");
  CREATE INDEX "_device_ai_v_parent_idx" ON "_device_ai_v" USING btree ("parent_id");
  CREATE INDEX "_device_ai_v_version_version__order_idx" ON "_device_ai_v" USING btree ("version__order");
  CREATE INDEX "_device_ai_v_version_version_updated_at_idx" ON "_device_ai_v" USING btree ("version_updated_at");
  CREATE INDEX "_device_ai_v_version_version_created_at_idx" ON "_device_ai_v" USING btree ("version_created_at");
  CREATE INDEX "_device_ai_v_version_version__status_idx" ON "_device_ai_v" USING btree ("version__status");
  CREATE INDEX "_device_ai_v_created_at_idx" ON "_device_ai_v" USING btree ("created_at");
  CREATE INDEX "_device_ai_v_updated_at_idx" ON "_device_ai_v" USING btree ("updated_at");
  CREATE INDEX "_device_ai_v_latest_idx" ON "_device_ai_v" USING btree ("latest");
  CREATE INDEX "motion__order_idx" ON "motion" USING btree ("_order");
  CREATE INDEX "motion_updated_at_idx" ON "motion" USING btree ("updated_at");
  CREATE INDEX "motion_created_at_idx" ON "motion" USING btree ("created_at");
  CREATE INDEX "motion__status_idx" ON "motion" USING btree ("_status");
  CREATE INDEX "_motion_v_parent_idx" ON "_motion_v" USING btree ("parent_id");
  CREATE INDEX "_motion_v_version_version__order_idx" ON "_motion_v" USING btree ("version__order");
  CREATE INDEX "_motion_v_version_version_updated_at_idx" ON "_motion_v" USING btree ("version_updated_at");
  CREATE INDEX "_motion_v_version_version_created_at_idx" ON "_motion_v" USING btree ("version_created_at");
  CREATE INDEX "_motion_v_version_version__status_idx" ON "_motion_v" USING btree ("version__status");
  CREATE INDEX "_motion_v_created_at_idx" ON "_motion_v" USING btree ("created_at");
  CREATE INDEX "_motion_v_updated_at_idx" ON "_motion_v" USING btree ("updated_at");
  CREATE INDEX "_motion_v_latest_idx" ON "_motion_v" USING btree ("latest");
  CREATE INDEX "videos__order_idx" ON "videos" USING btree ("_order");
  CREATE INDEX "videos_topic_idx" ON "videos" USING btree ("topic_id");
  CREATE INDEX "videos_updated_at_idx" ON "videos" USING btree ("updated_at");
  CREATE INDEX "videos_created_at_idx" ON "videos" USING btree ("created_at");
  CREATE INDEX "videos__status_idx" ON "videos" USING btree ("_status");
  CREATE INDEX "_videos_v_parent_idx" ON "_videos_v" USING btree ("parent_id");
  CREATE INDEX "_videos_v_version_version__order_idx" ON "_videos_v" USING btree ("version__order");
  CREATE INDEX "_videos_v_version_version_topic_idx" ON "_videos_v" USING btree ("version_topic_id");
  CREATE INDEX "_videos_v_version_version_updated_at_idx" ON "_videos_v" USING btree ("version_updated_at");
  CREATE INDEX "_videos_v_version_version_created_at_idx" ON "_videos_v" USING btree ("version_created_at");
  CREATE INDEX "_videos_v_version_version__status_idx" ON "_videos_v" USING btree ("version__status");
  CREATE INDEX "_videos_v_created_at_idx" ON "_videos_v" USING btree ("created_at");
  CREATE INDEX "_videos_v_updated_at_idx" ON "_videos_v" USING btree ("updated_at");
  CREATE INDEX "_videos_v_latest_idx" ON "_videos_v" USING btree ("latest");
  CREATE INDEX "ideas__order_idx" ON "ideas" USING btree ("_order");
  CREATE INDEX "ideas_topic_idx" ON "ideas" USING btree ("topic_id");
  CREATE INDEX "ideas_updated_at_idx" ON "ideas" USING btree ("updated_at");
  CREATE INDEX "ideas_created_at_idx" ON "ideas" USING btree ("created_at");
  CREATE INDEX "ideas__status_idx" ON "ideas" USING btree ("_status");
  CREATE INDEX "_ideas_v_parent_idx" ON "_ideas_v" USING btree ("parent_id");
  CREATE INDEX "_ideas_v_version_version__order_idx" ON "_ideas_v" USING btree ("version__order");
  CREATE INDEX "_ideas_v_version_version_topic_idx" ON "_ideas_v" USING btree ("version_topic_id");
  CREATE INDEX "_ideas_v_version_version_updated_at_idx" ON "_ideas_v" USING btree ("version_updated_at");
  CREATE INDEX "_ideas_v_version_version_created_at_idx" ON "_ideas_v" USING btree ("version_created_at");
  CREATE INDEX "_ideas_v_version_version__status_idx" ON "_ideas_v" USING btree ("version__status");
  CREATE INDEX "_ideas_v_created_at_idx" ON "_ideas_v" USING btree ("created_at");
  CREATE INDEX "_ideas_v_updated_at_idx" ON "_ideas_v" USING btree ("updated_at");
  CREATE INDEX "_ideas_v_latest_idx" ON "_ideas_v" USING btree ("latest");
  CREATE INDEX "pages_blocks_text_order_idx" ON "pages_blocks_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_parent_id_idx" ON "pages_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_path_idx" ON "pages_blocks_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_columns_columns_order_idx" ON "pages_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_columns_parent_id_idx" ON "pages_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_order_idx" ON "pages_blocks_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_parent_id_idx" ON "pages_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_path_idx" ON "pages_blocks_columns" USING btree ("_path");
  CREATE INDEX "pages_blocks_note_order_idx" ON "pages_blocks_note" USING btree ("_order");
  CREATE INDEX "pages_blocks_note_parent_id_idx" ON "pages_blocks_note" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_note_path_idx" ON "pages_blocks_note" USING btree ("_path");
  CREATE INDEX "pages_blocks_badge_order_idx" ON "pages_blocks_badge" USING btree ("_order");
  CREATE INDEX "pages_blocks_badge_parent_id_idx" ON "pages_blocks_badge" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_badge_path_idx" ON "pages_blocks_badge" USING btree ("_path");
  CREATE INDEX "pages_blocks_buttons_buttons_order_idx" ON "pages_blocks_buttons_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_buttons_buttons_parent_id_idx" ON "pages_blocks_buttons_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_buttons_order_idx" ON "pages_blocks_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_buttons_parent_id_idx" ON "pages_blocks_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_buttons_path_idx" ON "pages_blocks_buttons" USING btree ("_path");
  CREATE INDEX "pages_blocks_mascot_buttons_order_idx" ON "pages_blocks_mascot_buttons" USING btree ("_order");
  CREATE INDEX "pages_blocks_mascot_buttons_parent_id_idx" ON "pages_blocks_mascot_buttons" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mascot_order_idx" ON "pages_blocks_mascot" USING btree ("_order");
  CREATE INDEX "pages_blocks_mascot_parent_id_idx" ON "pages_blocks_mascot" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mascot_path_idx" ON "pages_blocks_mascot" USING btree ("_path");
  CREATE INDEX "pages_blocks_countdown_order_idx" ON "pages_blocks_countdown" USING btree ("_order");
  CREATE INDEX "pages_blocks_countdown_parent_id_idx" ON "pages_blocks_countdown" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_countdown_path_idx" ON "pages_blocks_countdown" USING btree ("_path");
  CREATE INDEX "pages_blocks_swaps_order_idx" ON "pages_blocks_swaps" USING btree ("_order");
  CREATE INDEX "pages_blocks_swaps_parent_id_idx" ON "pages_blocks_swaps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_swaps_path_idx" ON "pages_blocks_swaps" USING btree ("_path");
  CREATE INDEX "pages_blocks_articles_order_idx" ON "pages_blocks_articles" USING btree ("_order");
  CREATE INDEX "pages_blocks_articles_parent_id_idx" ON "pages_blocks_articles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_articles_path_idx" ON "pages_blocks_articles" USING btree ("_path");
  CREATE INDEX "pages_blocks_agents_order_idx" ON "pages_blocks_agents" USING btree ("_order");
  CREATE INDEX "pages_blocks_agents_parent_id_idx" ON "pages_blocks_agents" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_agents_path_idx" ON "pages_blocks_agents" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_order_idx" ON "pages_blocks_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_parent_id_idx" ON "pages_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_path_idx" ON "pages_blocks_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_sample_listing_order_idx" ON "pages_blocks_sample_listing" USING btree ("_order");
  CREATE INDEX "pages_blocks_sample_listing_parent_id_idx" ON "pages_blocks_sample_listing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sample_listing_path_idx" ON "pages_blocks_sample_listing" USING btree ("_path");
  CREATE INDEX "pages_blocks_list_order_idx" ON "pages_blocks_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_list_parent_id_idx" ON "pages_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_list_path_idx" ON "pages_blocks_list" USING btree ("_path");
  CREATE INDEX "pages__order_idx" ON "pages" USING btree ("_order");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_swaps_id_idx" ON "pages_rels" USING btree ("swaps_id");
  CREATE INDEX "pages_rels_articles_id_idx" ON "pages_rels" USING btree ("articles_id");
  CREATE INDEX "pages_rels_mcp_servers_id_idx" ON "pages_rels" USING btree ("mcp_servers_id");
  CREATE INDEX "pages_rels_skills_id_idx" ON "pages_rels" USING btree ("skills_id");
  CREATE INDEX "_pages_v_blocks_text_order_idx" ON "_pages_v_blocks_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_parent_id_idx" ON "_pages_v_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_path_idx" ON "_pages_v_blocks_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_columns_columns_order_idx" ON "_pages_v_blocks_columns_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_columns_parent_id_idx" ON "_pages_v_blocks_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_order_idx" ON "_pages_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_parent_id_idx" ON "_pages_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_path_idx" ON "_pages_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_note_order_idx" ON "_pages_v_blocks_note" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_note_parent_id_idx" ON "_pages_v_blocks_note" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_note_path_idx" ON "_pages_v_blocks_note" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_badge_order_idx" ON "_pages_v_blocks_badge" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_badge_parent_id_idx" ON "_pages_v_blocks_badge" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_badge_path_idx" ON "_pages_v_blocks_badge" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_buttons_buttons_order_idx" ON "_pages_v_blocks_buttons_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_buttons_buttons_parent_id_idx" ON "_pages_v_blocks_buttons_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_buttons_order_idx" ON "_pages_v_blocks_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_buttons_parent_id_idx" ON "_pages_v_blocks_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_buttons_path_idx" ON "_pages_v_blocks_buttons" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_mascot_buttons_order_idx" ON "_pages_v_blocks_mascot_buttons" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mascot_buttons_parent_id_idx" ON "_pages_v_blocks_mascot_buttons" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mascot_order_idx" ON "_pages_v_blocks_mascot" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mascot_parent_id_idx" ON "_pages_v_blocks_mascot" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mascot_path_idx" ON "_pages_v_blocks_mascot" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_countdown_order_idx" ON "_pages_v_blocks_countdown" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_countdown_parent_id_idx" ON "_pages_v_blocks_countdown" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_countdown_path_idx" ON "_pages_v_blocks_countdown" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_swaps_order_idx" ON "_pages_v_blocks_swaps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_swaps_parent_id_idx" ON "_pages_v_blocks_swaps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_swaps_path_idx" ON "_pages_v_blocks_swaps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_articles_order_idx" ON "_pages_v_blocks_articles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_articles_parent_id_idx" ON "_pages_v_blocks_articles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_articles_path_idx" ON "_pages_v_blocks_articles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_agents_order_idx" ON "_pages_v_blocks_agents" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_agents_parent_id_idx" ON "_pages_v_blocks_agents" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_agents_path_idx" ON "_pages_v_blocks_agents" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_order_idx" ON "_pages_v_blocks_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_parent_id_idx" ON "_pages_v_blocks_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_path_idx" ON "_pages_v_blocks_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_sample_listing_order_idx" ON "_pages_v_blocks_sample_listing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sample_listing_parent_id_idx" ON "_pages_v_blocks_sample_listing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sample_listing_path_idx" ON "_pages_v_blocks_sample_listing" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_list_order_idx" ON "_pages_v_blocks_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_list_parent_id_idx" ON "_pages_v_blocks_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_list_path_idx" ON "_pages_v_blocks_list" USING btree ("_path");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version__order_idx" ON "_pages_v" USING btree ("version__order");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_swaps_id_idx" ON "_pages_v_rels" USING btree ("swaps_id");
  CREATE INDEX "_pages_v_rels_articles_id_idx" ON "_pages_v_rels" USING btree ("articles_id");
  CREATE INDEX "_pages_v_rels_mcp_servers_id_idx" ON "_pages_v_rels" USING btree ("mcp_servers_id");
  CREATE INDEX "_pages_v_rels_skills_id_idx" ON "_pages_v_rels" USING btree ("skills_id");
  CREATE INDEX "topics__order_idx" ON "topics" USING btree ("_order");
  CREATE INDEX "topics_updated_at_idx" ON "topics" USING btree ("updated_at");
  CREATE INDEX "topics_created_at_idx" ON "topics" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "messages_updated_at_idx" ON "messages" USING btree ("updated_at");
  CREATE INDEX "messages_created_at_idx" ON "messages" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_tools_id_idx" ON "payload_locked_documents_rels" USING btree ("tools_id");
  CREATE INDEX "payload_locked_documents_rels_swaps_id_idx" ON "payload_locked_documents_rels" USING btree ("swaps_id");
  CREATE INDEX "payload_locked_documents_rels_comparisons_id_idx" ON "payload_locked_documents_rels" USING btree ("comparisons_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_sets_id_idx" ON "payload_locked_documents_rels" USING btree ("sets_id");
  CREATE INDEX "payload_locked_documents_rels_platforms_id_idx" ON "payload_locked_documents_rels" USING btree ("platforms_id");
  CREATE INDEX "payload_locked_documents_rels_deals_id_idx" ON "payload_locked_documents_rels" USING btree ("deals_id");
  CREATE INDEX "payload_locked_documents_rels_prompts_id_idx" ON "payload_locked_documents_rels" USING btree ("prompts_id");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_reels_id_idx" ON "payload_locked_documents_rels" USING btree ("reels_id");
  CREATE INDEX "payload_locked_documents_rels_courses_id_idx" ON "payload_locked_documents_rels" USING btree ("courses_id");
  CREATE INDEX "payload_locked_documents_rels_mcp_servers_id_idx" ON "payload_locked_documents_rels" USING btree ("mcp_servers_id");
  CREATE INDEX "payload_locked_documents_rels_skills_id_idx" ON "payload_locked_documents_rels" USING btree ("skills_id");
  CREATE INDEX "payload_locked_documents_rels_github_id_idx" ON "payload_locked_documents_rels" USING btree ("github_id");
  CREATE INDEX "payload_locked_documents_rels_device_ai_id_idx" ON "payload_locked_documents_rels" USING btree ("device_ai_id");
  CREATE INDEX "payload_locked_documents_rels_motion_id_idx" ON "payload_locked_documents_rels" USING btree ("motion_id");
  CREATE INDEX "payload_locked_documents_rels_videos_id_idx" ON "payload_locked_documents_rels" USING btree ("videos_id");
  CREATE INDEX "payload_locked_documents_rels_ideas_id_idx" ON "payload_locked_documents_rels" USING btree ("ideas_id");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_topics_id_idx" ON "payload_locked_documents_rels" USING btree ("topics_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_messages_id_idx" ON "payload_locked_documents_rels" USING btree ("messages_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "home_play_order_idx" ON "home_play" USING btree ("_order");
  CREATE INDEX "home_play_parent_id_idx" ON "home_play" USING btree ("_parent_id");
  CREATE INDEX "home_sections_order_idx" ON "home_sections" USING btree ("_order");
  CREATE INDEX "home_sections_parent_id_idx" ON "home_sections" USING btree ("_parent_id");
  CREATE INDEX "home_rels_order_idx" ON "home_rels" USING btree ("order");
  CREATE INDEX "home_rels_parent_idx" ON "home_rels" USING btree ("parent_id");
  CREATE INDEX "home_rels_path_idx" ON "home_rels" USING btree ("path");
  CREATE INDEX "home_rels_swaps_id_idx" ON "home_rels" USING btree ("swaps_id");
  CREATE INDEX "home_rels_mcp_servers_id_idx" ON "home_rels" USING btree ("mcp_servers_id");
  CREATE INDEX "home_rels_skills_id_idx" ON "home_rels" USING btree ("skills_id");
  CREATE INDEX "navigation_header_order_idx" ON "navigation_header" USING btree ("_order");
  CREATE INDEX "navigation_header_parent_id_idx" ON "navigation_header" USING btree ("_parent_id");
  CREATE INDEX "navigation_phone_order_idx" ON "navigation_phone" USING btree ("_order");
  CREATE INDEX "navigation_phone_parent_id_idx" ON "navigation_phone" USING btree ("_parent_id");
  CREATE INDEX "navigation_groups_links_order_idx" ON "navigation_groups_links" USING btree ("_order");
  CREATE INDEX "navigation_groups_links_parent_id_idx" ON "navigation_groups_links" USING btree ("_parent_id");
  CREATE INDEX "navigation_groups_order_idx" ON "navigation_groups" USING btree ("_order");
  CREATE INDEX "navigation_groups_parent_id_idx" ON "navigation_groups" USING btree ("_parent_id");
  CREATE INDEX "start_here_steps_order_idx" ON "start_here_steps" USING btree ("_order");
  CREATE INDEX "start_here_steps_parent_id_idx" ON "start_here_steps" USING btree ("_parent_id");
  CREATE INDEX "start_here_steps_tool_idx" ON "start_here_steps" USING btree ("tool_id");
  CREATE INDEX "start_here_steps_prompt_idx" ON "start_here_steps" USING btree ("prompt_id");
  CREATE INDEX "settings_social_order_idx" ON "settings_social" USING btree ("_order");
  CREATE INDEX "settings_social_parent_id_idx" ON "settings_social" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "tools" CASCADE;
  DROP TABLE "tools_texts" CASCADE;
  DROP TABLE "tools_rels" CASCADE;
  DROP TABLE "_tools_v" CASCADE;
  DROP TABLE "_tools_v_texts" CASCADE;
  DROP TABLE "_tools_v_rels" CASCADE;
  DROP TABLE "swaps_options" CASCADE;
  DROP TABLE "swaps" CASCADE;
  DROP TABLE "_swaps_v_version_options" CASCADE;
  DROP TABLE "_swaps_v" CASCADE;
  DROP TABLE "comparisons_rows" CASCADE;
  DROP TABLE "comparisons" CASCADE;
  DROP TABLE "_comparisons_v_version_rows" CASCADE;
  DROP TABLE "_comparisons_v" CASCADE;
  DROP TABLE "categories_groups" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_rels" CASCADE;
  DROP TABLE "_categories_v_version_groups" CASCADE;
  DROP TABLE "_categories_v" CASCADE;
  DROP TABLE "_categories_v_rels" CASCADE;
  DROP TABLE "sets" CASCADE;
  DROP TABLE "sets_rels" CASCADE;
  DROP TABLE "_sets_v" CASCADE;
  DROP TABLE "_sets_v_rels" CASCADE;
  DROP TABLE "platforms" CASCADE;
  DROP TABLE "deals" CASCADE;
  DROP TABLE "_deals_v" CASCADE;
  DROP TABLE "prompts" CASCADE;
  DROP TABLE "_prompts_v" CASCADE;
  DROP TABLE "articles_links" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "articles_rels" CASCADE;
  DROP TABLE "_articles_v_version_links" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "_articles_v_rels" CASCADE;
  DROP TABLE "reels" CASCADE;
  DROP TABLE "reels_rels" CASCADE;
  DROP TABLE "_reels_v" CASCADE;
  DROP TABLE "_reels_v_rels" CASCADE;
  DROP TABLE "courses" CASCADE;
  DROP TABLE "_courses_v" CASCADE;
  DROP TABLE "mcp_servers" CASCADE;
  DROP TABLE "_mcp_servers_v" CASCADE;
  DROP TABLE "skills" CASCADE;
  DROP TABLE "_skills_v" CASCADE;
  DROP TABLE "github" CASCADE;
  DROP TABLE "_github_v" CASCADE;
  DROP TABLE "device_ai" CASCADE;
  DROP TABLE "_device_ai_v" CASCADE;
  DROP TABLE "motion" CASCADE;
  DROP TABLE "_motion_v" CASCADE;
  DROP TABLE "videos" CASCADE;
  DROP TABLE "_videos_v" CASCADE;
  DROP TABLE "ideas" CASCADE;
  DROP TABLE "_ideas_v" CASCADE;
  DROP TABLE "pages_blocks_text" CASCADE;
  DROP TABLE "pages_blocks_columns_columns" CASCADE;
  DROP TABLE "pages_blocks_columns" CASCADE;
  DROP TABLE "pages_blocks_note" CASCADE;
  DROP TABLE "pages_blocks_badge" CASCADE;
  DROP TABLE "pages_blocks_buttons_buttons" CASCADE;
  DROP TABLE "pages_blocks_buttons" CASCADE;
  DROP TABLE "pages_blocks_mascot_buttons" CASCADE;
  DROP TABLE "pages_blocks_mascot" CASCADE;
  DROP TABLE "pages_blocks_countdown" CASCADE;
  DROP TABLE "pages_blocks_swaps" CASCADE;
  DROP TABLE "pages_blocks_articles" CASCADE;
  DROP TABLE "pages_blocks_agents" CASCADE;
  DROP TABLE "pages_blocks_form" CASCADE;
  DROP TABLE "pages_blocks_sample_listing" CASCADE;
  DROP TABLE "pages_blocks_list" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_text" CASCADE;
  DROP TABLE "_pages_v_blocks_columns_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_note" CASCADE;
  DROP TABLE "_pages_v_blocks_badge" CASCADE;
  DROP TABLE "_pages_v_blocks_buttons_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_mascot_buttons" CASCADE;
  DROP TABLE "_pages_v_blocks_mascot" CASCADE;
  DROP TABLE "_pages_v_blocks_countdown" CASCADE;
  DROP TABLE "_pages_v_blocks_swaps" CASCADE;
  DROP TABLE "_pages_v_blocks_articles" CASCADE;
  DROP TABLE "_pages_v_blocks_agents" CASCADE;
  DROP TABLE "_pages_v_blocks_form" CASCADE;
  DROP TABLE "_pages_v_blocks_sample_listing" CASCADE;
  DROP TABLE "_pages_v_blocks_list" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "topics" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "messages" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "home_play" CASCADE;
  DROP TABLE "home_sections" CASCADE;
  DROP TABLE "home" CASCADE;
  DROP TABLE "home_rels" CASCADE;
  DROP TABLE "navigation_header" CASCADE;
  DROP TABLE "navigation_phone" CASCADE;
  DROP TABLE "navigation_groups_links" CASCADE;
  DROP TABLE "navigation_groups" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "start_here_steps" CASCADE;
  DROP TABLE "start_here" CASCADE;
  DROP TABLE "settings_social" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TYPE "public"."enum_tools_price";
  DROP TYPE "public"."enum_tools_level";
  DROP TYPE "public"."enum_tools_status";
  DROP TYPE "public"."enum__tools_v_version_price";
  DROP TYPE "public"."enum__tools_v_version_level";
  DROP TYPE "public"."enum__tools_v_version_status";
  DROP TYPE "public"."enum_swaps_status";
  DROP TYPE "public"."enum__swaps_v_version_status";
  DROP TYPE "public"."enum_comparisons_verdict";
  DROP TYPE "public"."enum_comparisons_status";
  DROP TYPE "public"."enum__comparisons_v_version_verdict";
  DROP TYPE "public"."enum__comparisons_v_version_status";
  DROP TYPE "public"."enum_categories_status";
  DROP TYPE "public"."enum__categories_v_version_status";
  DROP TYPE "public"."enum_sets_status";
  DROP TYPE "public"."enum__sets_v_version_status";
  DROP TYPE "public"."enum_deals_status";
  DROP TYPE "public"."enum__deals_v_version_status";
  DROP TYPE "public"."enum_prompts_level";
  DROP TYPE "public"."enum_prompts_status";
  DROP TYPE "public"."enum__prompts_v_version_level";
  DROP TYPE "public"."enum__prompts_v_version_status";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum_reels_cover";
  DROP TYPE "public"."enum_reels_status";
  DROP TYPE "public"."enum__reels_v_version_cover";
  DROP TYPE "public"."enum__reels_v_version_status";
  DROP TYPE "public"."enum_courses_type";
  DROP TYPE "public"."enum_courses_status";
  DROP TYPE "public"."enum__courses_v_version_type";
  DROP TYPE "public"."enum__courses_v_version_status";
  DROP TYPE "public"."enum_mcp_servers_runs";
  DROP TYPE "public"."enum_mcp_servers_auth";
  DROP TYPE "public"."enum_mcp_servers_status";
  DROP TYPE "public"."enum__mcp_servers_v_version_runs";
  DROP TYPE "public"."enum__mcp_servers_v_version_auth";
  DROP TYPE "public"."enum__mcp_servers_v_version_status";
  DROP TYPE "public"."enum_skills_status";
  DROP TYPE "public"."enum__skills_v_version_status";
  DROP TYPE "public"."enum_github_status";
  DROP TYPE "public"."enum__github_v_version_status";
  DROP TYPE "public"."enum_device_ai_status";
  DROP TYPE "public"."enum__device_ai_v_version_status";
  DROP TYPE "public"."enum_motion_status";
  DROP TYPE "public"."enum__motion_v_version_status";
  DROP TYPE "public"."enum_videos_status";
  DROP TYPE "public"."enum__videos_v_version_status";
  DROP TYPE "public"."enum_ideas_status";
  DROP TYPE "public"."enum__ideas_v_version_status";
  DROP TYPE "public"."enum_pages_blocks_form_kind";
  DROP TYPE "public"."enum_pages_mood";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_form_kind";
  DROP TYPE "public"."enum__pages_v_version_mood";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_topics_kind";
  DROP TYPE "public"."enum_messages_kind";
  DROP TYPE "public"."enum_home_sections_type";
  DROP TYPE "public"."enum_settings_social_network";`)
}
