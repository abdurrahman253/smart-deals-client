import React, { useState, useEffect } from 'react';
import { useLoaderData } from 'react-router';
import Product from './Product';

const AllProducts = () => {
  const data = useLoaderData();
  const [products, setProducts] = useState(data);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [noResult, setNoResult] = useState(false);

  useEffect(() => {
    if (searchText.trim() === '') {
      setProducts(data);
      setNoResult(false);
      return;
    }

    const delayDebounce = setTimeout(() => {
      setLoading(true);
      fetch(`http://localhost:3000/search?search=${searchText}`)
        .then(res => res.json())
        .then(data => {
          setProducts(data);
          setNoResult(data.length === 0);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, 500); // debounce 500ms

    return () => clearTimeout(delayDebounce);
  }, [searchText, data]);

  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 md:py-16">
      <h2 className="text-3xl sm:text-4xl md:text-5xl text-center font-bold mb-8 sm:mb-10 md:mb-12">
        All <span className="text-primary">Products</span>
      </h2>

      {/* Search Box */}
      <div className="mt-5 mb-10 flex gap-2 justify-center">
        <label className="input rounded-full flex items-center gap-2">
          <svg
            className="h-5 w-5 opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            name="search"
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search products..."
            className="outline-none bg-transparent w-full"
          />
        </label>
      </div>

      {/* Loading or No Result */}
      {loading && <p className="text-center text-gray-500 mt-4">Searching...</p>}
      {noResult && !loading && (
        <p className="text-center text-red-500 mt-4 font-semibold">
          No products found
        </p>
      )}

      {/* Product Grid */}
      <div className="grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {!loading &&
          products.map((product) => (
            <Product key={product._id} product={product}></Product>
          ))}
      </div>
    </div>
  );
};

export default AllProducts;
