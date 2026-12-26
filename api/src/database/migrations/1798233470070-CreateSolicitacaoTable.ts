import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSolicitacaoTable1798233470070 implements MigrationInterface {
  name = 'CreateSolicitacaoTable1798233470070';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Cria a sequência numérica
    await queryRunner.query(`
      CREATE SEQUENCE "solicitacoes_numero_seq"
      START WITH 1
      INCREMENT BY 1;
    `);
    await queryRunner.query(
      `CREATE TYPE "public"."solicitacoes_status_enum" AS ENUM('SOLICITADA', 'EM_ANALISE', 'APROVADA', 'CONTRATADA', 'PENDENTE_DOCUMENTO', 'REPROVADA', 'CANCELADA')`,
    );

    // Cria a tabela
    await queryRunner.query(`
      CREATE TABLE "solicitacoes" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "numero" integer NOT NULL DEFAULT nextval('solicitacoes_numero_seq'),
        "valor" double precision NOT NULL,
        "prazo" integer NOT NULL,
        "finalidade" character varying(255) NOT NULL,
        "renda" double precision NOT NULL,
        "status" "public"."solicitacoes_status_enum" NOT NULL DEFAULT 'SOLICITADA',
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "modalidadeId" uuid NOT NULL,
        "userId" uuid NOT NULL,
        CONSTRAINT "PK_795aaa33114295368cac771de45"
          PRIMARY KEY ("id"),
        CONSTRAINT "UQ_78786e274f5b390c27606294440"
          UNIQUE ("numero")
      );
    `);

    // Vincula a sequência à coluna numero
    await queryRunner.query(`
      ALTER SEQUENCE "solicitacoes_numero_seq"
      OWNED BY "solicitacoes"."numero";
    `);

    // Foreign key da modalidade
    await queryRunner.query(`
      ALTER TABLE "solicitacoes"
      ADD CONSTRAINT "FK_0bb5001264803a182f9a9b01295"
      FOREIGN KEY ("modalidadeId")
      REFERENCES "modalidades"("id")
      ON DELETE RESTRICT
      ON UPDATE NO ACTION;
    `);

    // Foreign key do usuário
    await queryRunner.query(`
      ALTER TABLE "solicitacoes"
      ADD CONSTRAINT "FK_65937b5d0a6727dd53148e27ee4"
      FOREIGN KEY ("userId")
      REFERENCES "users"("id")
      ON DELETE RESTRICT
      ON UPDATE NO ACTION;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "solicitacoes"`);
    await queryRunner.query(`DROP TYPE "public"."solicitacoes_status_enum"`);
  }
}
