import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Paintbrush2, Award, Wrench, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: Paintbrush2,
    title: 'Custom Design',
    description: 'Tailored solutions crafted to your exact specifications and space requirements.',
  },
  {
    icon: Award,
    title: 'Premium Materials',
    description: 'Hand-selected Canadian cedar and Finnish birch for unmatched quality.',
  },
  {
    icon: Wrench,
    title: 'Expert Installation',
    description: 'Professional installation by certified technicians with decades of experience.',
  },
  {
    icon: HeartHandshake,
    title: 'Ongoing Support',
    description: 'Comprehensive maintenance programs to keep your wellness space pristine.',
  },
];

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4"
          >
            About Therma Luxe
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Crafting Wellness Experiences
            <span className="text-accent"> Since 1995</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg leading-relaxed"
          >
            For nearly three decades, we've been the trusted partner for luxury hotels, 
            spas, and discerning homeowners seeking exceptional sauna and wellness solutions. 
            Our commitment to craftsmanship, quality, and customer satisfaction sets us apart.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group p-8 rounded-2xl bg-gradient-card border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-medium"
            >
              <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-gradient-gold group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-accent group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
