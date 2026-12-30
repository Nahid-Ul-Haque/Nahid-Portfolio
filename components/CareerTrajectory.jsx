export default function CareerTrajectory({
  experience = [],
  education = [],
  story = null,
}) {
  return (
    <section id="resume" className="border-b border-stroke/60 py-16 sm:py-24">
      <div className="mx-auto max-w-260 px-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            03 // System.Log(History)
          </p>
          <h2 className="mt-2 font-serif italic text-3xl text-text sm:text-5xl">
            Career Trajectory
          </h2>
        </div>

        {/* 1. Work History — একটার নিচে আরেকটা */}
        <div className="mt-10">
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
            Work History
          </h3>

          <div className="mt-5 space-y-5 border-l border-stroke pl-5">
            {experience.map((item, idx) => (
              <article
                key={`${item.company}-${item.period}-${idx}`}
                className="relative rounded-2xl border border-stroke bg-surface p-5 transition hover:border-accent/70"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-6.5 top-6 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg"
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-base font-semibold text-text sm:text-lg">
                    {item.role}
                  </h4>
                  <span className="text-xs text-accent">{item.period}</span>
                </div>

                <p className="mt-1 text-xs text-text-muted sm:text-sm">
                  {item.company}
                  {item.employmentType ? ` · ${item.employmentType}` : ""}
                  {item.location ? ` · ${item.location}` : ""}
                  {item.duration ? ` (${item.duration})` : ""}
                </p>

                {item.highlights?.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-text-muted sm:text-sm">
                    {item.highlights.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* 2. Education History — Work History-এর ঠিক নিচে */}
        <div className="mt-12">
          <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-text-muted">
            Education History
          </h3>

          <div className="mt-5 space-y-4">
            {education.map((edu, idx) => (
              <article
                key={`${edu.institution}-${edu.period}-${idx}`}
                className="rounded-2xl border border-stroke bg-surface p-5 transition hover:border-accent/70"
              >
                <p className="text-xs text-accent">{edu.period}</p>
                <h4 className="mt-1 text-sm font-semibold text-text sm:text-base">
                  {edu.institution}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-text-muted sm:text-sm">
                  {edu.degree}
                </p>
                {/* {edu.grade && (
                  <p className="mt-2 text-xs text-text-muted">
                    Grade: {edu.grade}
                  </p>
                )} */}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
