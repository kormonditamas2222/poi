import { IsInt, Min } from "class-validator";

export class FavoriteDto {
    @IsInt()
    @Min(1)
    userId: number
}