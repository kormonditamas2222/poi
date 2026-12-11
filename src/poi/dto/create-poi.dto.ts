import { IsInt, IsNumber, IsString, Min, MinLength } from "class-validator"

export class CreatePoiDto {
    @IsString()
    @MinLength(1)
    name: string
    @IsInt()
    @Min(1)
    typeId: number
    @IsInt()
    @Min(1)
    townId: number
    @IsNumber()
    latitude: number
    @IsNumber()
    longitude: number
}
