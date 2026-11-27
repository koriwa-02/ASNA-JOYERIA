import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";
export default function CheckoutPage() { return <main className="page-shell checkout-page"><div className="breadcrumbs"><Link href="/">Accueil</Link><span>/</span><Link href="/cart">Panier</Link><span>/</span> Livraison</div><div className="page-title"><span className="eyebrow">VOTRE COMMANDE ASNA</span><h1>Quelques détails.</h1></div><CheckoutForm/></main>; }
