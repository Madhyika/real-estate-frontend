import { Suspense } from "react";
import HomePageClient from "./components/HomePageClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
            <p className="text-gray-700 font-medium">Loading properties...</p>
          </div>
        </div>
      }
    >
      <HomePageClient />
    </Suspense>
  );
}
