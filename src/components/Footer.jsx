import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import logo from "../assets/logo.png";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden pt-20 pb-10 border-t border-slate-900">
      {/* Background visual accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand Info */}
          <div className="space-y-6 flex flex-col items-start text-left md:items-center md:text-center md:justify-center md:col-span-2 lg:col-span-2">
            <Link to="/" className="inline-block bg-white p-3 rounded-2xl border border-slate-200/50 shadow-md transition-transform duration-300 hover:scale-105">
              <img src={logo} alt="Logo" className="h-14 w-auto object-contain" />
            </Link>
            <p className="text-slate-400 leading-relaxed text-sm max-w-md md:mx-auto">
              Brighttech IT Solutions is a top software development company in Jharkhand, India, offering AI-powered mobile app development, website design, custom software solutions, e-commerce development, blockchain, IoT, data science, and digital marketing services to drive business growth and online success.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-6 text-left md:col-span-1 lg:col-span-1">
            <h3 className="font-display font-bold text-lg tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3.5 text-slate-300 font-medium uppercase text-sm">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Portfolio", path: "/portfolio" },
                { name: "Blog", path: "/blog" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-orange-500 transition-colors duration-200 hover:translate-x-1 inline-block transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services list */}
          <div className="space-y-6 text-left md:col-span-1 lg:col-span-1">
            <h3 className="font-display font-bold text-lg tracking-wider text-white uppercase">
              Services
            </h3>
            <ul className="space-y-3.5 text-slate-300 font-medium uppercase text-sm">
              {[
                { name: "Web Development", path: "/services" },
                { name: "App Development", path: "/services" },
                { name: "Graphic Designing", path: "/services" },
                { name: "E-Commerce Solutions", path: "/services" },
                { name: "Custom App Development", path: "/services" },
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="hover:text-orange-500 transition-colors duration-200 hover:translate-x-1 inline-block transform"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links column with Privacy, Terms & Socials */}
          <div className="space-y-6 text-left md:col-span-2 lg:col-span-1 flex flex-col items-start">
            <h3 className="font-display font-bold text-lg tracking-wider text-white uppercase">
              Links
            </h3>
            <ul className="space-y-3.5 text-slate-300 font-medium uppercase text-sm mb-6 flex flex-col items-start">
              <li>
                <Link to="#privacy" className="hover:text-orange-500 transition-colors duration-200 hover:translate-x-1 inline-block transform">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="#terms" className="hover:text-orange-500 transition-colors duration-200 hover:translate-x-1 inline-block transform">
                  Term & Conditions
                </Link>
              </li>
            </ul>

            <div className="flex gap-4 pt-2 justify-start">
              {[
                { name: "facebook", svg: <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" /></svg>, href: "https://facebook.com" },
                { name: "instagram", svg: <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>, href: "https://instagram.com" },
                { name: "whatsapp", svg: <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.067 5.248 5.303 0 11.771 0c3.14.001 6.094 1.22 8.317 3.434 2.222 2.214 3.442 5.171 3.44 8.317-.006 6.471-5.24 11.717-11.71 11.717-2.001-.001-3.97-.512-5.716-1.488L0 24zm6.49-3.414c1.656.982 3.275 1.5 5.215 1.5 5.342 0 9.71-4.363 9.715-9.715.003-2.593-1.004-5.03-2.836-6.862C16.804 3.676 14.37 2.67 11.77 2.67c-5.349 0-9.722 4.372-9.727 9.726 0 1.944.507 3.518 1.47 5.127l-.966 3.529 3.636-.954zm10.741-6.938c-.29-.145-1.713-.846-1.978-.941-.264-.096-.457-.145-.649.145-.192.29-.745.941-.913 1.134-.168.192-.336.216-.626.071-.29-.145-1.223-.45-2.329-1.436-.86-.767-1.44-1.716-1.609-2.006-.168-.29-.018-.446.127-.59.13-.13.29-.336.436-.505.145-.168.192-.29.29-.481.096-.192.048-.361-.024-.505-.072-.145-.649-1.564-.89-2.14-.235-.566-.475-.49-.649-.499-.168-.008-.36-.01-.553-.01-.193 0-.507.072-.77.361-.264.29-1.01 1.01-1.01 2.476 0 1.465 1.059 2.885 1.204 3.078.145.192 2.083 3.18 5.048 4.46.705.305 1.256.488 1.685.625.71.226 1.356.194 1.867.118.571-.085 1.713-.7 1.953-1.37.24-.67.24-1.25.168-1.37-.072-.12-.264-.192-.555-.337z"/></svg>, href: "https://wa.me/91XXXXXXXXXX" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 rounded-full bg-[#f97316] flex items-center justify-center hover:bg-[#ea580c] transition-all duration-300 hover:scale-115 text-white shadow-md shadow-orange-500/20"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-900 mt-10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-slate-400 text-sm text-left">
          <div>
            © {new Date().getFullYear()} BrightTech IT Solutions. All Rights Reserved.
          </div>
          <div className="flex gap-6 justify-start">
            <a href="#privacy" className="hover:text-orange-500 text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-orange-500 text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;