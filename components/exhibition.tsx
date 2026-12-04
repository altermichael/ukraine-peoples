'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { People } from '@/data/peoples'

export function Emblem({ type, className = '' }: { type: string; className?: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className} fill="none">
      {/* Трипільці: біноклеподібний розписний сосуд (однотонний контур у стилі інших іконок) */}
      {type === 'spiral' && (
        <g {...common}>
          {/* Перемички між двома половинами */}
          <path d="M40 24c5-7 15-7 20 0" />
          <path d="M41 44l9-9 9 9v18H41V44Z" strokeWidth="2.1" />
          <path d="M39 74c6-3 16-3 22 0" />
          {/* Ліва посудина-циліндр */}
          <path d="M18 23c0-4 22-4 22 0l-3 13c5 9 5 22 0 31l3 15c0 4-22 4-22 0l3-15c-5-9-5-22 0-31l-3-13Z" />
          {/* Права посудина-циліндр */}
          <path d="M60 23c0-4 22-4 22 0l-3 13c5 9 5 22 0 31l3 15c0 4-22 4-22 0l3-15c-5-9-5-22 0-31l-3-13Z" />
          {/* Лаконічні орнаментальні дуги на тулубах */}
          <path d="M23 47c4-3 8-3 12 0M65 47c4-3 8-3 12 0M23 58c4 3 8 3 12 0M65 58c4 3 8 3 12 0" strokeWidth="1.9" />
        </g>
      )}

      {/* Скіфи: силует скіфського золотого оленя у «звіриному стилі» з гіллястими рогами */}
      {type === 'sun' && (
        <g {...common}>
          {/* Тулуб, шия, голова та підігнуті ноги оленя */}
          <path d="M18 65c2-8 10-13 21-13h22c4 0 7-4 9-12 2-7 5-12 10-14l9-2c2 0 3 2 1 4l-6 5c-2 2-3 5-5 11-2 10-7 16-16 19l8 9c2 2 0 6-4 6H51l-9-8-10 8H20c-4 0-5-4-2-7l7-6Z" />
          {/* Завитки гіллястих рогів над спиною */}
          <path d="M72 30c-4-9-11-14-20-14-8 0-12 7-7 12 4 4 10 2 10-3" />
          <path d="M56 17c-6-4-15-3-20 3-5 5-4 13 2 16 4 2 8-1 7-5" />
          <path d="M38 20c-6-2-13 1-16 7-3 5-1 11 4 13 4 1 7-2 6-5" />
          <circle cx="80" cy="30" r="1.6" fill="currentColor" stroke="none" />
        </g>
      )}

      {/* Сармати: автентична сарматська родова тамга */}
      {type === 'crescent' && (
        <g {...common}>
          <path d="M50 18v52" />
          <path d="M35 28c-9 0-15-6-13-13 2-5 9-6 12-1 2 4 1 11 16 14 15-3 14-10 16-14 3-5 10-4 12 1 2 7-4 13-13 13" />
          <path d="M35 28c-6 8-7 19 0 26 4 4 10 5 15 5s11-1 15-5c7-7 6-18 0-26" />
          <path d="M34 82l16-14 16 14M40 70h20" />
        </g>
      )}

      {/* Давні греки: класична антична колона з капітеллю та канелюрами */}
      {type === 'column' && (
        <g {...common}>
          <path d="M22 18h56v6H22z" />
          <path d="M25 24c-5 0-8 4-8 8s4 7 8 7c3 0 6-2 6-5s-2-5-5-5" />
          <path d="M75 24c5 0 8 4 8 8s-4 7-8 7c-3 0-6-2-6-5s2-5 5-5" />
          <path d="M31 32h38" />
          <path d="M34 39l-2 38M66 39l2 38" />
          <path d="M43 39l-1 38M50 39v38M57 39l1 38" strokeWidth="1.9" />
          <path d="M27 77h46M22 85h56" />
        </g>
      )}

      {/* Готи: силует готської орлиноголової пряжки-фібули */}
      {type === 'shield' && (
        <g {...common}>
          {/* Орлина голова з гачкуватим дзьобом */}
          <path d="M36 33c-9-4-18-1-22 7-3 7 0 15 6 19-3-3-3-8 1-11 4-3 10-2 15 2" />
          <path d="M21 38c3-7 10-12 19-12l12 8v32l-12 8c-9 0-16-5-19-12" />
          <circle cx="31" cy="40" r="2.1" fill="currentColor" stroke="none" />
          {/* Орнаментована ромбічна/прямокутна пластина та рамка пряжки */}
          <path d="M52 30h32v40H52z" />
          <path d="M68 38l9 12-9 12-9-12z" strokeWidth="2" />
          <path d="M40 50h14" />
        </g>
      )}

      {/* Половці: силует кам’яної половецької статуї («половецької баби») у шоломі з ритуальною чашею */}
      {type === 'horse' && (
        <g {...common}>
          {/* Загострений шолом та обличчя */}
          <path d="M50 10c-8 4-13 11-13 19h26c0-8-5-15-13-19Z" />
          <path d="M39 29v10c0 6 5 11 11 11s11-5 11-11V29" />
          <path d="M44 35h3M53 35h3M48 42h4" strokeWidth="2" />
          {/* Плечі, монолітний силует і складені руки з чашею */}
          <path d="M37 47c-8 2-13 8-13 17v24h52V64c0-9-5-15-13-17" />
          <path d="M26 65l16 6M74 65l-16 6" />
          <path d="M43 66h14l-2 10H45l-2-10Z" />
        </g>
      )}

      {/* Кримські татари: автентична тарак-тамга з прапора (Т-подібний знак із загнутими під прямим кутом краями) */}
      {type === 'tamga' && (
        <path
          {...common}
          strokeLinejoin="miter"
          strokeLinecap="square"
          d="M19 23h62v34h8v10H71V33H56v35h8v10H36V68h8V33H29v34H11V57h8V23Z"
        />
      )}

      {/* Караїми: силует фортечної вежі/брами печерного міста Чуфут-Кале */}
      {type === 'star' && (
        <g {...common}>
          {/* Зубці фортечного муру та вежі */}
          <path d="M26 30V20h10v6h9v-8h10v8h9v-6h10v10" />
          {/* Основний силует вежі й бічних стін */}
          <path d="M26 30h48l-3 54H29l-3-54Z" />
          {/* Арочна брама Чуфут-Кале */}
          <path d="M41 84V62c0-6 4-10 9-10s9 4 9 10v22" />
          {/* Бійниці та кам'яна кладка */}
          <path d="M38 41v7M62 41v7M29 54h42" strokeWidth="2" />
        </g>
      )}
    </svg>
  )
}

