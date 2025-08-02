import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { WebsiteIdeasModule } from './website-ideas/website-ideas.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb+srv://galal:1592001@vibe-coder.cxrh0tl.mongodb.net/website-generator'),
    WebsiteIdeasModule,
  ],
})
export class AppModule {} 