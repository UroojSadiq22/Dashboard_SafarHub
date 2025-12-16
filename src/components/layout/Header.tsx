// // "use client";

// // import Link from "next/link";
// // import { Plane, Menu, MountainSnow } from "lucide-react";
// // import { Button } from "@/components/ui/button";
// // import {
// //   Sheet,
// //   SheetContent,
// //   SheetTrigger,
// //   SheetClose,
// // } from "@/components/ui/sheet";
// // import { usePathname, useRouter } from "next/navigation";
// // import { cn } from "@/lib/utils";
// // import { useEffect, useState } from "react";
// // import { ThemeToggle } from "@/components/theme-toggle";


// // const navLinks = [
// //   { href: "/#how-it-works", label: "How It Works" },
// //   { href: "/#destinations", label: "Popular Destinations" },
// //   { href: "/#testimonials", label: "Testimonials" },
// // ];

// // export default function Header() {
// //   const pathname = usePathname();
// //   const router = useRouter();
// //   const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock login state

// //   // In a real app, this would be replaced with a proper auth hook
// //   useEffect(() => {
// //     // This is a mock check. For now, we assume user is not logged in on public pages.
// //     // Dashboard pages handle their own state.
// //     setIsLoggedIn(false);
// //   }, [pathname]);

// //   const NavLink = ({
// //     href,
// //     label,
// //     className,
// //   }: {
// //     href: string;
// //     label: string;
// //     className?: string;
// //   }) => {
// //     const isHome = pathname === '/';
// //     const isAnchor = href.startsWith('/#');

// //     const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
// //       if (isAnchor && isHome) {
// //         e.preventDefault();
// //         const targetId = href.substring(2);
// //         const targetElement = document.getElementById(targetId);
// //         if (targetElement) {
// //           targetElement.scrollIntoView({ behavior: 'smooth' });
// //         }
// //       } else if (isAnchor && !isHome) {
// //         // Navigate to home and then scroll
// //         router.push(href);
// //       }
// //     };
    
// //     return (
// //     <Link
// //       href={href}
// //       onClick={handleClick}
// //       className={cn(
// //         "text-sm font-medium transition-colors hover:text-primary",
// //         "text-muted-foreground",
// //         className
// //       )}
// //     >
// //       {label}
// //     </Link>
// //   )};

// //   return (
// //     <header className="fixed top-0 z-50 w-full  bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
// //       <div className="container flex h-16 items-center">
// //         <Link href="/" className="mr-8 flex items-center gap-2">
// //           <MountainSnow className="h-6 w-6 text-primary" />
// //           <span className="hidden font-bold sm:inline-block">SafarHub</span>
// //         </Link>

// //         <nav className="hidden items-center gap-6 md:flex">
// //           {navLinks.map((link) => (
// //             <NavLink key={link.href} {...link} />
// //           ))}
// //         </nav>

// //         <div className="flex flex-1 items-center justify-end gap-2">
// //            <ThemeToggle />
// //           {isLoggedIn ? (
// //               <Button variant="outline" asChild>
// //                 <Link href="/dashboard">Dashboard</Link>
// //               </Button>
// //           ) : (
// //             <>
// //               <Button variant="ghost" asChild>
// //                 <Link href="/login">Log in</Link>
// //               </Button>
// //               <Button asChild>
// //                 <Link href="/signup">Sign up</Link>
// //               </Button>
// //             </>
// //           )}
// //           <Sheet>
// //             <SheetTrigger asChild>
// //               <Button variant="outline" size="icon" className="md:hidden">
// //                 <Menu className="h-4 w-4" />
// //                 <span className="sr-only">Toggle navigation menu</span>
// //               </Button>
// //             </SheetTrigger>
// //             <SheetContent side="left">
// //               <div className="flex flex-col gap-6 pt-8">
// //                 <Link href="/" className="mr-8 flex items-center gap-2">
// //                   <MountainSnow className="h-6 w-6 text-primary" />
// //                   <span className="font-bold">SafarHub</span>
// //                 </Link>
// //                 <nav className="flex flex-col gap-4">
// //                   {navLinks.map((link) => (
// //                     <SheetClose asChild key={link.href}>
// //                       <NavLink
// //                         {...link}
// //                         className="text-lg"
// //                       />
// //                     </SheetClose>
// //                   ))}
// //                   <div className="border-t pt-4">
// //                   {isLoggedIn ? (
// //                      <div className="flex flex-col gap-4">
// //                         <SheetClose asChild>
// //                            <Link href="/dashboard" className="text-lg text-muted-foreground font-medium transition-colors hover:text-primary">Dashboard</Link>
// //                         </SheetClose>
// //                      </div>
// //                   ) : (
// //                      <div className="flex flex-col gap-4">
// //                        <SheetClose asChild>
// //                          <Link href="/login" className="text-lg text-muted-foreground font-medium transition-colors hover:text-primary">Log in</Link>
// //                        </SheetClose>
// //                         <SheetClose asChild>
// //                          <Link href="/signup" className="text-lg text-muted-foreground font-medium transition-colors hover:text-primary">Sign up</Link>
// //                        </SheetClose>
// //                      </div>
// //                   )}
// //                   </div>
// //                 </nav>
// //               </div>
// //             </SheetContent>
// //           </Sheet>
// //         </div>
// //       </div>
// //     </header>
// //   );
// // }
// "use client";

