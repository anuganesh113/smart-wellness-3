import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Alexandra Chen',
    role: 'Homeowner, Pacific Heights',
    content: 'Therma Luxe transformed our basement into a stunning wellness retreat. The attention to detail and quality of materials exceeded our expectations. It\'s become our daily sanctuary.',
    rating: 5,
  },
  {
    name: 'Marcus Rivera',
    role: 'Hotel Director, The Grand Resort',
    content: 'We\'ve partnered with Therma Luxe for our spa renovations across three properties. Their commercial expertise and maintenance support are unmatched in the industry.',
    rating: 5,
  },
  {
    name: 'Sarah Thompson',
    role: 'Spa Owner, Serenity Wellness',
    content: 'From design to installation, the team was professional and creative. Our clients constantly compliment our new steam rooms. Best investment we\'ve made.',
    rating: 5,
  },
];

export const Testimonials = () => {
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
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground"
          >
            Trusted by
            <span className="text-accent"> Discerning Clients</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="relative p-8 rounded-2xl bg-gradient-card border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-medium"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-accent/10" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-display font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-muted-foreground text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
