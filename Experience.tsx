import { Card } from "@/components/ui/card";
import { Award, Briefcase, Users, Trophy } from "lucide-react";

const experienceData = [
	{
		year: "Oct 2025 - Present",
		title: "Executive Body Member - ISTE",
		organization: "Indian Society for Technical Education",
		icon: Users,
		description: "Served as a EBM of SRKR ISTE. Developed leadership, communication, and event management skills.",
		achievements: [
			"Organized NIPUNA techno-management symposium",
			"Conducted 1 technical workshops"
		],
		color: "from-primary to-accent"
	},
	{
		year: "2025 - September",
		title: "Participated in SIH",
		organization: "Smart India Hackathon",
		icon: Briefcase,
		description: "Developed a Model that predicts the Crop yeild",
		achievements: [
			"Model has a accuracy of 90%",
			"Predicts the Crop Yeild ",
			"Trained Neural Networks"
		],
		color: "from-secondary to-primary"
	},
	{
		year: "2025 - April",
		title: "DS Intern",
		organization: "Talent Trek",
		icon: Briefcase,
		description: "Learend the Data Science Full Course as a intern in Talent Trek",
		achievements: [
			"Improved model accuracy by 90%",
			"Built Ai Financial Assistant",
			"Got an AWS certified Datascience Certificate"
		],
		color: "from-secondary to-primary"
	},
	{
		year: "2024",
		title: "Completed Diploma with 95%",
		organization: "A.A.N.M & V.V.R.S.R Polytechnic College ",
		icon: Award,
		description: "Successfully completed my diploma as Computer Science student",
		achievements: [
			"95% percentage in overall diploma"
		],
		color: "from-primary to-secondary"
	}
];

const Experience = () => {
	return (
		<section id="experience" className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
			<div className="container mx-auto max-w-5xl">
				<div className="space-y-12">
					{/* Section Title */}
					<div className="text-center space-y-4 animate-fade-in">
						<h2 className="text-5xl font-bold gradient-text">Experience & Achievements</h2>
						<div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
						<p className="text-muted-foreground text-lg">My journey through tech and leadership</p>
					</div>

					{/* Timeline */}
					<div className="relative">
						{/* Timeline Line */}
						<div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent md:left-1/2 md:transform md:-translate-x-1/2" />

						{/* Timeline Items */}
						<div className="space-y-12">
							{experienceData.map((item, index) => {
								const Icon = item.icon;
								const isEven = index % 2 === 0;

								return (
									<div
										key={item.title}
										className={`relative flex items-center ${
											isEven ? 'md:flex-row' : 'md:flex-row-reverse'
										} flex-col md:justify-between`}
										style={{
											animationDelay: `${index * 0.2}s`,
										}}
									>
										{/* Year Badge */}
										<div className="absolute left-8 md:left-1/2 md:transform md:-translate-x-1/2 z-10">
											<div className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center animate-glow-pulse`}>
												<Icon className="w-8 h-8 text-background" />
											</div>
										</div>

										{/* Content Card */}
										<Card
											className={`glass p-6 space-y-4 w-full md:w-[calc(50%-4rem)] ml-24 md:ml-0 hover:scale-105 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-300 group ${
												isEven ? 'animate-slide-in-left' : 'animate-slide-in-right'
											}`}
										>
											{/* Year */}
											<div className="text-sm font-bold text-primary">
												{item.year}
											</div>

											{/* Title & Organization */}
											<div>
												<h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
													{item.title}
												</h3>
												<p className="text-muted-foreground">{item.organization}</p>
											</div>

											{/* Description */}
											<p className="text-foreground/80 leading-relaxed">
												{item.description}
											</p>

											{/* Achievements */}
											<ul className="space-y-2">
												{item.achievements.map((achievement, i) => (
													<li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
														<span className="text-primary leading-none">•</span>
														<span className="leading-relaxed">{achievement}</span>
													</li>
												))}
											</ul>
										</Card>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Experience;
