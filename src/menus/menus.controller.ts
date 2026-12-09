import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
} from "../schemas/menus.shemas.js";
import type {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenusDto,
  SearchMenusDto,
} from "../schemas/menus.shemas.js";

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema))
    query: QueryMenusDto,
  ) {
    const { shop, maxPrice, page, limit } = query;
    return this.menusService.findAll(shop, maxPrice, page, limit);
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchMenusSchema))
    query: SearchMenusDto,
  ) {
    return { data: this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateMenuSchema))
    dto: CreateMenuDto,
  ) {
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema))
    dto: UpdateMenuDto,
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}