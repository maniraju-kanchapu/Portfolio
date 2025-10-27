import { Card } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-8 animate-fade-in">
          {/* Section Title */}
          <div className="text-center space-y-4">
            <h2 className="text-5xl font-bold gradient-text">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>
          
          {/* Content Card */}
          <Card className="glass p-8 md:p-12 space-y-6 hover:shadow-[0_0_50px_rgba(77,201,255,0.2)] transition-all duration-500">
            <p className="text-lg text-foreground/90 leading-relaxed">
              Hey there! 👋 I'm <span className="text-primary font-semibold">Mani</span>, a passionate <span className="text-secondary font-semibold">Data Scientist</span> and <span className="text-accent font-semibold">ML Engineer</span> who thrives on turning complex data into actionable insights and intelligent solutions.
            </p>
            
            <p className="text-lg text-foreground/90 leading-relaxed">
              I'm Maniraju Kanchapu, an AI & Data Science specialist whose career is built on a strong foundation in my Computer Science Engineering Diploma. This rigorous technical background fueled my pivot to Artificial Intelligence and Data Science, where I now specialize in transforming complex data into measurable, high-impact solutions.</p>
            
            <p className="text-lg text-foreground/90 leading-relaxed">
              Beyond the code and algorithms, I'm proud to be an <span className="text-primary font-semibold">Executive Body Member (EBM)</span> of <span className="text-primary font-semibold">ISTE (Indian Society for Technical Education)</span> — a national-level organization dedicated to empowering students through innovative events, workshops, and leadership opportunities. Through ISTE, I've had the privilege of contributing to events like <span className="text-accent font-semibold">NIPUNA</span>, a national-level techno-management symposium that brings together brilliant minds to learn, compete, and grow.
            </p>
            
            <p className="text-lg text-foreground/90 leading-relaxed">
              When I'm not training models or organizing events, you'll find me exploring the latest research papers, experimenting with new frameworks, or perhaps enjoying a good cup of coffee while brainstorming the next big idea. I'm a firm believer in <span className="text-secondary font-semibold">continuous learning</span> and the power of collaboration.
            </p>
            
            <p className="text-lg text-foreground/90 leading-relaxed">
              Let's connect and build something amazing together! 🚀
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
