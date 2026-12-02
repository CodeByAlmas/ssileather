import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryCatalogShowcase from "@/components/sections/CategoryCatalogShowcase";
import { TransitionLink } from "@/components/motion/TransitionProvider";
import JsonLd from "@/components/seo/JsonLd";
import {
  BELT_CATEGORIES,
  getCategoryBySlug,
  getItemsForCategory,
} from "@/lib/catalog";
import { breadcrumbSchema } from "@/lib/schema";
import { PRODUCTS, productBySlug } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const categoryParams = BELT_CATEGORIES.map((cat) => ({
    slug: cat.slug,
  }));
  const productParams = PRODUCTS.map((prod) => ({
    slug: prod.slug,
  }));
  return [...categoryParams, ...productParams];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  // 1. Check if slug is one of the 4 main belt categories
  const category = getCategoryBySlug(slug);
  if (category) {
    const count = category.endNum - category.startNum + 1;
    return {
      title: `${category.title} Leather Belts (${category.codePrefix} Series) | SS International`,
      description: `Explore ${count} export-grade ${category.title.toLowerCase()} leather belts (${category.codePrefix}-${category.startNum} to ${category.codePrefix}-${category.endNum}) manufactured in Kanpur, India by SS International.`,
      alternates: {
        canonical: `https://www.ssileather.com/products/${category.slug}`,
      },
    };
  }

  // 2. Fallback to individual product metadata
  const product = productBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} Manufacturer & Exporter | SS International Kanpur`,
    description: `${product.summary} ${product.body}`,
    alternates: {
      canonical: `https://www.ssileather.com/products/${product.slug}`,
    },
  };
}

export default async function ProductOrCategoryPage({ params }: PageProps) {
  const { slug } = await params;

  // 1. Render Dedicated Category Catalog Page
  const category = getCategoryBySlug(slug);
  if (category) {
    const items = getItemsForCategory(category);

    const itemListSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${category.title} — SS International Leather Belt Collection`,
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          name: item.name,
          sku: item.code,
          image: `https://www.ssileather.com${item.image}`,
          brand: {
            "@type": "Brand",
            name: "SS International",
          },
          manufacturer: {
            "@type": "Organization",
            name: "SS International",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Kanpur",
              addressRegion: "Uttar Pradesh",
              addressCountry: "IN",
            },
          },
        },
      })),
    };

    return (
      <main>
        <JsonLd
          data={[
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Lookbook", path: "/products" },
              { name: category.title, path: `/products/${category.slug}` },
            ]),
            itemListSchema,
          ]}
        />
        <CategoryCatalogShowcase category={category} items={items} />
      </main>
    );
  }

  // 2. Fallback for individual product slugs from site.ts
  const product = productBySlug(slug);
  if (!product) {
    notFound();
  }

  return (
    <main className="bg-[#F8F7F4] text-neutral-900 min-h-screen pt-32 sm:pt-40 pb-24">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      <div className="max-w-[1560px] mx-auto px-6 sm:px-8 md:px-12">
        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500 block mb-4 font-medium">
          SS INTERNATIONAL &bull; {product.group.toUpperCase()}
        </span>
        <h1 className="font-sans font-bold text-4xl sm:text-6xl uppercase tracking-[-0.04em] text-neutral-950 leading-[0.95]">
          {product.name}
        </h1>
        <p className="mt-6 font-sans text-lg sm:text-xl text-neutral-800 max-w-2xl">
          {product.summary}
        </p>
        <p className="mt-4 font-sans text-sm sm:text-base text-neutral-600 leading-relaxed max-w-2xl">
          {product.body}
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <TransitionLink
            href="/contact"
            className="inline-flex items-center gap-3 bg-neutral-950 text-white font-mono text-xs uppercase tracking-widest px-7 py-4 rounded-sm hover:bg-neutral-800 transition-colors"
          >
            <span>Request Quote &amp; Samples</span>
            <span aria-hidden="true">↗</span>
          </TransitionLink>
          <TransitionLink
            href="/products"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-950 border-b border-neutral-950 pb-1.5 hover:opacity-70 transition-opacity"
          >
            <span>Back to Lookbook</span>
            <span aria-hidden="true">↗</span>
          </TransitionLink>
        </div>
      </div>
    </main>
  );
}