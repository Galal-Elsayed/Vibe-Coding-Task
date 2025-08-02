import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type WebsiteIdeaDocument = WebsiteIdea & Document;

@Schema({ timestamps: true })
export class WebsiteSection {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  content: string;
}

@Schema({ timestamps: true })
export class WebsiteIdea {
  @Prop({ required: true })
  prompt: string;

  @Prop({ type: [WebsiteSection], required: true })
  sections: WebsiteSection[];

  @Prop({ default: Date.now })
  createdAt: Date;

  @Prop({ default: Date.now })
  updatedAt: Date;
}

export const WebsiteIdeaSchema = SchemaFactory.createForClass(WebsiteIdea); 