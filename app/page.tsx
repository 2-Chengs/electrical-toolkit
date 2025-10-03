"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AmperageCalculator } from "@/components/calculators/amperage-calculator";
import { DemandFactorCalculator } from "@/components/calculators/demand-factor-calculator";
import { PlugLayoutCalculator } from "@/components/calculators/plug-layout-calculator";
import { HotWaterCalculator } from "@/components/calculators/hot-water-calculator";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Electrical Contractor Toolkit</h1>
          <p className="text-muted-foreground">
            Quick calculations and references for electrical work
          </p>
        </div>

        <Tabs defaultValue="amperage" className="w-full">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-8">
            <TabsTrigger value="amperage">Amperage</TabsTrigger>
            <TabsTrigger value="demand">Demand Factor</TabsTrigger>
            <TabsTrigger value="plugs">Plug Layout</TabsTrigger>
            <TabsTrigger value="hotwater">Hot Water</TabsTrigger>
          </TabsList>

          <TabsContent value="amperage">
            <AmperageCalculator />
          </TabsContent>

          <TabsContent value="demand">
            <DemandFactorCalculator />
          </TabsContent>

          <TabsContent value="plugs">
            <PlugLayoutCalculator />
          </TabsContent>

          <TabsContent value="hotwater">
            <HotWaterCalculator />
          </TabsContent>
        </Tabs>

        <footer className="mt-12 text-center text-sm text-muted-foreground">
          <p>Built for electrical contractors • CEC compliant calculations</p>
        </footer>
      </div>
    </div>
  );
}
