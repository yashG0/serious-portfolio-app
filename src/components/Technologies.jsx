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
	SiDjango,
	SiFastapi,
	SiGo,
	SiGtk,
	SiJsonwebtokens,
	SiPostgresql,
	SiPydantic,
	SiSqlite,
	SiTailwindcss,
	SiTypescript,
} from "react-icons/si";
import { FiBox, FiCloud, FiDatabase, FiLayers, FiServer } from "react-icons/fi";
import { motion } from "framer-motion";

const skillGroups = [
	{
		index: "01",
		title: "Languages",
		note: "Core languages across services and interfaces.",
		items: [
			{ name: "Python", icon: FaPython, primary: true },
			{ name: "Go", icon: SiGo, primary: true },
			{ name: "SQL", icon: FiDatabase, primary: true },
			{ name: "TypeScript", icon: SiTypescript },
			{ name: "JavaScript", icon: FaJs },
		],
	},
	{
		index: "02",
		title: "Backend & APIs",
		note: "Service logic, validation, auth, and migrations.",
		items: [
			{ name: "FastAPI", icon: SiFastapi, primary: true },
			{ name: "Django REST Framework", icon: SiDjango, primary: true },
			{ name: "Pydantic", icon: SiPydantic },
			{ name: "SQLAlchemy", icon: FiBox },
			{ name: "Alembic", icon: FiLayers },
			{ name: "REST APIs", icon: FiServer },
			{ name: "JWT Auth", icon: SiJsonwebtokens },
		],
	},
	{
		index: "03",
		title: "Databases",
		note: "Relational storage for web apps and local tools.",
		items: [
			{ name: "PostgreSQL", icon: SiPostgresql, primary: true },
			{ name: "SQLite", icon: SiSqlite },
		],
	},
	{
		index: "04",
		title: "Interfaces & Desktop",
		note: "Connecting APIs and tools to usable apps.",
		items: [
			{ name: "React", icon: FaReact },
			{ name: "Tailwind CSS", icon: SiTailwindcss },
			{ name: "GTK4", icon: SiGtk },
			{ name: "Libadwaita", icon: FaLinux },
		],
	},
	{
		index: "05",
		title: "Tooling & Cloud",
		note: "Shipping, packaging, and running on Linux.",
		items: [
			{ name: "Linux", icon: FaLinux },
			{ name: "Git", icon: FaGitAlt },
			{ name: "GitHub", icon: FaGithub },
			{ name: "Docker", icon: FaDocker },
			{ name: "Azure VM", icon: FiCloud },
		],
	},
];

export const Technologies = () => {
	return (
		<section
			id="skills"
			className="scroll-mt-16 border-b border-[var(--border)] px-0 py-12 sm:px-2 sm:py-20 lg:px-4"
		>
			<motion.div
				initial={{ opacity: 0, y: 16 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.45 }}
				className="mb-8 sm:mb-12"
			>
				<p className="font-mono-ui mb-3 text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)] sm:text-xs">
					02 / Skills
				</p>
				<h2 className="font-display text-[clamp(1.95rem,6vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.028em] text-[var(--fg)]">
					Tools I use to{" "}
					<span className="font-normal text-[var(--fg-secondary)]">build</span>
					<span className="text-[var(--accent)]">.</span>
				</h2>
				<p className="mt-3 max-w-[56ch] text-[0.95rem] leading-[1.7] text-[var(--fg-muted)] sm:text-base">
					A focused stack centered on Python and Go backends, relational
					databases, and clean tooling on Linux.
				</p>
			</motion.div>

			<div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
				{skillGroups.map((group, idx) => (
					<motion.div
						key={group.title}
						initial={{ opacity: 0, y: 12 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.4, delay: idx * 0.04 }}
						className="grid grid-cols-1 gap-4 py-6 sm:py-7 md:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] md:items-start md:gap-8 lg:gap-12"
					>
						<div className="flex items-baseline gap-3 md:flex-col md:gap-1">
							<span className="font-mono-ui text-xs text-[var(--fg-muted)]">
								{group.index}
							</span>
							<div>
								<h3 className="text-[1.02rem] font-semibold tracking-[-0.015em] text-[var(--fg)] sm:text-lg">
									{group.title}
								</h3>
								<p className="mt-1 hidden text-sm leading-6 text-[var(--fg-muted)] md:block">
									{group.note}
								</p>
							</div>
						</div>

						<div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-6 sm:gap-y-3.5 md:pt-1">
							{group.items.map((item) => {
								const Icon = item.icon;
								return (
									<span
										key={item.name}
										className={`inline-flex items-center gap-2 text-[0.925rem] sm:text-[0.975rem] ${
											item.primary
												? "font-semibold text-[var(--fg)]"
												: "font-normal text-[var(--fg-secondary)]"
										}`}
									>
										<Icon
											className={`h-4 w-4 shrink-0 ${
												item.primary
													? "text-[var(--accent)]"
													: "text-[var(--fg-muted)]"
											}`}
											aria-hidden="true"
										/>
										{item.name}
									</span>
								);
							})}
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
};
