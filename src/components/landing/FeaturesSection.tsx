import { motion } from "framer-motion";
import { CloudRain, Brain, ShieldCheck, Zap, TrendingUp, Smartphone } from "lucide-react";

const features = [
  {
    icon: CloudRain,
    title: "Weather-Triggered Coverage",
    description: "Automatic detection of extreme weather events in your zone. No claims to file — payouts begin instantly.",
  },
  {
    icon: Brain,
    title: "AI Risk Assessment",
    description: "Our ML models analyze hyper-local weather, traffic, and disruption data to calculate your personalized weekly premium.",
  },
  {
    icon: ShieldCheck,
    title: "Fraud Detection",
    description: "GPS validation, anomaly detection, and duplicate claim prevention ensure fair payouts for genuine disruptions.",
  },
  {
    icon: Zap,
    title: "Instant Payouts",
    description: "When a disruption is detected, your payout is processed within minutes via UPI. Zero paperwork needed.",
  },
  {
    icon: TrendingUp,
    title: "Dynamic Pricing",
    description: "Weekly premiums adjust based on your zone's risk profile. Safe zones pay less — it's fair and transparent.",
  },
  {
    icon: Smartphone,
    title: "Simple Dashboard",
    description: "Track your coverage, claims, and earnings protected — all in one clean dashboard built for drivers.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Built for <span className="text-gradient">Gig Drivers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Every feature designed around how delivery partners actually work — weekly cycles, zone-based risks, and instant payouts.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl bg-background border border-border hover:shadow-elevated hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:animate-pulse-glow transition-all">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
