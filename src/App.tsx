type Project = {
	id: string;
	title: string;
	description: string;
	technologies: string[];
};

const projects: Project[] = [
	{
		id: "dungeons-and-dragqueens",
		title: "Dungeons & Dragqueens RPG",
		description:
			"Et rollespill i nettleseren der du kan velge karakterer, utstyre dem og utforske dungeons.",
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

function ProjectCard({ id, title, description, technologies }: Project) {
	return (
		<article className="project-card">
			<div>
				<h3>{title}</h3>
				<p>{description}</p>
				<ul className="technologies" aria-label={`Teknologier brukt i ${title}`}>
					{technologies.map((technology) => (
						<li key={technology}>{technology}</li>
					))}
				</ul>
			</div>
			{id === "dungeons-and-dragqueens" && (
				<pre className="dungeon-art" aria-hidden="true">{dungeonDoor}</pre>
			)}
		</article>
	);
}

function App() {
	return (
		<div className="shell" id="topp">
			<header className="topbar">
				<a className="brand" href="#topp">
					<span className="brand-mark" aria-hidden="true">&gt;_</span>
					Portefølje
				</a>
				<nav aria-label="På denne siden">
					<ul>
						<li><a href="#om-meg">Om meg</a></li>
						<li><a href="#prosjekter">Prosjekter</a></li>
						<li><a href="#cv">CV</a></li>
						{email && <li><a href="#kontakt">Kontakt</a></li>}
					</ul>
				</nav>
			</header>

			<main className="terminal">
				<div className="terminal-titlebar">
					<span className="window-dots" aria-hidden="true">
						<i /><i /><i />
					</span>
					<span>Porteføljeterminal</span>
				</div>

				<section className="intro" id="om-meg" aria-labelledby="intro-title">
					<p className="section-label"><span aria-hidden="true">&gt; </span>Om meg</p>
					<h1 id="intro-title">
						Anders Torvestad<span className="cursor" aria-hidden="true">_</span>
					</h1>
					<p>Jeg søker praksisplass i Bergen innen backendutvikling med C# og .NET.</p>
					<p className="intro-details">
						Jeg har fullført Kodehodes backend-kurs med C#. Jeg bruker
						denne porteføljen til å lære React og TypeScript og vise
						frem prosjektene mine.
					</p>
					<a className="primary-link" href="#prosjekter">Se prosjekter</a>
				</section>

				<section className="terminal-section" aria-labelledby="prosjekter">
					<h2 className="section-label" id="prosjekter">
						<span aria-hidden="true">&gt; </span>Prosjekter
					</h2>
					{projects.map((project) => (
						<ProjectCard key={project.id} {...project} />
					))}
				</section>

				<section className="terminal-section" aria-labelledby="cv">
					<h2 className="section-label" id="cv"><span aria-hidden="true">&gt; </span>CV</h2>
					<h3>Utdanning</h3>
					<p>Kodehode, fullført backend-kurs med C# og .NET.</p>
				</section>

				{email && (
					<section className="terminal-section" aria-labelledby="kontakt">
						<h2 className="section-label" id="kontakt">
							<span aria-hidden="true">&gt; </span>Kontakt
						</h2>
						<a href={`mailto:${email}`}>{email}</a>
					</section>
				)}
			</main>
		</div>
	);
}

export default App;
