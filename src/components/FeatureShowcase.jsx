import { motion } from "framer-motion";
import {
  MessageCircle,
  Home,
  ShieldCheck,
  Store,
  Briefcase,
  PiggyBank,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "Community Discussions",
    description:
      "Engage in real-time discussions with your neighbors about local issues, events, and safety.",
    image: "bg-gradient-to-br from-primary-100 to-primary-50",
  },
  {
    icon: Home,
    title: "Property Listings",
    description:
      "Browse verified property listings with transparent details and community reviews.",
    image: "bg-gradient-to-br from-secondary-100 to-secondary-50",
  },
  {
    icon: ShieldCheck,
    title: "Scam Verification",
    description:
      "Report and verify scams. Our community-powered database keeps everyone informed.",
    image: "bg-gradient-to-br from-red-100 to-red-50",
  },
  {
    icon: Store,
    title: "Local Marketplace",
    description:
      "Buy, sell, and trade with verified community members you can trust.",
    image: "bg-gradient-to-br from-amber-100 to-amber-50",
  },
  {
    icon: Briefcase,
    title: "Jobs & Opportunities",
    description:
      "Find local jobs, internships, and gig opportunities shared by your community.",
    image: "bg-gradient-to-br from-blue-100 to-blue-50",
  },
  {
    icon: PiggyBank,
    title: "Community Savings",
    description:
      "Join group savings circles and cooperative schemes to grow wealth together.",
    image: "bg-gradient-to-br from-purple-100 to-purple-50",
  },
];

export default function FeatureShowcase() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-gray-900">
            Explore What You Can Do
          </h2>
          <p className="mt-4 font-rubik text-gray-600 text-lg">
            CommunityHub is packed with features designed to empower your
            neighborhood.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-white border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div
                className={`${feature.image} h-40 flex items-center justify-center`}
              >
                <div className="w-16 h-16 rounded-2xl bg-white/80 backdrop-blur shadow-sm flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-gray-700" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-montserrat font-bold text-lg text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="font-rubik text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
