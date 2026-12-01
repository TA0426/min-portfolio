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

function ProjectCard({ title, description, technologies }: Project) {
	return (
		<article>
			<h3>{title}</h3>
			<p>{description}</p>
			<ul aria-label={`Teknologier brukt i ${title}`}>
				{technologies.map((technology) => (
					<li key={technology}>{technology}</li>
				))}
			</ul>
		</article>
	);
}

function App() {
	return (
		<main>
			<header>
				<h1>Anders Torvestad</h1>
				<p>
					Jeg søker praksisplass i Bergen innen backendutvikling med
					C# og .NET.
				</p>

				<nav aria-label="På denne siden">
					<ul>
						<li>
							<a href="#om-meg">Om meg</a>
						</li>
						<li>
							<a href="#prosjekter">Prosjekter</a>
						</li>
						<li>
							<a href="#cv">CV</a>
						</li>
						{email && (
							<li>
								<a href="#kontakt">Kontakt</a>
							</li>
						)}
					</ul>
				</nav>
			</header>

			<section aria-labelledby="om-meg">
				<h2 id="om-meg">Om meg</h2>
				<p>
					Jeg har fullført Kodehodes backend-kurs med C#. Jeg bruker
					denne porteføljen til å lære React og TypeScript og vise
					frem prosjektene mine.
				</p>
			</section>

			<section aria-labelledby="prosjekter">
				<h2 id="prosjekter">Prosjekter</h2>
				{projects.map((project) => (
					<ProjectCard key={project.id} {...project} />
				))}
			</section>

			<section aria-labelledby="cv">
				<h2 id="cv">CV</h2>
				<h3>Utdanning</h3>
				<p>Kodehode, fullført backend-kurs med C# og .NET.</p>
			</section>

			{email && (
				<section aria-labelledby="kontakt">
					<h2 id="kontakt">Kontakt</h2>
					<a href={`mailto:${email}`}>{email}</a>
				</section>
			)}
		</main>
	);
}

export default App;
