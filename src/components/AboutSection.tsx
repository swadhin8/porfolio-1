import { Card } from '@/components/ui/card';
import { GraduationCap, Target, Heart, Lightbulb } from 'lucide-react';

const AboutSection = () => {
  const highlights = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Education",
      description: "BTech in Electronics and Computer Science Engineering from Kalinga Institute of Industrial Technology, Class of 2025"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Focus",
      description: "Specialized in UX/UI design with a focus on clean, minimalistic, and user-centric design solutions"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Passion",
      description: "Passionate about creating digital experiences that solve real-world problems and delight users"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Innovation",
      description: "Always exploring new design trends and technologies to stay at the forefront of digital design"
    }
  ];

  return (
    <section id="about" className="py-20 bg-dark-surface">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Get to know more about my journey, education, and what drives my passion for design
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                As a fresh graduate with a BTech degree in Electronics and Computer Science Engineering 
                from the prestigious Kalinga Institute of Industrial Technology, I've developed a unique 
                perspective that bridges the gap between technical innovation and user-centered design.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My academic journey has equipped me with a solid foundation in both technical and design 
                principles, allowing me to create solutions that are not only visually appealing but also 
                technically sound and user-friendly.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I believe that great design is about more than just aesthetics—it's about understanding 
                user needs, solving problems, and creating experiences that make people's lives better and more efficient.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-primary p-8 rounded-2xl text-primary-foreground">
                <h4 className="text-xl font-semibold mb-4">Design Philosophy</h4>
                <p className="leading-relaxed">
                  "Clean, minimalistic design isn't about removing everything—it's about keeping only 
                  what truly matters to create meaningful and impactful user experiences."
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-card p-6 rounded-xl">
                  <div className="text-2xl font-bold text-primary">10+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="bg-card p-6 rounded-xl">
                  <div className="text-2xl font-bold text-primary">2025</div>
                  <div className="text-sm text-muted-foreground">Graduate Year</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <Card key={index} className="p-6 bg-card hover:shadow-glow transition-all duration-300 group">
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;