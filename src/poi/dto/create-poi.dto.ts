import { IsInt, IsNumber, IsString, Max, Min, MinLength } from "class-validator"

export class CreatePoiDto {
    @IsString()
    @MinLength(3)
    name: string
    @IsInt()
    @Min(1)
    typeId: number
    @IsInt()
    @Min(1)
    townId: number
    @IsNumber()
    @Max(90)
    @Min(-90)
    latitude: number
    @IsNumber()
    @Max(180)
    @Min(-180)
    longitude: number
}
