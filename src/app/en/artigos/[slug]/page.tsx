import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/i18n'
import { getKnowledgeArticle, knowledgeArticles } from '@/data/knowledge'
import { KnowledgeArticle } from '@/components/articles/KnowledgeArticle'

export function generateStaticParams() { return knowledgeArticles.map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const article = getKnowledgeArticle((await params).slug)
  if (!article) notFound()
  const entry = article.en
  return pageMetadata('en', '/artigos/' + article.slug, entry.title + ' | Luis Fellype Botelho', entry.description, 'article')
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = getKnowledgeArticle((await params).slug)
  if (!article) notFound()
  return <KnowledgeArticle article={article} locale="en" />
}
