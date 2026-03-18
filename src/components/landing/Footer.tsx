import { Shield } from "lucide-react";

const Footer = () => (
  <footer className="py-12 border-t border-border bg-background">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Shield className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-foreground">GigShield</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 GigShield. AI-Powered Income Protection for Gig Drivers.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
