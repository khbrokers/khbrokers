import {ContactHero} from "@/components/sections/contact/ContactHero";
import { ContactForm } from "@/components/sections/contact/ContactForm";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with KH Brokers to discuss buying or selling a Shopify e-commerce business. Reach our M&A advisory team today.",
};

export default function ContactPage() {
  return (
    <main className="min-h-full bg-[#F5EEFD]">
      <ContactHero />
      <ContactForm />
    </main>
  );
}
