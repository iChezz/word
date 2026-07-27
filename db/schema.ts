import {
  boolean,
  index,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from 'drizzle-orm/pg-core'

export const articleStatus = pgEnum('article_status', ['draft', 'published'])

export const categories = pgTable('categories', {
  id: serial().primaryKey(),
  name: text().notNull(),
  slug: text().notNull().unique(),
  color: text().notNull().default('#d94f2b'),
})

export const articles = pgTable(
  'articles',
  {
    id: serial().primaryKey(),
    title: text().notNull(),
    slug: text().notNull().unique(),
    excerpt: text().notNull(),
    content: text().notNull(),
    imageUrl: text('image_url').notNull(),
    categoryId: integer('category_id')
      .notNull()
      .references(() => categories.id),
    authorName: text('author_name').notNull(),
    status: articleStatus().notNull().default('draft'),
    isFeatured: boolean('is_featured').notNull().default(false),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index('articles_status_idx').on(table.status),
    index('articles_category_idx').on(table.categoryId),
    index('articles_published_at_idx').on(table.publishedAt),
  ],
)

export const bookmarks = pgTable(
  'bookmarks',
  {
    id: serial().primaryKey(),
    userId: text('user_id').notNull(),
    articleId: integer('article_id')
      .notNull()
      .references(() => articles.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex('bookmarks_user_article_idx').on(table.userId, table.articleId),
    index('bookmarks_user_idx').on(table.userId),
  ],
)
