import { staticProducts } from "@/data/mockData";
import Categories from "./Categories";
import Link from "next/link";
import ProductCard from "./ProductCard";
import Filter from "./Filter";
import { Suspense } from "react";

const ProductList = async ({
  category,
  params,
  search,
  sort,
}: {
  category?: string;
  params: "homepage" | "products";
  search?: string;
  sort?: string;
}) => {
  // Filter products in-memory
  let products = [...staticProducts];

  if (category) {
    products = products.filter(
      (product) => product.category?.slug === category
    );
  }

  if (search) {
    const searchLower = search.toLowerCase();
    products = products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchLower) ||
        product.shortDescription.toLowerCase().includes(searchLower) ||
        product.description.toLowerCase().includes(searchLower)
    );
  }

  if (sort) {
    if (sort === "price-asc") {
      products.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      products.sort((a, b) => b.price - a.price);
    }
  }

  // Limit products if shown on homepage
  if (params === "homepage") {
    products = products.slice(0, 8);
  }

  return (
    <div>
      <Suspense fallback={<div className="h-12 w-full bg-gray-50 animate-pulse rounded-xl mb-6" />}>
        <Categories />
      </Suspense>

      <Suspense fallback={<div className="h-10 w-full bg-gray-50 animate-pulse rounded-xl mb-6" />}>
        {params === "products" && <Filter />}
      </Suspense>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-500 font-light">
            No products found matching the criteria.
          </div>
        ) : (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>

      <div className="flex justify-center mt-12">
        <Link
          href={category ? `/products?category=${category}` : "/products"}
          className="px-8 py-3 rounded-full border border-primary-green text-primary-green hover:bg-primary-green hover:text-white transition-all duration-300 font-medium text-sm tracking-wider uppercase shadow-xs hover:shadow-md cursor-pointer"
        >
          View All Products
        </Link>
      </div>
    </div>
  );
};

export default ProductList;
