import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Layout from "../components/Layout";
import AnimatedSection from "../components/AnimatedSection";
import gallery1 from "../assets/gallery-1.jpeg";
import gallery2 from "../assets/gallery-2.jpeg";
import gallery3 from "../assets/gallery-3.jpeg";
import gallery4 from "../assets/gallery-4.jpeg";
import gallery5 from "../assets/gallery-5.jpeg";
import gallery6 from "../assets/gallery-6.jpeg";

const images = [
  { src: gallery1, alt: "Balsven Corporate Headquarters", caption: "Our Corporate Headquarters" },
  { src: gallery2, alt: "Quality Control Laboratory", caption: "Quality Control Lab" },
  { src: gallery3, alt: "Packaging Line", caption: "Automated Packaging Line" },
  { src: gallery4, alt: "R&D Team Meeting", caption: "R&D Team Collaboration" },
  { src: gallery5, alt: "Distribution Center", caption: "Distribution Center" },
  { src: gallery6, alt: "Pharmaceutical Products", caption: "Product Range" },
];

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="section-accent mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Gallery</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A glimpse into our world-class facilities, dedicated team, and quality operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl overflow-hidden cursor-pointer group"
                  style={{ boxShadow: "var(--card-shadow)" }}
                  onClick={() => setSelected(i)}
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-end">
                      <span className="text-background font-medium p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        {img.caption}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              className="absolute top-6 right-6 text-background/80 hover:text-background transition-colors"
              onClick={() => setSelected(null)}
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-8 text-background font-medium text-lg">
              {images[selected].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Gallery;
