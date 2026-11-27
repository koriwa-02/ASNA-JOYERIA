import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import "lenis/dist/lenis.css";
import SiteExperience from "@/components/SiteExperience";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = { title: "ASNA JOYERIA — Piercings & bijoux délicats", description: "Découvrez les piercings et boucles ASNA JOYERIA en or 14 carats et en argent trempé dans l’or." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><SiteExperience>
    <SiteHeader />
    {children}
    <footer className="footer"><div className="footer-main">
      <div className="footer-brand"><Link className="footer-wordmark" href="/">ASNA JOYERIA</Link><p>Des bijoux pensés pour vous accompagner,<br/>aujourd’hui et longtemps.</p></div>
      <div className="footer-col"><small>EXPLORER</small><Link href="/collections/all">Tous les bijoux</Link><Link href="/collections/or-14k">Or 14 carats</Link><Link href="/collections/argent-trempe-or">Argent doré</Link><Link href="/categories/piercings">Piercings</Link></div>
      <div className="footer-col"><small>À VOTRE SERVICE</small><Link href="/cart">Votre panier</Link><a href="mailto:bonjour@asnajoyeria.com">Nous contacter</a><a href="https://asnajoyeria.com" target="_blank" rel="noreferrer">asnajoyeria.com</a></div>
      <div className="footer-note">Fait avec soin.<br/>Porté avec joie.</div>
    </div><div className="footer-bottom"><span>© ASNA JOYERIA</span><span>MAROC · 2026</span><span>FAIT POUR DURER</span></div></footer>
  </SiteExperience></body></html>;
}
