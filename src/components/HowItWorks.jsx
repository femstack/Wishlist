import { motion } from "framer-motion";
import { LogIn, Handshake, ShieldCheck, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: LogIn,
    number: "01",
    title: "Join Your Community",
    description:
      "Sign up and join your local community group in just a few clicks.",
  },
  {
    icon: Handshake,
    number: "02",
    title: "Connect With Trusted People",
    description:
      "Meet verified neighbors, agents, and service providers nearby.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Verify Before You Pay",
    description: "Use our verification tools and scam alerts to stay safe.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Grow Together",
    description:
      "Discover opportunities, share resources, and build a thriving neighborhood.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-gray-900">
            How It Works
          </h2>
          <p className="mt-4 font-rubik text-gray-600 text-lg">
            Getting started with CommunityHub is simple and takes less than 5
            minutes.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-800 flex items-center justify-center mb-5 shadow-lg shadow-primary-800/20">
                <step.icon className="w-7 h-7 text-white" />
              </div>
              <span className="font-montserrat font-bold text-4xl text-gray-100 absolute top-0 left-1/2 -translate-x-1/2 -z-10">
                {step.number}
              </span>
              <h3 className="font-montserrat font-bold text-lg text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="font-rubik text-sm text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
