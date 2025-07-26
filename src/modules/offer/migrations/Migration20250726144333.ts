import { Migration } from '@mikro-orm/migrations';

export class Migration20250726144333 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "offer" add column if not exists "title_ar" text null, add column if not exists "title_en" text null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "offer" drop column if exists "title_ar", drop column if exists "title_en";`);
  }

}
