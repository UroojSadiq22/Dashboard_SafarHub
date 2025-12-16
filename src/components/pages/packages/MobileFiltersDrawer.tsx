"use client";

import { SlidersHorizontal } from "lucide-react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import PackageFilters from "./PackageFilters";

export default function MobileFiltersDrawer() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" className="flex gap-2">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </Button>
      </DrawerTrigger>

      <DrawerContent className="max-h-[90vh] overflow-y-auto px-4 pb-6">
        <DrawerHeader>
          <DrawerTitle>Filter Packages</DrawerTitle>
        </DrawerHeader>

        {/* SAME FILTER COMPONENT */}
        <PackageFilters />
      </DrawerContent>
    </Drawer>
  );
}
