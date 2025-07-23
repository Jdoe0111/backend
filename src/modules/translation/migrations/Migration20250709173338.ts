import { Migration } from '@mikro-orm/migrations';

export class Migration20250709173338 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "product_translation" add column if not exists "subtitle" text not null;`);
    this.addSql(`alter table if exists "product_translation" rename column "name" to "title";`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "product_translation" drop column if exists "subtitle";`);

    this.addSql(`alter table if exists "product_translation" rename column "title" to "name";`);
  }

}
