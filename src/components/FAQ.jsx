import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How does CommunityHub work?",
    answer:
      "CommunityHub connects you with verified local communities. You can join your neighborhood group, browse verified property listings, verify agents before transacting, report and check scams, and discover local opportunities.",
  },
  {
    question: "Is CommunityHub free?",
    answer:
      "Yes, CommunityHub is free to join and use for community members. We may introduce premium features for businesses and agents in the future, but core community features will always remain free.",
  },
  {
    question: "How are agents verified?",
    answer:
      "We verify agents through a multi-step process including identity verification, license checks, background reviews, and community feedback. Verified agents receive a badge on their profile.",
  },
  {
    question: "How does scam reporting work?",
    answer:
      "Anyone can report a suspicious listing, agent, or transaction. Our team and community moderators review reports, and confirmed scams are added to our public alert database to protect others.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-gray-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 font-rubik text-gray-600 text-lg">
            Got questions? We have answers.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-primary-800 flex-shrink-0" />
                  <span className="font-montserrat font-semibold text-sm sm:text-base text-gray-900">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pl-13">
                      <p className="font-rubik text-sm text-gray-600 leading-relaxed pl-8">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
