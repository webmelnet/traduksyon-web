import { ArrowUpToLine, Eye, EyeOff, Pencil, Scissors, Trash2 } from 'lucide-react'
import React from 'react'

/** The same icons as the buttons on the transcript page. */
const ICONS: Record<string, any> = { merge: ArrowUpToLine, split: Scissors, edit: Pencil, ignore: EyeOff, restore: Eye, trash: Trash2 }

/** Renders the **bold** and :icon: markup used in content.ts. */
export default function HelpText({ text }: { text: string }) {
    return (
        <>
            {text.split(/(\*\*.+?\*\*|:[a-z]+:)/g).map((part, i) => {
                if (part.startsWith('**')) {
                    return (
                        <strong key={i} className="font-semibold text-dark">
                            {part.slice(2, -2)}
                        </strong>
                    )
                }
                const Icon = ICONS[part.slice(1, -1)]
                if (part.startsWith(':') && Icon) {
                    return (
                        <span key={i} aria-hidden className="mx-0.5 inline-flex h-6 w-6 items-center justify-center rounded-md bg-primary-mint/60 align-middle text-primary-deep">
                            <Icon className="h-3.5 w-3.5" />
                        </span>
                    )
                }
                return <React.Fragment key={i}>{part}</React.Fragment>
            })}
        </>
    )
}
