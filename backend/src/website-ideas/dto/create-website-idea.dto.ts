import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateWebsiteIdeaDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: 'Prompt must be at least 10 characters long' })
  prompt: string;
} 