
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Dumbbell, Heart, Clock, User } from 'lucide-react';

const categories = [
  {
    title: 'Strength Training',
    description: 'Build muscle, increase strength and improve your overall physique with our comprehensive strength training programs.',
    icon: Dumbbell,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    path: '/exercises/strength'
  },
  {
    title: 'Cardio Workouts',
    description: 'Improve your cardiovascular health, burn calories, and boost your endurance with our varied cardio training options.',
    icon: Heart,
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1374&q=80',
    path: '/exercises/cardio'
  },
  {
    title: 'Flexibility & Mobility',
    description: 'Enhance your range of motion, prevent injuries, and improve your overall movement quality with our flexibility routines.',
    icon: User,
    image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    path: '/exercises/flexibility'
  },
  {
    title: 'Full Body Routines',
    description: 'Efficient workouts designed to target multiple muscle groups in a single session for maximum results in minimal time.',
    icon: Clock,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    path: '/exercises/fullbody'
  },
];

const ExerciseCategories: React.FC = () => {
  return (
    <section className="section-padding bg-muted" id="exercises">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Exercise Categories</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of exercise programs designed to help you achieve your fitness goals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card key={category.title} className="overflow-hidden hover-scale card-shadow">
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary/10">
                  <category.icon className="text-primary" size={20} />
                </div>
                <CardTitle>{category.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{category.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link to={category.path}>Explore</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExerciseCategories;
