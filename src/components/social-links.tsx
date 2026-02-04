"use client";

import { motion } from "framer-motion";
import { Youtube, Instagram, Facebook } from "lucide-react";

const socials = [
  {
    name: "YouTube",
    icon: Youtube,
    href: "https://www.youtube.com/@NoodHewbie",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/noodhewbie/",
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://www.facebook.com/profile.php?id=61573442836896",
  },
];

export function SocialLinks() {
  return (
    <div className="flex items-center justify-center gap-6">
      {socials.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + index * 0.1 }}
          className="social-icon text-muted-foreground hover:text-accent"
          aria-label={social.name}
        >
          <social.icon className="h-6 w-6" />
        </motion.a>
      ))}
    </div>
  );
}
