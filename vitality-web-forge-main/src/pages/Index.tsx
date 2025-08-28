
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ExerciseCategories from '@/components/ExerciseCategories';
import NutritionSection from '@/components/NutritionSection';
import WorkoutPlanner from '@/components/WorkoutPlanner';
import Testimonials from '@/components/Testimonials';
import MembershipPlans from '@/components/MembershipPlans';
import ContactForm from '@/components/ContactForm';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Always set dark mode
    document.documentElement.classList.add('dark');
    localStorage.setItem('darkMode', 'true');
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <ExerciseCategories />
      <NutritionSection />
      <WorkoutPlanner />
      <Testimonials />
      <MembershipPlans />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default Index;
