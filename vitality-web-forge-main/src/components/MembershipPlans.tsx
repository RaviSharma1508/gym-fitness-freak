
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const plans = [
  {
    name: 'Basic',
    price: '$19.99',
    period: 'per month',
    description: 'Perfect for beginners just starting their fitness journey.',
    features: [
      'Access to gym equipment',
      'Basic workout plans',
      'Fitness assessment',
      'Access to app'
    ],
    popular: false
  },
  {
    name: 'Premium',
    price: '$39.99',
    period: 'per month',
    description: 'Our most popular plan for serious fitness enthusiasts.',
    features: [
      'All Basic features',
      'Personalized workout plans',
      '2 sessions with a trainer',
      'Nutrition guidance',
      'Priority booking'
    ],
    popular: true
  },
  {
    name: 'Elite',
    price: '$59.99',
    period: 'per month',
    description: 'Comprehensive support for those with ambitious fitness goals.',
    features: [
      'All Premium features',
      'Weekly trainer sessions',
      'Custom nutrition plans',
      'Physiotherapy access',
      'Exclusive classes',
      '24/7 support'
    ],
    popular: false
  }
];

const MembershipPlans: React.FC = () => {
  const { toast } = useToast();
  
  const handleSelectPlan = (planName: string) => {
    toast({ 
      title: `${planName} Plan Selected`, 
      description: "Thank you for your interest. Membership registration coming soon!" 
    });
  };
  
  return (
    <section className="section-padding bg-muted" id="pricing">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Membership Plans</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect membership option that suits your fitness goals and budget.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card 
              key={plan.name} 
              className={`hover-scale card-shadow relative overflow-hidden ${
                plan.popular ? 'border-primary shadow-lg' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 text-sm font-medium rounded-bl-lg">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="mt-2">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.period}</span>
                </div>
                <CardDescription className="text-base mt-2">{plan.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2 mt-1 bg-primary/20 p-1 rounded-full">
                        <Check size={14} className="text-primary" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button 
                  className={`w-full ${plan.popular ? 'bg-primary' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => handleSelectPlan(plan.name)}
                >
                  Choose Plan
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembershipPlans;
