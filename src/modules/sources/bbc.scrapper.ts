import { Injectable } from '@nestjs/common';
import Parser from 'rss-parser';
import { News } from '../news/news.entity';

@Injectable()
export class BbcScraper {
  private parser = new Parser();

  async scrape(): Promise<Partial<News>[]> {
    const feed = await this.parser.parseURL(
      'https://feeds.bbci.co.uk/news/rss.xml',
    );

    return feed.items.map((item) => ({
      title: item.title || '',
      url: item.link || '',
      summary: item.contentSnippet || '',
      image: item.enclosure?.url,
      publishedAt: item.pubDate ? new Date(item.pubDate) : undefined,
      source: 'BBC',
    }));
  }
}
