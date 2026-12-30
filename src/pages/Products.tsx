import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Pill, Heart, Apple, Stethoscope, Syringe, ShieldCheck } from "lucide-react";
import Layout from "../components/Layout";
import AnimatedSection from "../components/AnimatedSection";
import productsHero from "../assets/products-hero.jpeg";

const categories = [
  {
    icon: Stethoscope,
    name: "Gastroenterology",
    slug: "gastroenterology",
    desc: "...",
    count: "10+ Products",
  },

  {
    icon: Heart,
    name: "General Wellness",
    slug: "general-wellness",
    desc: "...",
    count: "18+ Products",
  },

  {
    icon: Pill,
    name: "Pain Management",
    slug: "pain-management",
    desc: "...",
    count: "8+ Products",
  },

  {
    icon: Apple,
    name: "Nutritional Supplements",
    slug: "nutritional-supplements",
    desc: "...",
    count: "15+ Products",
  },

  {
    icon: Syringe,
    name: "Anti-Infectives",
    slug: "anti-infectives",
    desc: "...",
    count: "10+ Products",
  },

  {
    icon: ShieldCheck,
    name: "Preventive Care",
    slug: "preventive-care",
    desc: "...",
    count: "7+ Products",
  },
];

const Products = () => (
  <Layout>
    {/* Hero */}
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img src={productsHero} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/70" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="section-accent mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-background mb-6">Our Product Range</h1>
          <p className="text-lg text-background/80 leading-relaxed">
            Precision formulations across multiple therapeutic segments, designed to meet international standards of safety and effectiveness.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Categories */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-accent mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Therapeutic Categories</h2>
          <p className="mt-4 text-muted-foreground">Explore our diverse portfolio of pharmaceutical solutions.</p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <AnimatedSection key={cat.name} delay={i * 0.08}>
              <Link to={`/products/${cat.slug}`}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 rounded-2xl bg-card h-full flex flex-col cursor-pointer"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <cat.icon size={22} className="text-primary-foreground" />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {cat.name}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    {cat.desc}
                  </p>

                  <span className="mt-4 text-xs font-medium text-primary">
                    {cat.count}
                  </span>
                </motion.div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-3xl font-bold text-foreground mb-4">Looking for Specific Products?</h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Contact us to learn more about our complete product catalog and distribution opportunities.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Contact Us <ChevronRight size={18} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default Products;
