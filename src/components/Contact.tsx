import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Calendar, ShieldCheck } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    budget: '$3,000 - $5,000',
    challenges: [] as string[],
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const budgets = [
    'Under $3,000',
    '$3,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000+'
  ];

  const focusAreas = [
    'Short-form Reels / TikToks',
    'Paid Ad Campaigns (Meta/TikTok)',
    'Full-service SMM & Content Grid',
    'Brand Positioning & Guidelines'
  ];

  const handleCheckboxChange = (area: string) => {
    setFormData((prev) => {
      const current = [...prev.challenges];
      if (current.includes(area)) {
        return { ...prev, challenges: current.filter((x) => x !== area) };
      } else {
        return { ...prev, challenges: [...current, area] };
      }
    });
  };

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Business Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid corporate email';
    }
    if (!formData.website.trim()) {
      tempErrors.website = 'Website URL is required';
    } else if (!/^https?:\/\/.+/.test(formData.website) && !formData.website.includes('.')) {
      tempErrors.website = 'Provide a valid website URL or domain';
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate luxury API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form
      setFormData({
        name: '',
        email: '',
        website: '',
        budget: '$3,000 - $5,000',
        challenges: [],
        message: ''
      });
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 bg-bg-luxury relative overflow-hidden border-t border-emerald-deep/5">
      
      {/* Background visual detail */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-sand-warm/30 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-deep/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start" id="contact-main-grid">
          
          {/* Left Column: Copwriting & Trust Anchors */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-deep/5 border border-emerald-deep/10 mb-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-deep font-semibold">
                  Secure Your Slot
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-text-luxury leading-tight mb-6">
                Let’s Formulate Your <span className="italic font-normal text-emerald-deep">Growth Pipeline</span>
              </h2>
              <p className="text-text-luxury/70 font-light leading-relaxed mb-10 text-sm sm:text-base">
                We take on a maximum of two new partners each month to protect creative density and quality of execution. Share your metrics and let’s outline a roadmap.
              </p>

              {/* Direct Info */}
              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-emerald-deep/5 flex items-center justify-center text-emerald-deep">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-luxury/50 font-mono">Directors Desk</p>
                    <a href="mailto:growth@scrollmint.com" className="text-sm font-semibold text-text-luxury hover:text-emerald-deep transition-colors">
                      growth@scrollmint.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-emerald-deep/5 flex items-center justify-center text-emerald-deep">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-luxury/50 font-mono">Direct Scrum Line</p>
                    <a href="tel:+18889247276" className="text-sm font-semibold text-text-luxury hover:text-emerald-deep transition-colors">
                      +1 (888) 924-7276
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-emerald-deep/5 flex items-center justify-center text-emerald-deep">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-luxury/50 font-mono">Creative HQ</p>
                    <p className="text-sm font-semibold text-text-luxury">Beverly Hills, CA & Singapore</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Badges Panel */}
            <div className="p-6 rounded-2xl bg-emerald-deep/5 border border-emerald-deep/10 flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-emerald-deep shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-text-luxury uppercase tracking-wider">NDA Guaranteed Integration</h4>
                <p className="text-xs text-text-luxury/60 mt-1 leading-relaxed">
                  We treat all pre-launch and confidential metrics with absolute security. All partner applications are bound by default digital NDAs.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Interactive Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-bg-luxury border border-emerald-deep/15 rounded-[32px] p-8 md:p-12 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    id="contact-form-el"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-text-luxury/70">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Evelyn Vane"
                          className={`w-full bg-bg-luxury border px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-colors ${
                            errors.name ? 'border-red-500 focus:border-red-500' : 'border-emerald-deep/15 focus:border-emerald-deep'
                          }`}
                        />
                        {errors.name && (
                          <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Corporate Email input */}
                      <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-text-luxury/70">
                          Business Email
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="evelyn@luxeandco.com"
                          className={`w-full bg-bg-luxury border px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-colors ${
                            errors.email ? 'border-red-500 focus:border-red-500' : 'border-emerald-deep/15 focus:border-emerald-deep'
                          }`}
                        />
                        {errors.email && (
                          <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Website domain input */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-text-luxury/70">
                        Brand Website URL
                      </label>
                      <input
                        type="url"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        placeholder="https://luxeandco.com"
                        className={`w-full bg-bg-luxury border px-4 py-3.5 rounded-xl text-sm focus:outline-none transition-colors ${
                          errors.website ? 'border-red-500 focus:border-red-500' : 'border-emerald-deep/15 focus:border-emerald-deep'
                        }`}
                      />
                      {errors.website && (
                        <span className="text-xs text-red-500 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.website}
                        </span>
                      )}
                    </div>

                    {/* Budget range selection chips */}
                    <div className="flex flex-col gap-3">
                      <label className="text-xs font-semibold uppercase tracking-wider text-text-luxury/70">
                        Target Monthly Ad / Content Budget
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {budgets.map((bud) => {
                          const isSelected = formData.budget === bud;
                          return (
                            <button
                              type="button"
                              key={bud}
                              onClick={() => setFormData({ ...formData, budget: bud })}
                              className={`py-3 rounded-xl text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-emerald-deep text-bg-luxury border-emerald-deep shadow-md'
                                  : 'bg-transparent border-emerald-deep/15 text-text-luxury/70 hover:bg-emerald-deep/5 hover:border-emerald-deep/30'
                              }`}
                            >
                              {bud}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Checkbox Grid for Focus Areas */}
                    <div className="flex flex-col gap-3">
                      <label className="text-xs font-semibold uppercase tracking-wider text-text-luxury/70">
                        Primary Goals & Growth Channels (Select all that apply)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {focusAreas.map((area) => {
                          const isChecked = formData.challenges.includes(area);
                          return (
                            <button
                              type="button"
                              key={area}
                              onClick={() => handleCheckboxChange(area)}
                              className={`p-4 rounded-xl text-left text-xs sm:text-sm font-medium border flex items-center justify-between transition-all cursor-pointer ${
                                isChecked
                                  ? 'bg-bg-luxury/40 border-emerald-deep text-emerald-deep shadow-sm'
                                  : 'bg-transparent border-emerald-deep/10 text-text-luxury/60 hover:bg-emerald-deep/5'
                              }`}
                            >
                              <span>{area}</span>
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 ml-3 ${
                                  isChecked ? 'border-emerald-deep bg-emerald-deep' : 'border-emerald-deep/30'
                                }`}
                              >
                                {isChecked && <div className="w-1.5 h-1.5 rounded-full bg-bg-luxury" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional messages */}
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-text-luxury/70">
                        Additional Context / Custom Goals (Optional)
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your current baseline, goals, or references..."
                        rows={3}
                        className="w-full bg-bg-luxury border border-emerald-deep/15 px-4 py-3.5 rounded-xl text-sm focus:outline-none focus:border-emerald-deep transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-emerald-deep text-bg-luxury rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-emerald-deep/90 shadow-lg shadow-emerald-deep/10 transition-all cursor-pointer flex items-center justify-center gap-2 group disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-bg-luxury border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          Apply For Partnership Slot
                          <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center justify-center text-center py-16"
                  >
                    <div className="w-20 h-20 bg-emerald-deep/10 rounded-full flex items-center justify-center text-emerald-deep mb-6 animate-bounce">
                      <CheckCircle className="w-10 h-10" />
                    </div>

                    <h3 className="font-serif text-3xl font-bold text-text-luxury mb-4">
                      Application Received.
                    </h3>
                    
                    <p className="text-text-luxury/70 max-w-md font-light text-sm sm:text-base leading-relaxed mb-8">
                      An automated digital NDA is being sent to your corporate address. Our Director of Strategy will review your baseline metrics and reply within 12 hours.
                    </p>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-emerald-deep/20 text-emerald-deep text-xs font-semibold tracking-wider uppercase bg-transparent hover:bg-emerald-deep/5 cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
