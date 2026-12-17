import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Zap, Sun, Thermometer, Plug, Lightbulb, Fan, Snowflake, BatteryCharging, Gauge, Cable, Home,
  Phone, Mail, MapPin, ArrowRight, ArrowUpRight, ShieldCheck, Clock, Leaf, Ruler, FileCheck2, HardHat,
  CheckCircle2, Plus, Minus, Menu, X, Calculator, Euro,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Données                                                            */
/* ------------------------------------------------------------------ */

const BRAND = 'AMPÉLIA'
const PHONE = '01 00 00 00 00'
const EMAIL = 'contact@votre-domaine.fr'

const services = [
  {
    id: 'electricite', icon: Zap, color: '#facc15', title: 'Électricité générale',
    text: 'Installation neuve, rénovation et mise aux normes NF C 15-100, du tableau à la dernière prise.',
    items: [[Plug, 'Tableau & mise aux normes'], [Lightbulb, 'Éclairage LED & domotique'], [Cable, 'Bornes de recharge VE'], [Gauge, 'Diagnostic & dépannage']],
  },
  {
    id: 'genie-climatique', icon: Thermometer, color: '#38bdf8', title: 'Génie climatique',
    text: 'Chauffage, rafraîchissement et ventilation : des installations thermiques efficaces et silencieuses.',
    items: [[Fan, 'Pompe à chaleur air/eau'], [Snowflake, 'Climatisation réversible'], [Thermometer, 'Plancher chauffant'], [Fan, 'VMC double flux']],
  },
  {
    id: 'photovoltaique', icon: Sun, color: '#34d399', title: 'Photovoltaïque clé en main',
    text: 'Étude, démarches, pose, raccordement et mise en service : votre centrale solaire de A à Z.',
    items: [[Sun, 'Étude d’ensoleillement'], [FileCheck2, 'Démarches administratives'], [BatteryCharging, 'Stockage batterie'], [Gauge, 'Suivi de production']],
  },
]

const steps = [
  { icon: Phone, title: 'Contact', text: 'Votre besoin, vos factures, vos objectifs.' },
  { icon: Ruler, title: 'Audit', text: 'Visite, relevés, bilan énergétique.' },
  { icon: FileCheck2, title: 'Proposition', text: 'Devis détaillé et aides mobilisables.' },
  { icon: HardHat, title: 'Installation', text: 'Pose par nos techniciens qualifiés.' },
  { icon: Gauge, title: 'Mise en service', text: 'Tests, réglages et suivi à distance.' },
]

const projects = [
  { cat: 'photovoltaique', title: 'Centrale 6 kWc en autoconsommation', meta: '−62 % sur la facture', icon: Sun },
  { cat: 'genie-climatique', title: 'PAC air/eau + plancher chauffant', meta: 'COP 4,2', icon: Thermometer },
  { cat: 'electricite', title: 'Rénovation électrique complète', meta: 'Maison de 140 m²', icon: Zap },
  { cat: 'photovoltaique', title: 'Solaire + batterie 10 kWh', meta: '78 % d’autonomie', icon: BatteryCharging },
  { cat: 'electricite', title: 'Borne de recharge 7 kW', meta: 'Installée en 1 jour', icon: Cable },
  { cat: 'genie-climatique', title: 'Climatisation multi-split', meta: '4 pièces rafraîchies', icon: Snowflake },
]

const faqs = [
  { q: 'Mon installation électrique doit-elle être mise aux normes ?', a: 'Si elle a plus de 15 ans, présente des prises sans terre ou un tableau à fusibles, un diagnostic est recommandé. Nous le réalisons et vous proposons les travaux prioritaires.' },
  { q: 'Combien de panneaux pour ma maison ?', a: 'Cela dépend de votre consommation, de l’orientation et de la surface du toit. Notre simulateur donne une première idée ; l’étude sur place permet un dimensionnement précis.' },
  { q: 'Existe-t-il des aides pour une pompe à chaleur ou du solaire ?', a: 'Selon votre situation, des aides nationales et locales peuvent s’appliquer. Nous vous indiquons celles auxquelles vous êtes éligible et vous accompagnons dans les démarches.' },
  { q: 'Assurez-vous l’entretien après l’installation ?', a: 'Oui, nous proposons des contrats d’entretien annuels pour les pompes à chaleur, climatisations et installations solaires.' },
]

