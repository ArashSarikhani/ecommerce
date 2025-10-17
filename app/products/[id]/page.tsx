import Image from "next/image";
import { notFound } from "next/navigation";
import products from "@/data/products.json";
import CartSidebar from "@/components/CartSidebar";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return products.products.map((product) => ({
    id: product.id,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <Link
        href="/"
        className="text-blue-600 hover:text-blue-800 mb-6 inline-block"
      >
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative w-full h-96 md:h-full">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((image, index) => (
                <div key={index} className="relative w-20 h-20">
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover rounded cursor-pointer hover:opacity-75"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {product.name}
          </h1>
          <p className="text-sm text-gray-600 mb-4">
            Category: {product.category}
          </p>
          <p className="text-3xl font-bold text-blue-600 mb-6">
            ${product.price}
          </p>

          <p className="text-gray-700 mb-8 leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4">
            <AddToCartButton product={product} />
          </div>
        </div>
      </div>

      <CartSidebar />
    </main>
  );
}
