import Link from "next/link";
import Image from "next/image";
import houseImage from "../../public/house.jpg";

export default function ListingCard({ listing }) {
  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `Rs ${(price / 10000000).toFixed(1)} Crore`;
    } else if (price >= 100000) {
      return `Rs ${(price / 100000).toFixed(1)} Lakh`;
    }
    return `Rs ${price.toLocaleString()}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "sold":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Link href={`/listings/${listing.id}`}>
      <article className="group h-full overflow-hidden rounded-[28px] paper-panel transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(73,45,26,0.12)]">
        <div className="relative h-52">
          <Image
            src={houseImage}
            alt={listing.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/15" />
          <div className="absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
            {listing.suburb}
          </div>
          <div className="absolute bottom-4 right-4 rounded-full bg-black/35 px-3 py-1 text-xs text-white backdrop-blur-sm">
            {listing.property_type}
          </div>
        </div>

        <div className="flex h-auto flex-col p-6">
          <div className="mb-4 flex items-start justify-between gap-3">
            <span
              className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${getStatusColor(listing.status)}`}
            >
              {listing.status?.toUpperCase()}
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-stone-500">
              {listing.property_type}
            </span>
          </div>

          <h3 className="display-title mb-2 line-clamp-2 text-2xl font-semibold text-stone-900 transition-colors group-hover:text-[var(--accent-deep)]">
            {listing.title}
          </h3>

          <div className="mb-4 text-2xl font-semibold text-[var(--accent-deep)]">
            {formatPrice(listing.price)}
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3 text-sm text-stone-600">
            <div className="rounded-2xl bg-stone-100/90 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-stone-500">
                Bedrooms
              </p>
              <p className="mt-1 font-semibold text-stone-900">
                {listing.beds}
              </p>
            </div>
            <div className="rounded-2xl bg-stone-100/90 px-4 py-3">
              <p className="text-[11px] uppercase tracking-[0.16em] text-stone-500">
                Bathrooms
              </p>
              <p className="mt-1 font-semibold text-stone-900">
                {listing.baths}
              </p>
            </div>
          </div>

          {listing.description && (
            <p className="mb-5 line-clamp-2 text-sm leading-6 text-stone-600">
              {listing.description}
            </p>
          )}

          {listing.agent_name && (
            <div className="mt-auto flex items-center gap-3 border-t border-stone-200 pt-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-200 text-sm">
                {listing.agent_name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </div>
              <div className="text-sm">
                <div className="font-medium text-stone-900">
                  {listing.agent_name}
                </div>
                <div className="text-stone-500">{listing.agent_email}</div>
              </div>
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
