// import Link from "next/link";
// import { MountainSnow } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="border-t bg-background/50">
//       <div className="container mx-auto py-8">
//         <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
//           <div className="flex items-center gap-2">
//             <MountainSnow className="h-6 w-6 text-primary" />
//             <span className="font-bold">SafarHub</span>
//           </div>
//           <p className="text-center text-sm text-muted-foreground md:text-left">
//             Your Journey Starts Here.
//           </p>
//           <p className="text-sm text-muted-foreground">
//             &copy; {new Date().getFullYear()} SafarHub | Built with Firebase & Gemini AI.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }


"use client";

import Link from "next/link";
import {
  MountainSnow,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Zap,
  Database,
  Code,
  Heart,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  // content duplicated to create seamless loop
  const marqueeItems = [
    { icon: <Code className="inline-block mr-2" />, text: "Next.js" },
    { icon: <Database className="inline-block mr-2" />, text: "Firebase" },
    { icon: <Zap className="inline-block mr-2" />, text: "Gemini AI" },
    { icon: <Heart className="inline-block mr-2" />, text: "Made with ❤️" },
  ];

  const marqueeContent = [...marqueeItems, ...marqueeItems];

  return (
    <footer className="border-t bg-gradient-to-b from-background/40 to-background py-10 mt-20">
      <div className="container mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
          {/* Brand */}
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <MountainSnow className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl tracking-wide">SafarHub</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto md:mx-0">
              Discover verified travel agents & curated tour packages — all in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3 text-lg">Quick Links</h3>
            <ul className="space-y-1 text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-primary transition">Home</Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-primary transition">Travel Packages</Link>
              </li>
              <li>
                <Link href="/agents" className="hover:text-primary transition">Find Agents</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Connect With Us */}
          <div>
            <h3 className="font-semibold mb-3 text-lg">Stay Connected</h3>
            <p className="text-muted-foreground text-sm mb-3">
              Follow us for travel inspiration & updates.
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4">
              <Link href="#" className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white transition">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white transition">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white transition">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="mailto:info@safarhub.com" className="p-2 rounded-full bg-primary/10 hover:bg-primary hover:text-white transition">
                <Mail className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive bottom line */}
        <div className="mt-10">
          {/* Animated underline */}
          <div className="flex items-center justify-center">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{ scaleX: 1.03 }}
              className="origin-left w-48 h-1 rounded-full bg-gradient-to-r from-primary to-emerald-400"
              aria-hidden
            />
          </div>

          {/* Marquee + text */}
          <div className="mt-4 flex flex-col items-center gap-4">
            <div className="text-center text-sm text-muted-foreground">
              &copy; {year} <span className="font-semibold">SafarHub</span>. All rights reserved.
            </div>

            {/* Scrolling tech-marquee (pauses on hover) */}
            {/* <div className="w-full overflow-hidden">
              <motion.div
                className="flex gap-8 items-center whitespace-nowrap py-2"
                animate={{ x: ["0%", "-50%"] }}
                transition={{ repeat: Infinity, repeatType: "loop", ease: "linear", duration: 18 }}
                style={{ willChange: "transform" }}
                whileHover={{ scale: 1.02 }}
              >
                {marqueeContent.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-4 py-1 rounded-lg bg-white/6 dark:bg-white/5 border border-white/6"
                    role="listitem"
                  >
                    <span className="text-primary">{item.icon}</span>
                    <span className="text-xs md:text-sm text-muted-foreground">{item.text}</span>
                  </div>
                ))}
              </motion.div>
            </div> */}

            <div className="text-center text-xs text-muted-foreground">
              Built with <span className="text-red-500 inline-block">❤</span> by Urooj Sadiq.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
