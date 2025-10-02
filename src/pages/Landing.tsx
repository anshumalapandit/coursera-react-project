import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';
import heroImage from '@/assets/hero-plants.jpg';

const Landing = () => {
  return (
    <main className="min-h-screen">
      <div 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-foreground/40" />
        
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <Leaf className="text-primary-foreground" size={64} />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            GreenLeaf Houseplants
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed max-w-2xl mx-auto">
            Transform your living space with our curated collection of premium houseplants. 
            From vibrant tropicals to easy-care succulents, we bring nature's beauty directly 
            to your home. Each plant is carefully selected and nurtured to thrive in indoor environments, 
            making it easy for you to create your own green sanctuary.
          </p>
          
          <Link to="/products">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Landing;
