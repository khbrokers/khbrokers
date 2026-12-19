import type { NavItem } from "@/types";

export const marketplaceNavConfig: NavItem[] = [
  { label: "For Buyers", href: "/buyers" },
  { label: "For Sellers", href: "/sellers" },
  { label: "Value My Store", href: "/value-my-store" },
  { label: "Deals", href: "/deals" },
];

export const marketplaceCtaConfig = {
  signInLabel: "Buyer Sign In",
  signInHref: "/signin",
  applyLabel: "Apply to Join",
  applyHref: "/signup",
};

export const investNavConfig: NavItem[] = [
  { label: "For Buyers", href: "#invest-form" },
  { label: "About Us", href: "#video" },
  { label: "Why Us", href: "#whyus" },
  { label: "FAQ's", href: "#faqs" },
];

export const investFooterConfig = [
  {
    heading: "Company",
    links: [
      { label: "For Buyers", href: "#invest-form" },
      { label: "About Us", href: "#video" },
      { label: "Why Us", href: "#whyus" },
      { label: "FAQ's", href: "#faqs" }
    ],
  }
];

export const launchNavConfig: NavItem[] = [
  { label: "For Buyers", href: "#hero" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Difference", href: "#difference" },
  { label: "FAQ's", href: "#faqs" },
];

export const launchFooterConfig = [
  {
    heading: "Company",
    links: [
      { label: "For Buyers", href: "#hero" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Difference", href: "#difference" },
      { label: "FAQ's", href: "#faqs" }
    ],
  }
];
