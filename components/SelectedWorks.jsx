export default function SelectedWorks({ projects }) {
  return (
    <section id="work" className="border-b border-stroke/60 py-16 sm:py-24">
      <div className="mx-auto max-w-260 px-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
              02 // Archive
            </p>
            <h2 className="mt-2 font-serif italic text-3xl text-text sm:text-5xl">
              Selected Works
            </h2>
          </div>
          <p className="max-w-md text-xs text-text-muted sm:text-sm">
            Architecture notes, role boundaries, and verified repositories.
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-2xl border border-stroke bg-surface p-6 transition duration-300 hover:border-accent/80 hover:shadow-[0_0_32px_var(--accent-soft)] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-stroke bg-surface-elevated px-3 py-1 text-xs font-semibold text-accent">
                    {project.code}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-text-muted">
                    {project.category}
                  </span>
                </div>
                <span className="text-xs text-text-muted">{project.role}</span>
              </div>

              <h3 className="mt-4 font-serif italic text-2xl text-text sm:text-3xl">
                {project.name}
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
                {project.summary}
              </p>

              <div className="mt-5 grid gap-4 border-t border-stroke/70 pt-5 text-xs sm:grid-cols-2 sm:text-sm">
                <div>
                  <p className="font-semibold uppercase tracking-[0.16em] text-text">
                    Problem
                  </p>
                  <p className="mt-1 leading-relaxed text-text-muted">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <p className="font-semibold uppercase tracking-[0.16em] text-text">
                    Solution
                  </p>
                  <p className="mt-1 leading-relaxed text-text-muted">
                    {project.solution}
                  </p>
                </div>
              </div>

              {project.tech?.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-stroke bg-surface-elevated px-3 py-1 text-xs text-text"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-on-accent transition hover:bg-accent-hover"
                  >
                    Live Demo →
                  </a>
                ) : (
                  <span className="rounded-full border border-stroke/70 px-3.5 py-2 text-xs text-text-muted">
                    Live URL Pending
                  </span>
                )}

                {project.codeUrl ? (
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-stroke bg-surface-elevated px-4 py-2 text-xs font-medium text-text transition hover:border-accent hover:text-accent"
                  >
                    GitHub Repo
                  </a>
                ) : (
                  <span className="rounded-full border border-stroke/70 px-3.5 py-2 text-xs text-text-muted">
                    Repo Pending
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
