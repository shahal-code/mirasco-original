import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Calendar, PartyPopper, User, ArrowRight, ArrowLeft, MessageCircle } from "lucide-react";
import { useSettings } from "../hooks/useSettings";

const eventTypes = ["Wedding", "Corporate Event", "Birthday Party", "Concert", "Gala Dinner", "Private Party"];

const BookingSection = () => {
  const { settings, getFullWhatsAppNumber } = useSettings();
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  const handleWhatsApp = () => {
    const fullNumber = getFullWhatsAppNumber() || "1234567890"; // Fallback to avoid dead links
    const msg = encodeURIComponent(
      `Hi Mirasco Events, I want to book a ${eventType} on ${date}.\n\nName: ${name}\nDetails: ${details}`
    );
    window.open(`https://wa.me/${fullNumber}?text=${msg}`, "_blank");
  };

  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 bg-radial-gold opacity-20" />

      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-center font-body text-xs uppercase tracking-[0.5em] text-primary"
        >
          Book Now
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gradient-gold mb-4 text-center font-display text-3xl font-bold sm:text-5xl md:text-6xl"
        >
          Create Your Moment
        </motion.h2>

        <p className="mb-12 text-center font-body text-muted-foreground">
          Three simple steps to begin your journey
        </p>

        {/* Progress */}
        <div className="mb-12 flex items-center justify-center gap-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-4">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full font-body text-sm font-semibold transition-all ${
                  step >= s
                    ? "bg-primary text-primary-foreground glow-gold"
                    : "border border-border text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div className={`h-px w-12 transition-all ${step > s ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Steps */}
        <div className="glass-panel min-h-[300px] rounded-2xl p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 text-primary">
                  <PartyPopper size={24} />
                  <h3 className="font-display text-xl font-semibold text-foreground">Select Event Type</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {eventTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setEventType(type)}
                      className={`rounded-xl border px-4 py-3 font-body text-sm transition-all ${
                        eventType === type
                          ? "border-primary bg-primary/10 text-primary glow-gold"
                          : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => eventType && setStep(2)}
                  disabled={!eventType}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-body text-sm font-semibold text-primary-foreground transition-opacity disabled:opacity-30"
                >
                  Continue <ArrowRight size={16} />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 text-primary">
                  <Calendar size={24} />
                  <h3 className="font-display text-xl font-semibold text-foreground">Pick a Date</h3>
                </div>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-3 font-body text-foreground outline-none focus:border-primary"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-body text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button
                    onClick={() => date && setStep(3)}
                    disabled={!date}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 font-body text-sm font-semibold text-primary-foreground disabled:opacity-30"
                  >
                    Continue <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 text-primary">
                  <User size={24} />
                  <h3 className="font-display text-xl font-semibold text-foreground">Your Details</h3>
                </div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-3 font-body text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
                />
                <textarea
                  placeholder="Tell us about your dream event..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={3}
                  className="w-full resize-none rounded-xl border border-border bg-secondary px-4 py-3 font-body text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex items-center gap-2 rounded-xl border border-border px-6 py-3 font-body text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button
                    onClick={handleWhatsApp}
                    disabled={!name}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 font-body text-sm font-semibold text-primary-foreground disabled:opacity-30"
                  >
                    <MessageCircle size={16} /> Book via WhatsApp
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
