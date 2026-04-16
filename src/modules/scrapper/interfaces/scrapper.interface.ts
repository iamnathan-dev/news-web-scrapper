import { News } from '../../news/news.entity';

export interface ScraperStrategy {
  scrape(): Promise<Partial<News>[]>;
}
