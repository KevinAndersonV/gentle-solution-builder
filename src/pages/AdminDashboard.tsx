import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Users, TrendingUp, AlertTriangle, IndianRupee, CloudRain, MapPin, Eye, XCircle, CheckCircle2, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const adminStats = [
  { label: "Active Policies", value: "12,400", change: "+8.2%", icon: Shield, color: "text-primary" },
  { label: "Total Drivers", value: "18,350", change: "+12.5%", icon: Users, color: "text-accent" },
  { label: "Claims This Week", value: "342", change: "+24%", icon: CloudRain, color: "text-warning" },
  { label: "Payouts (Week)", value: "₹4.2L", change: "+18%", icon: IndianRupee, color: "text-success" },
];

const fraudAlerts = [
  { id: "FRD-001", driver: "Driver #4821", type: "GPS Spoofing", zone: "Andheri", confidence: 92, status: "Flagged" },
  { id: "FRD-002", driver: "Driver #7293", type: "Duplicate Claim", zone: "Bandra", confidence: 87, status: "Under Review" },
  { id: "FRD-003", driver: "Driver #1056", type: "Fake Weather Claim", zone: "Juhu", confidence: 76, status: "Flagged" },
];

const lossRatioData = [
  { zone: "Andheri West", premiums: "₹1.2L", claims: "₹0.8L", ratio: 67, risk: "Medium" },
  { zone: "Bandra", premiums: "₹0.9L", claims: "₹0.7L", ratio: 78, risk: "High" },
  { zone: "Powai", premiums: "₹0.7L", claims: "₹0.3L", ratio: 43, risk: "Low" },
  { zone: "Andheri East", premiums: "₹1.0L", claims: "₹0.6L", ratio: 60, risk: "Medium" },
];

const AdminDashboard = () => {
  const [tab, setTab] = useState<"overview" | "fraud" | "zones">("overview");

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-secondary sticky top-0 z-40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-secondary-foreground">GigShield</span>
            <Badge className="bg-primary/20 text-primary border-0 text-xs">Admin</Badge>
          </Link>
          <Link to="/dashboard">
            <Button variant="ghost" size="sm" className="text-secondary-foreground">
              Switch to Driver View
            </Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-display font-bold text-foreground mb-1">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">Platform analytics, fraud detection & zone management</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {adminStats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card className="p-4 border-border">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  <span className="text-xs text-success font-medium">{stat.change}</span>
                </div>
                <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-8 bg-muted rounded-xl p-1 w-fit">
          {(["overview", "fraud", "zones"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                tab === t ? "bg-card shadow-sm text-foreground" : "text-muted-foreground"
              }`}
            >
              {t === "fraud" ? "Fraud Detection" : t === "zones" ? "Zone Analytics" : t}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === "overview" && (
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="p-6 border-border">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" /> Weekly Performance
                </h3>
                <div className="space-y-4">
                  {[
                    { label: "Premiums Collected", value: "₹11.2L", bar: 100 },
                    { label: "Claims Paid", value: "₹4.2L", bar: 37 },
                    { label: "Loss Ratio", value: "37.5%", bar: 37 },
                    { label: "Fraud Blocked", value: "₹0.8L", bar: 7 },
                  ].map(item => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-medium text-foreground">{item.value}</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full">
                        <div className="h-full rounded-full gradient-primary" style={{ width: `${item.bar}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 border-border">
                <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" /> Predictive Insights
                </h3>
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-warning/5 border border-warning/20">
                    <p className="text-sm font-medium text-foreground">🌧️ Heavy rain predicted in Mumbai West</p>
                    <p className="text-xs text-muted-foreground mt-1">Expected 40% increase in claims next 48 hours. Consider increasing reserves by ₹2L.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-success/5 border border-success/20">
                    <p className="text-sm font-medium text-foreground">☀️ Clear week ahead for Delhi zones</p>
                    <p className="text-xs text-muted-foreground mt-1">Low claim probability. Opportunity to offer promotional rates.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-primary/5 border border-primary/20">
                    <p className="text-sm font-medium text-foreground">📈 Driver acquisition up 12%</p>
                    <p className="text-xs text-muted-foreground mt-1">Bangalore zone showing highest growth. Swiggy drivers leading at 38% of new signups.</p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {tab === "fraud" && (
            <Card className="border-border">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" /> Fraud Alerts
                </h3>
                <Badge className="bg-destructive/10 text-destructive border-0">{fraudAlerts.length} flagged</Badge>
              </div>
              <div className="divide-y divide-border">
                {fraudAlerts.map(alert => (
                  <div key={alert.id} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                        <AlertTriangle className="w-5 h-5 text-destructive" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{alert.type}</p>
                        <p className="text-xs text-muted-foreground">{alert.driver} · <MapPin className="w-3 h-3 inline" /> {alert.zone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-foreground">{alert.confidence}% confidence</p>
                        <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive border-0">{alert.status}</Badge>
                      </div>
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" className="h-8 w-8"><Eye className="w-4 h-4" /></Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-success"><CheckCircle2 className="w-4 h-4" /></Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive"><XCircle className="w-4 h-4" /></Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {tab === "zones" && (
            <Card className="border-border">
              <div className="p-4 border-b border-border">
                <h3 className="font-display font-semibold text-foreground">Zone-wise Loss Ratios</h3>
              </div>
              <div className="divide-y divide-border">
                {lossRatioData.map(zone => (
                  <div key={zone.zone} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{zone.zone}</p>
                        <p className="text-xs text-muted-foreground">Premiums: {zone.premiums} · Claims: {zone.claims}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-24">
                        <div className="h-2 bg-muted rounded-full">
                          <div
                            className={`h-full rounded-full ${
                              zone.ratio > 70 ? "bg-destructive" : zone.ratio > 50 ? "bg-warning" : "bg-success"
                            }`}
                            style={{ width: `${zone.ratio}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-sm font-medium text-foreground w-12">{zone.ratio}%</span>
                      <Badge variant="secondary" className={`text-xs border-0 ${
                        zone.risk === "High" ? "bg-destructive/10 text-destructive" :
                        zone.risk === "Medium" ? "bg-warning/10 text-warning" :
                        "bg-success/10 text-success"
                      }`}>{zone.risk}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
