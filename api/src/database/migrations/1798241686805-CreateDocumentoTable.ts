import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateDocumentoTable1798241686805 implements MigrationInterface {
  name = 'CreateDocumentoTableo1798241686805';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "documentos" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nome_original" character varying(255) NOT NULL, "nome_arquivo" character varying(255) NOT NULL, "caminho" character varying(500) NOT NULL, "mime_type" character varying(100) NOT NULL, "tamanho" bigint NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "solicitacaoId" uuid NOT NULL, "userId" uuid NOT NULL, CONSTRAINT "PK_30b7ee230a352e7582842d1dc02" PRIMARY KEY ("id"))`,
    );
    /* await queryRunner.query(
      `ALTER TABLE "solicitacoes" ALTER COLUMN "numero" DROP DEFAULT`,
    );
    await queryRunner.query(`DROP SEQUENCE "solicitacoes_numero_seq"`);
    await queryRunner.query(
      `ALTER TABLE "solicitacoes" ALTER COLUMN "numero" SET DEFAULT nextval('solicitacoes_numero_seq')`,
    ); */
    await queryRunner.query(
      `ALTER TABLE "documentos" ADD CONSTRAINT "FK_f46a6679d68752e8b4c868a5b81" FOREIGN KEY ("solicitacaoId") REFERENCES "solicitacoes"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
    await queryRunner.query(
      `ALTER TABLE "documentos" ADD CONSTRAINT "FK_78d216ca8423b4066a3a45cdc73" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    /* await queryRunner.query(
      `ALTER TABLE "documentos" DROP CONSTRAINT "FK_78d216ca8423b4066a3a45cdc73"`,
    );
    await queryRunner.query(
      `ALTER TABLE "documentos" DROP CONSTRAINT "FK_f46a6679d68752e8b4c868a5b81"`,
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
    await queryRunner.query(`DROP TABLE "documentos"`);
  }
}
