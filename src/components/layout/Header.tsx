'use client'

import Link from 'next/link'
import { CircleHelp, CircleUserRound, Coins, LogOut, Settings, ShieldCheck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { LogoMark } from '@/components/Logo'
import type { AuthUser } from '@/types'
import { initials } from '@/utils/format'
import { canUseAdmin } from '@/components/admin/nav'

export default function Header({ user, onLogout }: { user: AuthUser; onLogout: () => void }) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const close = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false)
        document.addEventListener('mousedown', close)
        return () => document.removeEventListener('mousedown', close)
    }, [])

    return (
        <header className="pt-safe sticky top-0 z-30 border-b border-line bg-canvas/90 backdrop-blur">
            <div className="flex h-16 items-center justify-between px-4 sm:px-6">
                {/* Phones: compact brand like the mockup. md+: the sidebar already shows the logo. */}
                <Link href="/home" className="flex items-center gap-2.5 md:hidden">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-card">
                        <LogoMark size={28} />
                    </span>
                    <span className="text-lg font-bold text-dark">Traduksyon</span>
                </Link>
                <div className="hidden md:block" />

                <div className="flex items-center gap-2">
                {!user.credits.exempt && (
                    <Link
                        href="/billing"
                        title="Your credits"
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold ${
                            user.credits.balance < 0 || user.credits.low ? 'border-amber-200 bg-amber-50 text-amber-800' : 'border-line bg-white text-dark hover:border-primary'
                        }`}>
                        <Coins className="h-4 w-4 text-primary" />
                        {new Intl.NumberFormat('en-PH').format(user.credits.balance)}
                        <span className="hidden font-normal text-muted sm:inline">credits</span>
                    </Link>
                )}
                <div className="relative" ref={ref}>
                    <button
                        onClick={() => setOpen(o => !o)}
                        className="flex items-center gap-2 rounded-full p-1 text-muted hover:bg-white"
                        aria-label="Account menu">
                        <span className="hidden text-right text-sm sm:block">
                            <span className="block font-semibold text-dark">{user.name}</span>
                            <span className="block text-xs text-muted">{user.role}</span>
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-mint text-sm font-bold text-primary-deep">
                            {initials(user.name) || <CircleUserRound />}
                        </span>
                    </button>
                    {open && (
                        <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
                            <div className="border-b border-line px-4 py-3">
                                <div className="truncate text-sm font-semibold text-dark">{user.name}</div>
                                <div className="truncate text-xs text-muted">{user.email}</div>
                            </div>
                            <div className="py-1 text-sm" onClick={() => setOpen(false)}>
                                <MenuLink href="/settings" Icon={Settings} label="Settings" />
                                <MenuLink href="/billing" Icon={Coins} label="Credits" />
                                <MenuLink href="/help" Icon={CircleHelp} label="Help" />
                                {canUseAdmin(user) && <MenuLink href="/admin" Icon={ShieldCheck} label="Admin console" />}
                                <button onClick={onLogout} className="flex w-full items-center gap-3 px-4 py-2.5 text-danger hover:bg-red-50">
                                    <LogOut className="h-4 w-4" /> Log out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                </div>
            </div>
        </header>
    )
}

function MenuLink({ href, Icon, label }: { href: string; Icon: any; label: string }) {
    return (
        <Link href={href} className="flex items-center gap-3 px-4 py-2.5 text-body hover:bg-canvas">
            <Icon className="h-4 w-4 text-muted" /> {label}
        </Link>
    )
}
