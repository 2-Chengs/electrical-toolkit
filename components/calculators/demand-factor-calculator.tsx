"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { calculateDemandLoad } from "@/lib/electrical-calcs";

export function DemandFactorCalculator() {
  const [houseArea, setHouseArea] = useState<string>("");
  const [rangeWattage, setRangeWattage] = useState<string>("12000");
  const [dryerWattage, setDryerWattage] = useState<string>("5000");
  const [hotWaterWattage, setHotWaterWattage] = useState<string>("4500");
  const [heatingWattage, setHeatingWattage] = useState<string>("");
  const [acWattage, setAcWattage] = useState<string>("");

  const result = calculateDemandLoad({
    houseArea: parseFloat(houseArea) || 0,
    rangeWattage: parseFloat(rangeWattage) || 0,
    dryerWattage: parseFloat(dryerWattage) || 0,
    hotWaterHeaterWattage: parseFloat(hotWaterWattage) || 0,
    heatingWattage: parseFloat(heatingWattage) || 0,
    acWattage: parseFloat(acWattage) || 0,
  });

  const totalAmperage = result.totalLoad / 240;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Demand Factor Calculator</CardTitle>
        <CardDescription>
          Calculate service size for a house (CEC Section 8-200)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* House Area */}
        <div className="space-y-2">
          <Label htmlFor="area">House Area (sq ft)</Label>
          <Input
            id="area"
            type="number"
            placeholder="2000"
            value={houseArea}
            onChange={(e) => setHouseArea(e.target.value)}
          />
        </div>

        <Separator />

        {/* Appliances */}
        <div className="space-y-4">
          <h3 className="font-semibold">Appliances</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="range">Range (W)</Label>
              <Input
                id="range"
                type="number"
                placeholder="12000"
                value={rangeWattage}
                onChange={(e) => setRangeWattage(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dryer">Dryer (W)</Label>
              <Input
                id="dryer"
                type="number"
                placeholder="5000"
                value={dryerWattage}
                onChange={(e) => setDryerWattage(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hotwater">Hot Water Heater (W)</Label>
              <Input
                id="hotwater"
                type="number"
                placeholder="4500"
                value={hotWaterWattage}
                onChange={(e) => setHotWaterWattage(e.target.value)}
              />
            </div>
          </div>
        </div>

        <Separator />

        {/* Heating & Cooling */}
        <div className="space-y-4">
          <h3 className="font-semibold">Heating & Cooling (largest only counts)</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="heating">Heating (W)</Label>
              <Input
                id="heating"
                type="number"
                placeholder="15000"
                value={heatingWattage}
                onChange={(e) => setHeatingWattage(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ac">Air Conditioning (W)</Label>
              <Input
                id="ac"
                type="number"
                placeholder="8000"
                value={acWattage}
                onChange={(e) => setAcWattage(e.target.value)}
              />
            </div>
          </div>
        </div>

        {houseArea && (
          <>
            <Separator />

            <div className="space-y-4">
              <h3 className="font-semibold">Load Breakdown</h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lighting & Receptacles:</span>
                  <span className="font-medium">{result.breakdown.lighting.toFixed(0)}W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Appliances (with demand factor):</span>
                  <span className="font-medium">{result.breakdown.appliances.toFixed(0)}W</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Heating/Cooling:</span>
                  <span className="font-medium">{result.breakdown.heating.toFixed(0)}W</span>
                </div>

                <Separator className="my-2" />

                <div className="flex justify-between text-base">
                  <span className="font-semibold">Total Load:</span>
                  <span className="font-bold">{result.breakdown.total.toFixed(0)}W</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-muted rounded-lg space-y-2">
                <div className="text-lg font-bold">
                  {totalAmperage.toFixed(1)}A @ 240V
                </div>
                <div className="text-2xl font-bold text-primary">
                  Recommended: {result.recommendedService}A Service
                </div>
              </div>
            </div>
          </>
        )}

        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded text-sm">
          <p className="font-medium mb-1">Note:</p>
          <p className="text-muted-foreground">
            Calculations based on CEC Section 8-200. Demand factors applied: Range (80%), Dryer (75%), Water Heater (75%).
            Only the larger of heating or AC is counted at 100%.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
