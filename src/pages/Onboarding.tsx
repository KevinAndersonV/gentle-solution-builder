import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ArrowRight, ArrowLeft, MapPin, Bike, User } from "lucide-react";

const platforms = ["Zomato", "Swiggy", "Zepto", "Blinkit", "Amazon", "Flipkart", "Dunzo", "Other"];
const vehicleTypes = ["Bicycle", "Two-Wheeler", "Three-Wheeler", "Four-Wheeler"];
const cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad"];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "", phone: "", platform: "", city: "", zone: "", vehicleType: "", avgDailyEarnings: "",
  });

  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const steps = [
    {
      title: "Personal Details",
      icon: User,
      content: (
        <div className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input placeholder="Enter your name" value={form.name} onChange={e => update("name", e.target.value)} />
          </div>
          <div>
            <Label>Phone Number</Label>
            <Input placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => update("phone", e.target.value)} />
          </div>
        </div>
      ),
    },
    {
      title: "Platform & Location",
      icon: MapPin,
      content: (
        <div className="space-y-4">
          <div>
            <Label>Delivery Platform</Label>
            <Select value={form.platform} onValueChange={v => update("platform", v)}>
              <SelectTrigger><SelectValue placeholder="Select platform" /></SelectTrigger>
              <SelectContent>{platforms.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label>City</Label>
            <Select value={form.city} onValueChange={v => update("city", v)}>
              <SelectTrigger><SelectValue placeholder="Select city" /></SelectTrigger>
              <SelectContent>{cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label>Delivery Zone / Area</Label>
            <Input placeholder="e.g., Andheri West" value={form.zone} onChange={e => update("zone", e.target.value)} />
          </div>
        </div>
      ),
    },
    {
      title: "Vehicle & Earnings",
      icon: Bike,
      content: (
        <div className="space-y-4">
          <div>
            <Label>Vehicle Type</Label>
            <Select value={form.vehicleType} onValueChange={v => update("vehicleType", v)}>
              <SelectTrigger><SelectValue placeholder="Select vehicle type" /></SelectTrigger>
              <SelectContent>{vehicleTypes.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div>
            <Label>Average Daily Earnings (₹)</Label>
            <Input type="number" placeholder="e.g., 800" value={form.avgDailyEarnings} onChange={e => update("avgDailyEarnings", e.target.value)} />
          </div>
        </div>
      ),
    },
  ];

  const handleSubmit = () => {
    // For now, navigate to dashboard with mock data
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-display font-bold text-foreground">Join GigShield</h1>
          <p className="text-muted-foreground text-sm mt-1">Get income protection in 2 minutes</p>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "gradient-primary" : "bg-muted"}`}
            />
          ))}
        </div>

        <div className="bg-card rounded-2xl border border-border shadow-card p-6">
          <div className="flex items-center gap-3 mb-6">
            {(() => { const Icon = steps[step].icon; return <Icon className="w-5 h-5 text-primary" />; })()}
            <h2 className="text-lg font-display font-semibold text-foreground">{steps[step].title}</h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {steps[step].content}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3 mt-8">
            {step > 0 && (
              <Button variant="outline" onClick={() => setStep(s => s - 1)} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
            )}
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep(s => s + 1)} className="flex-1 gradient-primary text-primary-foreground border-0">
                Next <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="flex-1 gradient-primary text-primary-foreground border-0 shadow-glow">
                Get Protected <Shield className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Onboarding;
