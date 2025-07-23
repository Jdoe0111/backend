import { Migration } from '@mikro-orm/migrations';

export class Migration20250622145206 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "socials" alter column "icon" type text using ("icon"::text);`);
    this.addSql(`alter table if exists "socials" alter column "icon" set default '';`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "socials" alter column "icon" drop default;`);
    this.addSql(`alter table if exists "socials" alter column "icon" type text using ("icon"::text);`);
  }

}
