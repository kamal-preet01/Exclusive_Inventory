import { Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          {/* Contact Info */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg mb-3">Contact Us</h3>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-sm">
              <Mail className="h-4 w-4" />
              <span>info@aadhunikestates.com</span>
            </div>
          </div>

          {/* Address */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg mb-3">Location</h3>
            <div className="flex items-start justify-center md:justify-start gap-2 text-sm">
              <MapPin className="h-4 w-4 mt-0.5" />
              <span>Delhi NCR, India</span>
            </div>
          </div>

          {/* Legacy */}
          <div className="space-y-2">
            <h3 className="font-semibold text-lg mb-3">Legacy</h3>
            <p className="text-sm">35 years of trusted excellence in premium real estate</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-background/20 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Aadhunik Estates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
