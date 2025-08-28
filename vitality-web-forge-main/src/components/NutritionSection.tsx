
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const nutritionPlans = [
  {
    title: 'Weekly Diet Plans',
    description: 'Structured meal plans designed for optimal nutrition and consistent energy throughout your week.',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    path: '/nutrition/weekly'
  },
  {
    title: 'Bulking Diets',
    description: 'High-protein, calorie-surplus meal plans designed to support muscle growth during intensive training.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
    path: '/nutrition/bulking'
  },
  {
    title: 'Cutting Diets',
    description: 'Calorie-managed nutrition plans to reduce body fat while preserving muscle mass and strength.',
    image: 'https://images.unsplash.com/photo-1494390248081-4e521a5940db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1786&q=80',
    path: '/nutrition/cutting'
  },
  {
    title: 'Macronutrient Guides',
    description: 'Learn how to balance your intake of proteins, carbs, and fats for your specific fitness goals.',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1587&q=80',
    path: '/nutrition/macros'
  },
];

const NutritionSection: React.FC = () => {
  return (
    <section className="section-padding" id="nutrition">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Diet & Nutrition</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fuel your body with the right nutrition to achieve your fitness goals faster and maintain optimal health.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {nutritionPlans.map((plan) => (
            <Card key={plan.title} className="overflow-hidden hover-scale card-shadow">
              <div className="h-48 relative overflow-hidden">
                <img 
                  src={plan.image} 
                  alt={plan.title} 
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
              <CardHeader>
                <CardTitle>{plan.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{plan.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link to={plan.path}>Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NutritionSection;
