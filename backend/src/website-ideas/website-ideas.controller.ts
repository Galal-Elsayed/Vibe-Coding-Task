import { Controller, Get, Post, Body, Param, HttpException, HttpStatus } from '@nestjs/common';
import { WebsiteIdeasService } from './website-ideas.service';
import { CreateWebsiteIdeaDto } from './dto/create-website-idea.dto';
import { WebsiteIdea } from './schemas/website-idea.schema';

@Controller('website-ideas')
export class WebsiteIdeasController {
  constructor(private readonly websiteIdeasService: WebsiteIdeasService) {}

  @Post()
  async create(@Body() createWebsiteIdeaDto: CreateWebsiteIdeaDto) {
    try {
      const result = await this.websiteIdeasService.create(createWebsiteIdeaDto);
      return {
        success: true,
        data: result,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          error: 'Failed to create website idea',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  async findAll() {
    try {
      const results = await this.websiteIdeasService.findAll();
      return {
        success: true,
        data: results,
      };
    } catch (error) {
      throw new HttpException(
        {
          success: false,
          error: 'Failed to fetch website ideas',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const result = await this.websiteIdeasService.findOne(id);
      if (!result) {
        throw new HttpException(
          {
            success: false,
            error: 'Website idea not found',
          },
          HttpStatus.NOT_FOUND,
        );
      }
      return {
        success: true,
        data: result,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        {
          success: false,
          error: 'Failed to fetch website idea',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
} 