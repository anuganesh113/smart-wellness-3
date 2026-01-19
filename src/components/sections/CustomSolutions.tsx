import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Pencil, Hammer, Truck, HeadphonesIcon, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Consultation',
    description: 'Share your vision with our experts. We discuss your space, preferences, and wellness goals.',
  },
  {
    icon: Pencil,
    step: '02',
    title: 'Design',
    description: 'Our designers create detailed 3D renderings and technical specifications for your approval.',
  },
  {
    icon: Hammer,
    step: '03',
    title: 'Build',
    description: 'Skilled craftsmen bring your vision to life using premium materials and time-tested techniques.',
  },
  {
    icon: Truck,
    step: '04',
    title: 'Install',
    description: 'Professional installation by our certified team ensures perfect fit and optimal performance.',
  },
  {
    icon: HeadphonesIcon,
    step: '05',
    title: 'Support',
    description: 'Ongoing maintenance programs and 24/7 support keep your wellness space in pristine condition.',
  },
];

export const CustomSolutions = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-charcoal text-cream overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4"
          >
            Custom Solutions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          >
            Your Vision, Our Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-cream/70 text-lg leading-relaxed"
          >
            From initial concept to final installation, we guide you through every step of creating 
            your perfect wellness sanctuary. Our collaborative process ensures your custom sauna 
            or steam room exceeds expectations.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-cream/10 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto w-20 h-20 rounded-2xl bg-gradient-gold flex items-center justify-center mb-6 shadow-gold">
                  <step.icon className="w-8 h-8 text-charcoal" />
                </div>
                <span className="inline-block text-gold/50 text-sm font-medium mb-2">{step.step}</span>
                <h3 className="font-display text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-cream/60 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <Button variant="gold" size="xl" asChild>
            <Link to="/custom-solutions">
              Start Your Project
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
