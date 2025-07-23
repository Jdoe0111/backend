import { Migration } from '@mikro-orm/migrations';

export class Migration20250702135235 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "review" add column if not exists "full_name" text not null, add column if not exists "email" text not null, add column if not exists "approved" boolean not null default false;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "review" drop column if exists "full_name", drop column if exists "email", drop column if exists "approved";`);
  }

}
