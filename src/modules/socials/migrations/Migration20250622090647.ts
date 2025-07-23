import { Migration } from '@mikro-orm/migrations';

export class Migration20250622090647 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "socials" add column if not exists "icon" text not null;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "socials" drop column if exists "icon";`);
  }

}
