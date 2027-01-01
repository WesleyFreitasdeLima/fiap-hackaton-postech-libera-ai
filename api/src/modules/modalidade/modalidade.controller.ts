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
  UseGuards,
} from '@nestjs/common';

import { ModalidadeService } from './modalidade.service';
import { ModalidadeDto } from './dto/modalidade.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/enums/user-role.enum';

import { Modalidade } from './entities/modalidade.entity';

@Controller('modalidade')
@UseGuards(JwtAuthGuard)
export class ModalidadeController {
  constructor(private readonly modalidadeService: ModalidadeService) {}

  // Lista as modalidades cadastradas
  @Get('list')
  async list() {
    return await this.modalidadeService.list();
  }

  // Busca uma modalidade pelo identificador
  @Get(':id')
  findById(@Param('id', ParseUUIDPipe) id: string): Promise<Modalidade> {
    return this.modalidadeService.findById(id);
  }

  // Cadastra uma nova modalidade
  @Post()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ANALISTA)
  @HttpCode(HttpStatus.CREATED)
  create(@Body() registerData: ModalidadeDto): Promise<Modalidade> {
    return this.modalidadeService.create(registerData);
  }

  // Atualiza uma modalidade
  @Put(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ANALISTA)
  @HttpCode(HttpStatus.OK)
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() registerData: Partial<ModalidadeDto>,
  ): Promise<Modalidade> {
    return this.modalidadeService.update(id, registerData);
  }

  // Exclui uma modalidade
  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ANALISTA)
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.modalidadeService.delete(id);
  }
}
