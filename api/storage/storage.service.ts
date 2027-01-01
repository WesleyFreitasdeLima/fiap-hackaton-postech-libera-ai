import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { mkdir, writeFile, unlink } from 'fs/promises';
import { join, extname } from 'path';
import { randomUUID } from 'crypto';

@Injectable()
export class StorageService {
  private readonly storagePath = join(process.cwd(), 'storage');

  async save(
    file: Express.Multer.File,
    diretorio: string,
  ): Promise<{
    nomeArquivo: string;
    caminho: string;
  }> {
    const nomeArquivo = `${randomUUID()}${extname(file.originalname).toLowerCase()}`;

    const diretorioCompleto = join(this.storagePath, diretorio);

    try {
      await mkdir(diretorioCompleto, { recursive: true });

      const caminhoCompleto = join(diretorioCompleto, nomeArquivo);

      await writeFile(caminhoCompleto, file.buffer);

      return {
        nomeArquivo,
        caminho: join(diretorio, nomeArquivo),
      };
    } catch {
      throw new InternalServerErrorException(
        'Não foi possível armazenar o documento',
      );
    }
  }

  async delete(caminho: string): Promise<void> {
    const caminhoCompleto = join(this.storagePath, caminho);

    try {
      await unlink(caminhoCompleto);
    } catch {
      throw new InternalServerErrorException(
        'Não foi possível excluir o documento',
      );
    }
  }
}
