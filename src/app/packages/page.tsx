import { mockPackages } from "@/lib/mock-data";
import PackageCard from "@/components/shared/PackageCard";
import PackageFilters from "@/components/pages/packages/PackageFilters";
import MobileFiltersDrawer from "@/components/pages/packages/MobileFiltersDrawer";

export default function PackagesPage() {
  return (
    <div className="container px-4 sm:px-6 lg:px-8 py-20 md:py-24">
      
      {/* ---------- Heading ---------- */}
      <div className="text-center mb-10 md:mb-14">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
          Explore Our Travel Packages
        </h1>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
          From relaxing beach getaways to thrilling mountain treks, find the
          perfect pre-built itinerary for your next adventure.
        </p>
      </div>

       {/* MOBILE FILTER BUTTON */}
      <div className="flex justify-end mb-6 lg:hidden">
        <MobileFiltersDrawer />
      </div>

      {/* ---------- Layout ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            <PackageFilters />
          </div>
        </aside>

        {/* Packages */}
        <main className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {mockPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </main>

      </div>
    </div>
  );
}
