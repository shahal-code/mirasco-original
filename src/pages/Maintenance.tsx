import { motion } from "framer-motion";
import { Settings, ShieldAlert, Clock, Hammer } from "lucide-react";

const Maintenance = () => {
  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center overflow-hidden relative font-body">
      {/* Background Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[20%] right-[10%] w-64 h-64 bg-radial-gold rounded-full blur-[80px] opacity-70" />
        <div className="absolute bottom-[20%] left-[10%] w-80 h-80 bg-radial-gold rounded-full blur-[100px] opacity-70" />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--gold)) 1px, transparent 0)`,
          backgroundSize: '40px 40px' 
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-2xl px-6"
      >
        <div className="glass-panel p-8 md:p-12 rounded-[2rem] border-gold-subtle shadow-2xl relative overflow-hidden group">
          {/* Animated border glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
          
          <div className="flex flex-col items-center text-center space-y-8 relative z-10">
            <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
               className="relative"
            >
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gold/20 to-gold-dark/40 flex items-center justify-center border border-gold/30 shadow-lg glow-gold">
                <Hammer className="w-12 h-12 text-gold-light opacity-90" />
              </div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -inset-4 bg-gold/10 blur-xl rounded-full -z-10"
              />
            </motion.div>

            <div className="space-y-4">
              <motion.h1 
                className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground"
              >
                Under <span className="text-gradient-gold">Maintenance</span>
              </motion.h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-md mx-auto leading-relaxed font-light">
                We're currently fine-tuning our canvas to bring you an extraordinary experience. We'll be back shortly!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full pt-4">
              {[
                { icon: Clock, label: "Back Soon", detail: "Stay tuned" },
                { icon: ShieldAlert, label: "Secure", detail: "Updates active" },
                { icon: Settings, label: "Optimizing", detail: "Performance" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="p-4 rounded-xl bg-card/40 border border-border hover:border-gold/30 transition-colors"
                >
                  <item.icon className="w-6 h-6 mx-auto mb-2 text-gold" />
                  <div className="text-sm font-semibold text-foreground tracking-wide">{item.label}</div>
                  <div className="text-xs text-muted-foreground">{item.detail}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating subtle elements */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-10 -right-5 w-20 h-20 glass-panel rounded-full flex items-center justify-center border-gold/10 hidden md:flex"
        >
          <div className="w-8 h-8 rounded-full bg-gold/10 blur-md" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-10 -left-5 w-16 h-16 glass-panel rounded-full flex items-center justify-center border-gold/10 hidden md:flex"
        >
          <div className="w-6 h-6 rounded-full bg-gold/10 blur-md" />
        </motion.div>
      </motion.div>
      
      {/* Discreet Admin Link */}
      <div className="absolute bottom-6 right-6 opacity-30 hover:opacity-100 transition-opacity z-20">
        <a href="/admin/login" className="text-[10px] text-muted-foreground font-mono tracking-tighter hover:text-gold transition-colors">
          DEV ACCESS
        </a>
      </div>
    </div>
  );
};

export default Maintenance;
