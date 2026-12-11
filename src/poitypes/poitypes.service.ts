import { Injectable } from '@nestjs/common';
import { CreatePoitypeDto } from './dto/create-poitype.dto.js';
import { UpdatePoitypeDto } from './dto/update-poitype.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PoitypesService {
  constructor(private readonly db: PrismaService) {}
  create(createPoitypeDto: CreatePoitypeDto) {
    return this.db.poiType.create({data: createPoitypeDto})
  }

  findAll() {
    return this.db.poiType.findMany();
  }

  findOne(id: number) {
    return this.db.poiType.findFirstOrThrow({where: {id}})
  }

  update(id: number, updatePoitypeDto: UpdatePoitypeDto) {
    return this.db.poiType.update({
      data: updatePoitypeDto,
      where: {id}
    })
  }

  remove(id: number) {
    return this.db.poiType.delete({where: {id}})
  }
}
