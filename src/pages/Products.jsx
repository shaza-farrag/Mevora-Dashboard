
import { useEffect, useMemo, useState } from "react";
import { getProducts } from "@/api/productsApi";
import Search from "@/components/Search";
import ProductsHeader from "@/components/ProductsHeader";
import ProductsList from "@/components/ProductsList";
import ProductsSkeleton from "@/components/ProductsSkeleton";

function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchProducts() {
    try {
      const data = await getProducts();
      setProducts(data.products);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function refreshProducts() {
    setIsLoading(true);
    await fetchProducts();
  }

  // Update product in the current list after Quick Edit
  function handleProductUpdated(updatedProduct) {
    if (!updatedProduct) return;

    setProducts((prev) =>
      prev.map((product) =>
        product._id === (updatedProduct._id || updatedProduct.id)
          ? { ...product, ...updatedProduct }
          : product
      )
    );
  }

  const stats = useMemo(() => {
    const featured = products.filter((product) => product.featured).length;
    const outOfStock = products.filter(
      (product) => product.stock === 0
    ).length;

    return {
      total: products.length,
      featured,
      inStock: products.length - outOfStock,
      outOfStock,
    };
  }, [products]);

  if (isLoading) {
    return (
      <div className="w-full min-w-0">
        <ProductsSkeleton />
      </div>
    );
  }

  return (
    <div className="w-full min-w-0 space-y-6 p-4 text-slate-900 transition-colors duration-300 dark:text-zinc-100 sm:p-6">
      <ProductsHeader
        total={stats.total}
        featured={stats.featured}
        inStock={stats.inStock}
        outOfStock={stats.outOfStock}
      />

      <Search setProducts={setProducts} />

      <ProductsList
        products={products}
        onDeleted={refreshProducts}
        onUpdated={handleProductUpdated}
      />
    </div>
  );
}

export default Products;
