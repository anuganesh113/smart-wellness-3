import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout';
import { Button } from '@/components/ui/button';
import { 
  ArrowRight, 
  Wrench, 
  AlertTriangle, 
  Settings, 
  Clock,
  Shield,
  CheckCircle2,
  Phone
} from 'lucide-react';
import maintenanceImage from '@/assets/maintenance.jpg';

const services = [
  {
    icon: Clock,
    title: 'Routine Maintenance',
    description: 'Regular inspections and preventive care to keep your sauna or steam room performing at its best. Includes deep cleaning, seal checks, and component testing.',
    features: ['Annual Inspection', 'Deep Cleaning', 'Seal & Gasket Check', 'Performance Testing'],
  },
  {
    icon: AlertTriangle,
    title: 'Emergency Repairs',
    description: 'Available 24/7 for urgent issues. Our certified technicians can diagnose and resolve most problems within the same day to minimize downtime.',
    features: ['24/7 Availability', 'Same-Day Service', 'Certified Technicians', 'All Brands'],
  },
  {
    icon: Settings,
    title: 'Upgrades & Parts',
    description: 'Modernize your existing installation with smart controls, new heaters, LED lighting, or replacement parts from top manufacturers.',
    features: ['Smart Controls', 'Heater Upgrades', 'LED Systems', 'Genuine Parts'],
  },
];

const benefits = [
  { icon: Shield, text: '2-Year Warranty on All Repairs' },
  { icon: CheckCircle2, text: 'Factory-Trained Technicians' },
  { icon: Wrench, text: 'Genuine OEM Parts' },
  { icon: Clock, text: 'Flexible Scheduling' },
];

const ServicesPage = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-warm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4">
                Repair & Maintenance
              </span>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Expert Care for Your
                <span className="text-accent"> Wellness Space</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Protect your investment with professional maintenance and repair services. 
                Our certified technicians service all brands and models with genuine parts 
                and industry-leading warranties.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gold" size="xl" asChild>
                  <Link to="/contact">
                    Schedule Service
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="xl" asChild>
                  <a href="tel:+1234567890">
                    <Phone className="w-5 h-5 mr-2" />
                    Emergency Line
                  </a>
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <img
                src={maintenanceImage}
                alt="Professional sauna maintenance team"
                className="w-full rounded-2xl shadow-large"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4">
              Our Services
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Comprehensive Care Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-soft hover:shadow-medium transition-all border border-border"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-6 bg-card rounded-xl border border-border"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-accent" />
                </div>
                <span className="font-medium text-foreground">{benefit.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance Plans */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-accent font-medium text-sm uppercase tracking-widest mb-4">
                Maintenance Plans
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Peace of Mind,
                <span className="text-accent"> Year-Round</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Join our maintenance program and never worry about unexpected issues. 
                Members receive priority scheduling, discounted rates, and annual 
                inspections to keep your wellness space in perfect condition.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Priority emergency response',
                  '15% discount on all parts and labor',
                  'Annual comprehensive inspection',
                  'Exclusive member pricing on upgrades',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="default" size="lg" asChild>
                <Link to="/contact">
                  Learn About Plans
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
            <div className="bg-charcoal text-cream p-10 rounded-2xl">
              <h3 className="font-display text-2xl font-semibold mb-6">
                Annual Maintenance Plan
              </h3>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-display font-bold text-gold">$299</span>
                <span className="text-cream/60">/year</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  '2 scheduled maintenance visits',
                  '24/7 emergency support',
                  'All parts and labor included',
                  'Transferable to new owners',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button variant="gold" size="lg" className="w-full" asChild>
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-cream mb-4">
            Need Immediate Assistance?
          </h2>
          <p className="text-cream/70 mb-8 max-w-xl mx-auto">
            Our emergency line is available 24/7 for urgent repairs. 
            For routine maintenance, schedule online and save.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gold" size="xl" asChild>
              <Link to="/contact">Schedule Online</Link>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="tel:+1234567890">
                <Phone className="w-5 h-5 mr-2" />
                Call 24/7
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;
