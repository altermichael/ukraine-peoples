import type { Metadata } from 'next'
import { ExhibitionHome } from '@/components/exhibition'
import { peoples } from '@/data/peoples'

export const metadata: Metadata = {
  title: 'НАРОДИ УКРАЇНИ. КРІЗЬ ТИСЯЧОЛІТТЯ',
  description: 'Інтерактивна культурна виставка про народи, цивілізації та спадщину України.',
}

export default function Page() {
  return <ExhibitionHome people={peoples} />
}
