"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ListingCard from "./ListingCard";
import Filters from "./Filters";
import Pagination from "./Pagination";
import { getListings } from "../services/api";

interface Listing {
  id: number;
  title: string;
  description?: string;
  suburb: string;
  price: number;
  beds: number;
  baths: number;
  property_type: string;
  status: string;
  internal_notes?: string;
  agent_name?: string;
  agent_email?: string;
  agent_phone?: string;
  created_at: string;
}

interface ApiResponse {
  data: Listing[];
  meta: {
    total: number;
    offset: number;
    limit: number;
    currentPage: number;
    totalPages: number;
    hasPreviousPage: boolean;
    hasNextPage: boolean;
  };
}

export default function HomePageClient() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const filters = Object.fromEntries(searchParams.entries());
  const offset = Number.parseInt(searchParams.get("offset") || "0", 10) || 0;
  const limit = Number.parseInt(searchParams.get("limit") || "6", 10) || 6;
  const searchKey = searchParams.toString();
  const effectiveLimit = data?.meta.limit ?? limit;
  const currentPage = data?.meta.currentPage ?? Math.floor(offset / limit) + 1;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");

      try {
        const currentSearchParams = new URLSearchParams(searchKey);
        const currentFilters = Object.fromEntries(
          currentSearchParams.entries(),
        );
        const currentOffset =
          Number.parseInt(currentSearchParams.get("offset") || "0", 10) || 0;
        const currentLimit =
          Number.parseInt(currentSearchParams.get("limit") || "6", 10) || 6;

        const result: ApiResponse = await getListings({
          ...currentFilters,
          offset: currentOffset.toString(),
          limit: currentLimit.toString(),
        });

        setData(result);
      } catch (fetchError) {
        console.error("Failed to fetch listings:", fetchError);
        setError(
          "Could not load listings. Make sure the API server is running on http://localhost:3001.",
        );
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchKey]);

  const handleFiltersChange = (newFilters: Record<string, string>) => {
    const nextParams = new URLSearchParams();

    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) {
        nextParams.set(key, value);
      }
    });

    router.replace(
      nextParams.toString() ? `${pathname}?${nextParams.toString()}` : pathname,
    );
  };

  const handlePageChange = (newOffset: number) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("offset", newOffset.toString());

    router.replace(`${pathname}?${nextParams.toString()}`);
  };

  return (
    <div className="min-h-screen">
      <div className="app-shell">
        <div className="relative mb-10 overflow-hidden rounded-[32px] glass-panel px-6 py-8 md:px-10 md:py-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(163,90,42,0.18),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(104,78,60,0.12),_transparent_24%)]" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="section-kicker mb-3">Kathmandu Valley Properties</p>
              <h1 className="display-title text-4xl font-semibold text-stone-900 md:text-5xl">
                Property search that feels calm, clear, and broker-ready.
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-stone-600 md:text-base">
                Browse homes, apartments, and investment-ready listings with a
                quieter visual language that keeps the details front and center.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-left md:min-w-[320px]">
              <div className="rounded-2xl bg-white/70 p-4">
                <p className="section-kicker mb-2">Live</p>
                <p className="text-2xl font-semibold text-stone-900">
                  {data?.meta.total ?? 0}
                </p>
                <p className="soft-label text-sm">Properties indexed</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-4">
                <p className="section-kicker mb-2">Focus</p>
                <p className="text-2xl font-semibold text-stone-900">
                  {currentPage}
                </p>
                <p className="soft-label text-sm">Current page</p>
              </div>
              <div className="rounded-2xl bg-white/70 p-4">
                <p className="section-kicker mb-2">View</p>
                <p className="text-2xl font-semibold text-stone-900">
                  {effectiveLimit}
                </p>
                <p className="soft-label text-sm">Results shown</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[340px_minmax(0,1fr)]">
          <div className="rounded-[28px] paper-panel p-5 md:p-6 xl:sticky xl:top-6 xl:self-start">
            <div className="mb-5">
              <p className="section-kicker mb-2">Refine Search</p>
              <h2 className="display-title text-2xl font-semibold text-stone-900">
                Filters
              </h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Adjust the listing view by location, type, price, and room
                count.
              </p>
            </div>
            <Filters
              initialFilters={filters}
              onFiltersChange={handleFiltersChange}
            />
          </div>

          <div>
            <div className="mb-6 flex flex-col gap-3 rounded-[24px] paper-panel px-5 py-4 md:flex-row md:items-end md:justify-between md:px-6">
              <div>
                <p className="section-kicker mb-2">Search Results</p>
                <h2 className="display-title text-2xl font-semibold text-stone-900">
                  {data?.meta.total ?? 0} properties matched
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  Showing {data?.data.length ?? 0} results on page {currentPage}
                  .
                </p>
              </div>
              <div className="rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-stone-50">
                Kathmandu Valley
              </div>
            </div>

            {error ? (
              <div className="rounded-[28px] bg-[#fff7f4] px-8 py-14 text-center border border-red-200 shadow-[0_14px_34px_rgba(73,45,26,0.08)]">
                <h3 className="display-title text-2xl font-semibold text-stone-900">
                  Failed to load properties
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-stone-600">{error}</p>
              </div>
            ) : loading ? (
              <div className="flex items-center justify-center rounded-[28px] paper-panel py-24">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[var(--accent)] mx-auto mb-4"></div>
                  <p className="text-stone-600">Loading curated listings...</p>
                </div>
              </div>
            ) : (data?.data.length ?? 0) > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
                  {data?.data.map((listing: Listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}
                </div>
                <div className="mt-8">
                  <Pagination
                    total={data?.meta.total ?? 0}
                    limit={effectiveLimit}
                    offset={data?.meta.offset ?? offset}
                    onPageChange={handlePageChange}
                  />
                </div>
              </>
            ) : (
              <div className="rounded-[28px] paper-panel px-8 py-14 text-center">
                <h3 className="display-title text-2xl font-semibold text-stone-900">
                  No properties found
                </h3>
                <p className="mt-2 text-stone-600">
                  Try broadening the filters to explore more listings.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
