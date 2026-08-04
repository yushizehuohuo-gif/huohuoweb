import Link from "next/link";
import type { Note } from "@/lib/notes";

export default function NotesFragments({ notes }: { notes: Note[] }) {
  const recentNotes = notes.slice(0, 4);

  return (
    <section
      id="notes"
      aria-labelledby="notes-title"
      className="section-editorial bg-paper px-5 py-20 text-ink sm:px-8 md:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <header className="section-heading" data-reveal>
          <div>
            <p className="eyebrow eyebrow-accent">Recent notes</p>
            <h2 id="notes-title">留下来的灰烬</h2>
          </div>
          <Link href="/notes/" className="section-link">
            全部九篇 <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="notes-home-list border-y border-rule">
          {recentNotes.map((note, index) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}/`}
              className="note-home-row"
              data-reveal
            >
              <span className="micro-meta text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{note.title}</h3>
              <span className="micro-meta text-muted">{note.era}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
