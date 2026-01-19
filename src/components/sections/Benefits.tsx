import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Droplets, Heart, Zap, Moon, Leaf } from 'lucide-react';

const benefits = [
  {
    icon: Sparkles,
    title: 'Deep Relaxation',
    description: 'Release tension and stress as your body unwinds in therapeutic warmth.',
  },
  {
    icon: Droplets,
    title: 'Detoxification',
    description: 'Natural sweating helps eliminate toxins and purify your body.',
  },
  {
    icon: Heart,
    title: 'Better Circulation',
    description: 'Heat therapy improves blood flow and cardiovascular health.',
  },
  {
    icon: Zap,
    title: 'Muscle Recovery',
    description: 'Accelerate healing and reduce soreness after physical activity.',
  },
  {
    icon: Moon,
    title: 'Improved Sleep',
    description: 'Regular sauna use promotes deeper, more restorative sleep.',
  },
  {
    icon: Leaf,
    title: 'Skin Health',
    description: 'Open pores and cleanse skin for a natural, healthy glow.',
  },
];

export const Benefits = () => {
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
            Wellness Benefits
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6"
          >
            Transform Your
            <span className="text-accent"> Health & Wellbeing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg leading-relaxed"
          >
            Experience the scientifically-proven benefits of regular sauna and steam therapy. 
            From stress relief to improved cardiovascular health, discover how wellness rituals 
            can enhance your daily life.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="group flex gap-5 p-6 rounded-2xl hover:bg-card transition-all duration-300"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-gradient-gold transition-all duration-300">
                <benefit.icon className="w-6 h-6 text-accent group-hover:text-primary-foreground transition-colors" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
