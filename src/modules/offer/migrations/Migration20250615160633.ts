import { Migration } from '@mikro-orm/migrations';

export class Migration20250615160633 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "offer" ("id" text not null, "title" text not null, "price" text not null, "image" text not null, "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "offer_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_offer_deleted_at" ON "offer" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "offer" cascade;`);
  }

}
