import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import saunaProduct from '@/assets/sauna-product.jpg';
import steamRoom from '@/assets/steam-room.jpg';
import jacuzzi from '@/assets/jacuzzi.jpg';
import accessories from '@/assets/accessories.jpg';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';

const categories = ['All', 'Saunas', 'Steam Rooms', 'Jacuzzis', 'Accessories'];

const products = [
  {
    id: 1,
    name: 'Classic Finnish Sauna',
    category: 'Saunas',
    price: 'From $8,500',
    image: saunaProduct,
    description: 'Traditional Finnish sauna with premium Canadian cedar construction.',
    features: ['4-6 Person Capacity', 'Cedar Interior', 'Digital Controls'],
  },
  {
    id: 2,
    name: 'Infrared Wellness Cabin',
    category: 'Saunas',
    price: 'From $5,200',
    image: gallery2,
    description: 'Modern infrared sauna for targeted therapeutic heat therapy.',
    features: ['2-4 Person', 'Full Spectrum IR', 'Low EMF'],
  },
  {
    id: 3,
    name: 'Barrel Sauna Outdoor',
    category: 'Saunas',
    price: 'From $6,800',
    image: gallery1,
    description: 'Stunning outdoor barrel sauna for your garden or patio.',
    features: ['Outdoor Use', 'Weather Resistant', 'Easy Assembly'],
  },
  {
    id: 4,
    name: 'Luxury Steam Room',
    category: 'Steam Rooms',
    price: 'From $12,500',
    image: steamRoom,
    description: 'Premium glass-enclosed steam room with chromotherapy.',
    features: ['Glass Panels', 'Aromatherapy', 'LED Lighting'],
  },
  {
    id: 5,
    name: 'Smart Jacuzzi Pro',
    category: 'Jacuzzis',
    price: 'From $9,800',
    image: jacuzzi,
    description: 'State-of-the-art hot tub with app control and massage jets.',
    features: ['App Control', '40+ Jets', 'LED System'],
  },
  {
    id: 6,
    name: 'Sauna Essentials Kit',
    category: 'Accessories',
    price: 'From $380',
    image: accessories,
    description: 'Complete accessory set with bucket, ladle, and essential oils.',
    features: ['Cedar Wood', 'Essential Oils', 'Thermometer'],
  },
];

const ProductsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = products.filter(
    (product) => activeCategory === 'All' || product.category === activeCategory
  );

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-warm">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4">
              Our Products
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Premium Wellness
              <span className="text-accent"> Collection</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Discover our curated selection of saunas, steam rooms, jacuzzis, and accessories. 
              Each product is crafted with premium materials and designed for lasting performance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-large transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <span className="text-accent text-sm font-medium">{product.category}</span>
                  <h3 className="font-display text-xl font-semibold text-foreground mt-1 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 rounded-md bg-secondary text-secondary-foreground text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="font-display font-semibold text-foreground">{product.price}</span>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to="/contact">
                        Inquire
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-cream/70 mb-8 max-w-xl mx-auto">
            Can't find exactly what you're looking for? We specialize in custom-built 
            wellness solutions tailored to your exact specifications.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/custom-solutions">
              Explore Custom Options
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default ProductsPage;
