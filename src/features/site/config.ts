/** Shown in the footer and on the contact page. Change them here only. */
export const contactInfo = {
  email: "hello@caterpro.example",
  phone: "+880 1700-000000",
  address: "Dhanmondi, Dhaka 1209",
  hours: "Saturday to Thursday, 10\u00a0am to 8\u00a0pm",
};

export const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Catering Services" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const PARTNER_HREF = "/contact?topic=partner";
