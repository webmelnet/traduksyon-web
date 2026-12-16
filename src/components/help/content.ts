import type { CreditCosts } from '@/types'
import { formatCredits } from '@/utils/credits'

/**
 * Help page content. Plain strings so they can be searched, with two bits of markup (see HelpText):
 * **bold** for on-screen labels and :icon: for a button's icon (names in HelpText's ICONS).
 * Keep the labels in step with the screens they describe.
 */
export interface HelpTopic {
    /** Also the link: /help#split-paragraph */
    id: string
    title: string
    intro?: string
    steps?: string[]
    bullets?: string[]
    note?: string
    /** Other words people may search for. */
    keywords?: string
}

export interface HelpSection {
    id: string
    title: string
    topics: HelpTopic[]
}

export function helpSections(costs: CreditCosts): HelpSection[] {
    const perMinute = formatCredits(costs.transcription_per_minute)
    const hour = 60 * costs.transcription_per_minute + costs.minutes + costs.report

    return [
        {
            id: 'recordings',
            title: 'Recordings',
            topics: [
                {
                    id: 'upload-audio',
                    title: 'How to upload audio',
                    keywords: 'video file mp3 transcribe new transcription record',
                    steps: [
                        'On Home, click **Upload a recording**. You can also click **New transcription** in My meetings.',
                        'Choose your file, or drag it into the box. The box shows the largest size allowed.',
                        'Check the **Title**, then choose the **Spoken language**. Use **Auto-detect** for mixed speech or Taglish.',
                        'Choose the **Number of speakers**, or leave it on **Detect automatically**.',
                        'Choose a **Transcript style**.',
                        'Optional: add names, places and local words under **Names & special words** so they are spelled correctly.',
                        'Click **Upload & transcribe**.',
                    ],
                    note: 'Keep the page open until the upload finishes. You can leave while it transcribes; the recording shows **Ready** in My meetings when it is done.',
                },
                {
                    id: 'transcript-style',
                    title: 'How to choose between Verbatim and Clean',
                    keywords: 'mode in toto filler uh um style',
                    bullets: [
                        '**Verbatim** keeps every word as spoken, including “uh”, “um”, repeats and sounds like (laughter).',
                        '**Clean (in toto)** is the complete transcript without fillers and false starts. Nothing is summarized.',
                    ],
                    note: 'You can’t change the style after uploading. To switch, upload the recording again, which uses credits again.',
                },
                {
                    id: 'find-recording',
                    title: 'How to find a recording',
                    keywords: 'search old meeting',
                    intro: 'Open My meetings and type part of the title in **Search by title**. Minutes and Committee reports have the same search box.',
                },
                {
                    id: 'delete-recording',
                    title: 'How to delete a recording',
                    keywords: 'remove trash',
                    steps: ['Open the recording and click the trash button :trash:.', 'Click **Delete** to confirm.'],
                    note: 'This permanently removes the audio, the transcript and any minutes made from it. Finished committee reports are kept. Download anything you need first.',
                },
            ],
        },
        {
            id: 'paragraphs',
            title: 'Editing paragraphs',
            topics: [
                {
                    id: 'paragraph-buttons',
                    title: 'Where to find the paragraph buttons',
                    keywords: 'missing icons tools cannot see',
                    intro: 'Open a recording and stay on the **By speaker** tab. The buttons are at the top right of each paragraph. On a computer, move your mouse over the paragraph to see them.',
                    bullets: [
                        ':merge: Merge with the paragraph above',
                        ':split: Split the paragraph',
                        ':edit: Edit the words',
                        ':ignore: Ignore (hide) the paragraph',
                        ':restore: Restore an ignored paragraph',
                    ],
                    note: 'The first paragraph has no merge button because nothing is above it. A one-word paragraph can’t be split.',
                },
                {
                    id: 'edit-paragraph',
                    title: 'How to edit a paragraph',
                    keywords: 'correct fix wrong word spelling typo change text',
                    steps: [
                        'Click the pencil :edit: on the paragraph. The audio pauses.',
                        'Correct the text. Click **Play this part** to hear it again.',
                        'Click **Save**, or press Ctrl+Enter. Press Esc to cancel.',
                    ],
                    note: 'The paragraph is then marked **edited**. The audio itself never changes.',
                },
                {
                    id: 'split-paragraph',
                    title: 'How to split a paragraph',
                    keywords: 'two people separate divide scissors cut line',
                    intro: 'Split a paragraph when two people ended up in one.',
                    steps: [
                        'Click the scissors :split: on the paragraph.',
                        'Click the first word the other person said. Click a different word to move the split.',
                        'Next to **Second part said by**, choose the speaker.',
                        'Optional: click **Play around the split** to check the spot.',
                        'Click **Split line**.',
                    ],
                    note: 'To undo a split, merge the second part back into the first.',
                },
                {
                    id: 'merge-paragraphs',
                    title: 'How to merge paragraphs',
                    keywords: 'join combine undo split line',
                    steps: ['Find the lower of the two paragraphs.', 'Click the up arrow :merge:. It joins the paragraph above straight away.'],
                    note: 'The merged paragraph keeps the speaker of the upper one. To undo a merge, split the paragraph again.',
                },
                {
                    id: 'ignore-paragraph',
                    title: 'How to hide or ignore a paragraph',
                    keywords: 'delete remove exclude leave out eye',
                    steps: ['Click the crossed-out eye :ignore: on the paragraph.', 'The text turns gray and is marked **Deleted · not in exports**.'],
                    note: 'It is left out of copied text, downloads, and any minutes or reports you create from the transcript afterwards. Nothing is lost: you can restore it any time. At least one paragraph must stay included.',
                },
                {
                    id: 'restore-paragraph',
                    title: 'How to restore an ignored paragraph',
                    keywords: 'unhide bring back undelete show',
                    intro: 'Click the open eye :restore: on the gray paragraph. It is included again straight away.',
                },
            ],
        },
        {
            id: 'speakers',
            title: 'Speakers',
            topics: [
                {
                    id: 'rename-speaker',
                    title: 'How to change a speaker’s name',
                    keywords: 'rename speaker a b person',
                    steps: ['In the **Speakers** box on the transcript page, click **Rename**.', 'Type the real name for each speaker.', 'Click **Save names**.'],
                    note: 'The name changes in every paragraph by that speaker. Do this before creating minutes, so they use real names.',
                },
                {
                    id: 'change-speaker',
                    title: 'How to change who said a paragraph',
                    keywords: 'wrong person speaker reassign',
                    steps: ['Click the speaker’s name at the top of the paragraph.', 'Pick the correct person.'],
                    note: 'Only that paragraph changes.',
                },
                {
                    id: 'add-speaker',
                    title: 'How to add a new speaker',
                    keywords: 'another person missing create',
                    steps: [
                        'Click the speaker’s name on a paragraph the new person said.',
                        'Choose **New speaker** at the bottom of the list. The paragraph moves to the new speaker.',
                        'Click **Rename** in the **Speakers** box to give them a name.',
                    ],
                    note: 'If the new person said only part of a paragraph, split it and choose **New speaker** for the second part.',
                },
            ],
        },
        {
            id: 'listen-download',
            title: 'Listening & downloading',
            topics: [
                {
                    id: 'listen',
                    title: 'How to listen while you read',
                    keywords: 'play audio jump seek word',
                    intro: 'Press play at the top of the transcript. The word being spoken is highlighted. Click any word or time to jump to that point in the audio.',
                },
                {
                    id: 'timestamps',
                    title: 'How to show or hide timestamps',
                    keywords: 'time',
                    intro: 'Tick or untick **Timestamps** above the transcript. Your choice also applies to copied text and downloads.',
                },
                {
                    id: 'download',
                    title: 'How to copy or download a transcript',
                    keywords: 'export word docx pdf txt save print',
                    bullets: ['**Copy** puts the whole transcript on your clipboard.', '**Download** saves it as Word (.docx), PDF or plain text (.txt).'],
                    note: 'Both use your corrections and speaker names, and leave out ignored paragraphs.',
                },
            ],
        },
        {
            id: 'minutes-reports',
            title: 'Minutes & reports',
            topics: [
                {
                    id: 'create-minutes',
                    title: 'How to create minutes of meeting',
                    keywords: 'ai summary action items decisions',
                    steps: [
                        'Open a finished transcript and click **Minutes**, or go to Minutes and click **Create minutes**.',
                        'Choose **From a transcript**, or **From a recording** to upload audio and get the transcript and minutes together.',
                        'Choose **Full English** or **Full Tagalog**.',
                        'Optional: add the agenda, attendees or what to focus on under **Extra context**.',
                        'Click **Create minutes**.',
                    ],
                    note: 'Minutes are written by AI. Check names, figures and dates before you share them.',
                },
                {
                    id: 'create-report',
                    title: 'How to create a committee report',
                    keywords: 'summarize sangguniang summary ai',
                    steps: [
                        'Open finished minutes and click **Committee report**, or go to Committee reports and click **Create report**.',
                        'Choose **From minutes of meeting** (best, because it uses your reviewed minutes) or **From a transcript**.',
                        'Choose **Full English** or **Full Tagalog**.',
                        'Optional: add the committee name, report number and members under **Committee details**.',
                        'Click **Create report**.',
                    ],
                    note: 'On a phone, open Committee reports from **Summarize** on the Home page.',
                },
                {
                    id: 'edit-minutes',
                    title: 'How to edit or download minutes and reports',
                    keywords: 'change export word pdf copy',
                    intro: 'Open the minutes or report. Click **Edit** to change any section, or use **Copy** and **Download** as you do for transcripts.',
                },
                {
                    id: 'regenerate',
                    title: 'I corrected the transcript. Why didn’t my minutes change?',
                    keywords: 'regenerate update redo rewrite language',
                    intro: 'Existing minutes don’t update on their own. Open them and click **Regenerate**. You can also change the language there.',
                    note: 'Regenerating replaces any edits you made to the minutes and uses credits again. Reports work the same way.',
                },
                {
                    id: 'translate',
                    title: 'Can I translate a transcript?',
                    keywords: 'translation english tagalog language',
                    intro: 'Not yet. Translate is coming soon. You can already get minutes and committee reports in full English or full Tagalog.',
                },
            ],
        },
        {
            id: 'credits-account',
            title: 'Credits & account',
            topics: [
                {
                    id: 'credit-costs',
                    title: 'How many credits do things use?',
                    keywords: 'price cost pay free',
                    bullets: [
                        `**Transcription:** ${perMinute} per minute of audio, rounded up to the next minute`,
                        `**Minutes of meeting:** ${formatCredits(costs.minutes)} each`,
                        `**Committee report:** ${formatCredits(costs.report)} each`,
                    ],
                    note: `A one-hour meeting with minutes and a report uses ${formatCredits(hour)}. Editing, copying and downloading are free.`,
                },
                {
                    id: 'buy-credits',
                    title: 'How to buy credits',
                    keywords: 'top up payment gcash maya card pack',
                    steps: ['Open Credits from the menu, or click your balance at the top of the page.', 'Choose a pack and click **Buy**.', 'Pay with one of the methods shown on the page.'],
                },
                {
                    id: 'failed',
                    title: 'My transcription failed. Did I lose my credits?',
                    keywords: 'error refund retry',
                    intro: 'No. Credits for a failed job are returned automatically. Click **Try again** to rerun it, which uses the credits again.',
                },
                {
                    id: 'files-languages',
                    title: 'Which files and languages work?',
                    keywords: 'format mp3 mp4 m4a wav bicol masbateno tagalog english taglish',
                    bullets: [
                        '**Files:** common audio and video, including MP3, WAV, M4A, AAC, OGG, FLAC, WebM, MP4 and MOV.',
                        '**Languages:** English, Tagalog/Filipino and mixed Taglish. Bicol and Masbateño are in beta, so expect more words to correct.',
                    ],
                },
                {
                    id: 'account',
                    title: 'How to change your name, email or password',
                    keywords: 'profile settings forgot reset',
                    intro: 'Open Settings. Edit your profile and click **Save changes**, or fill in **Change password** and click **Update password**.',
                    note: 'Forgot your password? Click **Forgot password?** on the login page to get a reset link by email.',
                },
                {
                    id: 'install',
                    title: 'How to install the app',
                    keywords: 'phone android iphone home screen desktop',
                    bullets: [
                        '**Android or computer (Chrome or Edge):** open Settings and click **Install**, or choose **Install app** in the browser menu.',
                        '**iPhone or iPad:** tap **Share**, then **Add to Home Screen**.',
                    ],
                },
            ],
        },
    ]
}

const normalize = (s: string) =>
    s
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/\*\*|:[a-z]+:/g, '')
        .replace(/’/g, "'")
        .toLowerCase()

/** Every typed word must appear somewhere in the topic. */
export function matchesTopic(t: HelpTopic, query: string): boolean {
    const text = normalize([t.title, t.intro, ...(t.steps ?? []), ...(t.bullets ?? []), t.note, t.keywords].filter(Boolean).join(' '))
    return normalize(query)
        .split(/\s+/)
        .every(word => text.includes(word))
}
