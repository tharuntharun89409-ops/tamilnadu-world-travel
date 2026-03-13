import { Plane } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Plane className="w-4 h-4 text-white rotate-45" />
              </div>
              <span className="font-display text-lg font-bold">
                TravelTamil
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Your trusted partner for discovering the beauty of Tamil Nadu and
              the world's most extraordinary destinations.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Destinations</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Tamil Nadu</li>
              <li>Thailand</li>
              <li>Paris & Europe</li>
              <li>Asia & Far East</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>bookings@traveltamil.com</li>
              <li>+91 98765 43210</li>
              <li>Chennai, Tamil Nadu</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/20 pt-6 text-center text-sm text-white/60">
          © {year}. Built with ❤️ using{" "}
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
