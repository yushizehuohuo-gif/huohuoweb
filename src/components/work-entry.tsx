import Link from "next/link";
import WorkCover from "@/components/work-cover";
import {
  formatWorkStatus,
  formatWorkType,
  type Work,
} from "@/lib/works";

export default function WorkEntry({
  work,
  index,
}: {
  work: Work;
  index: number;
}) {
  return (
    <Link
      href={`/works/${work.slug}/`}
      className="work-index-entry group"
      data-index={String(index + 1).padStart(2, "0")}
    >
      <WorkCover work={work} />

      <div className="work-index-entry__copy">
        <div className="micro-meta flex items-center justify-between gap-4 text-muted">
          <span>{work.period}</span>
          <span>{formatWorkStatus(work.status)}</span>
        </div>

        <div>
          <p className="eyebrow eyebrow-accent">
            {formatWorkType(work.type)}
          </p>
          <h2>{work.title}</h2>
        </div>

        <p>{work.description}</p>

        <div className="flex flex-wrap gap-2">
          {work.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <span className="work-index-entry__arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </Link>
  );
}
