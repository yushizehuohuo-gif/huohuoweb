import Link from "next/link";

const visualStudies = [
  {
    label: "01 / Character",
    title: "角色与轮廓",
    mode: "character",
  },
  {
    label: "02 / Editorial",
    title: "编辑与活动视觉",
    mode: "editorial",
  },
  {
    label: "03 / Systems",
    title: "界面与信息秩序",
    mode: "system",
  },
] as const;

function VisualStudy({
  study,
}: {
  study: (typeof visualStudies)[number];
}) {
  return (
    <figure className="visual-study" data-mode={study.mode} data-reveal>
      <div className="visual-study__field" aria-hidden="true">
        <span className="visual-study__shape visual-study__shape--a" />
        <span className="visual-study__shape visual-study__shape--b" />
        <span className="visual-study__shape visual-study__shape--c" />
        <i>HUOHUO</i>
      </div>
      <figcaption>
        <span className="micro-meta">{study.label}</span>
        <strong>{study.title}</strong>
      </figcaption>
    </figure>
  );
}

export default function VisualField() {
  return (
    <section
      id="visual"
      aria-labelledby="visual-title"
      className="section-editorial visual-section px-5 py-20 text-paper sm:px-8 md:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <header className="section-heading section-heading--dark" data-reveal>
          <div>
            <p className="eyebrow">Visual archive</p>
            <h2 id="visual-title">图像</h2>
          </div>
          <Link href="/visual/" className="section-link section-link--light">
            打开视觉档案 <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="visual-study-grid">
          {visualStudies.map((study) => (
            <VisualStudy key={study.label} study={study} />
          ))}
        </div>
      </div>
    </section>
  );
}
