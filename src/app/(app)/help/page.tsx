'use client'

import { ChevronDown, Search } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { type HelpTopic, helpSections, matchesTopic } from '@/components/help/content'
import HelpText from '@/components/help/HelpText'
import Card from '@/components/ui/Card'
import { useAuth } from '@/hooks/auth'

export default function HelpPage() {
    const { user } = useAuth()
    const [search, setSearch] = useState('')
    const [section, setSection] = useState('all')

    const costs = user?.credits.costs
    const sections = useMemo(() => (costs ? helpSections(costs) : []), [costs])
    const query = search.trim()

    // Searching looks through every section, whichever one is picked.
    const shown = sections
        .filter(s => query || section === 'all' || s.id === section)
        .map(s => ({ ...s, topics: query ? s.topics.filter(t => matchesTopic(t, query)) : s.topics }))
        .filter(s => s.topics.length)

    // /help#split-paragraph opens that answer.
    const ready = sections.length > 0
    useEffect(() => {
        if (!ready) return
        const openLinked = () => {
            const el = document.getElementById(window.location.hash.slice(1))
            if (!(el instanceof HTMLDetailsElement)) return
            el.open = true
            el.scrollIntoView({ block: 'start' })
        }
        openLinked()
        window.addEventListener('hashchange', openLinked)
        return () => window.removeEventListener('hashchange', openLinked)
    }, [ready])

    return (
        <div className="mx-auto max-w-3xl space-y-5">
            <div>
                <h1 className="text-2xl font-bold">Help</h1>
                <p className="mt-1 text-muted">How to use each feature, step by step.</p>
            </div>

            <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <input
                    type="search"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    aria-label="Search help"
                    placeholder="Search, e.g. split paragraph"
                    className="h-11 w-full rounded-xl border-line pl-10 text-sm focus:border-primary focus:ring-4 focus:ring-primary/15"
                />
            </div>

            {!query && (
                <div className="flex flex-wrap gap-2">
                    {[{ id: 'all', title: 'All' }, ...sections].map(s => (
                        <button
                            key={s.id}
                            type="button"
                            aria-pressed={section === s.id}
                            onClick={() => setSection(s.id)}
                            className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                                section === s.id ? 'border-primary bg-primary-mint/70 text-primary-deep' : 'border-line bg-surface text-muted hover:text-body'
                            }`}>
                            {s.title}
                        </button>
                    ))}
                </div>
            )}

            {shown.map(s => (
                <section key={s.id}>
                    <h2 className="mb-2 text-base font-semibold">{s.title}</h2>
                    <Card className="divide-y divide-line overflow-hidden">
                        {s.topics.map(t => (
                            <Topic key={t.id} topic={t} />
                        ))}
                    </Card>
                </section>
            ))}

            {ready && !shown.length && (
                <Card className="px-6 py-12 text-center">
                    <h2 className="text-lg font-semibold">No matches</h2>
                    <p className="mt-1 text-sm text-muted">Try a different word, such as “speaker” or “download”.</p>
                </Card>
            )}
        </div>
    )
}

function Topic({ topic: t }: { topic: HelpTopic }) {
    return (
        <details id={t.id} className="group scroll-mt-20">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 font-medium text-dark transition hover:bg-canvas sm:px-5 [&::-webkit-details-marker]:hidden">
                {t.title}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180" />
            </summary>
            <div className="space-y-3 px-4 pb-5 pt-1 text-[15px] leading-relaxed text-body sm:px-5">
                {t.intro && (
                    <p>
                        <HelpText text={t.intro} />
                    </p>
                )}
                {t.steps && (
                    <ol className="list-decimal space-y-1.5 pl-5 marker:font-semibold marker:text-primary">
                        {t.steps.map(step => (
                            <li key={step} className="pl-1">
                                <HelpText text={step} />
                            </li>
                        ))}
                    </ol>
                )}
                {t.bullets && (
                    <ul className="space-y-1.5">
                        {t.bullets.map(b => (
                            <li key={b}>
                                <HelpText text={b} />
                            </li>
                        ))}
                    </ul>
                )}
                {t.note && (
                    <p className="rounded-xl bg-canvas px-3.5 py-2.5 text-sm">
                        <HelpText text={t.note} />
                    </p>
                )}
            </div>
        </details>
    )
}
