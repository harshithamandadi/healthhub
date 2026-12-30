import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "../assets/balsven-logo.png"; 

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <img src={logo} alt="Balsven Health Care" className="h-14 w-auto brightness-200" />
            <p className="text-sm leading-relaxed text-background/60">
              Committed to Health and Innovation. Delivering high-quality pharmaceutical solutions across multiple therapeutic segments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-background font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Products", path: "/products" },
                { label: "Gallery", path: "/gallery" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-background font-semibold mb-4">Therapeutic Areas</h4>
            <ul className="space-y-2 text-sm">
              <li>Gastroenterology</li>
              <li>General Wellness</li>
              <li>Pain Management</li>
              <li>Nutritional Supplements</li>
              <li>Anti-Infectives</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-background font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-primary shrink-0" />
                <a href="tel:9490440777" className="hover:text-background transition-colors">9490440777</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-primary shrink-0" />
                <a href="mailto:contact@balsven.com" className="hover:text-background transition-colors">contact@balsven.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span>India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50">
          <p>&copy; {new Date().getFullYear()} Balsven Health Care Pvt. Ltd. All rights reserved.</p>
          <p>Committed to Health and Innovation</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
