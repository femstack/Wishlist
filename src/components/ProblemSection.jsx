import { motion } from "framer-motion";
import {
  ShieldAlert,
  UserX,
  Wrench,
  Info,
  CircleDollarSign,
} from "lucide-react";

const problems = [
  {
    icon: ShieldAlert,
    title: "Housing Scams",
    description:
      "Fake listings and fraudulent landlords steal money from unsuspecting house seekers every day.",
    color: "bg-red-50 text-red-600",
  },
  {
    icon: UserX,
    title: "Fake Agents",
    description:
      "Unverified agents pose as legitimate professionals, exploiting people with false promises.",
    color: "bg-orange-50 text-orange-600",
  },
  {
    icon: Wrench,
    title: "Untrusted Service Providers",
    description:
      "Finding reliable artisans, plumbers, and electricians is a gamble without community reviews.",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    icon: Info,
    title: "Lack of Community Information",
    description:
      "Residents are isolated, with no reliable way to share or access local news and safety alerts.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: CircleDollarSign,
    title: "Limited Economic Cooperation",
    description:
      "Communities miss out on collective savings, bulk buying, and local business opportunities.",
    color: "bg-purple-50 text-purple-600",
  },
];

export default function ProblemSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-gray-900">
            The Problem We Are Solving
          </h2>
          <p className="mt-4 font-rubik text-gray-600 text-lg">
            Millions of people face these challenges every day. CommunityHub is
            here to fix them.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white"
            >
              <div
                className={`w-12 h-12 rounded-xl ${problem.color} flex items-center justify-center mb-4`}
              >
                <problem.icon className="w-6 h-6" />
              </div>
              <h3 className="font-montserrat font-bold text-lg text-gray-900 mb-2">
                {problem.title}
              </h3>
              <p className="font-rubik text-sm text-gray-600 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
