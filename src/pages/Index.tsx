import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, FlaskConical, HeartPulse, Leaf, ChevronRight, Plus, Minus } from "lucide-react";
import { useState } from "react";
import Layout from "../components/Layout";
import AnimatedSection from "../components/AnimatedSection";
// import heroBg from "/assets/hero-bg.jpg";
import heroBg from "../../src/assets/hero-bg.jpeg" 
import aboutFacility from "../assets/about-facilities.jpeg";
import productsHero from "../assets/products-hero.jpeg";
import { Helmet } from "react-helmet-async";

const whyChooseUs = [
  { icon: Shield, title: "Quality Assurance", desc: "Every product undergoes rigorous quality control testing to meet international safety standards." },
  { icon: FlaskConical, title: "Research & Development", desc: "Continuous innovation through dedicated R&D to develop advanced pharmaceutical formulations." },
  { icon: HeartPulse, title: "Patient-Centric", desc: "Our mission revolves around improving patient outcomes with effective and affordable medicines." },
  { icon: Leaf, title: "Sustainable Practices", desc: "Committed to environmentally responsible manufacturing and ethical business practices." },
];

const faqs = [
  { q: "What therapeutic areas does Balsven specialize in?", a: "We specialize in gastroenterology, general wellness, pain management, nutritional supplements, and anti-infective medications." },
  { q: "Where are your manufacturing facilities located?", a: "Our state-of-the-art manufacturing facilities are located in India, equipped with advanced technology and operated by a skilled workforce." },
  { q: "Do your products meet international standards?", a: "Yes, all our products meet international standards of safety, effectiveness, and affordability through rigorous quality control processes." },
  { q: "How can healthcare professionals partner with Balsven?", a: "Healthcare professionals can reach out through our contact page or call us at 9490440777 to discuss partnership and distribution opportunities." },
];

const products = [
  { name: "Gastro Care Range", category: "Gastroenterology", desc: "Advanced formulations for digestive health and gastric care." },
  { name: "VitaBoost Series", category: "Nutritional Supplements", desc: "Essential vitamins and minerals for complete nutritional support." },
  { name: "PainRelief Pro", category: "Pain Management", desc: "Effective solutions for pain management and inflammation control." },
];

const FAQItem = ({ q, a, index }: { q: string; a: string; index: number }) => {
  const [open, setOpen] = useState(false);
  return (

    <>
    <Helmet>
      <title>
        Balsven Health Care Pvt Ltd | Pharmaceutical Company in India
      </title>

      <meta
        name="description"
        content="Balsven Health Care Pvt Ltd offers pharmaceutical formulations across gastroenterology, wellness, nutrition, preventive care and healthcare segments."
      />

      <link
        rel="canonical"
        href="https://balsven.com/"
      />
    </Helmet>

    <AnimatedSection delay={index * 0.05}>
      <div
        className="rounded-xl bg-card overflow-hidden transition-all duration-300"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between p-5 text-left font-medium text-foreground hover:text-primary transition-colors"
        >
          <span>{q}</span>
          {open ? <Minus size={18} className="text-primary shrink-0" /> : <Plus size={18} className="text-muted-foreground shrink-0" />}
        </button>
        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="overflow-hidden"
        >
          <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{a}</p>
        </motion.div>
      </div>
    </AnimatedSection>

    </>
  );
};

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-2xl"
          >
            <div className="section-accent mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-background leading-tight" style={{ textWrap: "balance" }}>
              Advancing Healthcare through Precision Formulation
            </h1>
            <p className="mt-6 text-lg text-background/80 leading-relaxed max-w-lg">
              Balsven Health Care — committed to transforming healthcare by delivering innovative and high-quality pharmaceutical solutions.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Explore Products <ChevronRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-background/10 text-background font-medium backdrop-blur-sm hover:bg-background/20 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="section-accent mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Choose Balsven?</h2>
            <p className="mt-4 text-muted-foreground">
              We combine scientific rigor with compassionate healthcare to deliver solutions that matter.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="p-6 rounded-2xl bg-card h-full"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--gradient-primary)" }}>
                    <item.icon size={22} className="text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="overflow-hidden rounded-2xl" style={{ boxShadow: "var(--card-shadow)" }}>
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                  src={aboutFacility}
                  alt="Balsven manufacturing facility"
                  className="w-full h-80 object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="section-accent mb-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">About Balsven Health Care</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We are committed to transforming healthcare by delivering innovative and high-quality pharmaceutical solutions. Our mission is to enhance patient outcomes through reliable formulations across multiple therapeutic segments.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With a skilled team and advanced manufacturing facilities, we maintain excellence at every stage of production...
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                Read More <ChevronRight size={18} />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="section-accent mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Products</h2>
            <p className="mt-4 text-muted-foreground">
              Precision formulations designed to make a real difference in patient care.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {products.map((p, i) => (
              <AnimatedSection key={p.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-card overflow-hidden h-full"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  <div className="h-48 overflow-hidden">
                    <img src={productsHero} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-medium text-primary uppercase tracking-wider">{p.category}</span>
                    <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">{p.name}</h3>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            >
              View All Products <ChevronRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <AnimatedSection className="text-center mb-16">
            <div className="section-accent mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
            <p className="mt-4 text-muted-foreground">Find answers to common questions about our products and services.</p>
          </AnimatedSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <div className="rounded-2xl p-10 md:p-16 text-center" style={{ background: "var(--gradient-primary)" }}>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Let's Discuss How We Can Support Your Goals
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
                Partner with Balsven Health Care for reliable, high-quality pharmaceutical solutions.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-background text-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Get in Touch <ChevronRight size={18} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