export function MuseumMark({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 64 100" className={className} fill="none"><path d="M32 4c-6 0-10 5-10 12v10L8 35l8 10-5 10 10 8-5 10 11 8 5 13 5-13 11-8-5-10 10-8-5-10 8-10-14-9V16c0-7-4-12-10-12Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/><path d="M19 44h26M22 55h20M23 68h18M27 81h10M25 32l7 5 7-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/></svg>
}

function PetalWheel({ people, active, setActive }: { people: People[]; active: string | null; setActive: (slug: string | null) => void }) {
  const radius = 47.5
  const positions = people.map((_, i) => {
    const angle = (i * Math.PI) / 4
    return {
      x: Number((50 + radius * Math.sin(angle)).toFixed(2)),
      y: Number((50 - radius * Math.cos(angle)).toFixed(2)),
    }
  })
  return (
    <div className="mandala" aria-label="Оберіть народ">
      <svg className="mandala-lines" viewBox="0 0 100 100" aria-hidden="true">
        {positions.map((p, i) => (
          <g key={i} className={`petal ${active === people[i].slug ? 'petal-active' : ''}`}>
            <g transform={`rotate(${i * 45} 50 50)`}>
              <path
                className="petal-ribbon"
                d="M47.7 35 C 46.2 27, 49.4 20, 47.6 13 C 46.7 9, 47.3 6, 48.0 4 L 52.0 4 C 52.7 6, 53.3 9, 52.4 13 C 50.6 20, 53.8 27, 52.3 35 Z"
              />
              <path
                className="petal-wave"
                d="M47.7 35 C 46.2 27, 49.4 20, 47.6 13 C 46.7 9, 47.3 6, 48.0 4 M52.3 35 C 53.8 27, 50.6 20, 52.4 13 C 53.3 9, 52.7 6, 52.0 4"
              />
            </g>
            <circle cx={p.x} cy={p.y} r="16.5" />
          </g>
        ))}
      </svg>
      <div className="mandala-center"><span>КУЛЬТУРНА</span><strong>СПАДЩИНА</strong><i>УКРАЇНИ</i></div>
      {people.map((person, i) => {
        const p = positions[i]
        return <Link key={person.slug} href={`/people/${person.slug}`} className={`medallion medallion-${i} ${active === person.slug ? 'medallion-active' : ''}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} onMouseEnter={() => setActive(person.slug)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(person.slug)} onBlur={() => setActive(null)} aria-label={`Дослідити: ${person.name}`}>
          <span className="medallion-disc"><Emblem type={person.emblem} className="medallion-emblem" /></span>
          <span className="medallion-label">{person.name}</span>
          {active === person.slug && <span className="era-float">{person.era}</span>}
        </Link>
      })}
    </div>
  )
}

export function ExhibitionHome({ people }: { people: People[] }) {
  const [active, setActive] = useState<string | null>(null)
  return <main className="home-shell">
    <section className="home-hero">
      <div className="grain" aria-hidden="true" />
      <div className="home-copy">
        <span className="frost-pill intro-pill">Українська Культура</span>
        <div className="title-lockup"><MuseumMark className="museum-mark" /><h1>НАРОДИ<br />УКРАЇНИ.<br />КРІЗЬ<br />ТИСЯЧОЛІТТЯ</h1></div>
        <p className="home-intro">Відкрийте цивілізації, кочові імперії та корінні народи України. Досліджуйте їхній побут, мистецтво й світогляд — крізь тисячоліття спільної історії.</p>
        <p className="frost-plaque home-plaque">Обирайте народ і досліджуйте його спадщину!</p>
        <div className="home-index">© 2026 Альтер Михайло / Альтер Яків<span>•</span>CS-23</div>
      </div>
      <div className="wheel-column"><PetalWheel people={people} active={active} setActive={setActive} /></div>
      <span className="home-coordinate coordinate-one">48° 22′ N</span><span className="home-coordinate coordinate-two">31° 10′ E</span>
    </section>
  </main>
}

export function StoryNavigation({ activeSlug, people }: { activeSlug: string; people: People[] }) {
  return <header className="story-nav frost-dark">
    <Link href="/" className="nav-brand" aria-label="На головну"><MuseumMark className="nav-mark" /><span>НАРОДИ<br />УКРАЇНИ</span></Link>
    <nav className="nav-people" aria-label="Перейти до народу">{people.map((person) => <Link key={person.slug} href={`/people/${person.slug}`} className={`nav-icon ${activeSlug === person.slug ? 'nav-icon-active' : ''}`} aria-label={person.name} title={person.name}><Emblem type={person.emblem} /></Link>)}</nav>
    <Link href="/" className="frost-pill nav-home">На головну <span aria-hidden="true">↗</span></Link>
  </header>
}

export function StoryFooter({ current, people }: { current: People; people: People[] }) {
  const index = people.findIndex((person) => person.slug === current.slug)
  const previous = people[(index - 1 + people.length) % people.length]
  const next = people[(index + 1) % people.length]
  return <div className="story-footer">
    <nav className="page-switcher frost-light" aria-label="Навігація між народами"><Link href={`/people/${previous.slug}`}><span>←</span> Попередній народ</Link><Link href="/" className="switcher-home">На головну</Link><Link href={`/people/${next.slug}`}>Наступний народ <span>→</span></Link></nav>
    <p>НАРОДИ УКРАЇНИ · КРІЗЬ ТИСЯЧОЛІТТЯ <span>—</span> ЦИФРОВА КУЛЬТУРНА ВИСТАВКА</p>
  </div>
}
