import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/enums/user-role.enum';

import type { Request } from 'express';
import { Comentario } from './entities/comentario.entity';
import { ComentarioService } from './comentario.service';
import { ComentarioDto } from './dto/comentario.dto';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
}
type ComentarioResponse = Omit<Comentario, 'user'> & {
  user: {
    id: string;
    name: string;
  } | null;
};

@Controller('comentarios')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ComentarioController {
  constructor(private readonly comentarioService: ComentarioService) {}

  @Get('list/:id')
  async list(@Param('id', ParseUUIDPipe) id: string) {
    const lista: ComentarioResponse[] = await this.comentarioService.list(id);

    return lista.map((item) => ({
      ...item,
      user: item.user ? { id: item.user.id, name: item.user.name } : null,
    }));
  }

  @Get(':id')
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ComentarioResponse> {
    const dado: Comentario = await this.comentarioService.findById(id);

    return {
      ...dado,
      user: dado.user ? { id: dado.user.id, name: dado.user.name } : null,
    };
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() registerData: ComentarioDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<ComentarioResponse> {
    const dado: Comentario = await this.comentarioService.create(
      registerData,
      req.user.id,
    );

    return {
      ...dado,
      user: dado.user ? { id: dado.user.id, name: dado.user.name } : null,
    };
  }

  @Put(':id')
  @Roles(UserRole.ANALISTA)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() registerData: Partial<ComentarioDto>,
  ): Promise<ComentarioResponse> {
    const dado: Comentario = await this.comentarioService.update(
      id,
      registerData,
    );

    return {
      ...dado,
      user: dado.user ? { id: dado.user.id, name: dado.user.name } : null,
    };
  }

  @Delete(':id')
  @Roles(UserRole.ANALISTA)
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.comentarioService.delete(id);
  }
}
