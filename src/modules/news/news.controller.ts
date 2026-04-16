import { Controller, Get, Query } from '@nestjs/common';
import { NewsService } from './news.service';
import { GetNewsDto } from './dto/get-news.dto';

@Controller('api/news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  getNews(@Query() query: GetNewsDto) {
    return this.newsService.findAll(query);
  }
}
