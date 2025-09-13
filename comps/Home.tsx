"use client";
import { useState, useMemo } from "react";
import { BannerDataTypes, ProductsTypes } from "../app/page";
import FooterBanner from "../comps/FooterBanner";
import MainBanner from "./MainBanner";
import Products from "../app/Products";

interface HomeProps {
  products: ProductsTypes[];
  bannerData: BannerDataTypes[];
}

const SORT_OPTIONS = {
  DEFAULT: 'default',
  LOW_TO_HIGH: 'low-to-high',
  HIGH_TO_LOW: 'high-to-low',
} as const;

type SortOption = typeof SORT_OPTIONS[keyof typeof SORT_OPTIONS];

const Home = ({ products, bannerData }: HomeProps) => {
  const [sortBy, setSortBy] = useState<SortOption>(SORT_OPTIONS.DEFAULT);

  const sortedProducts = useMemo(() => {
    if (!products) return [];
    
    const productsCopy = [...products];
    
    switch (sortBy) {
      case SORT_OPTIONS.LOW_TO_HIGH:
        return productsCopy.sort((a, b) => a.price - b.price);
      case SORT_OPTIONS.HIGH_TO_LOW:
        return productsCopy.sort((a, b) => b.price - a.price);
      default:
        return productsCopy;
    }
  }, [products, sortBy]);

  return (
    <main>
      {/* === MAIN BANNER  */}
      <MainBanner banner={bannerData[0]} />

      <section className="mb-4 flex items-center flex-col">
        <h1
          className=" headTitle px-8 py-4 sm:py-2 sm:text-4xl text-2xl text-secondary
         font-sans font-extrabold sm:rounded-t-3xl"
        >
          Best Selling Headphones
        </h1>
      </section>

      <div className="px-4 lg:px-20 mb-10">
        <div className="flex justify-start">
          <div className="relative">
            <label htmlFor="sort" className="block text-sm font-semibold text-secondary mb-3">
              Sort by:
            </label>
            <div className="relative">
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none bg-white border-2 border-gray-200 rounded-lg 
                         px-4 py-3 pr-10 text-secondary font-medium
                         hover:border-primary focus:outline-none focus:border-primary 
                         focus:ring-2 focus:ring-primary/20 transition-colors duration-200
                         shadow-sm hover:shadow-md cursor-pointer min-w-[180px]"
              >
                <option value={SORT_OPTIONS.DEFAULT}>Featured</option>
                <option value={SORT_OPTIONS.LOW_TO_HIGH}>Price: Low to High</option>
                <option value={SORT_OPTIONS.HIGH_TO_LOW}>Price: High to Low</option>
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                <svg 
                  className="w-5 h-5 text-gray-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M19 9l-7 7-7-7" 
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === SHOW PRODUCTS  */}
      <section
        className=" grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3
       lg:mx-20 overflow-hidden
      "
      >
        {/* === MAP PRODUCTS  */}
        {sortedProducts?.map((products: ProductsTypes) => {
          return <Products key={products._id} products={products} />;
        })}
      </section>

      {/* ==== FOOTER BANNER  */}
      <FooterBanner bannerData={bannerData && bannerData[1]} />
    </main>
  );
};

export default Home;
