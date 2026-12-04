import type { People } from '@/data/peoples'
import { Emblem, StoryFooter, StoryNavigation } from '@/components/exhibition'

export function PeopleStory({ person, people }: { person: People; people: People[] }) {
  return <main className="story-page">
    <section className="story-band story-hero-band">
      <div className="story-grain" aria-hidden="true" />
      <StoryNavigation activeSlug={person.slug} people={people} />
      <div className="story-hero-inner">
        <div className="hero-copy">
          <div className="story-badges"><span className="frost-pill">{person.era}</span><span className="frost-pill">{person.territory}</span></div>
          <p className="eyebrow">НАРОДИ УКРАЇНИ <span>/</span> КУЛЬТУРНИЙ ПОРТРЕТ</p>
          <h1>{person.name}</h1>
          <p className="story-thesis">{person.thesis}</p>
        </div>
        <div className="hero-emblem-wrap"><Emblem type={person.emblem} className="hero-emblem" /><span className="emblem-caption">СПАДЩИНА<br />У ПРОСТОРІ ЧАСУ</span></div>
      </div>
      <div className="band-index"><span>01</span><span>ПОХОДЖЕННЯ І ЧАС</span><span>↓</span></div>
    </section>

    <section className="story-band society-band">
      <div className="society-inner">
        <div className="stat-panel"><p className="eyebrow">СПІЛЬНОТА В ЧИСЛАХ</p><div className="stat-pair"><div><strong>{person.statA}</strong><span>{person.statALabel}</span></div><i aria-hidden="true"/><div><strong>{person.statB}</strong><span>{person.statBLabel}</span></div></div><p className="stat-note">ЧАС І ПРОСТІР — МАСШТАБ ІСТОРІЇ</p></div>
        <div className="society-copy"><p className="eyebrow">02 / УСТРІЙ І СУСПІЛЬСТВО</p><h2>Як була<br />влаштована громада</h2><div className="copy-columns"><p>{person.society}</p><p>{person.governance}</p></div><aside className="fact-plaque"><span className="fact-mark">✳</span><p>{person.keyFact}</p></aside></div>
      </div>
      <span className="section-number section-number-light">02</span>
    </section>

    <section className="story-band culture-band">
      <div className="culture-inner"><p className="eyebrow">03 / МАТЕРІАЛЬНИЙ СВІТ</p><h2>Культура,<br />ремесла і віра</h2><div className="culture-grid"><article><span>01</span><h3>Образи й знаки</h3><p>{person.culture}</p></article><article><span>02</span><h3>Майстерність</h3><p>{person.crafts}</p></article><article><span>03</span><h3>Світогляд</h3><p>{person.spirituality}</p></article></div>
        <div className="silhouette-scene" aria-hidden="true"><div className="scene-sun"/><div className="scene-hill scene-hill-back"/><div className="scene-hill scene-hill-front"/><div className="scene-artifact"><Emblem type={person.emblem} /></div><div className="scene-person scene-person-one"/><div className="scene-person scene-person-two"/><span className="scene-line scene-line-one"/><span className="scene-line scene-line-two"/></div>
      </div><span className="section-number section-number-dark">03</span>
    </section>

    <section className="story-band legacy-band">
      <div className="legacy-inner"><p className="eyebrow">04 / ПАМ’ЯТЬ І СПАДЩИНА</p><h2>Історія, що<br />залишається з нами</h2><p className="legacy-paragraph">{person.defense}</p><p className="legacy-paragraph">{person.dailyLife}</p><p className="legacy-paragraph">{person.legacy}</p>
        <div className="artifact-showcase"><div className="artifact-frame"><div className="artifact-object"><img src={`/artifacts/${person.slug}.png`} alt={person.artifact} className="artifact-photo" /></div><span className="artifact-orbit orbit-a"/><span className="artifact-orbit orbit-b"/></div><p><span>АРТЕФАКТ ІЗ КОЛЕКЦІЇ</span><strong>{person.artifact}</strong><small>Збережена пам’ять матеріальної культури</small></p></div>
        <StoryFooter current={person} people={people} />
      </div>
    </section>
  </main>
}
