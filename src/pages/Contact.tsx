import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Layout from "../components/Layout";
import AnimatedSection from "../components/AnimatedSection";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(20),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

type ContactForm = z.infer<typeof contactSchema>;

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+919490440777", href: "tel:+919490440777" },
  { icon: Mail, label: "Email", value: "contact@balsven.com", href: "mailto:contact@balsven.com" },
  { icon: MapPin, label: "Location", value: "India", href: undefined },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false); // ✅ Fix 1: default false

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    try {
      await emailjs.send(
        "service_37hpdar",
        "template_0ng8or3",
        {
          fullName: data.fullName,
          email: data.email,
          phone: data.phone,
          message: data.message,
        },
        "ZIO3eSwplbs4QJZxF"
      );
      toast.success("Message sent successfully!");
      reset();
      setSubmitted(true); // ✅ Fix 2: set true on success

      // ✅ Fix 3: reset button back after 3 seconds
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message");
    }
  };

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
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Feel free to reach out to us. We'd love to discuss how we can support your therapeutic goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info */}
            <div className="lg:col-span-2">
              <AnimatedSection>
                <div className="section-accent mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-2">We're Here to Help</h2>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Whether you have a question about our products, need partnership information, or anything else, our team is ready to answer all your queries.
                </p>
                <div className="space-y-6">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: "var(--gradient-primary)" }}
                      >
                        <item.icon size={20} className="text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="font-medium text-foreground hover:text-primary transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="font-medium text-foreground">{item.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </AnimatedSection>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection delay={0.1}>
                <div
                  className="rounded-2xl bg-card p-8 md:p-10"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  <h3 className="text-xl font-semibold text-foreground mb-6">Send us a Message</h3>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
                      <input
                        {...register("fullName")}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      />
                      {errors.fullName && (
                        <p className="text-destructive text-xs mt-1">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                        {errors.email && (
                          <p className="text-destructive text-xs mt-1">{errors.email.message}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Contact Number</label>
                        <input
                          {...register("phone")}
                          type="tel"
                          placeholder="Your phone number"
                          className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        />
                        {errors.phone && (
                          <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                      <textarea
                        {...register("message")}
                        rows={5}
                        placeholder="How can we help you?"
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                      />
                      {errors.message && (
                        <p className="text-destructive text-xs mt-1">{errors.message.message}</p>
                      )}
                    </div>
                    <motion.button
                      type="submit"
                      disabled={isSubmitting || submitted} // ✅ Fix 4: disable during submitted state too
                      whileTap={{ scale: 0.98 }}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      {submitted ? (
                        <>
                          <CheckCircle size={18} /> Message Sent!
                        </>
                      ) : isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send size={18} /> Send Message
                        </>
                      )}
                    </motion.button>
                  </form>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;