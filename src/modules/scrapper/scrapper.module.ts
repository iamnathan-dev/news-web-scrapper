import { Module } from '@nestjs/common';
import { ScraperService } from './scrapper.service';
import { ScrapperCron } from './scrapper.cron';
import { NewsModule } from '../news/news.module';
import { BbcScraper } from '../sources/bbc.scrapper';

@Module({
  imports: [NewsModule],
  providers: [ScraperService, ScrapperCron, BbcScraper],
})
export class ScraperModule {}
