import { CONTACT } from "../../constants/index.js";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export const Contact = () => {
	return (
		<section
			id="contact"
			className="scroll-mt-16 px-0 py-12 sm:px-2 sm:py-20 lg:px-4"
			style={{ paddingBottom: "max(3rem, env(safe-area-inset-bottom))" }}
		>
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.45 }}
				className="mb-8 sm:mb-10"
			>
				<p className="font-mono-ui mb-3 text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)] sm:text-xs">
					04 / Contact
				</p>
				<h2 className="font-display max-w-2xl text-[clamp(1.95rem,6vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.028em] text-[var(--fg)]">
					Let&apos;s build something{" "}
					<span className="font-normal text-[var(--fg-secondary)]">useful</span>
					<span className="text-[var(--accent)]">.</span>
				</h2>
				<p className="mt-3 max-w-[54ch] text-[0.95rem] leading-[1.7] text-[var(--fg-muted)] sm:text-base">
					Open to entry-level backend roles, interesting projects, and
					collaborations. Feel free to send an email.
				</p>
			</motion.div>

			<div className="grid gap-4 md:grid-cols-2">
				<a
					href={`mailto:${CONTACT.email}`}
					className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent)]"
				>
					<div className="mb-6 flex items-center justify-between">
						<span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]">
							<FiMail aria-hidden="true" />
						</span>
						<FiArrowUpRight
							className="text-[var(--fg-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
							aria-hidden="true"
						/>
					</div>
					<p className="font-mono-ui text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">
						Email
					</p>
					<p className="mt-1 break-all text-base font-medium text-[var(--fg)]">
						{CONTACT.email}
					</p>
				</a>

				<div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)]">
					<div className="mb-6 flex items-center justify-between">
						<span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)]">
							<span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
						</span>
					</div>
					<p className="font-mono-ui text-xs uppercase tracking-[0.14em] text-[var(--fg-muted)]">
						Based in
					</p>
					<p className="mt-1 text-base font-medium text-[var(--fg)]">
						{CONTACT.address}
					</p>
				</div>
			</div>

			<div className="mt-8 flex flex-wrap items-center gap-6">
				<a
					href="https://github.com/yashG0"
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
				>
					<FiGithub aria-hidden="true" />
					GitHub
					<FiArrowUpRight aria-hidden="true" />
				</a>
				<a
					href="https://www.linkedin.com/in/yashg0/"
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-2 text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
				>
					<FiLinkedin aria-hidden="true" />
					LinkedIn
					<FiArrowUpRight aria-hidden="true" />
				</a>
			</div>

			<footer className="mt-14 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
				<span>© {new Date().getFullYear()} Yash Gaurkar</span>
				<span className="font-mono-ui">
					Built with React, Tailwind CSS &amp; Framer Motion
				</span>
			</footer>
		</section>
	);
};
