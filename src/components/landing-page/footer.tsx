import { Logo } from "@/components/logo";
import { Facebook, Instagram, Youtube } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  {
    name: "Facebook",
    icon: <Facebook className="h-5 w-5" />,
    url: "https://facebook.com",
  },
  {
    name: "Instagram",
    icon: <Instagram className="h-5 w-5" />,
    url: "https://instagram.com",
  },
  {
    name: "YouTube",
    icon: <Youtube className="h-5 w-5" />,
    url: "https://youtube.com",
  },
];

const footerLinks = [
  { name: "About", url: "#" },
  { name: "Contact", url: "#" },
  { name: "Privacy Policy", url: "#" },
  { name: "Terms of Service", url: "#" },
];

export function Footer() {
  return (
    <footer className="bg-background border-t">
      <div className="container mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex flex-col items-center md:items-start gap-4">
             <Link href="/" aria-label="Back to homepage">
                <Logo className="h-8 w-auto text-foreground" />
            </Link>
             <p className="text-sm text-muted-foreground max-w-xs text-center md:text-left">
              Creative Skill Training for Young Nigerians.
            </p>
          </div>
          
          <div className="flex gap-x-8 gap-y-4 text-sm font-semibold text-muted-foreground flex-wrap justify-center">
            {footerLinks.map((link) => (
              <Link key={link.name} href={link.url} className="hover:text-primary transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

        </div>

        <div className="mt-8 flex flex-col-reverse items-center gap-8 border-t pt-8 md:flex-row md:justify-between">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} OLÚTỌ́LÁ Studios. All rights reserved.
          </p>
          <div className="flex space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
