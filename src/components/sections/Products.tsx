import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import saunaImage from '@/assets/sauna-product.jpg';
import steamImage from '@/assets/steam-room.jpg';
import jacuzziImage from '@/assets/jacuzzi.jpg';
import accessoriesImage from '@/assets/accessories.jpg';

const products = [
  {
    id: 'saunas',
    title: 'Sauna Products',
    description: 'Traditional Finnish saunas, infrared cabins, and custom-built solutions for homes and commercial spaces.',
    image: saunaImage,
    features: ['Finnish Cedar', 'Infrared Options', 'Custom Sizes'],
  },
  {
    id: 'steam',
    title: 'Steam Rooms',
    description: 'Luxurious steam rooms with modern controls, premium materials, and therapeutic aromatherapy options.',
    image: steamImage,
    features: ['Glass Enclosures', 'Digital Controls', 'Aromatherapy'],
  },
  {
    id: 'jacuzzis',
    title: 'Smart Jacuzzis',
    description: 'State-of-the-art hot tubs with smart controls, LED lighting, and hydrotherapy jet systems.',
    image: jacuzziImage,
    features: ['App Control', 'LED Lighting', 'Hydrotherapy'],
  },
  {
    id: 'accessories',
    title: 'Accessories',
    description: 'Premium sauna buckets, ladles, thermometers, essential oils, and maintenance supplies.',
    image: accessoriesImage,
    features: ['Natural Wood', 'Essential Oils', 'Care Products'],
  },
];

export const Products = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-16">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4"
            >
              Our Products
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground"
            >
              Premium Wellness Solutions
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">
                View All Products
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-soft hover:shadow-large transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  {product.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <Link
                  to="/products"
                  className="inline-flex items-center text-accent font-medium hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
