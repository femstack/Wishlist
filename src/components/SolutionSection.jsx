import { motion } from "framer-motion";
import {
  Users,
  Home,
  BadgeCheck,
  ShieldCheck,
  ShoppingBag,
  Lightbulb,
} from "lucide-react";

const solutions = [
  {
    icon: Users,
    title: "Community Groups",
    description:
      "Join your local community group to connect with neighbors, share updates, and stay informed.",
    color: "bg-primary-50 text-primary-800",
  },
  {
    icon: Home,
    title: "Verified Housing Listings",
    description:
      "Browse and post housing listings that are verified by the community to reduce fraud.",
    color: "bg-secondary-50 text-secondary-600",
  },
  {
    icon: BadgeCheck,
    title: "Agent Verification",
    description:
      "We verify agents and landlords so you can transact with confidence and avoid scams.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: ShieldCheck,
    title: "Scam Alert Database",
    description:
      "Access and report scams in real-time. Our crowd-sourced alerts keep the community safe.",
    color: "bg-red-50 text-red-600",
  },
  {
    icon: ShoppingBag,
    title: "Artisan Marketplace",
    description:
      "Find and hire trusted artisans with verified reviews from your own neighborhood.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Lightbulb,
    title: "Local Opportunities",
    description:
      "Discover jobs, side hustles, and business opportunities right in your community.",
    color: "bg-purple-50 text-purple-600",
  },
];

export default function SolutionSection() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-gray-900">
            How CommunityHub Solves These Problems
          </h2>
          <p className="mt-4 font-rubik text-gray-600 text-lg">
            We built a platform that puts trust, transparency, and community
            first.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl bg-white p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div
                className={`w-12 h-12 rounded-xl ${solution.color} flex items-center justify-center mb-4`}
              >
                <solution.icon className="w-6 h-6" />
              </div>
              <h3 className="font-montserrat font-bold text-lg text-gray-900 mb-2">
                {solution.title}
              </h3>
              <p className="font-rubik text-sm text-gray-600 leading-relaxed">
                {solution.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
