"use client";

import { useEffect, useState } from "react";

const EXPANDED_FILTER_KEYS = [
  "price_min",
  "price_max",
  "beds_min",
  "beds_max",
  "baths_min",
  "baths_max",
  "limit",
];

export default function Filters({ initialFilters = {}, onFiltersChange }) {
  const [filters, setFilters] = useState(initialFilters);
  const [isExpanded, setIsExpanded] = useState(
    Object.keys(initialFilters).some((key) =>
      EXPANDED_FILTER_KEYS.includes(key),
    ),
  );

  useEffect(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (onFiltersChange) {
        onFiltersChange(filters);
      }
    }, 250);

    return () => clearTimeout(timeoutId);
  }, [filters, onFiltersChange]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters };

    if (value === "") {
      delete newFilters[name];
    } else {
      newFilters[name] = value;
    }

    // Reset pagination when filters change (except for limit)
    if (name !== "limit") {
      delete newFilters.offset;
    }

    setFilters(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
  };

  const getValue = (name) => filters[name] || "";

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-stone-700">
            Keyword Search
          </label>
          <input
            name="keyword"
            placeholder="Search title or description..."
            value={getValue("keyword")}
            onChange={handleChange}
            className="w-full rounded-2xl border border-stone-300/80 bg-white px-4 py-3 text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-stone-700">
            Property Type
          </label>
          <select
            name="property_type"
            value={getValue("property_type")}
            onChange={handleChange}
            className="w-full rounded-2xl border border-stone-300/80 bg-white px-4 py-3 text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
          >
            <option value="">All Types</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-stone-700">
            Location
          </label>
          <input
            name="suburb"
            placeholder="Enter location..."
            value={getValue("suburb")}
            onChange={handleChange}
            className="w-full rounded-2xl border border-stone-300/80 bg-white px-4 py-3 text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
          />
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-800 transition hover:border-stone-400 hover:bg-stone-50"
          >
            {isExpanded ? "Hide extra filters" : "Show extra filters"}
          </button>

          <button
            onClick={clearFilters}
            className="rounded-full bg-stone-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800"
          >
            Clear search
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="grid grid-cols-1 gap-4 rounded-[24px] border border-[var(--border-soft)] bg-[#fcf7f0] p-4 md:grid-cols-2">
          <div className="space-y-2 min-w-0">
            <label className="block text-sm font-medium text-stone-700">
              Price Range (Rs)
            </label>
            <div className="grid grid-cols-2 gap-1 min-w-0">
              <input
                name="price_min"
                placeholder="Min"
                type="number"
                value={getValue("price_min")}
                onChange={handleChange}
                className="clean-number-input min-w-0 rounded-2xl border border-stone-300/80 bg-white p-3 text-sm text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
              />
              <input
                name="price_max"
                placeholder="Max"
                type="number"
                value={getValue("price_max")}
                onChange={handleChange}
                className="clean-number-input min-w-0 rounded-2xl border border-stone-300/80 bg-white p-3 text-sm text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
              />
            </div>
          </div>

          <div className="space-y-2 min-w-0">
            <label className="block text-sm font-medium text-stone-700">
              Bedrooms
            </label>
            <div className="grid grid-cols-2 gap-1 min-w-0">
              <input
                name="beds_min"
                placeholder="Min"
                type="number"
                value={getValue("beds_min")}
                onChange={handleChange}
                className="clean-number-input min-w-0 rounded-2xl border border-stone-300/80 bg-white p-3 text-sm text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
              />
              <input
                name="beds_max"
                placeholder="Max"
                type="number"
                value={getValue("beds_max")}
                onChange={handleChange}
                className="clean-number-input min-w-0 rounded-2xl border border-stone-300/80 bg-white p-3 text-sm text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
              />
            </div>
          </div>

          <div className="space-y-2 min-w-0">
            <label className="block text-sm font-medium text-stone-700">
              Bathrooms
            </label>
            <div className="grid grid-cols-2 gap-1 min-w-0">
              <input
                name="baths_min"
                placeholder="Min"
                type="number"
                value={getValue("baths_min")}
                onChange={handleChange}
                className="clean-number-input min-w-0 rounded-2xl border border-stone-300/80 bg-white p-3 text-sm text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
              />
              <input
                name="baths_max"
                placeholder="Max"
                type="number"
                value={getValue("baths_max")}
                onChange={handleChange}
                className="clean-number-input min-w-0 rounded-2xl border border-stone-300/80 bg-white p-3 text-sm text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
              />
            </div>
          </div>

          <div className="space-y-2 min-w-0">
            <label className="block text-sm font-medium text-stone-700">
              Results per page
            </label>
            <select
              name="limit"
              value={getValue("limit") || "6"}
              onChange={handleChange}
              className="w-full min-w-0 rounded-2xl border border-stone-300/80 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-[var(--accent)] focus:ring-4 focus:ring-[rgba(163,90,42,0.12)]"
            >
              <option value="6">6</option>
              <option value="5">5</option>
              <option value="20">20</option>
              <option value="50">50</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}
