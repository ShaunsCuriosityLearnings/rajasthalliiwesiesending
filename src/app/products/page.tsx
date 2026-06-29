import ProductList from "@/components/ProductList";

const ProductsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; search?: string; category?: string }>;
}) => {
  const resolvedParams = await searchParams;
  const category = resolvedParams.category;
  const sort = resolvedParams.sort;
  const search = resolvedParams.search;

  return (
    <div className="">
      <ProductList category={category} sort={sort} search={search} params="products" />
    </div>
  );
};

export default ProductsPage;
