import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic Shield",
    price: "₹49",
    period: "/week",
    description: "Essential coverage for occasional disruptions",
    features: ["Weather disruption coverage", "Up to ₹500/day payout", "3 covered events/week", "UPI instant payout"],
    popular: false,
  },
  {
    name: "Pro Shield",
    price: "₹89",
    period: "/week",
    description: "Complete protection for full-time drivers",
    features: ["All weather + social disruptions", "Up to ₹1,000/day payout", "Unlimited events/week", "Priority instant payout", "Zone-risk discount"],
    popular: true,
  },
  {
    name: "Max Shield",
    price: "₹139",
    period: "/week",
    description: "Maximum coverage with premium benefits",
    features: ["All disruption types covered", "Up to ₹1,500/day payout", "Unlimited events/week", "Instant payout + bonus", "Predictive alerts", "Family nominee payout"],
    popular: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
            Weekly Plans, <span className="text-gradient">Fair Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Pay weekly, just like you earn. AI adjusts your premium based on your zone's actual risk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 border transition-all duration-300 ${
                plan.popular
                  ? "bg-secondary text-secondary-foreground border-primary shadow-elevated scale-105"
                  : "bg-background border-border hover:shadow-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full gradient-primary text-primary-foreground text-xs font-semibold">
                  Most Popular
                </div>
              )}
              <h3 className={`text-lg font-display font-semibold mb-1 ${plan.popular ? "text-secondary-foreground" : "text-foreground"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-4 ${plan.popular ? "text-secondary-foreground/70" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <div className="mb-6">
                <span className={`text-4xl font-display font-bold ${plan.popular ? "text-primary" : "text-foreground"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.popular ? "text-secondary-foreground/70" : "text-muted-foreground"}`}>
                  {plan.period}
                </span>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.popular ? "text-primary" : "text-accent"}`} />
                    <span className={plan.popular ? "text-secondary-foreground/90" : "text-muted-foreground"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link to="/onboarding">
                <Button
                  className={`w-full ${
                    plan.popular
                      ? "gradient-primary text-primary-foreground border-0 shadow-glow"
                      : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  Get Started
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
