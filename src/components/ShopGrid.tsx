"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText, Package, Shirt } from "lucide-react";
import { useState } from "react";
import { CLUB_INFO, whatsappLink } from "@/lib/club-info";
import type { Product } from "@/lib/content";

const FILTERS = ["Tout voir", "Autocollants", "Vêtements", "Accessoires"] as const;
type Filter = (typeof FILTERS)[number];
type Category = Exclude<Filter, "Tout voir">;

const fcfa = new Intl.NumberFormat("fr-FR");

const ICONS: Record<Category, typeof FileText> = {
  Autocollants: FileText,
  Vêtements: Shirt,
  Accessoires: Package,
};

function ProductIcon({ category }: { category: Category }) {
  const Icon = ICONS[category];
  return <Icon aria-hidden className="size-12" strokeWidth={1.5} />;
}

function buildActionHref(product: Product, comingSoon: boolean): string {
  const actionUrl = product.actionUrl;

  if (typeof actionUrl === "string" && /^https?:\/\//.test(actionUrl)) {
    return actionUrl;
  }
  if (typeof actionUrl === "string" && /^mailto:/i.test(actionUrl)) return actionUrl;
  if (typeof actionUrl === "string" && actionUrl.startsWith("/") && actionUrl !== "/#contact") {
    return actionUrl;
  }

  const price =
    product.price > 0 ? ` (${fcfa.format(product.price).replace(/\s/g, " ")} FCFA)` : "";

  const message = comingSoon
    ? `Bonjour, merci de me prévenir dès que ce produit sera disponible : ${product.name}.`
    : `Bonjour, je souhaite commander : ${product.name}${price}.\nQuantité : `;

  return whatsappLink(CLUB_INFO.orderPhone, message);
}

function ProductCard({ product }: { product: Product }) {
  const category: Category = product.category ?? "Accessoires";
  const comingSoon = product.badge === "Bientôt";
  const soldOut = product.badge === "Épuisé";

  const actionClass = `cts-btn${comingSoon ? " cts-btn-outline" : ""}`;
  const actionText = product.actionLabel || (comingSoon ? "Me prévenir" : "Commander");
  const actionHref = buildActionHref(product, comingSoon);

  return (
    <article className="product">
      <div className={`product-media${product.image ? " has-photo" : ""}`}>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
          />
        ) : (
          <>
            <ProductIcon category={category} />
            <span className="product-ph">[Photo du produit]</span>
          </>
        )}
      </div>

      <div className="product-body">
        <h2>{product.name}</h2>
        <p>{product.description}</p>

        <div className="product-foot">
          <span className="product-price">
            {product.price > 0 ? (
              <>
                {fcfa.format(product.price)} <small>FCFA</small>
              </>
            ) : (
              "Prix à venir"
            )}
          </span>

          {soldOut ? (
            <span className="cts-btn cts-btn-ghost">Épuisé</span>
          ) : actionHref.startsWith("/") ? (
            <Link className={actionClass} href={actionHref}>
              {actionText}
            </Link>
          ) : (
            <a className={actionClass} href={actionHref} target="_blank" rel="noopener noreferrer">
              {actionText}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ShopGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("Tout voir");

  if (products.length === 0) {
    return <p className="shop-empty">Les produits du club arrivent bientôt.</p>;
  }

  const visible =
    filter === "Tout voir"
      ? products
      : products.filter((product) => (product.category ?? "Accessoires") === filter);

  return (
    <>
      <div className="shop-filters" role="group" aria-label="Filtrer par catégorie">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            className="filter-pill"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="shop-empty">Aucun article dans cette catégorie pour le moment.</p>
      ) : (
        <ul className="shop-grid">
          {visible.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
