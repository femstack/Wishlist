import { Home, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Contact", href: "#waitlist" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms", href: "#" },
];

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "X" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-2">
            <a href="#home" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary-800 flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="font-montserrat font-bold text-lg text-white">
                Community<span className="text-primary-400">Hub</span>
              </span>
            </a>
            <p className="font-rubik text-sm text-gray-400 leading-relaxed max-w-md">
              Building trusted communities, opportunities, and shared prosperity
              across Africa. Join us in creating safer, more connected
              neighborhoods.
            </p>
          </div>

          <div>
            <h3 className="font-montserrat font-semibold text-sm text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-rubik text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-montserrat font-semibold text-sm text-white mb-4">
              Follow Us
            </h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary-800 transition-colors"
                >
                  <social.icon className="w-5 h-5 text-gray-400 hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-rubik text-xs text-gray-500">
            &copy; {new Date().getFullYear()} CommunityHub. All rights reserved.
          </p>
          <p className="font-rubik text-xs text-gray-500">
            Made with care for African communities.
          </p>
        </div>
      </div>
    </footer>
  );
}
