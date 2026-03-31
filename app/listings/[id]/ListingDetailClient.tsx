"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getListingById } from "../../services/api";
import houseImage from "../../../public/house.jpg";

interface ListingDetail {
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

function formatPrice(price: number) {
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(1)}M`;
  }

  return `$${price.toLocaleString()}`;
}

function getStatusColor(status: string) {
  switch (status) {
    case "active":
      return "bg-green-100 text-green-800 border-green-200";
    case "pending":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "sold":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export default function ListingDetailClient() {
  const params = useParams<{ id: string }>();
  const [listing, setListing] = useState<ListingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadListing = async () => {
      if (!params?.id) {
        setError("Listing not found");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");
        const result = await getListingById(params.id);
        setListing(result);
      } catch {
        setError("Failed to load property details");
      } finally {
        setLoading(false);
      }
    };

    loadListing();
  }, [params?.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--accent)] mx-auto mb-4"></div>
          <p className="text-stone-700 font-medium">Loading property...</p>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h3 className="display-title text-2xl font-semibold text-stone-900 mb-2">
            {error || "Property not found"}
          </h3>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[var(--accent-deep)] transition-colors hover:text-stone-900"
          >
            ← Back to listings
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="app-shell">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/70 px-4 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:bg-white"
        >
          ← Back to listings
        </Link>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1.7fr)_360px]">
          <div className="lg:col-span-2 space-y-6">
            <div className="relative overflow-hidden rounded-[32px] glass-panel">
              <div className="relative h-[340px]">
                <Image
                  src={houseImage}
                  alt={listing.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1280px) 100vw, 70vw"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute left-6 top-6 rounded-full bg-black/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                  {listing.property_type}
                </div>
                <div className="absolute bottom-6 left-6 rounded-full bg-white/15 px-3 py-1 text-sm text-white backdrop-blur-sm">
                  {listing.suburb}
                </div>
              </div>
            </div>

            <div className="rounded-[32px] paper-panel p-7 md:p-8">
              <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="section-kicker mb-2">Property Detail</p>
                  <h1 className="display-title mb-3 text-4xl font-semibold text-stone-900">
                    {listing.title}
                  </h1>
                  <div className="flex items-center gap-2 text-stone-600">
                    <span className="text-base">{listing.suburb}</span>
                  </div>
                </div>
                <span
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] border ${getStatusColor(listing.status)}`}
                >
                  {listing.status?.toUpperCase()}
                </span>
              </div>

              <div className="mb-7 text-4xl font-semibold text-[var(--accent-deep)]">
                {formatPrice(listing.price)}
              </div>

              <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                <div className="rounded-3xl bg-stone-100 px-5 py-5 text-center">
                  <div className="text-lg font-semibold text-stone-900">
                    {listing.beds}
                  </div>
                  <div className="text-sm text-stone-600">Bedrooms</div>
                </div>
                <div className="rounded-3xl bg-stone-100 px-5 py-5 text-center">
                  <div className="text-lg font-semibold text-stone-900">
                    {listing.baths}
                  </div>
                  <div className="text-sm text-stone-600">Bathrooms</div>
                </div>
                <div className="rounded-3xl bg-stone-100 px-5 py-5 text-center">
                  <div className="text-lg font-semibold text-stone-900">
                    {listing.property_type}
                  </div>
                  <div className="text-sm text-stone-600">Type</div>
                </div>
                <div className="rounded-3xl bg-stone-100 px-5 py-5 text-center">
                  <div className="text-lg font-semibold text-stone-900">
                    {new Date(listing.created_at).getFullYear()}
                  </div>
                  <div className="text-sm text-stone-600">Listed</div>
                </div>
              </div>

              {listing.description && (
                <div className="border-t border-stone-200 pt-6">
                  <h2 className="display-title mb-3 text-2xl font-semibold text-stone-900">
                    Description
                  </h2>
                  <p className="max-w-3xl text-[15px] leading-8 text-stone-650">
                    {listing.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            {listing.agent_name && (
              <div className="rounded-[28px] paper-panel p-6">
                <p className="section-kicker mb-2">Broker Contact</p>
                <h2 className="display-title mb-5 text-2xl font-semibold text-stone-900">
                  Contact Agent
                </h2>
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-stone-200 text-sm">
                    {listing.agent_name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {listing.agent_name}
                    </h3>
                    <p className="text-stone-600">Real Estate Agent</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {listing.agent_phone && (
                    <div className="flex items-center gap-2 text-stone-600">
                      <span>📞</span>
                      <span>{listing.agent_phone}</span>
                    </div>
                  )}
                </div>
                <button className="mt-5 w-full rounded-2xl bg-stone-900 px-4 py-3 font-semibold text-white transition hover:bg-stone-800">
                  Contact Agent
                </button>
              </div>
            )}

            {listing.internal_notes && (
              <div className="rounded-[28px] border border-amber-200 bg-[#fff8e9] p-6 shadow-[0_14px_34px_rgba(73,45,26,0.08)]">
                <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-amber-900">
                  Admin Notes
                </h2>
                <p className="text-amber-800">{listing.internal_notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
