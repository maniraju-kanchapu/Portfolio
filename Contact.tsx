import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Instagram, Mail, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";

const socialLinks = [
	{
		name: "GitHub",
		icon: Github,
		url: "https://github.com/maniraju-kanchapu",
		color: "hover:text-primary",
	},
	{
		name: "LinkedIn",
		icon: Linkedin,
		url: "https://www.linkedin.com/in/maniraju-kanchapu-2613582b4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
		color: "hover:text-primary",
	},
	{
		name: "Instagram",
		icon: Instagram,
		url: "https://www.instagram.com/mr_maniraju?igsh=NHgzbHJydGFoZDVr",
		color: "hover:text-secondary",
	},
	{
		name: "WhatsApp",
		icon: MessageCircle,
		url: "https://wa.me/",
		color: "hover:text-accent",
	},
	{
		name: "Email",
		icon: Mail,
		url: "mailto:manirajukanchapu@gmail.com",
		color: "hover:text-primary",
	},
];

const STORAGE_KEY = "maniraju_submissions";

const Contact = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		message: "",
	});

	// Save submission to localStorage and trigger a download of submissions.txt
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!formData.name || !formData.email || !formData.message) {
			toast.error("Please fill in all fields");
			return;
		}

		try {
			const timestamp = new Date().toISOString();
			const entry = [
				"------------------------------------------------------------",
				`Time: ${timestamp}`,
				`Name: ${formData.name}`,
				`Email: ${formData.email}`,
				"Message:",
				formData.message,
				"",
			].join("\n");

			// Append to localStorage (keeps a running log across sessions in the browser)
			const previous = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) || "" : "";
			const newContent = previous + entry + "\n";
			if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, newContent);

			// Create and trigger download of submissions.txt (saved to user's system downloads)
			const blob = new Blob([newContent], { type: "text/plain;charset=utf-8" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = "submissions.txt";
			document.body.appendChild(a);
			a.click();
			a.remove();
			URL.revokeObjectURL(url);

			toast.success("Message saved and downloaded to your system.");
			setFormData({ name: "", email: "", message: "" });
		} catch (err) {
			console.error("Contact submit error:", err);
			toast.error("Failed to save message. Check console.");
		}
	};

	const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	return (
		<section id="contact" className="py-20 px-4">
			<div className="container mx-auto max-w-5xl">
				<div className="space-y-12">
					{/* Section Title */}
					<div className="text-center space-y-4 animate-fade-in">
						<h2 className="text-5xl font-bold gradient-text">Get In Touch</h2>
						<div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
						<p className="text-muted-foreground text-lg">
							Let's collaborate and build something amazing together.
						</p>
					</div>

					<div className="grid md:grid-cols-2 gap-8">
						{/* Contact Form */}
						<Card className="glass p-8 space-y-6 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-500 animate-fade-in">
							<h3 className="text-2xl font-bold text-foreground">Send a Message</h3>

							<form onSubmit={handleSubmit} className="space-y-4">
								<div className="space-y-2">
									<label htmlFor="name" className="text-sm font-medium text-foreground">
										Name
									</label>
									<Input
										id="name"
										name="name"
										value={formData.name}
										onChange={handleChange}
										placeholder="Your name"
										className="glass border-primary/30 focus:border-primary"
									/>
								</div>

								<div className="space-y-2">
									<label htmlFor="email" className="text-sm font-medium text-foreground">
										Email
									</label>
									<Input
										id="email"
										name="email"
										type="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="your.email@example.com"
										className="glass border-primary/30 focus:border-primary"
									/>
								</div>

								<div className="space-y-2">
									<label htmlFor="message" className="text-sm font-medium text-foreground">
										Message
									</label>
									<Textarea
										id="message"
										name="message"
										value={formData.message}
										onChange={handleChange}
										placeholder="Tell me about your project or just say hi!"
										rows={5}
										className="glass border-primary/30 focus:border-primary resize-none"
									/>
								</div>

								<Button
									type="submit"
									variant="hero"
									size="lg"
									className="w-full group"
								>
									<Send className="w-5 h-5 group-hover:animate-glow-pulse" />
									Send Message
								</Button>
							</form>
						</Card>

						{/* Social Links & Info */}
						<div className="space-y-6 animate-fade-in">
							{/* Social Links */}
							<Card className="glass p-8 space-y-6 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-500">
								<h3 className="text-2xl font-bold text-foreground">Connect With Me</h3>
								<p className="text-muted-foreground">
									Find me on these platforms or reach out directly
								</p>

								<div className="grid grid-cols-2 gap-4">
									{socialLinks.map((social) => {
										const Icon = social.icon;
										return (
											<a
												key={social.name}
												href={social.url}
												target="_blank"
												rel="noopener noreferrer"
												className={`glass p-4 rounded-lg flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(77,201,255,0.3)] group ${social.color}`}
											>
												<Icon className="w-6 h-6" />
												<span className="font-medium">{social.name}</span>
											</a>
										);
									})}
								</div>
							</Card>

							{/* Quick Info */}
							<Card className="glass p-8 space-y-4 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-500">
								<h3 className="text-2xl font-bold text-foreground">Quick Info</h3>
								<div className="space-y-3 text-muted-foreground">
									<p>📍 Based in India</p>
									<p>🎓 B.Tech in Artificial intelligence and Data Science</p>
									<p>💼 Open to opportunities</p>
									<p>🚀 Available for collaboration</p>
								</div>
							</Card>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Contact;
