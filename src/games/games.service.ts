import  { Injectable } from '@nestjs/common';
@Injectable()
export class GamesService {
 

    findAll() {
        return  "Lista de juegos";
  }
  findOne(id: number) {
    return `Juego con id ${id}`;
    }
     create() {
    return "Juego creado";
  }

  update(id: number) {
    return `Juego ${id} actualizado`;
  }

  remove(id: number) {
    return `Juego ${id} eliminado`;
  }

}