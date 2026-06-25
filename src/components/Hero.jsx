import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 lg:pt-36 pb-20 lg:pb-28 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="font-montserrat font-extrabold text-4xl sm:text-5xl lg:text-6xl text-gray-900 leading-tight tracking-tight">
              Building Trusted Communities,{" "}
              <span className="text-primary-800">Opportunities</span> &{" "}
              <span className="text-secondary-600">Shared Prosperity</span>
            </h1>
            <p className="mt-6 font-rubik text-lg text-gray-600 leading-relaxed max-w-xl">
              Find trusted housing, verify agents, avoid scams, discover local
              opportunities, and connect with your community.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#waitlist"
                className="inline-flex items-center gap-2 font-rubik font-semibold px-6 py-3.5 rounded-xl bg-primary-800 text-white hover:bg-primary-900 transition-colors shadow-lg shadow-primary-800/20"
              >
                Join Waitlist
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 font-rubik font-semibold px-6 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 hover:border-primary-800 hover:text-primary-800 transition-colors"
              >
                Learn More
                <ChevronDown className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary-800/10 aspect-[4/3] bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-800/5 to-secondary-600/5" />
              <div className="relative text-center px-8">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-primary-800 flex items-center justify-center mb-6">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-10 h-10 text-white"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M3 21h18M5 21V7l8-4 8 4v14M9 21v-6h6v6" />
                  </svg>
                </div>
                <h3 className="font-montserrat font-bold text-xl text-gray-800 mb-2">
                  Your Community, Verified
                </h3>
                <p className="font-rubik text-sm text-gray-500">
                  Safe. Connected. Thriving.
                </p>
              </div>
              <div className="absolute top-6 right-6 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-montserrat font-semibold text-sm text-gray-900">
                    Verified
                  </p>
                  <p className="font-rubik text-xs text-gray-500">
                    Trusted Member
                  </p>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-lg p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-primary-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-montserrat font-semibold text-sm text-gray-900">
                    2,400+
                  </p>
                  <p className="font-rubik text-xs text-gray-500">
                    Community Members
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
