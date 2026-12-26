import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateModalidadeTable1798233470070 implements MigrationInterface {
  name = 'CreateModalidadeTable1798233470070';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "modalidades" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "descricao" character varying(150) NOT NULL, "taxa" numeric(5,2) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_14026641df7d0c8ccdaa14058ab" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "modalidades"`);
  }
}
