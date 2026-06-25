import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Chiamaka N.",
    role: "House Seeker",
    text: "I almost fell for a housing scam before I found out about CommunityHub. I cannot wait for this platform to launch.",
    avatar: "CN",
    rating: 5,
  },
  {
    name: "Tunde A.",
    role: "Student",
    text: "As a student looking for affordable housing, having a verified platform is a game changer. CommunityHub is exactly what we need.",
    avatar: "TA",
    rating: 5,
  },
  {
    name: "Aisha B.",
    role: "Resident",
    text: "Our neighborhood needs a way to stay connected and informed. CommunityHub seems like the perfect solution.",
    avatar: "AB",
    rating: 5,
  },
  {
    name: "Emeka O.",
    role: "Business Owner",
    text: "I run a small plumbing business. A verified marketplace where locals can find me is going to be huge.",
    avatar: "EO",
    rating: 5,
  },
];

export default function Testimonials() {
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
            What People Are Saying
          </h2>
          <p className="mt-4 font-rubik text-gray-600 text-lg">
            Early supporters and community members are excited about
            CommunityHub.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl bg-white p-6 border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-accent-500 fill-accent-500"
                  />
                ))}
              </div>
              <Quote className="w-6 h-6 text-primary-200 mb-3" />
              <p className="font-rubik text-sm text-gray-600 leading-relaxed mb-6">
                {testimonial.text}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-800 flex items-center justify-center">
                  <span className="font-montserrat font-bold text-xs text-white">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <p className="font-montserrat font-semibold text-sm text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="font-rubik text-xs text-gray-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
