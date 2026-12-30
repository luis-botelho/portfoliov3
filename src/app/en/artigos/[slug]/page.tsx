import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/i18n'
import { blogArticles, getBlogArticle } from '@/data/blog'
import { KnowledgeArticle } from '@/components/articles/KnowledgeArticle'

export function generateStaticParams() { return blogArticles.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const article = getBlogArticle((await params).slug)
  if (!article) notFound()
  const entry = article.en
  const metadata = pageMetadata('en', '/artigos/' + article.slug, entry.title + ' | Luis Fellype Botelho', entry.description, 'article')
  return { ...metadata, openGraph: { ...metadata.openGraph, type: 'article' as const, publishedTime: article.publishedAt, tags: article.tags } }
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getBlogArticle((await params).slug)
  if (!article) notFound()
  return <KnowledgeArticle article={article} locale="en" />
}
