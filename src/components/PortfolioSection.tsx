import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Gym & Energy Drink Landing Page",
      category: "web",
      description: "Modern landing page design for a fitness brand combining gym services and energy drinks with bold typography and energetic visuals.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop",
      tools: ["Figma", "UI/UX Design"],
      link: "https://drive.google.com/drive/folders/1h8a6VSpA0fkk5LN2tLxOx9xYShaD0V53?usp=sharing",
      github: "#"
    },
    {
      id: 2,
      title: "E-commerce Website Design",
      category: "web",
      description: "Complete e-commerce platform design with intuitive navigation, product showcases, and seamless checkout experience.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      tools: ["Figma", "User Research", "Prototyping"],
      link: "#",
      github: "#"
    },
    {
      id: 3,
      title: "Car Rental Mobile App",
      category: "mobile",
      description: "Intuitive car rental app design focusing on quick booking, vehicle selection, and location-based services.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop",
      tools: ["Figma", "Mobile UI", "User Journey"],
      link: "#",
      github: "#"
    },
    {
      id: 4,
      title: "Crypto Exchange Dashboard",
      category: "dashboard",
      description: "Comprehensive cryptocurrency trading dashboard with real-time data visualization and advanced analytics.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&h=400&fit=crop",
      tools: ["Figma", "Data Visualization", "Dashboard Design"],
      link: "#",
      github: "#"
    },
    {
      id: 5,
      title: "Banking App Flow Design",
      category: "mobile",
      description: "Secure and user-friendly banking application with streamlined transaction flows and account management features.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
      tools: ["Figma", "User Flow", "Financial UI"],
      link: "#",
      github: "#"
    },
    {
      id: 6,
      title: "SaaS Product Dashboard",
      category: "dashboard",
      description: "Clean and modern SaaS dashboard design with comprehensive analytics and user management features.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      tools: ["Figma", "SaaS Design", "Analytics UI"],
      link: "#",
      github: "#"
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'web', label: 'Web Design' },
    { key: 'mobile', label: 'Mobile Apps' },
    { key: 'dashboard', label: 'Dashboards' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            My <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Explore my latest work featuring user-centered designs, intuitive interfaces, 
            and innovative solutions across various digital platforms
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filter) => (
            <Button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              variant={activeFilter === filter.key ? "default" : "outline"}
              className={`transition-all duration-300 ${
                activeFilter === filter.key 
                  ? 'bg-gradient-primary shadow-glow' 
                  : 'border-primary text-primary hover:bg-primary hover:text-primary-foreground'
              }`}
            >
              {filter.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="group overflow-hidden bg-card hover:shadow-card transition-all duration-300">
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button 
                    size="icon" 
                    variant="secondary" 
                    className="h-8 w-8"
                    asChild
                  >
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={16} />
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;