import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WebsiteIdea, WebsiteIdeaDocument, WebsiteSection } from './schemas/website-idea.schema';
import { CreateWebsiteIdeaDto } from './dto/create-website-idea.dto';

@Injectable()
export class WebsiteIdeasService {
  constructor(
    @InjectModel(WebsiteIdea.name) private websiteIdeaModel: Model<WebsiteIdeaDocument>,
  ) {}

  async create(createWebsiteIdeaDto: CreateWebsiteIdeaDto): Promise<WebsiteIdea> {
    const sections = this.generateSections(createWebsiteIdeaDto.prompt);
    
    const createdIdea = new this.websiteIdeaModel({
      prompt: createWebsiteIdeaDto.prompt,
      sections,
    });

    return createdIdea.save();
  }

  async findAll(): Promise<WebsiteIdea[]> {
    return this.websiteIdeaModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<WebsiteIdea> {
    return this.websiteIdeaModel.findById(id).exec();
  }

  private generateSections(prompt: string): WebsiteSection[] {
    // Generate dummy sections based on the prompt
    const sections: WebsiteSection[] = [
      {
        title: 'Hero Section',
        content: `Welcome to our amazing ${prompt.toLowerCase()}! We're excited to share our passion and expertise with you. Discover what makes us unique and how we can help bring your vision to life.`,
      },
      {
        title: 'About Us',
        content: `We are dedicated professionals committed to delivering exceptional ${prompt.toLowerCase()}. With years of experience and a passion for excellence, we strive to exceed your expectations and create memorable experiences.`,
      },
      {
        title: 'Contact Information',
        content: `Ready to get started? We'd love to hear from you! Reach out to discuss your ${prompt.toLowerCase()} needs and let's create something amazing together.`,
      },
    ];

    return sections;
  }
} 