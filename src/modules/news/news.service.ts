import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { News } from './news.entity';

@Injectable()
export class NewsService {
  constructor(
    @InjectRepository(News) private repo: Repository<News>,
    private dataSource: DataSource,
  ) {}

  async saveMany(newsList: Partial<News>[]) {
    if (!newsList.length) return;

    await this.dataSource
      .createQueryBuilder()
      .insert()
      .into(News)
      .values(newsList)
      .orIgnore() // prevents duplicates (Postgres ON CONFLICT DO NOTHING)
      .execute();
  }

  async findAll(query: any) {
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || 10;

    const qb = this.repo.createQueryBuilder('news');

    if (query.source) {
      qb.andWhere('news.source = :source', { source: query.source });
    }

    const [data, total] = await qb
      .orderBy('news.publishedAt', 'DESC')
      .take(limit)
      .skip((page - 1) * limit)
      .getManyAndCount();

    return {
      data,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }
}
