import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity()
export class News {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  url: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  summary?: string;

  @Column({ nullable: true })
  author?: string;

  @Column({ nullable: true })
  image?: string;

  @Column({ type: 'timestamp', nullable: true })
  @Index()
  publishedAt?: Date;

  @Column()
  source: string;

  @CreateDateColumn()
  createdAt: Date;
}