// import Link from "next/link";
// import { Menu, MountainSnow } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import {
//   Sheet,
//   SheetContent,
//   SheetTrigger,
//   SheetClose,
// } from "@/components/ui/sheet";
// import { usePathname, useRouter } from "next/navigation";
// import { cn } from "@/lib/utils";
// import { useEffect, useState } from "react";
// import { ThemeToggle } from "@/components/theme-toggle";

// const navLinks = [
//   { href: "/#how-it-works", label: "How It Works" },
//   { href: "/#destinations", label: "Popular Destinations" },
//   { href: "/#testimonials", label: "Testimonials" },
// ];

// export default function Header() {
//   const pathname = usePathname();
//   const router = useRouter();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   useEffect(() => {
//     setIsLoggedIn(false);
//   }, [pathname]);

//   const NavLink = ({
//     href,
//     label,
//     className,
//   }: {
//     href: string;
//     label: string;
//     className?: string;
//   }) => {
//     const isHome = pathname === "/";
//     const isAnchor = href.startsWith("/#");

//     const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
//       if (isAnchor && isHome) {
//         e.preventDefault();
//         const targetId = href.substring(2);
//         const targetElement = document.getElementById(targetId);
//         if (targetElement) {
//           targetElement.scrollIntoView({ behavior: "smooth" });
//         }
//       } else if (isAnchor && !isHome) {
//         router.push(href);
//       }
//     };

//     return (
//       <Link
//         href={href}
//         onClick={handleClick}
//         className={cn(
//           "text-sm font-medium transition-colors hover:text-primary",
//           "text-muted-foreground",
//           className
//         )}
//       >
//         {label}
//       </Link>
//     );
//   };

//   return (
//     <header className="fixed top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
//       <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        
//         {/* Logo */}
//         <Link href="/" className="flex items-center gap-2">
//           <MountainSnow className="h-6 w-6 text-primary" />
//           <span className="hidden sm:block font-bold text-base">
//             SafarHub
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center gap-6">
//           {navLinks.map((link) => (
//             <NavLink key={link.href} {...link} />
//           ))}
//         </nav>

//         {/* Right Actions */}
//         <div className="flex items-center gap-3">

//           <ThemeToggle />

//           {isLoggedIn ? (
//             <Button variant="outline" size="sm" asChild className="hidden md:flex">
//               <Link href="/dashboard">Dashboard</Link>
//             </Button>
//           ) : (
//             <div className="hidden md:flex items-center gap-3">
//               <Button variant="ghost" size="sm" asChild>
//                 <Link href="/login">Log in</Link>
//               </Button>
//               <Button size="sm" asChild>
//                 <Link href="/signup">Sign up</Link>
//               </Button>
//             </div>
//           )}

//           {/* Mobile Menu Button */}
//           <Sheet>
//             <SheetTrigger asChild>
//               <Button variant="outline" size="icon" className="md:hidden">
//                 <Menu className="h-5 w-5" />
//               </Button>
//             </SheetTrigger>

//             {/* Mobile Sidebar */}
//             <SheetContent side="left" className="w-72 p-6">
//               <div className="flex flex-col gap-6">

//                 {/* Mobile Logo */}
//                 <Link href="/" className="flex items-center gap-2">
//                   <MountainSnow className="h-6 w-6 text-primary" />
//                   <span className="font-bold text-base">SafarHub</span>
//                 </Link>

