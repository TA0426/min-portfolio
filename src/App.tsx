import { useEffect, useState } from "react";

type Language = "nb" | "en";

const copy = {
	nb: {
		pageTitle: "Anders | Portefølje",
		brand: "Portefølje",
		navigation: "På denne siden",
		terminal: "Porteføljeterminal",
		about: "Om meg",
		projects: "Prosjekter",
		cv: "CV",
		contact: "Kontakt",
		intro: "Jeg søker praksisplass i Bergen innen backendutvikling med C# og .NET.",
		aboutText:
			"Jeg har fullført Kodehodes backend-kurs med C#. Jeg bruker denne porteføljen til å lære React og TypeScript og vise frem prosjektene mine.",
		seeProjects: "Se prosjekter",
		education: "Utdanning",
		educationText: "Kodehode, fullført backend-kurs med C# og .NET.",
		technologies: "Teknologier brukt i",
		playGame: "Klikk her for å teste Dungeons and Dragqueens i nettleseren.",
	},
	en: {
		pageTitle: "Anders | Portfolio",
		brand: "Portfolio",
		navigation: "On this page",
		terminal: "Portfolio terminal",
		about: "About me",
		projects: "Projects",
		cv: "CV",
		contact: "Contact",
		intro: "I’m looking for a backend development internship in Bergen working with C# and .NET.",
		aboutText:
			"I completed Kodehode’s C# backend course. I use this portfolio to learn React and TypeScript and showcase my projects.",
		seeProjects: "View projects",
		education: "Education",
		educationText: "Kodehode, completed backend development course in C# and .NET.",
		technologies: "Technologies used in",
		playGame: "Click here to try Dungeons and Dragqueens in your browser.",
	},
};

type Project = {
	id: string;
	title: string;
	description: Record<Language, string>;
	playUrl?: string;
	technologies: string[];
};

const projects: Project[] = [
	{
		id: "dungeons-and-dragqueens",
		title: "Dungeons & Dragqueens RPG",
		description: {
			nb: "Et rollespill i nettleseren der du kan velge karakterer, utstyre dem og utforske dungeons.",
			en: "A browser RPG where you can choose characters, equip them, and explore dungeons.",
		},
		playUrl: "https://rpg.anderstorvestad.fyi/",
		technologies: [
			"C#",
			"ASP.NET Core",
			"REST API",
			"PostgreSQL",
			"Docker",
			"JWT",
		],
	},
];

// Fyll inn e-postadressen når du vil vise kontaktseksjonen.
const email = "anders.torvestad@proton.me";


const dungeonDoor = String.raw`     /\
    /  \
   /____\
   | [] |
   |    |
  _|____|_`;

function ProjectCard({
	id,
	title,
	description,
	playUrl,
	technologies,
	language,
}: Project & { language: Language }) {
	const text = copy[language];
	return (
		<article className="project-card">
			<div>
				<h3>{title}</h3>
				<p>{description[language]}</p>
				<ul className="technologies" aria-label={`${text.technologies} ${title}`}>
					{technologies.map((technology) => (
						<li key={technology}>{technology}</li>
					))}
				</ul>
				{playUrl && (
					<a className="project-demo-link" href={playUrl}>{text.playGame}</a>
				)}
			</div>
			{id === "dungeons-and-dragqueens" && (
				<pre className="dungeon-art" aria-hidden="true">{dungeonDoor}</pre>
			)}
		</article>
	);
}

function App() {
	const [language, setLanguage] = useState<Language>("nb");
	const text = copy[language];

	useEffect(() => {
		document.documentElement.lang = language;
		document.title = copy[language].pageTitle;
	}, [language]);

	return (
		<div className="shell" id="topp">
			<header className="topbar">
				<a className="brand" href="#topp">
					<span className="brand-mark" aria-hidden="true">&gt;_</span>
					{text.brand}
				</a>
				<nav aria-label={text.navigation}>
					<ul>
						<li><a href="#om-meg">{text.about}</a></li>
						<li><a href="#prosjekter">{text.projects}</a></li>
						<li><a href="#cv">{text.cv}</a></li>
						{email && <li><a href="#kontakt">{text.contact}</a></li>}
					</ul>
				</nav>
				<label className="language-picker">
					<span><span lang="en">Language</span> / <span lang="nb">Språk</span></span>
					<select
						value={language}
						onChange={(event) => setLanguage(event.currentTarget.value === "en" ? "en" : "nb")}
					>
						<option value="nb" lang="nb">Norsk Bokmål</option>
						<option value="en" lang="en">English</option>
					</select>
				</label>
			</header>

			<main className="terminal">
				<div className="terminal-titlebar">
					<span className="window-dots" aria-hidden="true">
						<i /><i /><i />
					</span>
					<span>{text.terminal}</span>
				</div>

				<section className="intro" id="om-meg" aria-labelledby="intro-title">
					<p className="section-label"><span aria-hidden="true">&gt; </span>{text.about}</p>
					<h1 id="intro-title">
						Anders Torvestad<span className="cursor" aria-hidden="true">_</span>
					</h1>
					<p>{text.intro}</p>
					<p className="intro-details">{text.aboutText}</p>
					<a className="primary-link" href="#prosjekter">{text.seeProjects}</a>
				</section>

				<section className="terminal-section" aria-labelledby="prosjekter">
					<h2 className="section-label" id="prosjekter">
						<span aria-hidden="true">&gt; </span>{text.projects}
					</h2>
					{projects.map((project) => (
						<ProjectCard key={project.id} {...project} language={language} />
					))}
				</section>

				<section className="terminal-section" aria-labelledby="cv">
					<h2 className="section-label" id="cv"><span aria-hidden="true">&gt; </span>{text.cv}</h2>
					<h3>{text.education}</h3>
					<p>{text.educationText}</p>
				</section>

				{email && (
					<section className="terminal-section" aria-labelledby="kontakt">
						<h2 className="section-label" id="kontakt">
							<span aria-hidden="true">&gt; </span>{text.contact}
						</h2>
						<a href={`mailto:${email}`}>{email}</a>
					</section>
				)}
			</main>
		</div>
	);
}

export default App;
