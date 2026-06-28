import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    sector: "",
    budget: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email";
    if (!formData.sector) newErrors.sector = "Please select a sector";
    if (!formData.budget) newErrors.budget = "Please select a budget";
    if (!formData.message.trim()) newErrors.message = "Please describe your project";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  const resetForm = () => {
    setFormData({ name: "", email: "", phone: "", sector: "", budget: "", message: "" });
    setSubmitted(false);
    setErrors({});
  };

  const inputClass = (name) =>
    `w-full px-4 py-3 bg-dark-3 border rounded-xl text-white placeholder-gray/50 focus:outline-none focus:border-brand transition-colors ${
      errors[name] ? "border-red-500" : "border-white/10"
    }`;

  return (
    <div className="accent-card rounded-3xl p-6 md:p-8 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Start Your Bid Inquiry</h3>
              <p className="text-gray text-sm">Submit your blueprint plans or schedule a scoping call.</p>
            </div>

            <div>
              <label className="block text-sm text-gray mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={inputClass("name")}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="johndoe@company.com"
                  className={inputClass("email")}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="(123) 456-7890"
                  className={inputClass("phone")}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray mb-2">Project Sector *</label>
                <select
                  name="sector"
                  value={formData.sector}
                  onChange={handleChange}
                  className={inputClass("sector")}
                >
                  <option value="" disabled>
                    Select Sector
                  </option>
                  <option value="Commercial Buildings">Commercial Buildings</option>
                  <option value="Civil Infrastructure">Civil Infrastructure</option>
                  <option value="Industrial & Energy">Industrial & Energy</option>
                  <option value="Residential Complexes">Residential Complexes</option>
                </select>
                {errors.sector && <p className="text-red-500 text-xs mt-1">{errors.sector}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray mb-2">Estimated Budget *</label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={inputClass("budget")}
                >
                  <option value="" disabled>
                    Select Budget
                  </option>
                  <option value="Under $5M">Under $5M</option>
                  <option value="$5M - $20M">$5M - $20M</option>
                  <option value="$20M - $100M">$20M - $100M</option>
                  <option value="Over $100M">Over $100M</option>
                </select>
                {errors.budget && <p className="text-red-500 text-xs mt-1">{errors.budget}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray mb-2">Project Description *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Describe details, site location, timeline expectations..."
                className={inputClass("message")}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-gradient-to-r from-brand to-brand-dark hover:from-brand-light hover:to-brand text-dark font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-brand/15 hover:shadow-brand/25"
            >
              {submitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Submitting...
                </>
              ) : (
                "Submit Bid Inquiry"
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-brand/20 to-secondary/10 flex items-center justify-center border border-brand/20 shadow-lg shadow-brand/10">
              <Check className="w-10 h-10 text-brand" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Inquiry Received!</h3>
            <p className="text-gray mb-6">
              Thank you for reaching out. An engineering account executive will email you within 24 hours.
            </p>
            <button
              onClick={resetForm}
              className="px-6 py-3 border border-white/20 text-white hover:bg-white/5 rounded-xl transition-colors"
            >
              Submit Another Request
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
