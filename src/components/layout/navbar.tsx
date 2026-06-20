"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Swords,
  Users,
  Package,
  Trophy,
  User,
  Home,
  FlaskConical,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/tutorial", label: "Tutorial", icon: BookOpen },
  { href: "/explore", label: "Explore", icon: Users },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/leaderboards", label: "Rankings", icon: Trophy },
  { href: "/profile", label: "Profile", icon: User },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-purple-500/20 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <FlaskConical className="w-7 h-7 text-amber-400" />
          </motion.div>
          <span className="text-xl font-bold bg-gradient-to-r from-amber-300 via-purple-300 to-amber-300 bg-clip-text text-transparent">
            DareTo Bezar
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  active
                    ? "bg-purple-900/50 text-amber-200 border border-purple-500/30"
                    : "text-purple-300 hover:text-amber-200 hover:bg-purple-900/30"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/explore"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-red-600/80 to-orange-600/80 text-white text-sm font-semibold hover:from-red-500 hover:to-orange-500 transition-all shadow-lg shadow-red-500/20"
        >
          <Swords className="w-4 h-4" />
          <span className="hidden sm:inline">Challenge</span>
        </Link>
      </div>
    </nav>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-purple-500/20 bg-slate-950/90 backdrop-blur-xl">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-xs transition-all",
                active ? "text-amber-300" : "text-purple-400"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
