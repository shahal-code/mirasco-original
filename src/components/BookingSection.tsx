import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, PartyPopper, User, ArrowRight, ArrowLeft, MessageCircle, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useSettings } from "../hooks/useSettings";
import { toast } from "sonner";
import api from "../lib/api";

const eventTypes = ["Wedding", "Corporate Event", "Birthday Party", "Concert", "Gala Dinner", "Private Party"];

const bookingSchema = z.object({
  eventType: z.string().min(1, "Please select an event type"),
  date: z.string().min(1, "Please select a date"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  message: z.string().optional()
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const BookingSection = ({ isModal = false }: { isModal?: boolean }) => {
  const { settings, getFullWhatsAppNumber } = useSettings();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors }
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      eventType: "",
      date: "",
      name: "",
      phone: "",
      message: ""
    },
    mode: "onChange"
  });

  const eventType = watch("eventType");
  const date = watch("date");
  const name = watch("name");
  const phone = watch("phone");

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    try {
      await api.post('/bookings', {
        name: data.name,
        phone: data.phone,
        eventType: data.eventType,
        date: data.date,
        message: data.message
      });

      toast.success("Scene scheduled successfully!", {
        description: "Our director will contact you shortly."
      });

      const fullNumber = getFullWhatsAppNumber() || "1234567890";
      const msg = encodeURIComponent(
        `Hi Mirasco, I'd like to schedule a ${data.eventType} on ${data.date}.\n\nName: ${data.name}\nVision: ${data.message || 'N/A'}`
      );

      setTimeout(() => {
        window.open(`https://wa.me/${fullNumber}?text=${msg}`, "_blank");
      }, 1000);

    } catch (error) {
      console.error(error);
      toast.error("Production request failed", {
        description: "Please try again or contact us directly."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextStep = async (targetStep: number) => {
    let isValid = false;
    if (step === 1) isValid = await trigger("eventType");
    if (step === 2) isValid = await trigger(["date"]);

    if (isValid || targetStep < step) {
      setStep(targetStep);
    }
  };

  const containerClass = isModal ? "p-0" : "relative bg-[#0D0D0D] py-32 md:py-48 px-6 overflow-hidden border-t border-white/5";

  return (
    <section className={containerClass}>
      {!isModal && (
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none select-none z-0">
          <p className="font-display text-[25vw] font-black text-center uppercase tracking-tighter">Booking</p>
        </div>
      )}

      <div className={`relative z-10 mx-auto ${isModal ? "max-w-full" : "max-w-4xl"}`}>
        {!isModal && (
          <div className="flex flex-col items-center text-center mb-20 md:mb-32">
            <motion.div className="flex items-center gap-4 mb-8">
              <Sparkles className="text-[#E8D5B5]" size={14} />
              <p className="font-body text-[10px] uppercase tracking-[0.6em] text-[#E8D5B5] font-bold">The Final Scene</p>
            </motion.div>

            <motion.h2
              className="text-white mb-8 font-display text-5xl md:text-8xl font-light italic leading-tight"
            >
              DIRECTOR'S <span className="text-[#E8D5B5] not-italic font-bold tracking-tighter">BRIEF.</span>
            </motion.h2>

            <p className="max-w-xl font-body text-white/40 text-sm italic font-light leading-relaxed">
              "Every masterpiece begins with a single conversation. Share your vision, and let us direct the extraordinary."
            </p>
          </div>
        )}

        <div className={`grid grid-cols-1 ${isModal ? "" : "lg:grid-cols-12 gap-16 items-start"}`}>
          {!isModal && (
            <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-center lg:justify-start gap-8 lg:gap-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-6 group cursor-pointer" onClick={() => handleNextStep(s)}>
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-2xl font-display text-lg transition-all duration-700 ${step >= s
                        ? "bg-[#E8D5B5] text-[#0D0D0D]"
                        : "border border-white/10 text-white/40 bg-white/5"
                      }`}
                  >
                    {s}
                    {step > s && (
                      <motion.div
                        layoutId="check"
                        className="absolute inset-0 flex items-center justify-center bg-[#E8D5B5] rounded-2xl"
                      >
                        <CheckCircle2 size={24} className="text-[#0D0D0D]" />
                      </motion.div>
                    )}
                  </div>
                  <div className="hidden lg:block">
                    <p className={`font-body text-[10px] uppercase tracking-widest ${step >= s ? "text-[#E8D5B5]" : "text-white/20"}`}>
                      Phase 0{s}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className={isModal ? "w-full" : "lg:col-span-9"}>
            <div className={`relative rounded-2xl p-8 md:p-16 overflow-hidden bg-[#1A1A1A] border border-white/5 shadow-2xl ${isModal ? "border-none bg-transparent shadow-none p-4" : ""}`}>
              
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-white italic">SELECT GENRE</h3>
                      <p className="font-body text-[10px] md:text-xs uppercase tracking-widest text-white/30">The backdrop of your story.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-4">
                      {eventTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setValue("eventType", type);
                            trigger("eventType");
                          }}
                          className={`group relative rounded-2xl border p-5 md:p-8 text-left transition-all duration-500 overflow-hidden ${eventType === type
                              ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(212,175,55,0.15)]"
                              : "border-white/5 bg-white/5 hover:border-white/20"
                            }`}
                        >
                          <span className={`relative font-display text-sm md:text-xl font-bold block ${eventType === type ? "text-primary" : "text-white/60"}`}>
                            {type}
                          </span>
                          {eventType === type && (
                            <motion.div layoutId="dot" className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-primary" />
                          )}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => handleNextStep(2)}
                      disabled={!eventType}
                      className="group flex w-full items-center justify-center gap-4 bg-primary py-5 md:py-6 rounded-2xl font-body text-[10px] md:text-xs uppercase tracking-[0.4em] font-black text-black transition-all hover:bg-white disabled:opacity-20 shadow-[0_15px_30px_rgba(212,175,55,0.2)]"
                    >
                      Next Scene
                      <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-3xl font-bold text-white italic">TIME AND PLACE</h3>
                      <p className="font-body text-xs uppercase tracking-widest text-white/30">When does the production begin?</p>
                    </div>

                    <Controller
                      name="date"
                      control={control}
                      render={({ field }) => (
                        <input
                          type="date"
                          {...field}
                          style={{ colorScheme: 'dark' }}
                          className="w-full rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 font-display text-xl md:text-2xl text-primary outline-none focus:border-primary/50 transition-all"
                        />
                      )}
                    />

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => setStep(1)}
                        className="flex items-center justify-center gap-4 rounded-2xl border border-white/10 px-10 py-5 md:py-6 font-body text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-all"
                      >
                        <ArrowLeft size={16} /> Rewind
                      </button>
                      <button
                        onClick={() => handleNextStep(3)}
                        disabled={!date}
                        className="flex-1 flex items-center justify-center gap-4 bg-primary py-5 md:py-6 rounded-2xl font-body text-[10px] md:text-xs uppercase tracking-[0.4em] font-black text-black transition-all hover:bg-white disabled:opacity-20 shadow-[0_15px_30px_rgba(212,175,55,0.2)]"
                      >
                        The Narrative
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-12"
                  >
                    <div className="space-y-4 md:space-y-6">
                      <Controller
                        name="name"
                        control={control}
                        render={({ field }) => (
                          <input
                            type="text"
                            {...field}
                            placeholder="YOUR NAME"
                            className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6 font-body text-white placeholder:text-white/10 outline-none focus:border-primary/50 transition-all uppercase tracking-widest text-[10px] md:text-xs"
                          />
                        )}
                      />
                      <Controller
                        name="phone"
                        control={control}
                        render={({ field }) => (
                          <input
                            type="tel"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value.replace(/\D/g, ''))}
                            placeholder="WHATSAPP NUMBER"
                            className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 md:p-6 font-body text-white placeholder:text-white/10 outline-none focus:border-primary/50 transition-all uppercase tracking-widest text-[10px] md:text-xs"
                          />
                        )}
                      />
                      <Controller
                        name="message"
                        control={control}
                        render={({ field }) => (
                          <textarea
                            {...field}
                            placeholder="THE VISION..."
                            rows={3}
                            className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 font-body text-white placeholder:text-white/10 outline-none focus:border-primary/50 transition-all uppercase tracking-widest text-[10px] md:text-xs"
                          />
                        )}
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => setStep(2)}
                        className="flex items-center justify-center gap-4 rounded-2xl border border-white/10 px-10 py-5 md:py-6 font-body text-[10px] uppercase tracking-widest text-white/40 hover:text-white transition-all"
                        type="button"
                      >
                        <ArrowLeft size={16} /> Rewind
                      </button>
                      <button
                        onClick={handleSubmit(onSubmit)}
                        disabled={isSubmitting || !name || phone.length < 10}
                        className="flex-1 group flex items-center justify-center gap-4 bg-[#25D366] py-5 md:py-6 rounded-2xl font-body text-[10px] md:text-xs uppercase tracking-[0.4em] font-black text-black hover:bg-white transition-all disabled:opacity-20 shadow-[0_15px_30px_rgba(37,211,102,0.2)]"
                      >
                        {isSubmitting ? (
                          <Loader2 className="animate-spin" size={18} />
                        ) : (
                          <>CONFIRM & CONNECT <ArrowRight size={16} /></>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
