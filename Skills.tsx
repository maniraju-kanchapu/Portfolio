import { Card } from "@/components/ui/card";
import { 
  Code2, 
  Brain, 
  Database, 
  GitBranch, 
  Smartphone,
  Globe,
  BarChart,
  Cpu
} from "lucide-react";

const skillsData = [
  {
    category: "Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "Java", "C", "Dart","C++","R","Php"],
    color: "from-primary to-accent"
  },
  {
    category: "ML/AI Frameworks",
    icon: Brain,
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "MediaPipe", "OpenCV"],
    color: "from-secondary to-primary"
  },
  {
    category: "Data Science",
    icon: BarChart,
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly"],
    color: "from-accent to-secondary"
  },
  {
    category: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "Oracle", "MySQL"],
    color: "from-primary to-secondary"
  },
  {
    category: "Mobile Dev",
    icon: Smartphone,
    skills: ["Flutter", "Firebase", "REST APIs"],
    color: "from-secondary to-accent"
  },
  {
    category: "Web Tech",
    icon: Globe,
    skills: ["React", "Node.js", "Express","HTML","CSS"],
    color: "from-accent to-primary"
  },
  {
    category: "ML Ops",
    icon: Cpu,
    skills: ["MLflow", "AWS", "Git"],
    color: "from-primary to-accent"
  },
  {
    category: "Version Control",
    icon: GitBranch,
    skills: ["Git", "GitHub", "GitLab"],
    color: "from-secondary to-primary"
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className="space-y-12">
          {/* Section Title */}
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-5xl font-bold gradient-text">Skills & Tech Stack</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="text-muted-foreground text-lg">The tools I use to bring ideas to life</p>
          </div>
          
          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillsData.map((category, index) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.category}
                  className="glass p-6 space-y-4 hover:scale-105 hover:shadow-[0_0_40px_rgba(77,201,255,0.3)] transition-all duration-300 group cursor-pointer"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} p-2.5 group-hover:animate-glow-pulse`}>
                    <Icon className="w-full h-full text-background" />
                  </div>
                  
                  {/* Category Name */}
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {category.category}
                  </h3>
                  
                  {/* Skills List */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-sm bg-muted/50 rounded-full text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
