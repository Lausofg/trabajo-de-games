import { Controller, Get, Post, Param, Delete, Put } from '@nestjs/common';
import { GamesService } from './games.service';

@Controller('games')
export class GamesController {

  constructor(private readonly gamesService: GamesService) {}

  @Get()
  findAll() {
    return this.gamesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.gamesService.findOne(id);
  }

  @Post()
  create() {
    return this.gamesService.create();
  }

  @Put(':id')
  update(@Param('id') id: number) {
    return this.gamesService.update(id);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.gamesService.remove(id);
  }

}