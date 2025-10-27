import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projectsData = [
	{
		title: "Gaming with Gestures",
		category: "AI",
		description:
			"Implemented a Gaming with Gestures project where we can play games like Subway Surgers,Templerun with hand gestures",
		tags: ["MediaPipe", "OpenCV", "osKeyboard"],
		gradient: "from-primary to-secondary",
		githubUrl: "https://github.com/maniraju-kanchapu/Gaming-with-Gestures/tree/main",
	},
	{
		title: "Build a AI Financial Assistant",
		category: "ML",
		description:
			"Built a Ai Financial Assistant where it suggests Money saving plans,intimates overusage of budgets etc",
		tags: ["Python", "Pandas", "Scikit-learn", "PostgreSQL"],
		gradient: "from-secondary to-accent",
		githubUrl: "https://github.com/maniraju-kanchapu/Ai-Financial-Assistant/tree/main",
	},
	{
		title: "Portfolio",
		category: "Web",
		description: "Developed a Portfolio for me",
		tags: ["React", "Node.js"],
		gradient: "from-accent to-primary",
		githubUrl: "https://github.com/yourusername/portfolio",
	},
];

const Projects = () => {
	return (
		<section id="projects" className="py-20 px-4">
			<div className="container mx-auto max-w-6xl">
				<div className="space-y-12">
					{/* Section Title */}
					<div className="text-center space-y-4 animate-fade-in">
						<h2 className="text-5xl font-bold gradient-text">
							Featured Projects
						</h2>
						<div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
						<p className="text-muted-foreground text-lg">
							A showcase of my technical journey
						</p>
					</div>

					{/* Projects Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{projectsData.map((project, index) => (
							<Card
								key={project.title}
								className="glass p-6 space-y-4 hover:scale-105 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-300 group cursor-pointer flex flex-col"
								style={{
									animationDelay: `${index * 0.1}s`,
								}}
							>
								{/* Category Badge */}
								<div className="flex items-center justify-between">
									<span
										className={`px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r ${project.gradient} text-background`}
									>
										{project.category}
									</span>
								</div>

								{/* Title */}
								<h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
									{project.title}
								</h3>

								{/* Description */}
								<p className="text-muted-foreground leading-relaxed flex-grow">
									{project.description}
								</p>

								{/* Tags */}
								<div className="flex flex-wrap gap-2">
									{project.tags.map((tag) => (
										<span
											key={tag}
											className="px-2 py-1 text-xs bg-muted/50 rounded text-muted-foreground"
										>
											{tag}
										</span>
									))}
								</div>

								{/* Action Buttons */}
								<div className="flex gap-2 pt-2">
									<a
										href={project.githubUrl || "#"}
										target="_blank"
										rel="noopener noreferrer"
										className="w-full"
									>
										<Button
											variant="ghost"
											size="sm"
											className="flex items-center justify-center gap-2 w-full"
										>
											<Github className="w-4 h-4" />
											Code
										</Button>
									</a>
								</div>
							</Card>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export default Projects;
