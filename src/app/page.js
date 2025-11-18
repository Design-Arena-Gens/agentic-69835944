import ContactForm from '@/components/ContactForm';

const trustLogos = [
  'NeuralWave Labs',
  'Finex Capital',
  'Hyperloop Logistics',
  'Sidera Retail',
  'NovaCare Health',
  'Axion Automotive'
];

const solutions = [
  {
    title: 'Dashboard cognitive',
    description: 'Interfacce predittive che leggono i tuoi dati in tempo reale e suggeriscono la prossima mossa prima di pensare alla domanda.',
    metrics: ['+38% efficienza operativa', 'Insight in 3 sec', 'Automazioni plug&play']
  },
  {
    title: 'Automazioni omnicanale',
    description: 'Workflow orchestrati tra email, chat, voce e CRM per eliminare i colli di bottiglia e scalare in modo intelligente.',
    metrics: ['Riduzione costi -42%', 'Tempo di risposta 1.5s', 'Handoff umano smart']
  },
  {
    title: 'Marketing predittivo',
    description: 'Campagne creative generate dall’AI, ottimizzate con modelli proprietari e testate su micro-segmenti reali.',
    metrics: ['ROI x4', 'Copy dinamici', 'Analisi sentiment live']
  },
  {
    title: 'Siti & ecosistemi digitali',
    description: 'Esperienze web fluidissime, integrate con modelli generativi, chatbot e sistemi di vendita iper-personalizzati.',
    metrics: ['Lancio in 30 giorni', 'UX modulare', 'Integrazioni no-limiti']
  }
];

const benefits = [
  {
    title: 'Strategia guidata dai dati',
    description: 'Blueprint completo dalla discovery all’implementazione, con KPI misurabili e priorità settimanali.'
  },
  {
    title: 'Tecnologie proprietarie',
    description: 'Stack modulare con modelli GPT personalizzati, agenti autonomi e infrastruttura serverless su misura.'
  },
  {
    title: 'Team cross-disciplinare',
    description: 'AI strategist, designer esperienziali, ingegneri ML e growth specialist lavorano in parallelo per non perdere momentum.'
  }
];

const process = [
  {
    step: '01',
    title: 'AI Vision Sprint',
    description:
      'Workshop immersivo da 3 ore per mappare opportunità, gap e quick-win. Generiamo un piano operativo con roadmap a 90 giorni.'
  },
  {
    step: '02',
    title: 'Prototipo e orchestrazione',
    description:
      'Costruiamo MVP intelligenti, integriamo i tuoi sistemi e addestriamo modelli customizzati sui tuoi dati proprietari.'
  },
  {
    step: '03',
    title: 'Deploy e accelerazione',
    description:
      'Attiviamo dashboard, automazioni e campagne, monitoriamo le metriche chiave e ottimizziamo in continuo con feedback loop.'
  }
];

