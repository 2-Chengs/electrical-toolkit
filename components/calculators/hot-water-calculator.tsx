"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { calculateTankAmperage, getRecommendedCircuit } from "@/lib/electrical-calcs";

export function HotWaterCalculator() {
  const [gallons, setGallons] = useState<string>("");
  const [voltage, setVoltage] = useState<string>("240");
  const [customWattage, setCustomWattage] = useState<string>("");

  const gallonsNum = parseFloat(gallons) || 0;
  const voltageNum = parseFloat(voltage) || 240;

  // Use custom wattage if provided, otherwise calculate based on gallons
  let wattage = parseFloat(customWattage) || 0;
  if (!customWattage && gallonsNum > 0) {
    // Typical sizing
    if (gallonsNum <= 50) wattage = 4500;
    else if (gallonsNum <= 65) wattage = 5500;
    else wattage = 6000;
  }

  const amperage = wattage / voltageNum;
  const recommendedCircuit = getRecommendedCircuit(amperage);

  // Calculate wire size recommendation based on circuit
  const wireSize = recommendedCircuit <= 15 ? "14 AWG" :
                   recommendedCircuit <= 20 ? "12 AWG" :
                   recommendedCircuit <= 30 ? "10 AWG" :
                   recommendedCircuit <= 40 ? "8 AWG" : "6 AWG";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Hot Water Tank Sizing</CardTitle>
        <CardDescription>
          Calculate electrical requirements for water heaters
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="gallons">Tank Size (gallons)</Label>
            <Input
              id="gallons"
              type="number"
              placeholder="40"
              value={gallons}
              onChange={(e) => setGallons(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="voltage">Voltage (V)</Label>
            <Input
              id="voltage"
              type="number"
              placeholder="240"
              value={voltage}
              onChange={(e) => setVoltage(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="customWattage">Custom Wattage (optional)</Label>
          <Input
            id="customWattage"
            type="number"
            placeholder="Leave empty for automatic calculation"
            value={customWattage}
            onChange={(e) => setCustomWattage(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            If blank, wattage is estimated based on tank size
          </p>
        </div>

        {gallons && (
          <>
            <Separator />

            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg space-y-3">
                <div>
                  <div className="text-sm text-muted-foreground">Estimated Element</div>
                  <div className="text-xl font-bold">{wattage}W</div>
                </div>

                <div>
                  <div className="text-sm text-muted-foreground">Amperage Draw</div>
                  <div className="text-2xl font-bold text-primary">
                    {amperage.toFixed(1)}A @ {voltageNum}V
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Circuit Breaker:</span>
                    <span className="font-semibold">{recommendedCircuit}A</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Wire Size:</span>
                    <span className="font-semibold">{wireSize}</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded text-sm">
                <p className="font-medium mb-1">Note:</p>
                <p className="text-muted-foreground">
                  Water heaters are typically continuous loads and require a dedicated circuit.
                  Verify actual element wattage on the tank nameplate.
                </p>
              </div>
            </div>
          </>
        )}

        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded text-sm space-y-1">
          <p className="font-medium">Typical Tank Sizes:</p>
          <p className="text-muted-foreground">• 30-50 gal: 4500W element</p>
          <p className="text-muted-foreground">• 60-65 gal: 5500W element</p>
          <p className="text-muted-foreground">• 80+ gal: 6000W element</p>
        </div>
      </CardContent>
    </Card>
  );
}
