import {
	FaDocker,
	FaGitAlt,
	FaGithub,
	FaJs,
	FaLinux,
	FaPython,
	FaReact,
} from "react-icons/fa";
import {
	SiFastapi,
	SiGo,
	SiPostgresql,
	SiPydantic,
	SiSqlite,
	SiTailwindcss,
} from "react-icons/si";
import { motion } from "framer-motion";

const categories = [
	{
		title: "Languages",
		description: "The languages I use to build software.",
		items: [
			{ name: "Python", icon: FaPython },
			{ name: "Go", icon: SiGo },
			{ name: "JavaScript", icon: FaJs },
			{ name: "SQL", icon: SiPostgresql },
		],
	},
	{
		title: "Backend",
		description: "APIs, validation, and relational storage.",
		items: [
			{ name: "FastAPI", icon: SiFastapi },
			{ name: "Pydantic", icon: SiPydantic },
			{ name: "PostgreSQL", icon: SiPostgresql },
			{ name: "SQLite", icon: SiSqlite },
		],
	},
	{
		title: "Frontend",
		description: "Clean interfaces wired to backend APIs.",
		items: [
			{ name: "React", icon: FaReact },
			{ name: "Tailwind CSS", icon: SiTailwindcss },
			{ name: "JavaScript", icon: FaJs },
		],
	},
	{
		title: "Tools & Infrastructure",
		description: "Day-to-day tooling to build, test, and ship.",
		items: [
			{ name: "Git", icon: FaGitAlt },
			{ name: "GitHub", icon: FaGithub },
			{ name: "Docker", icon: FaDocker },
			{ name: "Linux", icon: FaLinux },
		],
	},
];

export const Technologies = () => {
	return (
		<section
			id="skills"
			className="scroll-mt-20 border-b border-[var(--border)] py-14 sm:py-20"
		>
			<motion.div
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.45 }}
				className="mb-10"
			>
				<p className="font-mono-ui mb-3 text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]">
					02 / Skills
				</p>
				<h2 className="font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-[var(--fg)] sm:text-4xl lg:text-[2.75rem]">
					Tools I use to build.
				</h2>
				<p className="mt-3 max-w-2xl text-[0.95rem] leading-7 text-[var(--fg-muted)]">
					A focused set of technologies across backend services, databases,
					web interfaces, and Linux infrastructure.
				</p>
			</motion.div>

			<div className="grid gap-4 md:grid-cols-2">
				{categories.map((category, categoryIndex) => (
					<motion.div
						key={category.title}
						initial={{ opacity: 0, y: 18 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{
							duration: 0.45,
							delay: categoryIndex * 0.05,
						}}
						className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)] sm:p-6"
					>
						<div className="mb-5 flex items-start justify-between gap-4">
							<div>
								<h3 className="text-base font-semibold tracking-[-0.015em] text-[var(--fg)]">
									{category.title}
								</h3>
								<p className="mt-1 text-sm text-[var(--fg-muted)]">
									{category.description}
								</p>
							</div>
							<span className="font-mono-ui text-xs text-[var(--fg-muted)]">
								0{categoryIndex + 1}
							</span>
						</div>

						<div className="grid grid-cols-2 gap-2.5">
							{category.items.map((item) => {
								const Icon = item.icon;
								return (
									<div
										key={item.name}
										className="flex min-w-0 items-center gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 transition-colors hover:border-[var(--border-strong)]"
									>
										<Icon
											className="h-4 w-4 shrink-0 text-[var(--fg-secondary)]"
											aria-hidden="true"
										/>
										<span className="truncate text-xs font-medium text-[var(--fg)] sm:text-sm">
											{item.name}
										</span>
									</div>
								);
							})}
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
};
