import { Card } from "@/components/ui/card";
import { Users, Lightbulb, Target, Sparkles } from "lucide-react";

const ISTE = () => {
  return (
    <section id="iste" className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-12">
          {/* Section Title */}
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-5xl font-bold gradient-text">Extra Curricular</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
            <p className="text-muted-foreground text-lg">Empowering students through technical excellence</p>
          </div>
          
          {/* ISTE Overview */}
          <Card className="glass p-8 md:p-12 space-y-8 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-500 animate-fade-in-up">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent p-2.5 animate-glow-pulse flex-shrink-0">
                  <Users className="w-full h-full text-background" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-foreground mb-3">
                    Indian Society for Technical Education
                  </h3>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    As an <span className="text-primary font-semibold">Executive Body Member (EBM)</span> of ISTE, I'm part of a national-level organization dedicated to fostering technical excellence and leadership among students. ISTE provides a platform for innovation, collaboration, and skill development through various initiatives.
                  </p>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Key Contributions */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="glass p-6 space-y-4 hover:scale-105 hover:shadow-[0_0_40px_rgba(77,201,255,0.3)] transition-all duration-300 group animate-fade-in">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-secondary to-primary p-2.5 group-hover:animate-glow-pulse">
                <Sparkles className="w-full h-full text-background" />
              </div>
              <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                NIPUNA Symposium
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Organized and coordinated NIPUNA, a national-level techno-management symposium attracting 1000+ participants from across India.
              </p>
            </Card>
            
            <Card className="glass p-6 space-y-4 hover:scale-105 hover:shadow-[0_0_40px_rgba(77,201,255,0.3)] transition-all duration-300 group animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent to-secondary p-2.5 group-hover:animate-glow-pulse">
                <Lightbulb className="w-full h-full text-background" />
              </div>
              <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                Technical Events
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Conducted a event on AI Tools and emerging technologies.
              </p>
            </Card>
            
            <Card className="glass p-6 space-y-4 hover:scale-105 hover:shadow-[0_0_40px_rgba(77,201,255,0.3)] transition-all duration-300 group animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent p-2.5 group-hover:animate-glow-pulse">
                <Target className="w-full h-full text-background" />
              </div>
              <h4 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                Non-Technical Events
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                At present havent done any Non Technical Events.
              </p>
            </Card>
          </div>
          
          {/* Impact Stats */}
          <Card className="glass p-8 animate-fade-in-up">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div className="space-y-2">
                <div className="text-4xl font-bold gradient-text">1000+</div>
                <div className="text-sm text-muted-foreground">Students Reached</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold gradient-text">1</div>
                <div className="text-sm text-muted-foreground">Events Organized</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold gradient-text">1</div>
                <div className="text-sm text-muted-foreground">Events Hosted</div>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold gradient-text">Photoshop</div>
                <div className="text-sm text-muted-foreground">Department</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ISTE;
