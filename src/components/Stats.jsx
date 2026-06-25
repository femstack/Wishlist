import { motion } from "framer-motion";
import { Users, MapPin, BadgeCheck, Building } from "lucide-react";

const stats = [
  { icon: Users, value: "10,000+", label: "Future Members" },
  { icon: MapPin, value: "500+", label: "Communities" },
  { icon: BadgeCheck, value: "5,000+", label: "Verified Providers" },
  { icon: Building, value: "100+", label: "Cities" },
];

export default function Stats() {
  return (
    <section className="py-16 lg:py-20 bg-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-white/10 flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <p className="font-montserrat font-extrabold text-3xl sm:text-4xl text-white">
                {stat.value}
              </p>
              <p className="font-rubik text-sm text-primary-200 mt-1">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