const caseStudies = [
  {
    name: 'Finex Capital',
    result: 'Pipeline 100% automatizzata con scoring AI: +62% lead qualificati in 6 settimane.',
    tag: 'Finanza',
    gradient: 'from-brand-500/70 via-purple-500/50 to-pink-500/40'
  },
  {
    name: 'NovaCare Health',
    result: 'Assistente clinico virtuale + integrazione EMR: riduzione ticket ripetitivi -54%.',
    tag: 'HealthTech',
    gradient: 'from-emerald-400/60 via-brand-500/40 to-sky-500/40'
  },
  {
    name: 'Sidera Retail',
    result: 'Marketing predittivo omnicanale: ROI campagne social moltiplicato x5 in 90 giorni.',
    tag: 'Retail',
    gradient: 'from-orange-400/60 via-rose-500/50 to-brand-500/40'
  }
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 pb-24 pt-32 md:px-10">
      <section className="flex flex-col gap-12 text-center md:text-left">
        <div className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-xs font-medium uppercase tracking-[0.35em] text-slate-300 md:self-start">
          Agenzia AI full-stack
        </div>
        <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="space-y-8">
            <h1 className="text-4xl font-bold leading-[1.05] text-white md:text-6xl">
              Creiamo sistemi di Intelligenza Artificiale che trasformano il tuo business da subito.
            </h1>
            <p className="text-lg text-slate-300 md:text-xl">
              Dalla strategia alla messa online: costruiamo dashboard cognitive, automazioni end-to-end, marketing predittivo e siti web futuristici. Agile, personalizzato, misurabile.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#contatto" className="btn-primary">
                Prenota la tua sessione strategica gratuita
              </a>
              <a href="#metodo" className="btn-secondary">
                Esplora il nostro metodo
              </a>
            </div>
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-800/60 bg-slate-900/40 p-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Risultati garantiti</p>
                <p className="text-base font-semibold text-white">ROI medio x3 nelle prime 12 settimane</p>
              </div>
              <div className="flex gap-6 text-sm text-slate-300">
                <span>+25 aziende scalate nel 2024</span>
                <span>Team dedicato multidisciplinare</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 -top-6 h-24 w-24 rounded-3xl bg-gradient-to-br from-brand-500/40 via-purple-500/30 to-pink-500/20 blur-3xl" />
            <div className="card relative overflow-hidden">
              <div className="absolute left-10 top-10 h-28 w-28 rounded-full bg-gradient-to-br from-brand-500 via-purple-500 to-pink-500 opacity-40 blur-3xl" />
              <div className="relative space-y-6">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Ecosistema AI modulare</p>
                <h2 className="text-2xl font-semibold text-white">
                  Un’unica piattaforma. Tutto il tuo business, amplificato.
                </h2>
                <ul className="space-y-4 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-400" />
                    Insight predittivi su vendite, supply chain e customer success.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-400" />
                    Assistenti vocali e chatbot addestrati sui dati della tua azienda.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-400" />
                    Automazioni marketing + CRM con intelligenza conversazionale.
                  </li>
                </ul>
                <p className="text-xs text-slate-400">
                  Ogni soluzione è progettata per integrarsi perfettamente con i tuoi stack esistenti e creare vantaggio competitivo immediato.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6" id="clienti">
        <p className="section-title text-center md:text-left">Scelti da brand visionari</p>
        <div className="glass gradient-border flex flex-wrap items-center justify-center gap-8 rounded-3xl px-10 py-8 md:justify-between">
          {trustLogos.map((logo) => (
            <span key={logo} className="text-sm font-semibold uppercase tracking-[0.35em] text-slate-400">
              {logo}
            </span>
          ))}
        </div>
      </section>

      <section className="space-y-10" id="soluzioni">
        <div className="space-y-4">
          <p className="section-title">Soluzioni su misura</p>
          <h2 className="section-heading">End-to-end AI per ogni dipartimento</h2>
          <p className="section-description">
            Co-creiamo sistemi intelligenti che parlano la lingua del tuo mercato, integrano i tuoi dati e trasformano ogni touchpoint in un vantaggio competitivo.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {solutions.map((solution) => (
            <div key={solution.title} className="card flex flex-col gap-6">
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-white">{solution.title}</h3>
                <p className="text-sm text-slate-300">{solution.description}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {solution.metrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-100"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]" id="metodo">
        <div className="space-y-6">
          <p className="section-title">Perché sceglierci</p>
          <h2 className="section-heading">Trasformazione guidata da AI, pronta a scalare</h2>
          <p className="section-description">
            Allineiamo strategia, tecnologia e crescita. Lavoriamo con sprint intensivi, cicli di feedback continui e modelli proprietari calibrati sui tuoi dati.
          </p>
          <div className="grid gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="card p-6">
                <h3 className="text-xl font-semibold text-white">{benefit.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card flex flex-col justify-between gap-6 overflow-hidden">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-brand-200">360° AI Delivery</p>
            <h3 className="text-3xl font-semibold text-white">Dati proprietari, modelli dedicati, crescita esponenziale.</h3>
            <p className="text-sm text-slate-300">
              Abbiamo costruito sistemi per fintech, retail, healthtech e industria. Ogni progetto combina design esperienziale, automazioni intelligenti e strategie growth data-driven.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-slate-200">
            <div className="flex items-center justify-between rounded-2xl border border-slate-800/70 bg-slate-900/50 px-5 py-4">
              <span>Tempo medio di go-live</span>
              <span className="font-semibold text-brand-200">45 giorni</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-800/70 bg-slate-900/50 px-5 py-4">
              <span>Accelerazione revenue</span>
              <span className="font-semibold text-brand-200">+78%</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-800/70 bg-slate-900/50 px-5 py-4">
              <span>Soddisfazione stakeholder</span>
              <span className="font-semibold text-brand-200">9.6 / 10</span>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-10" id="processo">
        <div className="space-y-4">
          <p className="section-title">Metodo proprietario</p>
          <h2 className="section-heading">Dalla vision all’adozione totale in tre fasi</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {process.map((item) => (
            <div key={item.step} className="card space-y-4">
              <span className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-200">{item.step}</span>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-10" id="casi">
        <div className="space-y-4">
          <p className="section-title">Case study</p>
          <h2 className="section-heading">Risultati concreti, in tempi rapidi</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((item) => (
            <div key={item.name} className="card flex h-full flex-col justify-between bg-gradient-to-br p-7 text-left text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">{item.tag}</p>
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">{item.name}</h3>
                <p className="text-sm text-slate-100">{item.result}</p>
              </div>
              <div className={`mt-6 h-1 w-full rounded-full bg-gradient-to-r ${item.gradient}`} />
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]" id="contatto">
        <div className="space-y-6">
          <p className="section-title">Parliamo del tuo progetto</p>
          <h2 className="section-heading">Prenota la tua consulenza strategica gratuita</h2>
          <p className="section-description">
            In 30 minuti identifichiamo il massimo potenziale di automazione e crescita data-driven per la tua azienda. Nessun vincolo: solo valore immediato.
          </p>
          <ul className="space-y-4 text-sm text-slate-300">
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-brand-400 text-[10px] font-semibold text-brand-200">1</span>
              Valutazione gratuita dell’attuale stack tecnologico e delle opportunità AI.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-brand-400 text-[10px] font-semibold text-brand-200">2</span>
              Bozza di roadmap con quick-win e priorità strategiche a 90 giorni.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-brand-400 text-[10px] font-semibold text-brand-200">3</span>
              Accesso a un growth partner dedicato per scalare con fiducia.
            </li>
          </ul>
        </div>
        <ContactForm />
      </section>

      <footer className="flex flex-col gap-6 border-t border-slate-800/60 pt-10 text-sm text-slate-400">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <span className="text-base font-semibold text-white">LuminaForge AI Agency</span>
          <div className="flex flex-wrap gap-4 uppercase tracking-[0.3em]">
            <a href="#soluzioni" className="hover:text-brand-200">Soluzioni</a>
            <a href="#metodo" className="hover:text-brand-200">Metodo</a>
            <a href="#casi" className="hover:text-brand-200">Case study</a>
            <a href="#contatto" className="hover:text-brand-200">Contatto</a>
          </div>
        </div>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} LuminaForge. Tutti i diritti riservati.</p>
          <p id="privacy">P.IVA 1122334455 · Via Galileo Ferraris 14, Milano · privacy@luminaforge.ai</p>
        </div>
      </footer>
    </main>
  );
}
