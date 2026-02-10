import { useState, useEffect } from 'react';
import { ArrowDown, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import swadhinProfile from '@/assets/swadhin-profile.jpg';

const HeroSection = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "UX/UI Designer";
  
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-subtle"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                I'M A{' '}
                <span className="text-primary relative">
                  {displayText}
                  <span className="animate-pulse text-primary">|</span>
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl text-muted-foreground">
                I'm <span className="text-foreground font-semibold">Swadhin Kumar Chakra</span>
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Passionate and ambitious UX/UI designer with a BTech in Electronics and Computer Science Engineering. 
              I create clean, user-centric designs that solve real problems and deliver exceptional experiences.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollToSection('portfolio')}
                className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
              >
                View My Work
              </Button>
              <Button 
                variant="outline" 
                onClick={() => scrollToSection('contact')}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex space-x-6">
              <a href="mailto:swadhin@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail size={24} />
              </a>
              <a href="https://linkedin.com/in/swadhin-chakra" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-30"></div>
              <img 
                src={swadhinProfile} 
                alt="Swadhin Kumar Chakra - UX/UI Designer"
                className="relative w-80 h-80 object-cover rounded-full shadow-card border-4 border-primary/20"
              />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button onClick={() => scrollToSection('about')} className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;