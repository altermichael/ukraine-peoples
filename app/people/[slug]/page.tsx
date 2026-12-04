import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PeopleStory } from '@/components/people-story'
import { peoples } from '@/data/peoples'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return peoples.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const person = peoples.find((item) => item.slug === slug)
  return person ? { title: `${person.name} — Народи України`, description: person.thesis } : {}
}

export default async function PeoplePage({ params }: Props) {
  const { slug } = await params
  const person = peoples.find((item) => item.slug === slug)
  if (!person) notFound()
  return <PeopleStory person={person} people={peoples} />
}
