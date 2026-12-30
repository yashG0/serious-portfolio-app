import { motion } from "framer-motion";
import { FiArrowRight, FiArrowUpRight, FiFileText, FiMail } from "react-icons/fi";
import { HERO_CONTENT, PROJECTS } from "../../constants/index.js";

const featuredProject = PROJECTS[0];
const projectCount = PROJECTS.length;
const paddedProjectCount = String(projectCount).padStart(2, "0");

const fadeUp = (delay = 0) => ({
	hidden: { opacity: 0, y: 14 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.45, delay, ease: "easeOut" },
	},
});

export const Hero = () => {
	return (
		<section
			id="home"
			className="scroll-mt-20 border-b border-[var(--border)] py-12 sm:py-16 lg:py-24"
		>
			<div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
				<div className="min-w-0 max-w-xl">
					<motion.div
						variants={fadeUp(0.04)}
						initial="hidden"
						animate="visible"
						className="mb-5 flex items-center gap-2.5"
					>
						<span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
						<span className="font-mono-ui text-xs font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)]">
							Backend Developer
						</span>
					</motion.div>

					<motion.h1
						variants={fadeUp(0.1)}
						initial="hidden"
						animate="visible"
						className="font-display text-[clamp(2.55rem,9vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[var(--fg)]"
					>
						Yash Gaurkar<span className="text-[var(--accent)]">.</span>
					</motion.h1>

					<motion.h2
						variants={fadeUp(0.16)}
						initial="hidden"
						animate="visible"
						className="mt-5 max-w-lg text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--fg)] sm:text-[1.45rem]"
					>
						I build APIs, backend systems and developer tools.
					</motion.h2>

					<motion.p
						variants={fadeUp(0.22)}
						initial="hidden"
						animate="visible"
						className="mt-4 max-w-lg text-[0.95rem] leading-7 text-[var(--fg-muted)] sm:text-base"
					>
						{HERO_CONTENT}
					</motion.p>

					<motion.div
						variants={fadeUp(0.28)}
						initial="hidden"
						animate="visible"
						className="mt-8 flex flex-wrap items-center gap-3"
					>
						<a
							href="#projects"
							className="group inline-flex items-center gap-2 rounded-lg bg-[var(--btn-bg)] px-4 py-2.5 text-sm font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)]"
						>
							Explore all {projectCount} projects
							<FiArrowRight
								className="transition-transform group-hover:translate-x-0.5"
								aria-hidden="true"
							/>
						</a>
						<a
							href="mailto:yashgaurkar0@gmail.com"
							className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:bg-[var(--surface-2)]"
						>
							<FiMail aria-hidden="true" />
							Get in touch
						</a>
						<a
							href="/resume.pdf"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface)] hover:text-[var(--fg)]"
						>
							<FiFileText aria-hidden="true" />
							Resume
						</a>
					</motion.div>

					<motion.div
						variants={fadeUp(0.34)}
						initial="hidden"
						animate="visible"
						className="font-mono-ui mt-8 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[var(--fg-muted)]"
					>
						<span>Nagpur, India</span>
						<span aria-hidden="true" className="text-[var(--border-strong)]">
							/
						</span>
						<span>Python · Go</span>
						<span aria-hidden="true" className="text-[var(--border-strong)]">
							/
						</span>
						<span>PostgreSQL</span>
					</motion.div>
				</div>

				<motion.div
					initial={{ opacity: 0, y: 16 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
					className="w-full min-w-0"
				>
					<div className="mb-2.5 flex items-center justify-between gap-2 px-0.5">
						<p className="font-mono-ui flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)]">
							Featured project
						</p>
						<p className="font-mono-ui shrink-0 text-[11px] text-[var(--fg-muted)]">
							01 / {paddedProjectCount}
						</p>
					</div>

					<a
						href={featuredProject.live || featuredProject.github}
						target="_blank"
						rel="noopener noreferrer"
						aria-label={`Featured project: ${featuredProject.title}, 1 of ${projectCount} projects. Visit the live site.`}
						className="group block w-full overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent)]"
					>
						<div className="flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-2)] px-3.5 py-2.5">
							<span className="font-mono-ui min-w-0 truncate text-[11px] text-[var(--fg-muted)]">
								{featuredProject.title} — {featuredProject.kind}
							</span>
							<span className="font-mono-ui inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-[var(--accent)]">
								<span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
								Live
							</span>
						</div>

						<div className="overflow-hidden bg-[#0c0d0f]">
							<img
								src={featuredProject.image}
								alt={`${featuredProject.title} developer showcase platform interface`}
								width="1200"
								height="604"
								fetchPriority="high"
								decoding="async"
								className="aspect-[1200/604] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
							/>
						</div>

						<div className="flex items-center justify-between gap-4 border-t border-[var(--border)] px-4 py-3.5">
							<div className="min-w-0">
								<p className="text-sm font-semibold tracking-[-0.015em] text-[var(--fg)]">
									{featuredProject.title}
								</p>
								<p className="font-mono-ui mt-0.5 truncate text-[11px] text-[var(--fg-muted)]">
									{featuredProject.technologies.join(" · ")}
								</p>
							</div>
							<span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--fg)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
								Visit
								<FiArrowUpRight aria-hidden="true" />
							</span>
						</div>
					</a>
				</motion.div>
			</div>
		</section>
	);
};
