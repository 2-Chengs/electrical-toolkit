"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculatePlugRequirements } from "@/lib/electrical-calcs";

export function PlugLayoutCalculator() {
  const [wallLengthFeet, setWallLengthFeet] = useState<string>("");
  const [wallLengthInches, setWallLengthInches] = useState<string>("0");
  const [isIsolated, setIsIsolated] = useState<boolean>(false);

  const totalInches = (parseFloat(wallLengthFeet) || 0) * 12 + (parseFloat(wallLengthInches) || 0);
  const result = calculatePlugRequirements({
    wallLength: totalInches,
    isIsolated,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Plug Layout Calculator</CardTitle>
        <CardDescription>
          Calculate receptacle placement requirements
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="feet">Wall Length (feet)</Label>
            <Input
              id="feet"
              type="number"
              placeholder="12"
              value={wallLengthFeet}
              onChange={(e) => setWallLengthFeet(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="inches">Additional (inches)</Label>
            <Input
              id="inches"
              type="number"
              placeholder="0"
              value={wallLengthInches}
              onChange={(e) => setWallLengthInches(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isolated"
            checked={isIsolated}
            onChange={(e) => setIsIsolated(e.target.checked)}
            className="w-4 h-4 rounded border-gray-300"
          />
          <Label htmlFor="isolated" className="cursor-pointer">
            Isolated wall (≥35&quot;)
          </Label>
        </div>

        {wallLengthFeet && (
          <div className="mt-6 space-y-4">
            <div className="p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold">
                {result.plugsNeeded} {result.plugsNeeded === 1 ? "Receptacle" : "Receptacles"} Required
              </div>
              {result.plugsNeeded > 1 && (
                <div className="text-sm mt-1 text-muted-foreground">
                  Maximum {result.spacing.toFixed(1)}&apos; spacing
                </div>
              )}
            </div>

            <div className="space-y-2">
              {result.notes.map((note, index) => (
                <div key={index} className="text-sm text-muted-foreground">
                  • {note}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded text-sm space-y-1">
          <p className="font-medium">CEC Requirements:</p>
          <p className="text-muted-foreground">• Maximum 6&apos; from wall corner</p>
          <p className="text-muted-foreground">• Maximum 12&apos; between receptacles</p>
          <p className="text-muted-foreground">• Isolated walls ≥35&quot; require a receptacle</p>
        </div>
      </CardContent>
    </Card>
  );
}
