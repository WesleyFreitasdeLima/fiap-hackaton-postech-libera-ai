import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../users/enums/user-role.enum';

import type { Request, Response } from 'express';

import { FileInterceptor } from '@nestjs/platform-express';

import { memoryStorage } from 'multer';
import { DocumentoService } from '../documentos/documento.service';
import { StorageService } from '../../storage/storage.service';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
}

@Controller('documentos')
@UseGuards(JwtAuthGuard, RolesGuard)
export class DocumentoController {
  constructor(
    private readonly documentoService: DocumentoService,
    private readonly storageService: StorageService,
  ) {}

  @Post(':id')
  @UseInterceptors(
    FileInterceptor('arquivo', {
      storage: memoryStorage(),
      limits: {
        fileSize: 10 * 1024 * 1024, // 10 MB
      },

      fileFilter: (req, file, callback) => {
        const tiposPermitidos = [
          'application/pdf',
          'image/jpeg',
          'image/png',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          'application/vnd.ms-excel',
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ];

        if (!tiposPermitidos.includes(file.mimetype)) {
          return callback(new Error('Formato de arquivo não permitido'), false);
        }

        callback(null, true);
      },
    }),
  )
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFile() arquivo: Express.Multer.File,
    @Req() req: AuthenticatedRequest,
  ) {
    if (!arquivo) {
      throw new BadRequestException('Informe um arquivo para enviar');
    }

    return this.documentoService.create(id, req.user.id, arquivo);
  }

  @Get(':id/visualizar')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async view(@Param('id', ParseUUIDPipe) id: string, @Res() res: Response) {
    const documento = await this.documentoService.findById(id);

    const caminho = this.storageService.getFullPath(documento.caminho);

    return res.sendFile(caminho, {
      headers: {
        'Content-Type': documento.mimeType,
      },
    });
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    await this.documentoService.delete(id);
  }
}
