import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, IndianRupee } from "lucide-react";
import heroImage from "@/assets/hero-illustration.png";

const HeroSection = () => {
  return (
    <section className="relative pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-[0.03]" />
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-3.5 h-3.5" />
              AI-Powered Parametric Insurance
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight mb-6">
              Your Income,{" "}
              <span className="text-gradient">Protected.</span>
              <br />
              Rain or Shine.
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
              India's first AI-driven income protection for gig drivers. Automatic payouts when weather, strikes, or disruptions stop you from earning. Starting at just{" "}
              <span className="font-semibold text-foreground">₹49/week</span>.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/onboarding">
                <Button size="lg" className="gradient-primary text-primary-foreground border-0 shadow-glow text-base px-8">
                  Start Protection <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button size="lg" variant="outline" className="text-base px-8">
                  See How It Works
                </Button>
              </a>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-accent" />
                <span>Zero paperwork</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Instant payouts</span>
              </div>
              <div className="flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-success" />
                <span>Weekly plans</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative animate-float">
              <img src={heroImage} alt="GigShield - Protecting gig drivers" className="w-full max-w-lg mx-auto" />
            </div>
            {/* Floating stat cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute top-10 left-0 bg-card shadow-elevated rounded-xl p-4 border border-border"
            >
              <p className="text-xs text-muted-foreground">Drivers Protected</p>
              <p className="text-2xl font-display font-bold text-foreground">12,400+</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-20 right-0 bg-card shadow-elevated rounded-xl p-4 border border-border"
            >
              <p className="text-xs text-muted-foreground">Claims Paid</p>
              <p className="text-2xl font-display font-bold text-accent">₹2.1 Cr</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
