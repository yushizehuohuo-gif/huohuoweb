import { formatWorkType, type Work } from "@/lib/works";

const coverNumbers: Record<string, string> = {
  boommunity: "01",
  "dota2-community": "02",
  "dota2-visual": "03",
};

function CoverGraphic({ work }: { work: Work }) {
  if (work.visual === "signals") {
    return (
      <div className="work-cover__signal">
        <span />
        <span />
        <span />
        <span />
        <i />
        <i />
        <i />
      </div>
    );
  }

  if (work.visual === "community") {
    return (
      <div className="work-cover__community">
        <span>DOTA2</span>
        <span>TI</span>
        <i />
        <i />
      </div>
    );
  }

  return (
    <div className="work-cover__characters">
      <span />
      <span />
      <span />
      <i />
      <i />
    </div>
  );
}

export default function WorkCover({ work }: { work: Work }) {
  const coverNumber = coverNumbers[work.slug] ?? "00";

  return (
    <div aria-hidden="true" className="work-cover" data-cover={work.visual}>
      <div className="work-cover__meta micro-meta">
        <span>HUOHUO / {coverNumber}</span>
        <span>{work.period}</span>
      </div>

      <CoverGraphic work={work} />

      <div className="work-cover__title-group">
        <p className="eyebrow">{formatWorkType(work.type)}</p>
        <p className="work-cover__title">{work.title}</p>
      </div>
    </div>
  );
}
