import { mockPackages, mockAgents } from "@/lib/mock-data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Calendar, DollarSign, Users, MapPin, Star, ShieldCheck } from "lucide-react";
import PackageDetailClient from "@/components/pages/packages/PackageDetailClient";
import Link from "next/link";

interface PackageDetailPageProps {
  params: { packageId: string };
}

export default function PackageDetailPage({ params }: PackageDetailPageProps) {
  const pkg = mockPackages.find((p) => p.id === params.packageId);
  if (!pkg) notFound();

  const agent = mockAgents.find((a) => a.id === pkg.agentId);

  return (
    <div className="container px-4 sm:px-6 lg:px-8 py-16 lg:py-20">

      {/* ---------- Header ---------- */}
      <div className="space-y-4 mb-8 text-center lg:text-left">
        <div className="flex flex-wrap justify-center lg:justify-start gap-2">
          <Badge variant="outline">{pkg.destination}</Badge>
          <Badge variant="outline">{pkg.travelType}</Badge>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
          {pkg.title}
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl">
          {pkg.description}
        </p>
      </div>

      {/* ---------- Gallery / CTA Client ---------- */}
      <PackageDetailClient pkg={pkg} />

      {/* ---------- Main Layout ---------- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-14">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 space-y-10">

          {/* ---------- Stats ---------- */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: DollarSign, value: `$${pkg.price.toLocaleString()}`, label: "Per Person" },
              { icon: Calendar, value: pkg.durationDays, label: "Days" },
              { icon: Users, value: pkg.seatsAvailable, label: "Seats Left" },
              { icon: MapPin, value: pkg.destination, label: "Destination" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-card p-4 rounded-xl text-center shadow-sm"
              >
                <item.icon className="w-7 h-7 mx-auto text-primary mb-2" />
                <p className="font-bold text-lg sm:text-xl">{item.value}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* ---------- Itinerary ---------- */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-4">
              Daily Itinerary
            </h2>

            <Accordion type="single" collapsible defaultValue="item-0">
              {pkg.itinerary.map((day, index) => (
                <AccordionItem value={`item-${index}`} key={day.day}>
                  <AccordionTrigger className="text-left">
                    <div className="flex items-center gap-4">
                      <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        {day.day}
                      </div>
                      <span className="font-medium sm:text-lg">
                        {day.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pl-12 text-sm sm:text-base text-muted-foreground">
                    {day.description}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        {/* ---------- AGENT CARD ---------- */}
        {agent && (
          <aside className="lg:col-span-1">
            <div className="bg-card rounded-xl shadow-sm p-6 sticky top-24">
              <h3 className="text-lg sm:text-xl font-bold mb-4">
                Your Travel Agent
              </h3>

              <div className="flex items-center gap-4 mb-4">
                <Image
                  src={agent.logoUrl}
                  alt={agent.name}
                  width={64}
                  height={64}
                  className="rounded-full border"
                />

                <div>
                  <Link
                    href={`/agents/${agent.id}`}
                    className="font-semibold hover:text-primary flex items-center gap-2"
                  >
                    {agent.name}
                    {agent.verified && (
                      <ShieldCheck className="w-4 h-4 text-primary" />
                    )}
                  </Link>

                  <div className="flex items-center gap-1 text-sm text-amber-500 font-semibold mt-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{agent.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {agent.description}
              </p>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
