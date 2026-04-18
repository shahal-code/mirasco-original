import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Calendar, PartyPopper, User, ArrowRight, ArrowLeft, MessageCircle, CheckCircle2, Loader2 } from "lucide-react";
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
    mode: "onChange" // validates on change so next button can be disabled accurately
  });

  const eventType = watch("eventType");
  const date = watch("date");
  const name = watch("name");
  const phone = watch("phone");

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    try {
      // 1. Submit to Backend API
      await api.post('/bookings', {
        name: data.name,
        phone: data.phone,
        eventType: data.eventType,
        date: data.date,
        message: data.message
      });

      // 2. Show Success Toast
      toast.success("Reservation request sent successfully!", {
        description: "Our team will contact you shortly."
      });
      
      // 3. Open WhatsApp for immediate connection
      const fullNumber = getFullWhatsAppNumber() || "1234567890";
      const msg = encodeURIComponent(
        `Hi Mirasco Events, I want to book a ${data.eventType} on ${data.date}.\n\nName: ${data.name}\nPhone: ${data.phone}\nDetails: ${data.message || 'N/A'}`
      );
      
      setTimeout(() => {
        window.open(`https://wa.me/${fullNumber}?text=${msg}`, "_blank");
        // Reset form or close modal logic could go here
      }, 1000);

    } catch (error) {
      console.error(error);
      toast.error("Failed to send request", {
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

  const containerClass = isModal ? "p-0" : "relative overflow-hidden py-32 md:py-48 px-6";

  return (
    <section className={containerClass}>
      {!isModal && <div className="absolute inset-0 bg-radial-gold opacity-10" />}
      
      <div className={`relative z-10 mx-auto ${isModal ? "max-w-full" : "max-w-4xl"}`}>
        {!isModal && (
          <div className="flex flex-col items-center text-center mb-20 md:mb-32">
            <motion.p
              className="mb-8 font-body text-xs uppercase text-primary font-bold"
            >
              Reservations
            </motion.p>

          <motion.h2
            className="text-gradient-gold mb-8 font-display text-5xl md:text-8xl font-light italic leading-tight"
          >
            Create Your <span className="font-bold not-italic">Moment.</span>
          </motion.h2>

            <p className="max-w-xl font-body text-muted-foreground text-sm uppercase tracking-widest opacity-60">
              A bespoke selection process to begin your cinematic journey with Mirasco.
            </p>
          </div>
        )}

        <div className={`grid grid-cols-1 ${isModal ? "" : "lg:grid-cols-12 gap-16 items-start"}`}>
          {/* Progress Indicators (Left Side on Desktop) */}
          {!isModal && (
            <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-center lg:justify-start gap-8 lg:gap-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-6 group cursor-pointer" onClick={() => handleNextStep(s)}>
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-full font-display text-lg transition-all duration-700 ${
                      step >= s
                        ? "bg-primary text-black glow-gold-strong"
                        : "border border-primary/20 text-muted-foreground bg-black/40"
                    }`}
                  >
                    {s}
                    {step > s && (
                      <motion.div 
                        layoutId="check"
                        className="absolute inset-0 flex items-center justify-center bg-primary rounded-full"
                      >
                        <CheckCircle2 size={24} className="text-black" />
                      </motion.div>
                    )}
                  </div>
                  <div className="hidden lg:block">
                    <p className={`font-body text-[10px] uppercase tracking-widest ${step >= s ? "text-primary" : "text-muted-foreground opacity-40"}`}>
                      Step 0{s}
                    </p>
                    <p className={`font-display text-sm font-bold ${step >= s ? "text-foreground" : "text-muted-foreground opacity-40"}`}>
                      {s === 1 ? "Event Type" : s === 2 ? "Schedule" : "Finishing"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step Content (Main Area) */}
          <div className={isModal ? "w-full" : "lg:col-span-9"}>
            <div className={`glass-panel relative rounded-[2rem] p-8 md:p-12 overflow-hidden ${isModal ? "border-none bg-transparent shadow-none p-4" : ""}`}>
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <PartyPopper size={120} className="text-primary" />
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-10"
                  >
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-3xl font-bold text-foreground">Select Venue Archetype</h3>
                      <p className="font-body text-sm text-muted-foreground">What cinematic backdrop are we crafting today?</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {eventTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            setValue("eventType", type);
                            trigger("eventType");
                          }}
                          className={`group relative rounded-2xl border p-6 text-left transition-all duration-500 overflow-hidden ${
                            eventType === type
                              ? "border-primary bg-primary/10"
                              : "border-primary/10 bg-black/20 hover:border-primary/30"
                          }`}
                        >
                          <div className={`absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                          <span className={`relative font-display text-lg font-bold block mb-1 ${eventType === type ? "text-primary" : "text-foreground"}`}>
                            {type}
                          </span>
                          <span className="relative font-body text-[10px] uppercase tracking-widest text-muted-foreground">Premium Experience</span>
                          
                          {eventType === type && (
                            <motion.div layoutId="active-type" className="absolute right-6 top-1/2 -translate-y-1/2 text-primary">
                              <ArrowRight size={20} />
                            </motion.div>
                          )}
                        </button>
                      ))}
                    </div>
                    {errors.eventType && <p className="text-red-500 text-sm">{errors.eventType.message}</p>}

                    <button
                      onClick={() => handleNextStep(2)}
                      disabled={!eventType}
                      className="group flex w-full items-center justify-center gap-4 rounded-2xl bg-primary py-5 font-body text-xs uppercase tracking-[0.3em] font-bold text-black transition-all hover:bg-white disabled:opacity-20"
                    >
                      Continue To Schedule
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
                    className="space-y-10"
                  >
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-3xl font-bold text-foreground">Secure the Date</h3>
                      <p className="font-body text-sm text-muted-foreground">Availability for elite production is limited.</p>
                    </div>

                    <div className="relative group">
                       <Controller
                        name="date"
                        control={control}
                        render={({ field }) => (
                          <>
                            <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 text-primary group-focus-within:opacity-100 transition-opacity pointer-events-none z-10" size={24} />
                            <input
                              type="date"
                              {...field}
                              style={{ colorScheme: 'dark' }}
                              className={`w-full rounded-2xl border ${errors.date ? 'border-red-500' : 'border-primary/20'} bg-white/5 pl-16 pr-8 py-6 font-display text-xl text-primary outline-none focus:border-primary/50 transition-all cursor-pointer hover:bg-white/10`}
                            />
                          </>
                        )}
                      />
                    </div>
                    {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>}

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => setStep(1)}
                        className="flex items-center justify-center gap-3 rounded-2xl border border-primary/20 px-10 py-5 font-body text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-all"
                      >
                        <ArrowLeft size={16} /> Back
                      </button>
                      <button
                        onClick={() => handleNextStep(3)}
                        disabled={!date}
                        className="flex-1 flex items-center justify-center gap-4 rounded-2xl bg-primary py-5 font-body text-xs uppercase tracking-[0.3em] font-bold text-black transition-all hover:bg-white disabled:opacity-20"
                      >
                        Finalize Details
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
                    className="space-y-10"
                  >
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-3xl font-bold text-foreground">Direct Concierge</h3>
                      <p className="font-body text-sm text-muted-foreground">Connecting you with our head production team.</p>
                    </div>

                    <div className="space-y-6">
                      <div className="relative group">
                        <Controller
                          name="name"
                          control={control}
                          render={({ field }) => (
                            <>
                              <User className="absolute left-6 top-1/2 -translate-y-1/2 text-primary opacity-40 group-focus-within:opacity-100 transition-opacity" size={20} />
                              <input
                                type="text"
                                {...field}
                                placeholder="Honorable Full Name"
                                className={`w-full rounded-2xl border ${errors.name ? 'border-red-500' : 'border-primary/10'} bg-black/40 pl-16 pr-8 py-5 font-body text-foreground placeholder:text-muted-foreground/30 outline-none focus:border-primary/40 transition-all`}
                              />
                            </>
                          )}
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-2">{errors.name.message}</p>}
                      </div>
                      
                      <div className="relative group">
                         <Controller
                          name="phone"
                          control={control}
                          render={({ field }) => (
                            <>
                              <MessageCircle className="absolute left-6 top-1/2 -translate-y-1/2 text-primary opacity-40 group-focus-within:opacity-100 transition-opacity" size={20} />
                              <input
                                type="tel"
                                {...field}
                                onChange={(e) => field.onChange(e.target.value.replace(/\\D/g, ''))}
                                placeholder="Phone Number (WhatsApp Preferred)"
                                className={`w-full rounded-2xl border ${errors.phone ? 'border-red-500' : 'border-primary/10'} bg-black/40 pl-16 pr-8 py-5 font-body text-foreground placeholder:text-muted-foreground/30 outline-none focus:border-primary/40 transition-all font-mono`}
                              />
                            </>
                          )}
                        />
                        {errors.phone && <p className="text-red-500 text-sm mt-2">{errors.phone.message}</p>}
                      </div>

                      <div className="relative group">
                         <Controller
                          name="message"
                          control={control}
                          render={({ field }) => (
                            <textarea
                              {...field}
                              placeholder="Share your cinematic vision with us..."
                              rows={4}
                              className="w-full resize-none rounded-2xl border border-primary/10 bg-black/40 p-8 font-body text-foreground placeholder:text-muted-foreground/30 outline-none focus:border-primary/40 transition-all"
                            />
                          )}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => setStep(2)}
                        className="flex items-center justify-center gap-3 rounded-2xl border border-primary/20 px-10 py-5 font-body text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-all"
                        type="button"
                      >
                        <ArrowLeft size={16} /> Back
                      </button>
                      <button
                        onClick={handleSubmit(onSubmit)}
                        disabled={isSubmitting || !name || phone.length < 10}
                        className="flex-1 group flex items-center justify-center gap-4 rounded-2xl bg-[#25D366] py-5 font-body text-xs uppercase tracking-[0.3em] font-bold text-black hover:bg-white transition-all disabled:opacity-20"
                      >
                        {isSubmitting ? (
                           <><Loader2 className="animate-spin" size={18} /> Processing...</>
                        ) : (
                           <><MessageCircle size={18} /> Confirm & Connect
                           <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                             <ArrowRight size={16} />
                           </motion.div></>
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
