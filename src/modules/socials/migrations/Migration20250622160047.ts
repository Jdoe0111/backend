import { Migration } from '@mikro-orm/migrations';

export class Migration20250622160047 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "socials" rename column "link" to "url";`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "socials" rename column "url" to "link";`);
  }

}
