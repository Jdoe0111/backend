import { Migration } from '@mikro-orm/migrations';

export class Migration20250709174013 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "product_translation" alter column "subtitle" type text using ("subtitle"::text);`);
    this.addSql(`alter table if exists "product_translation" alter column "subtitle" drop not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "product_translation" alter column "subtitle" type text using ("subtitle"::text);`);
    this.addSql(`alter table if exists "product_translation" alter column "subtitle" set not null;`);
  }

}
