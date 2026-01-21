// Centralized site config for fast project setup
const siteConfig = {
  name: "Rizku Konsultan",
  companyName: "PT Rizku Tirta Swastika",
  shortName: "Rizku Konsultan",
  tagline: "Partner andalan untuk perizinan Air dan Tambang",
  description: "Partner andalan untuk perizinan Air dan Tambang.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  logo: {
    src: "",
    alt: "Rizku Konsultan Logo",
    width: 40,
    height: 40,
    showText: true,
  },
  nav: [
    { label: "Beranda", href: "/" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Layanan", href: "/layanan" },
    { label: "Proyek", href: "/proyek" },
    { label: "Blog", href: "/blog" },
  ],
  footer: {
    links: [
      { label: "Beranda", href: "/" },
      { label: "Tentang Kami", href: "/tentang-kami" },
      { label: "Layanan", href: "/layanan" },
      { label: "Proyek", href: "/proyek" },
      { label: "Blog", href: "/blog" },
      { label: "Kontak", href: "/kontak" },
    ],
    social: [
      { name: "GitHub", href: "https://github.com/yourorg" },
      { name: "Twitter", href: "https://twitter.com/yourorg" },
      { name: "LinkedIn", href: "https://linkedin.com/company/yourorg" },
    ],
  },
  contact: {
    email: "hello@example.com",
    phone: "+62 812-3456-7890",
    address: "Surabaya, Indonesia",
  },
  whatsapp: {
    phone: "+6281234567890",
    defaultMessage: "Hi! I found your website and would like to know more.",
    enabled: true,
  },
  ogImage: "/og-image.svg",
};

export default siteConfig;
