import { PROJECTS } from "../../constants/index.js";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";

const primaryProjects = PROJECTS.slice(0, 2);
const moreProjects = PROJECTS.slice(2);

// eslint-disable-next-line react/prop-types
function ProjectLinks({ project }) {
	// eslint-disable-next-line react/prop-types
	const { live, github, title } = project;
	return (
		<div className="mt-auto flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
			{live && (
				<a
					href={live}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`Visit the live ${title} website`}
					className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[var(--btn-bg)] px-3.5 py-2 text-xs font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)] sm:min-h-[34px] sm:px-3 sm:py-1.5"
				>
					Live site
					<FiArrowUpRight aria-hidden="true" />
				</a>
			)}
			{github && (
				<a
					href={github}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={`View ${title} source code on GitHub`}
					className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--fg)] transition-colors hover:bg-[var(--surface-2)] sm:min-h-[34px] sm:px-3 sm:py-1.5"
				>
					<FiGithub aria-hidden="true" />
					Source
				</a>
			)}
		</div>
	);
}

// eslint-disable-next-line react/prop-types
function TechTags({ technologies }) {
	return (
		<div className="flex flex-wrap gap-1.5">
			{/* eslint-disable-next-line react/prop-types */}
			{technologies.map((tech) => (
				<span
					key={tech}
					className="font-mono-ui rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-medium text-[var(--fg-secondary)]"
				>
					{tech}
				</span>
			))}
		</div>
	);
}

export const Project = () => {
	return (
		<section
			id="projects"
			className="scroll-mt-16 border-b border-[var(--border)] px-0 py-12 sm:px-2 sm:py-20 lg:px-4"
		>
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.45 }}
				className="mb-8 flex flex-col gap-3 sm:mb-11 sm:flex-row sm:items-end sm:justify-between"
			>
				<div>
					<p className="font-mono-ui mb-3 text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)] sm:text-xs">
						03 / Projects
					</p>
					<h2 className="font-display text-[clamp(1.95rem,6vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.028em] text-[var(--fg)]">
						Selected{" "}
						<span className="font-normal text-[var(--fg-secondary)]">work</span>
						<span className="text-[var(--accent)]">.</span>
					</h2>
					<p className="mt-3 max-w-[54ch] text-[0.95rem] leading-[1.7] text-[var(--fg-muted)] sm:text-base">
						Backend platforms, APIs, and desktop tools built to solve
						practical problems.
					</p>
				</div>
				<p className="font-mono-ui text-xs text-[var(--fg-muted)]">
					{PROJECTS.length} projects
				</p>
			</motion.div>

			{/* Primary backend/web projects */}
			<div className="grid gap-6 lg:grid-cols-2">
				{primaryProjects.map((project, index) => (
					<motion.article
						key={project.title}
						initial={{ opacity: 0, y: 18 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.45, delay: index * 0.06 }}
						className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
					>
						<a
							href={project.live || project.github}
							target="_blank"
							rel="noopener noreferrer"
							className="block overflow-hidden border-b border-[var(--border)] bg-[#0c0d0f]"
							aria-label={`Open ${project.title}`}
						>
							<img
								src={project.image}
								alt={`${project.title} project preview`}
								loading="lazy"
								decoding="async"
								className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
							/>
						</a>

						<div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
							<div className="flex items-center justify-between gap-3">
								<span className="font-mono-ui text-xs text-[var(--fg-muted)]">
									{String(index + 1).padStart(2, "0")} · {project.kind}
								</span>
								{project.live && (
									<span className="font-mono-ui inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--accent)]">
										<span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
										Live
									</span>
								)}
							</div>

							<div>
								<h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
									{project.title}
									{project.subtitle && (
										<span className="font-normal text-[var(--fg-muted)]">
											{" "}
											— {project.subtitle}
										</span>
									)}
								</h3>
								<p className="mt-2 text-sm leading-6 text-[var(--fg-secondary)]">
									{project.description}
								</p>
							</div>

							{project.keyDecision && (
								<p className="border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] py-2 pl-3 pr-2 text-xs leading-5 text-[var(--fg-secondary)]">
									<span className="font-semibold text-[var(--fg)]">
										Key decision:
									</span>{" "}
									{project.keyDecision}
								</p>
							)}

							<div className="mt-auto space-y-4">
								<TechTags technologies={project.technologies} />
								<ProjectLinks project={project} />
							</div>
						</div>
					</motion.article>
				))}
			</div>

			{/* More tools & desktop apps */}
			<div className="mt-10">
				<p className="font-mono-ui mb-4 text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">
					Desktop apps &amp; tools
				</p>
				<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
					{moreProjects.map((project, idx) => {
						const number = primaryProjects.length + idx + 1;
						return (
							<motion.article
								key={project.title}
								initial={{ opacity: 0, y: 18 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.45, delay: idx * 0.05 }}
								className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]"
							>
								<a
									href={project.live || project.github}
									target="_blank"
									rel="noopener noreferrer"
									className="block overflow-hidden border-b border-[var(--border)] bg-[#0c0d0f]"
									aria-label={`Open ${project.title}`}
								>
									<img
										src={project.image}
										alt={`${project.title} project preview`}
										loading="lazy"
										decoding="async"
										className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
									/>
								</a>

								<div className="flex flex-1 flex-col gap-3.5 p-5">
									<span className="font-mono-ui text-[11px] text-[var(--fg-muted)]">
										{String(number).padStart(2, "0")} · {project.kind}
									</span>

									<div>
										<h3 className="text-lg font-semibold tracking-[-0.02em] text-[var(--fg)]">
											{project.title}
										</h3>
										<p className="mt-1.5 text-sm leading-6 text-[var(--fg-secondary)]">
											{project.description}
										</p>
									</div>

									{project.keyDecision && (
										<p className="border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] py-2 pl-3 pr-2 text-xs leading-5 text-[var(--fg-secondary)]">
											<span className="font-semibold text-[var(--fg)]">
												Key decision:
											</span>{" "}
											{project.keyDecision}
										</p>
									)}

									<div className="mt-auto space-y-3.5">
										<TechTags technologies={project.technologies} />
										<ProjectLinks project={project} />
									</div>
								</div>
							</motion.article>
						);
					})}
				</div>
			</div>
		</section>
	);
};
