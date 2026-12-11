import { Injectable } from '@nestjs/common';
import { CreatePoiDto } from './dto/create-poi.dto.js';
import { UpdatePoiDto } from './dto/update-poi.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoiService {
  constructor(private readonly db: PrismaService) { }
  create(createPoiDto: CreatePoiDto) {
    return this.db.poi.create({ data: createPoiDto });
  }
  
  findAll() {
    return this.db.poi.findMany({
      include: {
        type: true,
        favoritedBy: true
      }
    });
  }
  
  findOne(id: number) {
    return this.db.poi.findFirstOrThrow({ 
      where: { id },
      include: {
        type: true,
        favoritedBy: true
      }
    });
  }
  
  update(id: number, updatePoiDto: UpdatePoiDto) {
    return this.db.poi.update({
      data: updatePoiDto,
      where: { id }
    })
  }
  
  remove(id: number) {
    return this.db.poi.delete({ where: { id } })
  }
  favoritePoi(poiId: number, userId: number) {
    return this.db.poi.update({
      where: {id: poiId},
      data: {
        favoritedBy: {
          connect: {
            id: userId
          }
        }
      }
    })
  }
}
