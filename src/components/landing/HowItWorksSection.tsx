import { motion } from "framer-motion";

const steps = [
  { step: "01", title: "Sign Up in 2 Minutes", description: "Enter your platform (Zomato, Swiggy, etc.), delivery zone, and basic details. No documents needed." },
  { step: "02", title: "Choose Your Weekly Plan", description: "AI calculates your personalized premium based on zone risk, weather patterns, and disruption history." },
  { step: "03", title: "Drive With Confidence", description: "Our system monitors weather, strikes, and disruptions in your zone 24/7 using real-time data feeds." },
  { step: "04", title: "Get Paid Automatically", description: "When a covered event is detected, your income loss payout is sent instantly via UPI. Zero claims to file." },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            How <span className="text-gradient">GigShield</span> Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            From signup to payout — fully automated protection in 4 simple steps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              <span className="text-6xl font-display font-bold text-primary/10">{s.step}</span>
              <h3 className="text-lg font-display font-semibold text-foreground mt-2 mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 translate-x-1/2 w-12 h-0.5 bg-border" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
