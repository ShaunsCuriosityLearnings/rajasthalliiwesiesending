import ProductList from "@/components/ProductList";
import HeroSection from "@/components/HeroSection";
import SeoSections from "@/components/SeoSections";

interface SearchParams {
  category?: string;
  mainCategory?: string;
  search?: string;
  sort?: string;
}

const Homepage = async ({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) => {
  const resolvedParams = await searchParams;
  const category = resolvedParams.category;
  const search = resolvedParams.search;
  const sort = resolvedParams.sort;

  return (
    <div>
      <HeroSection />
      <ProductList 
        category={category} 
        params="homepage" 
        search={search}
        sort={sort}
      />
      <SeoSections />
    </div>
  );
};

export default Homepage;
