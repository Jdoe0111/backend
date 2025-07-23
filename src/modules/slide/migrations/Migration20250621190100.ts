import { Migration } from '@mikro-orm/migrations';

export class Migration20250621190100 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "slide" rename column "subtitle" to "description";`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "slide" rename column "description" to "subtitle";`);
  }

}
