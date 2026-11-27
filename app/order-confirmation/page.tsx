"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Confirmation() {
  const [orderId, setOrderId] = useState("");
  useEffect(() => {
    setOrderId(new URLSearchParams(window.location.search).get("orderId") || "");
  }, []);

  return <main className="page-shell confirmation"><span className="eyebrow">ASNA JOYERIA · MERCI</span><div className="confirmation-seal">A</div><h1>Votre commande<br/>est entre nos mains.</h1>{orderId && <p>Commande <strong>#{orderId}</strong></p>}<p>Un membre de notre équipe vous contactera pour préparer la livraison.</p><Link href="/collections/all" className="button button-dark">Continuer la découverte</Link></main>;
}
