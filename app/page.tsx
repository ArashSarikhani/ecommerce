import products from "@/data/products.json";
import CategoryFilter from "@/components/CategoryFilter";
import CartSidebar from "@/components/CartSidebar";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome to Store
        </h1>
        <p className="text-gray-600">
          Discover our premium collection of products
        </p>
      </div>
      <CategoryFilter products={products.products} />
      <CartSidebar />
    </main>
  );
}
