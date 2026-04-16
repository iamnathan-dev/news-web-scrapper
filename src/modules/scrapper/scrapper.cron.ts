import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { ScraperService } from './scrapper.service';

@Injectable()
export class ScrapperCron {
  constructor(private readonly scraperService: ScraperService) {}

  @Cron('*/10 * * * * *') // every 10 seconds
  async handleCron() {
    console.log('Running scraper...');
    await this.scraperService.scrapeAll();
  }

}
