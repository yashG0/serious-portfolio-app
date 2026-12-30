import "./App.css";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar.jsx";
import { Hero } from "./components/Hero.jsx";
import { About } from "./components/About.jsx";
import { Technologies } from "./components/Technologies.jsx";
import { Project } from "./components/Project.jsx";
import { Contact } from "./components/Contact.jsx";

function App() {
	return (
		<MotionConfig reducedMotion="user">
			<div className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--fg)] antialiased selection:bg-[var(--accent)] selection:text-[var(--accent-ink)]">
				<div
					aria-hidden="true"
					className="editorial-grid-bg pointer-events-none fixed inset-0 -z-10"
				/>

				<a
					href="#home"
					className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--accent-ink)]"
				>
					Skip to main content
				</a>

				<Navbar />

				<main
					className="mx-auto w-full max-w-6xl"
					style={{
						paddingLeft: "max(1rem, env(safe-area-inset-left))",
						paddingRight: "max(1rem, env(safe-area-inset-right))",
					}}
				>
					<Hero />
					<About />
					<Technologies />
					<Project />
					<Contact />
				</main>
			</div>
		</MotionConfig>
	);
}

export default App;
