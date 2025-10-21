import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react"; // optional icon for hamburger
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Summary", path: "/summary" },
    { name: "Goals", path: "/goals" },
    { name: "Login", path: "/auth/login" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
        <Link to="/" className="text-xl font-semibold text-primary">
          💸 BudgetBuddy
        </Link>

        {/* Desktop Links */}
        <div className="hidden sm:flex gap-3">
          {links.map((link) => (
            <Link key={link.path} to={link.path}>
              <Button
                variant={location.pathname === link.path ? "default" : "ghost"}
                className={cn(
                  "transition-all",
                  location.pathname === link.path && "shadow-sm"
                )}
              >
                {link.name}
              </Button>
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="sm:hidden relative">
          <Button
            variant="ghost"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                >
                  <Button
                    variant={
                      location.pathname === link.path ? "default" : "ghost"
                    }
                    className="w-full justify-start rounded-none"
                  >
                    {link.name}
                  </Button>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