//                 {/* Mobile Nav Links */}
//                 <nav className="flex flex-col gap-4">
//                   {navLinks.map((link) => (
//                     <SheetClose asChild key={link.href}>
//                       <NavLink
//                         {...link}
//                         className="text-lg font-medium text-muted-foreground hover:text-primary"
//                       />
//                     </SheetClose>
//                   ))}

//                   <div className="border-t pt-4 mt-2">

//                     {isLoggedIn ? (
//                       <SheetClose asChild>
//                         <Link
//                           href="/dashboard"
//                           className="text-lg text-muted-foreground hover:text-primary"
//                         >
//                           Dashboard
//                         </Link>
//                       </SheetClose>
//                     ) : (
//                       <div className="flex flex-col gap-4">
//                         <SheetClose asChild>
//                           <Link
//                             href="/login"
//                             className="text-lg text-muted-foreground hover:text-primary"
//                           >
//                             Log in
//                           </Link>
//                         </SheetClose>

//                         <SheetClose asChild>
//                           <Link
//                             href="/signup"
//                             className="text-lg text-muted-foreground hover:text-primary"
//                           >
//                             Sign up
//                           </Link>
//                         </SheetClose>
//                       </div>
//                     )}

//                   </div>
//                 </nav>
//               </div>
//             </SheetContent>
//           </Sheet>
//         </div>

//       </div>
//     </header>
//   );
// }
"use client";

import Link from "next/link";
import { Menu, MountainSnow } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import { motion } from "framer-motion";

const navLinks = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#destinations", label: "Popular Destinations" },
  { href: "/#testimonials", label: "Testimonials" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(false);
  }, [pathname]);

  const NavLink = ({
    href,
    label,
    className,
  }: {
    href: string;
    label: string;
    className?: string;
  }) => {
    const isHome = pathname === "/";
    const isActive = pathname === href;

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (href.startsWith("/#") && isHome) {
        e.preventDefault();
        const target = document.getElementById(href.replace("/#", ""));
        target?.scrollIntoView({ behavior: "smooth" });
      } else if (href.startsWith("/#")) {
        router.push(href);
      }
    };

    return (
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="relative"
      >
        <Link
          href={href}
          onClick={handleClick}
          className={cn(
            "text-sm font-medium transition-colors",
            isActive ? "text-primary" : "text-muted-foreground hover:text-primary",
            className
          )}
        >
          {label}
        </Link>

        {/* underline */}
        <motion.span
          layoutId="nav-underline"
          className={cn(
            "absolute left-0 -bottom-1 h-[2px] w-full bg-primary rounded",
            !isActive && "opacity-0 group-hover:opacity-100"
          )}
        />
      </motion.div>
    );
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 z-50 w-full bg-background/90 backdrop-blur border-b"
    >
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">

        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }}>
          <Link href="/" className="flex items-center gap-2">
            <MountainSnow className="h-6 w-6 text-primary" />
            <span className="hidden sm:block font-bold text-base">
              SafarHub
            </span>
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {isLoggedIn ? (
            <Button variant="outline" size="sm" asChild className="hidden md:flex">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          ) : (
            <div className="hidden md:flex gap-3">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Log in</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/signup">Sign up</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <motion.div whileTap={{ scale: 0.9 }}>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </motion.div>
            </SheetTrigger>

            <SheetContent side="left" className="w-72 p-6">
              <div className="flex flex-col gap-6">
                <Link href="/" className="flex items-center gap-2">
                  <MountainSnow className="h-6 w-6 text-primary" />
                  <span className="font-bold">SafarHub</span>
                </Link>

                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <NavLink
                        {...link}
                        className="text-lg"
                      />
                    </SheetClose>
                  ))}

                  <div className="border-t pt-4 mt-2">
                    {isLoggedIn ? (
                      <SheetClose asChild>
                        <Link className="text-lg hover:text-primary" href="/dashboard">
                          Dashboard
                        </Link>
                      </SheetClose>
                    ) : (
                      <div className="flex flex-col gap-4">
                        <SheetClose asChild>
                          <Link className="text-lg hover:text-primary" href="/login">
                            Log in
                          </Link>
                        </SheetClose>
                        <SheetClose asChild>
                          <Link className="text-lg hover:text-primary" href="/signup">
                            Sign up
                          </Link>
                        </SheetClose>
                      </div>
                    )}
                  </div>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
