import { Injectable } from '@nestjs/common';
import { NewsService } from '../news/news.service';
import { BbcScraper } from '../sources/bbc.scrapper';

@Injectable()
export class ScraperService {
  constructor(
    private readonly newsService: NewsService,
    private readonly bbcScraper: BbcScraper,
  ) {}

  async scrapeAll() {
    const results = await Promise.all([this.bbcScraper.scrape()]);

    const news = results.flat();
    await this.newsService.saveMany(news);
  }
}
