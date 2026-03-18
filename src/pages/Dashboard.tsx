import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, CloudRain, IndianRupee, TrendingUp, AlertTriangle, Clock, CheckCircle2, XCircle, MapPin, Zap, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

// Mock data
const mockPolicy = {
  plan: "Pro Shield",
  premium: 89,
  status: "Active",
  coverageStart: "Mar 15, 2026",
  coverageEnd: "Mar 22, 2026",
  maxDailyPayout: 1000,
  eventsThisWeek: 2,
};

const mockClaims = [
  { id: "CLM-001", date: "Mar 17, 2026", type: "Heavy Rain", zone: "Andheri West", payout: 850, status: "Paid" },
  { id: "CLM-002", date: "Mar 16, 2026", type: "Waterlogging", zone: "Bandra", payout: 700, status: "Paid" },
  { id: "CLM-003", date: "Mar 14, 2026", type: "Extreme Heat", zone: "Andheri West", payout: 500, status: "Processing" },
];

const mockWeatherAlerts = [
  { type: "Heavy Rain", severity: "High", zone: "Andheri West", time: "Next 4 hours", icon: CloudRain },
  { type: "Thunderstorm", severity: "Medium", zone: "Bandra", time: "Tomorrow AM", icon: AlertTriangle },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "claims" | "alerts">("overview");

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground">GigShield</span>
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary" />
            </Button>
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
              <span className="text-xs font-semibold text-secondary-foreground">RK</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Welcome */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-foreground mb-1">Welcome back, Rahul 👋</h1>
          <p className="text-muted-foreground text-sm">Your income is protected this week. Here's your overview.</p>
        </motion.div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {[
            { label: "Weekly Premium", value: `₹${mockPolicy.premium}`, icon: IndianRupee, color: "text-primary" },
            { label: "Earnings Protected", value: "₹5,200", icon: Shield, color: "text-accent" },
            { label: "Claims This Week", value: String(mockPolicy.eventsThisWeek), icon: CloudRain, color: "text-warning" },
            { label: "Total Paid Out", value: "₹2,050", icon: TrendingUp, color: "text-success" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="p-4 bg-card border-border hover:shadow-card transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
                <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-8 bg-muted rounded-xl p-1 w-fit">
          {(["overview", "claims", "alerts"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                activeTab === tab ? "bg-card shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-6">
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Active Policy */}
              <Card className="p-6 border-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-foreground">Active Policy</h3>
                  <Badge className="gradient-primary text-primary-foreground border-0">{mockPolicy.status}</Badge>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Plan</span>
                    <span className="font-medium text-foreground">{mockPolicy.plan}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Weekly Premium</span>
                    <span className="font-medium text-foreground">₹{mockPolicy.premium}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Coverage Period</span>
                    <span className="font-medium text-foreground">{mockPolicy.coverageStart} – {mockPolicy.coverageEnd}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Max Daily Payout</span>
                    <span className="font-medium text-foreground">₹{mockPolicy.maxDailyPayout}</span>
                  </div>
                </div>
                <Button className="w-full mt-4 gradient-primary text-primary-foreground border-0" size="sm">
                  Renew for Next Week
                </Button>
              </Card>

              {/* Risk Score */}
              <Card className="p-6 border-border">
                <h3 className="font-display font-semibold text-foreground mb-4">Your Risk Profile</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-20 rounded-full gradient-accent flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-accent-foreground">72</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Medium Risk</p>
                    <p className="text-sm text-muted-foreground">Based on zone weather history & disruption patterns</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { label: "Weather Risk", value: 65, color: "bg-warning" },
                    { label: "Zone Risk", value: 78, color: "bg-primary" },
                    { label: "Disruption Frequency", value: 55, color: "bg-accent" },
                  ].map(r => (
                    <div key={r.label}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">{r.label}</span>
                        <span className="text-foreground font-medium">{r.value}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full">
                        <div className={`h-full rounded-full ${r.color}`} style={{ width: `${r.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "claims" && (
            <Card className="border-border">
              <div className="p-4 border-b border-border">
                <h3 className="font-display font-semibold text-foreground">Recent Claims</h3>
              </div>
              <div className="divide-y divide-border">
                {mockClaims.map(claim => (
                  <div key={claim.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        claim.status === "Paid" ? "bg-success/10" : "bg-warning/10"
                      }`}>
                        {claim.status === "Paid" ? (
                          <CheckCircle2 className="w-5 h-5 text-success" />
                        ) : (
                          <Clock className="w-5 h-5 text-warning" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{claim.type}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <MapPin className="w-3 h-3" /> {claim.zone} · {claim.date}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-foreground">₹{claim.payout}</p>
                      <Badge variant={claim.status === "Paid" ? "default" : "secondary"} className={`text-xs ${
                        claim.status === "Paid" ? "bg-success/10 text-success border-0" : ""
                      }`}>
                        {claim.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === "alerts" && (
            <div className="space-y-4">
              {mockWeatherAlerts.map((alert, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                  <Card className="p-4 border-border flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      alert.severity === "High" ? "bg-destructive/10" : "bg-warning/10"
                    }`}>
                      <alert.icon className={`w-6 h-6 ${alert.severity === "High" ? "text-destructive" : "text-warning"}`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-foreground">{alert.type}</p>
                        <Badge variant="secondary" className={`text-xs ${
                          alert.severity === "High" ? "bg-destructive/10 text-destructive border-0" : "bg-warning/10 text-warning border-0"
                        }`}>{alert.severity}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3 inline mr-1" />{alert.zone} · Expected {alert.time}
                      </p>
                    </div>
                    <Zap className="w-4 h-4 text-primary" />
                  </Card>
                </motion.div>
              ))}
              <p className="text-sm text-muted-foreground text-center mt-4">
                ⚡ Auto-claim will trigger if disruption exceeds 2 hours in your zone
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
