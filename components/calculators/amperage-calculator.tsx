"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateAmperage, getRecommendedCircuit } from "@/lib/electrical-calcs";

export function AmperageCalculator() {
  const [wattage, setWattage] = useState<string>("");
  const [voltage, setVoltage] = useState<string>("240");
  const [quantity, setQuantity] = useState<string>("1");

  const totalWattage = (parseFloat(wattage) || 0) * (parseFloat(quantity) || 1);
  const voltageNum = parseFloat(voltage) || 240;
  const amperage = calculateAmperage(totalWattage, voltageNum);
  const recommendedCircuit = getRecommendedCircuit(amperage);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Amperage Calculator</CardTitle>
        <CardDescription>
          Calculate amperage draw for electrical equipment
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="wattage">Wattage (W)</Label>
            <Input
              id="wattage"
              type="number"
              placeholder="500"
              value={wattage}
              onChange={(e) => setWattage(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity</Label>
            <Input
              id="quantity"
              type="number"
              placeholder="3"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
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

        {wattage && (
          <div className="mt-6 p-4 bg-muted rounded-lg space-y-2">
            <div className="text-sm text-muted-foreground">
              {quantity !== "1" && (
                <p>
                  {quantity} × {wattage}W = {totalWattage}W total
                </p>
              )}
            </div>
            <div className="text-2xl font-bold">
              {amperage.toFixed(2)}A draw
            </div>
            <div className="text-sm">
              Recommended circuit: <span className="font-semibold">{recommendedCircuit}A</span>
            </div>
          </div>
        )}

        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded text-sm">
          <p className="font-medium mb-1">Example:</p>
          <p className="text-muted-foreground">
            3 × 500W baseboard heaters = 1500W ÷ 240V = 6.25A draw on a 15A circuit
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
