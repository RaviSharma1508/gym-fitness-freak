
import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

const Hero: React.FC = () => {
  const { toast } = useToast();
  
  return (
    <section id="home" className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/50 z-10"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')",
        }}
      ></div>
      <div className="container mx-auto px-4 z-20 pt-20">
        <div className="max-w-2xl space-y-6 text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fade-in">
            Transform Your Body <span className="text-fitness-red">Transform Your Life</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Join our community and experience a holistic approach to fitness. 
            Professional trainers, personalized plans, and a supportive environment 
            to help you achieve your fitness goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Button size="lg" className="text-lg font-medium" onClick={() => {
              const exercisesSection = document.getElementById('exercises');
              if (exercisesSection) {
                exercisesSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}>
              Explore Workouts
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg font-medium border-white text-white hover:bg-white/20" 
              onClick={() => toast({ title: "Free Trial", description: "7-day free trial coming soon!" })}
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