/* ------------------------------------------------------------------ */
/*  Utilitaires                                                        */
/* ------------------------------------------------------------------ */

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }} animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

function Tag({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-volt border border-volt/30 bg-volt/5 rounded-full px-3.5 py-1.5">
      <Zap size={12} /> {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Schéma énergétique animé                                           */
/* ------------------------------------------------------------------ */

function EnergyFlow() {
  return (
    <svg viewBox="0 0 560 440" className="w-full h-auto" aria-hidden="true">
      {/* soleil */}
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} style={{ originX: '80px', originY: '70px' }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="80" y1="22" x2="80" y2="34" stroke="#facc15" strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 30} 80 70)`} />
        ))}
      </motion.g>
      <circle cx="80" cy="70" r="26" fill="#facc15" />

      {/* maison */}
      <path d="M170 210 L320 110 L470 210 Z" fill="#1b2b57" />
      {/* panneaux solaires */}
      <g transform="translate(218 140) skewX(-34)">
        {Array.from({ length: 3 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => (
          <rect key={`${r}-${c}`} x={c * 30 + 60} y={r * 18} width="27" height="15" fill="#1e3a8a" stroke="#38bdf8" strokeWidth="1.2" />
        )))}
      </g>
      <rect x="190" y="210" width="260" height="150" fill="#121f42" stroke="#1b2b57" strokeWidth="2" />
      <rect x="220" y="240" width="60" height="50" rx="4" fill="#facc15" opacity="0.85" />
      <rect x="360" y="270" width="54" height="90" rx="4" fill="#0b1530" />

      {/* équipements */}
      <g>
        <rect x="40" y="300" width="70" height="60" rx="10" fill="#121f42" stroke="#34d399" strokeWidth="2" />
        <text x="75" y="336" textAnchor="middle" fontSize="11" fill="#34d399" fontFamily="Space Grotesk">Batterie</text>
        <rect x="480" y="300" width="70" height="60" rx="10" fill="#121f42" stroke="#38bdf8" strokeWidth="2" />
        <text x="515" y="336" textAnchor="middle" fontSize="11" fill="#38bdf8" fontFamily="Space Grotesk">PAC</text>
        <rect x="230" y="385" width="180" height="34" rx="17" fill="#121f42" stroke="#facc15" strokeWidth="2" />
        <text x="320" y="407" textAnchor="middle" fontSize="12" fill="#facc15" fontFamily="Space Grotesk">Réseau / compteur</text>
      </g>

      {/* flux */}
      <path d="M100 90 Q180 110 240 150" stroke="#facc15" strokeWidth="3" fill="none" className="flow" />
      <path d="M210 330 Q140 330 110 330" stroke="#34d399" strokeWidth="3" fill="none" className="flow" />
      <path d="M430 330 Q460 330 480 330" stroke="#38bdf8" strokeWidth="3" fill="none" className="flow" />
      <path d="M320 360 L320 385" stroke="#facc15" strokeWidth="3" fill="none" className="flow" />

      {/* étiquette production */}
      <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
        <rect x="380" y="40" width="160" height="56" rx="14" fill="#121f42" stroke="#1b2b57" />
        <text x="398" y="63" fontSize="11" fill="#94a3b8" fontFamily="Space Grotesk">Production en direct</text>
        <text x="398" y="85" fontSize="20" fontWeight="700" fill="#facc15" fontFamily="Space Grotesk">4,8 kW</text>
      </motion.g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Sections                                                           */
/* ------------------------------------------------------------------ */

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Expertises', '#expertises'], ['Simulateur', '#simulateur'], ['Réalisations', '#realisations'], ['FAQ', '#faq']]
  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <div className="max-w-6xl mx-auto h-14 px-4 rounded-2xl bg-night-2/80 backdrop-blur-xl border border-white/10 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/favicon.svg" alt="" className="w-8 h-8" />
          <span className="font-bold tracking-wider">{BRAND}</span>
        </a>
        <nav className="hidden md:flex items-center gap-7">
          {links.map(([l, h]) => <a key={h} href={h} className="text-sm text-white/60 hover:text-white">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden sm:inline-flex items-center gap-2 bg-volt hover:bg-volt-2 text-night text-sm font-bold px-4 py-2 rounded-xl transition-colors">
            Devis gratuit <ArrowRight size={16} />
          </a>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2" aria-label="Menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="md:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-night-2 border border-white/10 p-4 flex flex-col gap-3">
            {links.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-1 text-white/80">{l}</a>)}
            <a href="#contact" onClick={() => setOpen(false)} className="bg-volt text-night font-bold px-4 py-3 rounded-xl text-center">Devis gratuit</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="relative pt-36 pb-20 circuit overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-cyan/10 blur-3xl" />
      <div className="absolute top-60 -left-40 w-[420px] h-[420px] rounded-full bg-volt/10 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-5 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <Reveal><Tag>Électricité · Climat · Solaire</Tag></Reveal>
          <Reveal delay={0.1}>
            <h1 className="font-bold leading-[1.02] mt-6 text-[clamp(2.6rem,6vw,4.8rem)] tracking-tight">
              L’énergie de votre maison,<br />
              <span className="bg-gradient-to-r from-volt via-volt to-mint bg-clip-text text-transparent">enfin maîtrisée.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-lg text-white/60 max-w-xl leading-relaxed">
              Installation électrique sûre, chauffage et climatisation performants, panneaux solaires clé en main : on réduit vos factures, durablement.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#simulateur" className="inline-flex items-center gap-2 bg-volt hover:bg-volt-2 text-night font-bold px-6 py-4 rounded-2xl transition-colors glow">
                <Calculator size={18} /> Simuler mes économies
              </a>
              <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 border border-white/15 hover:border-white/40 font-semibold px-6 py-4 rounded-2xl transition-colors">
                <Phone size={18} /> {PHONE}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-md">
              {[['+900', 'installations'], ['24 h', 'dépannage'], ['10 ans', 'garantie']].map(([n, l]) => (
                <div key={l} className="rounded-2xl bg-night-2 border border-white/10 px-4 py-3">
                  <div className="text-2xl font-bold text-white whitespace-nowrap">{n}</div>
                  <div className="text-xs text-white/50">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
          className="rounded-[2rem] bg-night-2/70 border border-white/10 p-5">
          <EnergyFlow />
        </motion.div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="expertises" className="py-24">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal><Tag>Nos expertises</Tag></Reveal>
        <Reveal delay={0.1}><h2 className="font-bold text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5 max-w-2xl tracking-tight">Trois métiers connectés pour une maison efficace</h2></Reveal>
        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <article id={s.id} className="group relative h-full rounded-3xl bg-night-2 border border-white/10 p-8 overflow-hidden hover:border-white/25 transition-colors">
                <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" style={{ background: s.color }} />
                <span className="relative w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `${s.color}1f`, color: s.color }}><s.icon size={26} /></span>
                <h3 className="relative text-2xl font-bold mt-6">{s.title}</h3>
                <p className="relative mt-3 text-white/60 leading-relaxed">{s.text}</p>
                <ul className="relative mt-6 flex flex-col gap-3">
                  {s.items.map(([Ic, t]) => (
                    <li key={t} className="flex items-center gap-3 text-sm text-white/85">
                      <span className="w-8 h-8 rounded-lg bg-night-3 flex items-center justify-center" style={{ color: s.color }}><Ic size={15} /></span>{t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Simulator() {
  const [surface, setSurface] = useState(30)
  const [bill, setBill] = useState(140)
  const [orient, setOrient] = useState('sud')
  const factor = { sud: 1, 'est-ouest': 0.85, nord: 0.6 }[orient]
  const kwc = Math.min(9, Math.round((surface / 5.5) * 10) / 10)
  const production = Math.round(kwc * 1200 * factor)
  const yearlyUse = Math.round((bill * 12) / 0.25)
  const selfUse = Math.min(production * 0.65, yearlyUse * 0.7)
  const savings = Math.round(selfUse * 0.25)
  const share = Math.min(100, Math.round((selfUse / yearlyUse) * 100))
  const fmt = (n) => n.toLocaleString('fr-FR')

  return (
    <section id="simulateur" className="py-24 bg-night-2 circuit">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal><Tag>Simulateur solaire</Tag></Reveal>
        <Reveal delay={0.1}><h2 className="font-bold text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5 tracking-tight">Combien pourriez-vous économiser ?</h2></Reveal>
        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          <Reveal className="rounded-3xl bg-night border border-white/10 p-8 flex flex-col gap-8">
            <div>
              <div className="flex justify-between text-sm"><span className="text-white/60">Surface de toit disponible</span><span className="font-bold">{surface} m²</span></div>
              <input type="range" min="10" max="60" step="1" value={surface} onChange={(e) => setSurface(+e.target.value)} className="volt w-full mt-4" />
            </div>
            <div>
              <div className="flex justify-between text-sm"><span className="text-white/60">Facture d’électricité mensuelle</span><span className="font-bold">{bill} €</span></div>
              <input type="range" min="40" max="400" step="5" value={bill} onChange={(e) => setBill(+e.target.value)} className="volt w-full mt-4" />
            </div>
            <div>
              <div className="text-sm text-white/60 mb-3">Orientation du toit</div>
              <div className="grid grid-cols-3 gap-2">
                {['sud', 'est-ouest', 'nord'].map((o) => (
                  <button key={o} onClick={() => setOrient(o)}
                    className={`py-3 rounded-xl text-sm font-semibold capitalize border transition-colors ${orient === o ? 'bg-volt text-night border-volt' : 'border-white/15 hover:border-white/40'}`}>{o}</button>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-gradient-to-br from-night-3 to-night border border-volt/30 p-5 sm:p-8 glow">
            <div className="grid grid-cols-2 gap-4">
              {[[Sun, 'Puissance conseillée', `${String(kwc).replace('.', ',')} kWc`], [Zap, 'Production / an', `${fmt(production)} kWh`],
                [Euro, 'Économies / an', `${fmt(savings)} €`], [Home, 'Autonomie estimée', `${share} %`]].map(([Ic, l, v]) => (
                <div key={l} className="rounded-2xl bg-night/60 border border-white/10 p-4 sm:p-5">
                  <Ic size={18} className="text-volt" />
                  <div className="text-xs text-white/50 mt-3">{l}</div>
                  <motion.div key={v} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="text-lg sm:text-2xl font-bold mt-1 whitespace-nowrap">{v}</motion.div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <div className="flex justify-between text-xs text-white/50"><span>Part de votre consommation couverte</span><span>{share} %</span></div>
              <div className="mt-2 h-3 rounded-full bg-night overflow-hidden">
                <motion.div className="h-full rounded-full bg-gradient-to-r from-volt to-mint" animate={{ width: `${share}%` }} transition={{ type: 'spring', stiffness: 80, damping: 20 }} />
              </div>
            </div>
            <p className="mt-6 text-xs text-white/40">Estimation indicative (base 0,25 €/kWh, 1 200 kWh/kWc/an). Une étude sur site est nécessaire pour un chiffrage précis.</p>
            <a href="#contact" className="mt-6 inline-flex items-center gap-2 bg-volt hover:bg-volt-2 text-night font-bold px-6 py-3.5 rounded-xl transition-colors">
              Recevoir mon étude gratuite <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-5">
        <Reveal><Tag>Méthode</Tag></Reveal>
        <Reveal delay={0.1}><h2 className="font-bold text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5 tracking-tight">Du premier appel à la mise en service</h2></Reveal>
        <div className="mt-14 relative">
          <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-volt via-cyan to-mint opacity-40" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="text-center">
                <div className="relative mx-auto w-14 h-14 rounded-2xl bg-night-2 border border-white/15 flex items-center justify-center text-volt"><s.icon size={22} /></div>
                <div className="mt-4 text-xs text-white/40 font-semibold">0{i + 1}</div>
                <h3 className="font-bold text-lg mt-1">{s.title}</h3>
                <p className="mt-1 text-sm text-white/55">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [filter, setFilter] = useState('tous')
  const labels = { electricite: 'Électricité', 'genie-climatique': 'Génie climatique', photovoltaique: 'Photovoltaïque' }
  const colors = { electricite: '#facc15', 'genie-climatique': '#38bdf8', photovoltaique: '#34d399' }
  const list = projects.filter((p) => filter === 'tous' || p.cat === filter)
  return (
    <section id="realisations" className="py-24 bg-paper text-night">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal><h2 className="font-bold text-[clamp(2rem,4vw,3.25rem)] leading-tight tracking-tight">Réalisations récentes</h2></Reveal>
          <div className="flex flex-wrap gap-2">
            {[['tous', 'Tous'], ...Object.entries(labels)].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${filter === k ? 'bg-night text-white' : 'bg-white border border-night/10 hover:border-night/40'}`}>{l}</button>
            ))}
          </div>
        </div>
        <motion.div layout className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.article key={p.title} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="rounded-3xl bg-white border border-night/10 p-7 hover:-translate-y-1 hover:shadow-xl transition-all">
                <div className="h-36 rounded-2xl bg-night circuit flex items-center justify-center relative overflow-hidden">
                  <div className="absolute w-32 h-32 rounded-full blur-2xl opacity-40" style={{ background: colors[p.cat] }} />
                  <p.icon size={46} style={{ color: colors[p.cat] }} className="relative" />
                </div>
                <span className="inline-block mt-5 text-xs font-semibold px-3 py-1 rounded-lg" style={{ background: `${colors[p.cat]}33` }}>{labels[p.cat]}</span>
                <h3 className="font-bold text-lg mt-3">{p.title}</h3>
                <div className="mt-2 text-sm font-semibold text-night/60">{p.meta}</div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Commitments() {
  const items = [[ShieldCheck, 'Garantie décennale', 'Sur toutes nos installations.'], [Clock, 'Dépannage 24 h', 'Intervention rapide en cas de panne.'],
    [Leaf, 'Énergie verte', 'Des solutions qui réduisent votre empreinte.'], [Gauge, 'Suivi connecté', 'Production et consommation sur votre mobile.']]
  return (
    <section className="py-20 bg-paper text-night border-t border-night/10">
      <div className="max-w-6xl mx-auto px-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map(([Ic, t, d], i) => (
          <Reveal key={t} delay={i * 0.06}>
            <div className="h-full rounded-3xl bg-white border border-night/10 p-6">
              <span className="w-11 h-11 rounded-xl bg-night text-volt flex items-center justify-center"><Ic size={20} /></span>
              <h3 className="font-bold mt-4">{t}</h3><p className="text-sm text-night/60 mt-1">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-5">
        <Reveal><Tag>FAQ</Tag></Reveal>
        <Reveal delay={0.1}><h2 className="font-bold text-[clamp(2rem,4vw,3.25rem)] mt-5 tracking-tight">Questions fréquentes</h2></Reveal>
        <div className="mt-10 flex flex-col gap-3">
          {faqs.map((f, i) => (
            <div key={f.q} className={`rounded-2xl border transition-colors ${open === i ? 'border-volt/40 bg-night-2' : 'border-white/10'}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-6 p-6 text-left">
                <span className="font-semibold">{f.q}</span>
                <span className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${open === i ? 'bg-volt text-night' : 'bg-night-3'}`}>{open === i ? <Minus size={16} /> : <Plus size={16} />}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="px-6 pb-6 text-white/65 leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [sent, setSent] = useState(false)
  const input = 'w-full bg-night border border-white/10 focus:border-volt rounded-xl outline-none px-4 py-3.5 placeholder:text-white/35 transition-colors'
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="rounded-[2rem] bg-night-2 border border-white/10 p-8 lg:p-14 grid lg:grid-cols-2 gap-12 relative overflow-hidden">
          <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-volt/10 blur-3xl" />
          <div className="relative">
            <Tag>Contact</Tag>
            <h2 className="font-bold text-[clamp(2rem,4vw,3.25rem)] leading-tight mt-5 tracking-tight">Parlons de votre projet énergie</h2>
            <p className="mt-4 text-white/60">Réponse sous 24 h, étude et devis gratuits.</p>
            <div className="mt-8 flex flex-col gap-4">
              {[[Phone, PHONE, `tel:${PHONE.replace(/\s/g, '')}`], [Mail, EMAIL, `mailto:${EMAIL}`], [MapPin, 'Intervention dans un rayon de 60 km', null]].map(([Ic, t, h]) => (
                <a key={t} href={h || undefined} className="flex items-center gap-3"><span className="w-10 h-10 rounded-xl bg-night-3 text-volt flex items-center justify-center"><Ic size={18} /></span>{t}</a>
              ))}
            </div>
          </div>
          <div className="relative">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 size={56} className="text-mint" />
                <h3 className="text-2xl font-bold mt-4">Demande envoyée</h3>
                <p className="mt-2 text-white/60">Un conseiller vous rappelle très vite.</p>
                <p className="mt-6 text-xs text-white/35">(Formulaire inactif : aucun message n’a été envoyé.)</p>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input required className={input} placeholder="Nom et prénom" />
                  <input required type="tel" className={input} placeholder="Téléphone" />
                </div>
                <input required type="email" className={input} placeholder="Email" />
                <select required defaultValue="" className={input}>
                  <option value="" disabled>Votre projet</option>
                  <option>Électricité / mise aux normes</option>
                  <option>Pompe à chaleur / climatisation</option>
                  <option>Panneaux solaires</option>
                  <option>Borne de recharge</option>
                  <option>Dépannage</option>
                </select>
                <textarea required rows={4} className={input} placeholder="Décrivez votre besoin" />
                <button className="mt-1 inline-flex items-center justify-center gap-2 bg-volt hover:bg-volt-2 text-night font-bold px-6 py-4 rounded-xl transition-colors">
                  Envoyer ma demande <ArrowUpRight size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-wrap items-center justify-between gap-6 text-sm text-white/50">
        <div className="flex items-center gap-2.5"><img src="/favicon.svg" alt="" className="w-8 h-8" /><span className="font-bold tracking-wider text-white">{BRAND}</span></div>
        <div className="flex flex-wrap gap-6">{services.map((s) => <a key={s.id} href={`#${s.id}`} className="hover:text-white">{s.title}</a>)}</div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/35">
        <DevCredit prefix={`© ${new Date().getFullYear()} ${BRAND} — `} />
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Simulator />
        <Process />
        <Projects />
        <Commitments />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

/* ---------- Mention de création (auteur + contacts) ---------- */
function DevCredit({ prefix = '', accent = 'text-white/80' }) {
  const pill = 'inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 font-semibold text-white/85 transition hover:bg-white/20'
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
      <span>{prefix}Site conçu et développé par <a href="https://ilyass-saber.web.app/" target="_blank" rel="noopener" title="Portfolio d'Ilyass SABER, développeur web" className="hover:underline underline-offset-2"><strong className={`font-semibold ${accent}`}>Ilyass SABER</strong></a></span>
      <span className="inline-flex gap-2">
        <a href="https://wa.me/212623160943" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12c0-5.4 4.4-9.8 9.8-9.8 2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2A11.8 11.8 0 0 0 12 .1C5.5.1.2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>
          WhatsApp
        </a>
        <a href="https://www.linkedin.com/in/saberilyass/" target="_blank" rel="noopener noreferrer" className={pill}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#5aa9ff" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>
          LinkedIn
        </a>
      </span>
    </span>
  )
}
