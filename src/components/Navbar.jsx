import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiMonitor, FiMoon, FiSun } from "react-icons/fi";
import { BrandMark } from "./BrandMark.jsx";

const links = [
	{ label: "About", href: "#about" },
	{ label: "Skills", href: "#skills" },
	{ label: "Projects", href: "#projects" },
];

const themeOptions = [
	{ value: "system", label: "System theme", icon: FiMonitor },
	{ value: "light", label: "Light theme", icon: FiSun },
	{ value: "dark", label: "Dark theme", icon: FiMoon },
];

export function Navbar() {
	const [theme, setTheme] = useState(() => {
		try {
			return document.documentElement.getAttribute("data-theme") || "system";
		} catch {
			return "system";
		}
	});

	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme);
		try {
			localStorage.setItem("portfolio-theme", theme);
		} catch {
			// ignore storage restrictions
		}
	}, [theme]);

	const handleThemeKeyDown = (e, idx) => {
		if (e.key === "ArrowRight" || e.key === "ArrowDown") {
			e.preventDefault();
			setTheme(themeOptions[(idx + 1) % themeOptions.length].value);
		} else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
			e.preventDefault();
			setTheme(themeOptions[(idx - 1 + themeOptions.length) % themeOptions.length].value);
		}
	};

	return (
		<header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--header-bg)] backdrop-blur-md">
			<nav
				className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-2 sm:h-16"
				style={{
					paddingLeft: "max(1rem, env(safe-area-inset-left))",
					paddingRight: "max(1rem, env(safe-area-inset-right))",
				}}
				aria-label="Main navigation"
			>
				<a
					href="#home"
					className="flex min-h-[40px] shrink-0 items-center gap-2.5 text-[var(--fg)] transition-opacity hover:opacity-80"
					aria-label="Yash Gaurkar home"
				>
					<BrandMark className="h-6 w-6 shrink-0" />
					<span className="hidden text-sm font-semibold tracking-[-0.015em] sm:inline">
						Yash Gaurkar
					</span>
				</a>

				<div className="flex items-center gap-0.5 sm:gap-1.5">
					{links.map((link) => (
						<a
							key={link.href}
							href={link.href}
							className="inline-flex min-h-[38px] items-center rounded-md px-2 text-xs font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--fg)] sm:px-3 sm:text-sm"
						>
							{link.label}
						</a>
					))}
				</div>

				<div className="flex items-center gap-1.5 sm:gap-2.5">
					<div
						className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
						role="radiogroup"
						aria-label="Color theme"
					>
						{themeOptions.map((opt, idx) => {
							const Icon = opt.icon;
							const active = theme === opt.value;
							return (
								<button
									key={opt.value}
									type="button"
									role="radio"
									aria-checked={active}
									aria-label={opt.label}
									title={opt.label}
									onClick={() => setTheme(opt.value)}
									onKeyDown={(e) => handleThemeKeyDown(e, idx)}
									className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors sm:h-7 sm:w-7 ${
										active
											? "bg-[var(--surface-2)] text-[var(--fg)]"
											: "text-[var(--fg-muted)] hover:text-[var(--fg)]"
									}`}
								>
									<Icon className="h-3.5 w-3.5" aria-hidden="true" />
								</button>
							);
						})}
					</div>

					<a
						href="https://github.com/yashG0"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] md:flex"
					>
						<FaGithub className="h-4 w-4" aria-hidden="true" />
					</a>

					<a
						href="#contact"
						className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[var(--btn-bg)] px-3.5 py-2 text-xs font-medium text-[var(--btn-fg)] transition-colors hover:bg-[var(--btn-hover)] sm:inline-flex"
					>
						Let&apos;s talk
					</a>
				</div>
			</nav>
		</header>
	);
}
