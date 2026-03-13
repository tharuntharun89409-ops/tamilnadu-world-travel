import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Menu, Plane, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  transparent?: boolean;
}

export default function Navbar({ transparent = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        transparent
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-sm shadow-sm"
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
            <Plane className="w-5 h-5 text-white rotate-45" />
          </div>
          <span className="font-display text-xl font-bold text-foreground">
            TravelTamil
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="ghost"
            className="font-semibold"
            data-ocid="home.login.button"
            asChild
          >
            <Link to="/">Login</Link>
          </Button>
          <Button
            className="bg-primary text-white font-semibold hover:bg-primary/90"
            data-ocid="home.register.button"
          >
            Register
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-2">
          <Button
            variant="ghost"
            className="w-full justify-start"
            data-ocid="home.login.button"
          >
            Login
          </Button>
          <Button
            className="w-full bg-primary text-white"
            data-ocid="home.register.button"
          >
            Register
          </Button>
        </div>
      )}
    </nav>
  );
}
