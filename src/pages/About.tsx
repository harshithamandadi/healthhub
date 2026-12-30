import { motion } from "framer-motion";
import { Target, Eye, Award, Users } from "lucide-react";
import Layout from "../components/Layout";
import AnimatedSection from "../components/AnimatedSection";
import aboutFacility from "../assets/about-facilities.jpeg";
import gallery1 from "../assets/gallery-1.jpeg";

const values = [
  { icon: Target, title: "Our Mission", desc: "To enhance patient outcomes through reliable formulations across multiple therapeutic segments, with a strong emphasis on gastroenterology and overall wellness." },
  { icon: Eye, title: "Our Vision", desc: "To be a globally recognized pharmaceutical company known for quality, innovation, and patient-centric solutions." },
  { icon: Award, title: "Quality First", desc: "We aim to provide products that meet international standards of safety, effectiveness, and affordability." },
  { icon: Users, title: "Relationships", desc: "We believe in building long-term relationships with healthcare professionals based on trust, quality, and integrity." },
];

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="relative py-20 lg:py-28 overflow-hidden bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="section-accent mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">About Balsven Health Care</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Committed to transforming healthcare by delivering innovative and high-quality pharmaceutical solutions since our inception.
          </p>
        </motion.div>
      </div>
    </section>

    {/* Story */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <div className="overflow-hidden rounded-2xl" style={{ boxShadow: "var(--card-shadow)" }}>
              <motion.img
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.5 }}
                src={aboutFacility}
                alt="Our laboratory"
                className="w-full h-96 object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="section-accent mb-4" />
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                We are committed to transforming healthcare by delivering innovative and high-quality pharmaceutical solutions. Our mission is to enhance patient outcomes through reliable formulations across multiple therapeutic segments, with a strong emphasis on gastroenterology and overall wellness.
              </p>
              <p>
                We work with a passion for improving health, supported by continuous research and development. With a skilled team and advanced manufacturing facilities, we maintain excellence at every stage of production.
              </p>
              <p>
                Our customer-focused approach allows us to respond effectively to the changing needs of the healthcare sector. We aim to provide products that meet international standards of safety, effectiveness, and affordability.
              </p>
              <p>
                At Balsven, we believe in building long-term relationships with healthcare professionals based on trust, quality, and integrity.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 lg:py-28 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-accent mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Core Values</h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="p-8 rounded-2xl bg-card flex gap-5"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--gradient-primary)" }}>
                  <v.icon size={22} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Facility */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
          <div className="section-accent mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Facility</h2>
          <p className="mt-4 text-muted-foreground">State-of-the-art manufacturing with advanced technology and stringent quality controls.</p>
        </AnimatedSection>
        <AnimatedSection>
          <div className="overflow-hidden rounded-2xl" style={{ boxShadow: "var(--card-shadow)" }}>
            <motion.img
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
              src={gallery1}
              alt="Balsven manufacturing facility"
              className="w-full h-[400px] object-cover"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default About;
