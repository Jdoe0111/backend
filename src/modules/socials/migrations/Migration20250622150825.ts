import { Migration } from '@mikro-orm/migrations';

export class Migration20250622150825 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "socials" add column if not exists "link" text not null default '';`);
    this.addSql(`alter table if exists "socials" alter column "value" type text using ("value"::text);`);
    this.addSql(`alter table if exists "socials" alter column "value" set default '';`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "socials" drop column if exists "link";`);

    this.addSql(`alter table if exists "socials" alter column "value" drop default;`);
    this.addSql(`alter table if exists "socials" alter column "value" type text using ("value"::text);`);
  }

}
