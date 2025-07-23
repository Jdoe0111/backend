import { Migration } from '@mikro-orm/migrations';

export class Migration20250709165501 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "product_translation" ("id" text not null, "locale" text not null, "name" text not null, "description" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "product_translation_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_product_translation_deleted_at" ON "product_translation" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "product_translation" cascade;`);
  }

}
