import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateComentarioTable1798240786286 implements MigrationInterface {
  name = 'CreateComentarioTable1798240786286';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "comentarios" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "texto" character varying(255) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "solicitacaoId" uuid NOT NULL, "userId" uuid NOT NULL, CONSTRAINT "PK_b60b1468bb275db8d5e875c4a78" PRIMARY KEY ("id"))`,
    );
    /* await queryRunner.query(
      `ALTER TABLE "solicitacoes" ALTER COLUMN "numero" DROP DEFAULT`,
    );
    await queryRunner.query(`DROP SEQUENCE "solicitacoes_numero_seq"`);
    await queryRunner.query(
      `ALTER TABLE "solicitacoes" ALTER COLUMN "numero" SET DEFAULT nextval('solicitacoes_numero_seq')`,
    ); */
    await queryRunner.query(
      `ALTER TABLE "comentarios" ADD CONSTRAINT "FK_d900f0f1a871a003c8c6e7842a3" FOREIGN KEY ("solicitacaoId") REFERENCES "solicitacoes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "comentarios" ADD CONSTRAINT "FK_050abf3cec9d7ca404fb746e186" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    /* await queryRunner.query(
      `ALTER TABLE "comentarios" DROP CONSTRAINT "FK_050abf3cec9d7ca404fb746e186"`,
    );
    await queryRunner.query(
      `ALTER TABLE "comentarios" DROP CONSTRAINT "FK_d900f0f1a871a003c8c6e7842a3"`,
    );
    await queryRunner.query(
      `ALTER TABLE "solicitacoes" ALTER COLUMN "numero" DROP DEFAULT`,
    );
    await queryRunner.query(
      `CREATE SEQUENCE IF NOT EXISTS "solicitacoes_numero_seq" OWNED BY "solicitacoes"."numero"`,
    );
    await queryRunner.query(
      `ALTER TABLE "solicitacoes" ALTER COLUMN "numero" SET DEFAULT nextval('"solicitacoes_numero_seq"')`,
    ); */
    await queryRunner.query(`DROP TABLE "comentarios"`);
  }
}
