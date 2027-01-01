import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { mkdir, writeFile, unlink } from 'fs/promises';
import { join, extname, resolve, sep } from 'path';
import { randomUUID } from 'crypto';
import { existsSync } from 'fs';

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

  getFullPath(caminho: string): string {
    const arquivo = resolve(this.storagePath, caminho);
    const base = resolve(this.storagePath) + sep;

    if (!arquivo.startsWith(base)) {
      throw new NotFoundException('Documento was not found');
    }

    if (!existsSync(arquivo)) {
      throw new NotFoundException('Arquivo was not found');
    }

    return arquivo;
  }
}
