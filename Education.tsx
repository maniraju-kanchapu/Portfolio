import { Card } from "@/components/ui/card";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-12">
          {/* Section Title */}
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-5xl font-bold gradient-text">Education</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
          </div>
          
          {/* Education Card */}
          <Card className="glass p-8 md:p-12 space-y-8 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-500 animate-fade-in-up">
            {/* University Info */}
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-accent p-3 animate-glow-pulse flex-shrink-0">
                <GraduationCap className="w-full h-full text-background" />
              </div>
              <div className="flex-grow">
                <h3 className="text-3xl font-bold text-foreground mb-2">
                  Bachelor of Technology in Artificial Intelligence and Data Science
                </h3>
                <p className="text-xl text-primary font-semibold mb-2">
                  SRKR Engineering College
                </p>
                <p className="text-muted-foreground">2024 - 2027 </p>
              </div>
            </div>
            
            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            
            {/* Key Highlights */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Key Highlights
              </h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="glass p-4 rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent" />
                    <span className="font-semibold text-foreground">Specialization</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Machine Learning, Artificial Intelligence, and Data Science
                  </p>
                </div>
                
                <div className="glass p-4 rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-secondary" />
                    <span className="font-semibold text-foreground">Achievements</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Got AWS certified DataScience course.
                  </p>
                </div>
              </div>
              
              {/* Coursework */}
              <div className="space-y-3">
                <h5 className="font-semibold text-foreground">Relevant Coursework</h5>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Machine Learning",
                    "Deep Learning",
                    "Data Structures",
                    "Algorithms",
                    "Database Systems",
                    "Computer Vision",
                    "Natural Language Processing",
                    "Big Data Analytics"
                  ].map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 text-sm bg-muted/50 rounded-full text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Diploma Card */}
          <Card className="glass p-8 md:p-12 space-y-8 hover:shadow-[0_0_50px_rgba(77,201,255,0.3)] transition-all duration-500 animate-fade-in-up">
            {/* University Info */}
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary to-accent p-3 animate-glow-pulse flex-shrink-0">
                <GraduationCap className="w-full h-full text-background" />
              </div>
              <div className="flex-grow">
                <h3 className="text-3xl font-bold text-foreground mb-2">
                  Diploma in Computer Science
                </h3>
                <p className="text-xl text-primary font-semibold mb-2">
                  A.A.N.M & V.V.R.S.R Polytechnic College
                </p>
                <p className="text-muted-foreground">2021 - 2024</p>
              </div>
            </div>
            
            {/* Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            
            {/* Key Highlights */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-foreground flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Key Highlights
              </h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="glass p-4 rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent" />
                    <span className="font-semibold text-foreground">Specialization</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Web Development, Python, Java, C++, C
                  </p>
                </div>
                
                <div className="glass p-4 rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-secondary" />
                    <span className="font-semibold text-foreground">Achievements</span>
                  </div>
                  <p className="text-muted-foreground text-sm">
                    Completed cisco certified python programming.
                  </p>
                </div>
              </div>
              
              {/* Coursework */}
              <div className="space-y-3">
                <h5 className="font-semibold text-foreground">Relevant Coursework</h5>
                <div className="flex flex-wrap gap-2">
                  {[
                    "HTML",
                    "CSS",
                    "PHP",
                    "JAVA Oops",
                    "C++ Oops",
                    "Python Basics",
                    "Operating Systems",
                    "Computer Networks"
                  ].map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1.5 text-sm bg-muted/50 rounded-full text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;
