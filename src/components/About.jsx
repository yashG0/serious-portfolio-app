import { motion } from "framer-motion";
import { EDUCATION, PROFILE } from "../../constants";
import PROFILE_PIC from "../../assets/picture/mypic.webp";

export const About = () => {
	return (
		<section
			id="about"
			className="scroll-mt-16 border-b border-[var(--border)] px-0 py-12 sm:px-2 sm:py-20 lg:px-4"
		>
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.45 }}
				className="mb-8 sm:mb-11"
			>
				<p className="font-mono-ui mb-3 text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)] sm:text-xs">
					01 / About
				</p>
				<h2 className="font-display text-[clamp(1.95rem,6vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.028em] text-[var(--fg)]">
					I like knowing what happens{" "}
					<span className="font-normal text-[var(--fg-secondary)]">
						underneath
					</span>
					<span className="text-[var(--accent)]">.</span>
				</h2>
			</motion.div>

			<div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
				<motion.div
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.45 }}
					className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
				>
					<div className="mb-7 flex items-center justify-between gap-4">
						<div className="flex items-center gap-3">
							<img
								src={PROFILE_PIC}
								alt="Yash Gaurkar"
								width="320"
								height="320"
								loading="lazy"
								decoding="async"
								className="h-12 w-12 rounded-full border border-[var(--border-strong)] object-cover object-[center_30%]"
							/>
							<div>
								<p className="text-sm font-semibold text-[var(--fg)]">
									Yash Gaurkar
								</p>
								<p className="font-mono-ui text-xs text-[var(--fg-muted)]">
									Backend Developer · Nagpur
								</p>
							</div>
						</div>
					</div>

					<p className="max-w-2xl text-[0.975rem] leading-7 text-[var(--fg-secondary)]">
						I&apos;m a developer focused on backend development, APIs,
						databases, and developer tools. I learn by building practical
						software and understanding how systems work from storage to
						response.
					</p>

					<div className="mt-8 divide-y divide-[var(--border)] border-t border-[var(--border)]">
						{PROFILE.map((item) => (
							<div
								key={item.label}
								className="grid grid-cols-[28px_1fr] gap-x-3 gap-y-1 py-4 sm:grid-cols-[36px_210px_1fr] sm:items-baseline sm:gap-4"
							>
								<span className="font-mono-ui text-xs text-[var(--fg-muted)]">
									{item.label}
								</span>
								<h3 className="text-sm font-semibold text-[var(--fg)]">
									{item.title}
								</h3>
								<p className="col-span-2 text-sm leading-6 text-[var(--fg-muted)] sm:col-span-1">
									{item.description}
								</p>
							</div>
						))}
					</div>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.45, delay: 0.08 }}
					className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
				>
					<p className="font-mono-ui text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
						Education
					</p>
					<h3 className="mt-2 text-lg font-semibold tracking-[-0.015em] text-[var(--fg)]">
						Academic background
					</h3>

					<div className="mt-7 space-y-6">
						{EDUCATION.map((item) => (
							<div
								key={item.degree}
								className="relative border-l-2 border-[var(--border)] pl-5"
							>
								<span
									aria-hidden="true"
									className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-[var(--accent)]"
								/>
								<p className="font-mono-ui text-[11px] uppercase tracking-[0.08em] text-[var(--fg-muted)]">
									{item.period}
								</p>
								<h4 className="mt-1 text-sm font-semibold text-[var(--fg)]">
									{item.degree}
								</h4>
								<p className="mt-0.5 text-sm text-[var(--fg-muted)]">
									{item.institution}
								</p>
							</div>
						))}
					</div>
				</motion.div>
			</div>
		</section>
	);
};
