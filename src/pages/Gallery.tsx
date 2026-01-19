import { motion } from 'framer-motion';
import { useState } from 'react';
import { Layout } from '@/components/layout';
import { X } from 'lucide-react';
import gallery1 from '@/assets/gallery-1.jpg';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import saunaProduct from '@/assets/sauna-product.jpg';
import steamRoom from '@/assets/steam-room.jpg';
import jacuzzi from '@/assets/jacuzzi.jpg';
import accessories from '@/assets/accessories.jpg';
import heroSauna from '@/assets/hero-sauna.jpg';

const categories = ['All', 'Residential', 'Commercial', 'Outdoor'];

const galleryItems = [
  { src: gallery1, alt: 'Outdoor barrel sauna', category: 'Outdoor', title: 'Garden Barrel Sauna', location: 'Marin County, CA' },
  { src: gallery2, alt: 'Luxury spa interior', category: 'Commercial', title: 'Wellness Center Spa', location: 'Napa Valley Resort' },
  { src: gallery3, alt: 'Custom built-in sauna', category: 'Residential', title: 'Home Spa Suite', location: 'Pacific Heights, SF' },
  { src: saunaProduct, alt: 'Modern glass sauna', category: 'Residential', title: 'Modern Glass Sauna', location: 'Atherton, CA' },
  { src: steamRoom, alt: 'Steam room', category: 'Commercial', title: 'Premium Steam Room', location: 'Four Seasons Hotel' },
  { src: jacuzzi, alt: 'Smart jacuzzi', category: 'Outdoor', title: 'Mountain View Jacuzzi', location: 'Lake Tahoe, CA' },
  { src: heroSauna, alt: 'Traditional Finnish sauna', category: 'Residential', title: 'Finnish Sauna', location: 'Hillsborough, CA' },
  { src: accessories, alt: 'Sauna accessories', category: 'Residential', title: 'Accessory Display', location: 'Showroom, SF' },
];

const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-warm">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4">
              Our Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Inspiring
              <span className="text-accent"> Installations</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Explore our collection of completed projects spanning luxury homes, 
              world-class hotels, and stunning outdoor spaces.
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

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group relative cursor-pointer rounded-2xl overflow-hidden"
                onClick={() => setSelectedImage(index)}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-gold text-sm font-medium">{item.category}</span>
                    <h3 className="font-display text-xl font-semibold text-cream">{item.title}</h3>
                    <p className="text-cream/70 text-sm">{item.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center text-cream hover:bg-cream/20 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-5xl w-full">
            <img
              src={filteredItems[selectedImage].src}
              alt={filteredItems[selectedImage].alt}
              className="w-full max-h-[75vh] object-contain rounded-lg"
            />
            <div className="mt-4 text-center">
              <h3 className="font-display text-xl font-semibold text-cream">
                {filteredItems[selectedImage].title}
              </h3>
              <p className="text-cream/70">{filteredItems[selectedImage].location}</p>
            </div>
          </div>
        </motion.div>
      )}
    </Layout>
  );
};

export default GalleryPage;
