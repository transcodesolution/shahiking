"use client";

import React, { useState, useRef, useEffect } from "react";
import { BiSearchAlt } from "react-icons/bi";
import { products } from "../data/buy/products";
import {
  exportCatalogProducts,
  getExportProductPath,
} from "../data/export/products";
import { usePathname, useRouter } from "next/navigation";

export default function SearchBar({ className = "", onSearch }) {
  const [search, setSearch] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const wrapperRef = useRef(null);

  const isExport =
    pathname === "/export" || pathname?.startsWith("/export/") || false;
  const catalog = isExport ? exportCatalogProducts : products;

  // Filter products
  const suggestions = catalog.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = search.trim();
    setShowSuggestions(false);
    setSearch("");
    if (onSearch) onSearch();

    if (query) {
      router.push(
        isExport
          ? `/export/products?search=${query}`
          : `/product?search=${query}`,
      );
    } else {
      router.push(isExport ? "/export/products" : "/product");
    }
  };

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <form
        onSubmit={handleSearch}
        className="bg-secondary rounded-2xl flex justify-between items-center w-full lg:max-w-36 xl:max-w-48 2xl:max-w-62 border border-gray-300 transition-all shadow-sm px-1.5 xl:px-2"
      >
        <input
          type="text"
          placeholder="Search"
          className="px-2 py-1.5 xl:py-2 w-full min-w-0 text-sm xl:text-base outline-none placeholder-text-accent"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
        />
        <button
          type="button"
          onClick={() => {
            setShowSuggestions(false);
            setSearch("");
            if (onSearch) onSearch();
            router.push(isExport ? "/export/products" : "/product");
          }}
          className="text-black text-lg xl:text-xl px-2 xl:px-3 py-1.5 xl:py-2 shrink-0 cursor-pointer"
        >
          <BiSearchAlt />
        </button>
      </form>

      {/* Suggestions */}

      {showSuggestions && search.trim().length > 0 && (
        <div className="absolute top-full right-0 mt-2 w-full lg:w-75 xl:w-96 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
          <div className="px-5 py-4 text-sm font-medium text-accent">
            Search Suggestions
          </div>
          <div className="max-h-[60vh] overflow-y-auto pb-2">
            {suggestions.length > 0 ? (
              <ul className="px-2">
                {suggestions.slice(0, 4).map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setShowSuggestions(false);
                        if (onSearch) onSearch();
                        router.push(
                          isExport
                            ? getExportProductPath(item)
                            : `/product/${item.slug}`,
                        );
                      }}
                      className="w-full text-left px-3 py-3 hover:bg-gray-100 rounded-xl flex items-center justify-between transition-colors group mb-1"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="w-12 h-12 rounded-full object-cover border border-gray-200"
                        />
                        <div>
                          <div className="font-semibold text-gray-900 text-base">
                            {item.name}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm font-medium text-gray-700 pr-2">
                        ₹ {item.price}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-6 text-sm text-gray-500 text-center">
                No products found for &quot;{search}&quot;
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
