import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
// import { GOOGLE_SCRIPT_URL } from "../config/googleSheet";
import emailjs from "@emailjs/browser";
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
} from "../config/Emailjs";

const interestOptions = [
  "Property Listings",
  "Agent Verification",
  "Scam Alerts",
  "Community Discussions",
  "Artisan Marketplace",
  "Local Jobs",
];

export default function Waitlist() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    state: "",
    interest: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          state: formData.state,
          interest: formData.interest,
        },
        EMAILJS_PUBLIC_KEY,
      );

      setSuccess(true);

      setFormData({
        fullName: "",
        email: "",
        phone: "",
        state: "",
        interest: "",
      });
    } catch (err) {
      console.error(err);
      setError("Failed to submit form");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-montserrat font-bold text-3xl sm:text-4xl text-gray-900">
              Be Among The First To Join{" "}
              <span className="text-primary-800">CommunityHub</span>
            </h2>
            <p className="mt-4 font-rubik text-gray-600 text-lg leading-relaxed">
              We are building Africa's trusted community platform. Join the
              waitlist and help shape the future of your neighborhood.
            </p>
            <div className="mt-8 space-y-4">
              {[
                "Early access to all features",
                "Shape the platform with your feedback",
                "Get exclusive community benefits",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-secondary-600" />
                  </div>
                  <p className="font-rubik text-sm text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl bg-gray-50 border border-gray-100 p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-10"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-montserrat font-bold text-xl text-gray-900 mb-2">
                    You are on the list!
                  </h3>
                  <p className="font-rubik text-gray-600">
                    Thank you for joining. We will be in touch soon.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div>
                    <label className="block font-rubik text-sm font-medium text-gray-700 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 font-rubik text-sm text-gray-900 focus:border-primary-800 focus:ring-2 focus:ring-primary-800/10 outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block font-rubik text-sm font-medium text-gray-700 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 font-rubik text-sm text-gray-900 focus:border-primary-800 focus:ring-2 focus:ring-primary-800/10 outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block font-rubik text-sm font-medium text-gray-700 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 font-rubik text-sm text-gray-900 focus:border-primary-800 focus:ring-2 focus:ring-primary-800/10 outline-none transition-all"
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                  <div>
                    <label className="block font-rubik text-sm font-medium text-gray-700 mb-1.5">
                      State
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.state}
                      onChange={(e) =>
                        setFormData({ ...formData, state: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 font-rubik text-sm text-gray-900 focus:border-primary-800 focus:ring-2 focus:ring-primary-800/10 outline-none transition-all"
                      placeholder="Lagos"
                    />
                  </div>
                  <div>
                    <label className="block font-rubik text-sm font-medium text-gray-700 mb-1.5">
                      Feature Most Interested In
                    </label>
                    <select
                      required
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 font-rubik text-sm text-gray-900 focus:border-primary-800 focus:ring-2 focus:ring-primary-800/10 outline-none transition-all bg-white"
                    >
                      <option value="">Select an option</option>
                      {interestOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2 text-red-600 font-rubik text-sm"
                      >
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {error}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 font-rubik font-semibold px-6 py-3.5 rounded-xl bg-primary-800 text-white hover:bg-primary-900 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Join Waitlist
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
