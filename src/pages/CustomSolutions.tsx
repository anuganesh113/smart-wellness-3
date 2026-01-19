import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  MessageSquare, 
  Pencil, 
  Hammer, 
  Truck, 
  HeadphonesIcon,
  Check,
  Ruler,
  Palette,
  Thermometer 
} from 'lucide-react';
import gallery2 from '@/assets/gallery-2.jpg';
import gallery3 from '@/assets/gallery-3.jpg';
import saunaProduct from '@/assets/sauna-product.jpg';

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Initial Consultation',
    description: 'We start with a detailed discussion about your vision, space requirements, and wellness goals. Our experts will visit your location to assess the possibilities.',
  },
  {
    icon: Pencil,
    step: '02',
    title: 'Custom Design',
    description: 'Our design team creates detailed 3D renderings and technical specifications. You\'ll see exactly how your wellness space will look before we begin construction.',
  },
  {
    icon: Hammer,
    step: '03',
    title: 'Expert Craftsmanship',
    description: 'Skilled artisans handcraft your sauna or steam room using premium materials. Every joint, every panel is crafted to perfection in our workshop.',
  },
  {
    icon: Truck,
    step: '04',
    title: 'Professional Installation',
    description: 'Our certified installation team handles every detail, from electrical to ventilation. We ensure your wellness space is perfectly integrated into your home.',
  },
  {
    icon: HeadphonesIcon,
    step: '05',
    title: 'Lifetime Support',
    description: 'Enjoy peace of mind with our comprehensive warranty and maintenance programs. Our support team is always available to keep your investment in pristine condition.',
  },
];

const features = [
  { icon: Ruler, title: 'Any Size', description: 'Custom dimensions to fit your space perfectly' },
  { icon: Palette, title: 'Your Style', description: 'Choose from multiple wood types and finishes' },
  { icon: Thermometer, title: 'Smart Controls', description: 'Integrate with your smart home system' },
];

const CustomSolutionsPage = () => {
  const processRef = useRef(null);
  const isProcessInView = useInView(processRef, { once: true, margin: '-100px' });

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={gallery2}
            alt="Luxury custom sauna installation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4">
              Custom Solutions
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Your Vision,
              <br />Our Expertise
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed mb-8">
              From concept to completion, we create bespoke wellness spaces that reflect 
              your unique style and requirements. No two projects are alike—each is a 
              masterpiece crafted just for you.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link to="/contact">
                Start Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why Custom */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4">
                Why Go Custom?
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Perfect Fit for
                <span className="text-accent"> Your Space</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Off-the-shelf solutions rarely deliver the experience you deserve. With a custom 
                build, every dimension, material, and feature is tailored to your exact needs—
                resulting in a wellness space that's uniquely yours.
              </p>
              <div className="space-y-6">
                {features.map((feature) => (
                  <div key={feature.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={saunaProduct}
                alt="Custom sauna design"
                className="w-full rounded-2xl shadow-large"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-medium border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center">
                    <Check className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-foreground">500+</p>
                    <p className="text-muted-foreground text-sm">Custom Projects</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section ref={processRef} className="py-24 bg-charcoal text-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-block text-gold font-medium text-sm uppercase tracking-widest mb-4"
            >
              Our Process
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            >
              From Dream to Reality
            </motion.h2>
          </div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                animate={isProcessInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="flex gap-6 lg:gap-10"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-gold flex items-center justify-center shadow-gold">
                    <step.icon className="w-7 h-7 text-charcoal" />
                  </div>
                </div>
                <div className="flex-1 pb-8 border-b border-cream/10">
                  <span className="text-gold/50 text-sm font-medium">{step.step}</span>
                  <h3 className="font-display text-xl lg:text-2xl font-semibold mt-1 mb-3">{step.title}</h3>
                  <p className="text-cream/70 leading-relaxed max-w-2xl">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4">
              Transformations
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              See the Difference
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden"
            >
              <img src={gallery3} alt="Completed sauna project" className="w-full aspect-[4/3] object-cover" />
              <div className="bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">Modern Home Spa</h3>
                <p className="text-muted-foreground text-sm">Pacific Heights, San Francisco</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl overflow-hidden"
            >
              <img src={gallery2} alt="Spa wellness center" className="w-full aspect-[4/3] object-cover" />
              <div className="bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">Wellness Center</h3>
                <p className="text-muted-foreground text-sm">The Grand Resort, Napa Valley</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4">
            Ready to Start Your Custom Project?
          </h2>
          <p className="text-cream/70 mb-8 max-w-xl mx-auto">
            Book a free consultation with our design experts and bring your wellness vision to life.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link to="/contact">
              Book Free Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default CustomSolutionsPage;
