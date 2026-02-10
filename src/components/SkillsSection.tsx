import { Card } from '@/components/ui/card';
import { Figma, Palette, Code, Database, Smartphone, Monitor } from 'lucide-react';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "UX/UI Design",
      icon: <Palette className="w-8 h-8" />,
      skills: [
        { name: "User Experience Design", level: 90 },
        { name: "User Interface Design", level: 95 },
        { name: "User Research", level: 85 },
        { name: "Wireframing", level: 90 },
        { name: "Prototyping", level: 88 }
      ]
    },
    {
      title: "Design Tools",
      icon: <Figma className="w-8 h-8" />,
      skills: [
        { name: "Figma", level: 95 },
        { name: "Canva", level: 90 },
        { name: "Adobe XD", level: 80 },
        { name: "Sketch", level: 75 },
        { name: "InVision", level: 70 }
      ]
    },
    {
      title: "Development",
      icon: <Code className="w-8 h-8" />,
      skills: [
        { name: "Java Development", level: 85 },
        { name: "Object-Oriented Programming", level: 88 },
        { name: "Frontend Development", level: 75 },
        { name: "Responsive Design", level: 90 },
        { name: "Git Version Control", level: 80 }
      ]
    },
    {
      title: "Technical Skills",
      icon: <Database className="w-8 h-8" />,
      skills: [
        { name: "Database Management", level: 82 },
        { name: "System Design", level: 78 },
        { name: "API Integration", level: 75 },
        { name: "Testing & QA", level: 80 },
        { name: "Agile Methodology", level: 85 }
      ]
    }
  ];

  const designSpecialties = [
    { icon: <Monitor className="w-6 h-6" />, title: "Web Design", description: "Responsive websites and web applications" },
    { icon: <Smartphone className="w-6 h-6" />, title: "Mobile Design", description: "iOS and Android app interfaces" },
    { icon: <Palette className="w-6 h-6" />, title: "Brand Identity", description: "Logos, color schemes, and visual identity" },
    { icon: <Figma className="w-6 h-6" />, title: "Prototyping", description: "Interactive prototypes and user flows" }
  ];

  return (
    <section id="skills" className="py-20 bg-dark-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Skills & <span className="text-primary">Expertise</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            A comprehensive toolkit combining design creativity with technical expertise 
            to deliver exceptional digital experiences
          </p>
        </div>

        {/* Design Specialties */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {designSpecialties.map((specialty, index) => (
            <Card key={index} className="p-6 bg-card hover:shadow-glow transition-all duration-300 group text-center">
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300 flex justify-center">
                {specialty.icon}
              </div>
              <h3 className="font-semibold mb-2">{specialty.title}</h3>
              <p className="text-sm text-muted-foreground">
                {specialty.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Skills Categories */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="p-8 bg-card">
              <div className="flex items-center mb-6">
                <div className="text-primary mr-4">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-primary">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-gradient-primary h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Key Achievements */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold mb-8">Key Achievements</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">10+</div>
              <div className="text-muted-foreground">Design Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">5+</div>
              <div className="text-muted-foreground">Satisfied Clients</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">2025</div>
              <div className="text-muted-foreground">BTech Graduate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;