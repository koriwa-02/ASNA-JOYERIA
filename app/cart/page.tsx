import Link from "next/link";
import CartView from "@/components/CartView";
export default function CartPage() { return <main className="page-shell cart-page"><div className="breadcrumbs"><Link href="/">Accueil</Link><span>/</span> Panier</div><div className="page-title"><span className="eyebrow">VOTRE SÉLECTION</span><h1>Votre panier</h1></div><CartView/></main>; }
