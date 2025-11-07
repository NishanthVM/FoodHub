import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Shield, TrendingUp } from 'lucide-react';
import MenuCard from '@/components/MenuCard';
import { menuItems } from '@/data/mockData';
import heroImage from '@/assets/hero-food.jpg';

const Home = () => {
  const popularItems = menuItems.filter(item => item.popular);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Delicious Food
                <span className="block bg-gradient-primary bg-clip-text text-transparent">
                  Delivered Fast
                </span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Order from your favorite restaurants and enjoy fresh, hot meals delivered right to your doorstep.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu">
                  <Button size="lg" className="group">
                    Order Now
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/menu">
                  <Button size="lg" variant="outline">
                    View Menu
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Delicious food"
                className="rounded-2xl shadow-hover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-xl">Fast Delivery</h3>
              <p className="text-muted-foreground">Get your food delivered in 30 minutes or less</p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 text-secondary">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-xl">Quality Food</h3>
              <p className="text-muted-foreground">Fresh ingredients from the best restaurants</p>
            </div>
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-xl">Best Prices</h3>
              <p className="text-muted-foreground">Competitive prices with great deals daily</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Items */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Dishes</h2>
            <p className="text-muted-foreground">Our customers' favorite meals</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularItems.map(item => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/menu">
              <Button size="lg" variant="outline">
                View Full Menu
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
