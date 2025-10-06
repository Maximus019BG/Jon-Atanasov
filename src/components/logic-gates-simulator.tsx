"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

type GateType = "AND" | "OR" | "NOT" | "XOR" | "NAND" | "NOR"

export function LogicGatesSimulator() {
  const [selectedGate, setSelectedGate] = useState<GateType>("AND")
  const [inputA, setInputA] = useState(false)
  const [inputB, setInputB] = useState(false)

  const calculateOutput = (): boolean => {
    switch (selectedGate) {
      case "AND":
        return inputA && inputB
      case "OR":
        return inputA || inputB
      case "NOT":
        return !inputA
      case "XOR":
        return inputA !== inputB
      case "NAND":
        return !(inputA && inputB)
      case "NOR":
        return !(inputA || inputB)
      default:
        return false
    }
  }

  const gates: { type: GateType; description: string; inputs: number }[] = [
    { type: "AND", description: "Output is 1 only if both inputs are 1", inputs: 2 },
    { type: "OR", description: "Output is 1 if at least one input is 1", inputs: 2 },
    { type: "NOT", description: "Output is the opposite of the input", inputs: 1 },
    { type: "XOR", description: "Output is 1 if inputs are different", inputs: 2 },
    { type: "NAND", description: "Output is 0 only if both inputs are 1", inputs: 2 },
    { type: "NOR", description: "Output is 0 if at least one input is 1", inputs: 2 },
  ]

  const output = calculateOutput()
  const currentGate = gates.find((g) => g.type === selectedGate)

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Gate Selection */}
        <Card className="glass-card lg:col-span-1">
          <CardHeader>
            <CardTitle>Select Logic Gate</CardTitle>
            <CardDescription>Choose a gate to simulate</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {gates.map((gate) => (
              <Button
                key={gate.type}
                variant={selectedGate === gate.type ? "default" : "outline"}
                className="w-full justify-start"
                onClick={() => setSelectedGate(gate.type)}
              >
                <span className="font-mono font-bold">{gate.type}</span>
              </Button>
            ))}
          </CardContent>
        </Card>

        {/* Simulator */}
        <Card className="glass-card lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-mono text-2xl">{selectedGate} Gate</CardTitle>
              <Badge variant="outline" className="font-mono">
                {currentGate?.inputs} Input{currentGate?.inputs !== 1 ? "s" : ""}
              </Badge>
            </div>
            <CardDescription>{currentGate?.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Inputs */}
            <div className="space-y-4">
              <h3 className="font-semibold">Inputs</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-center justify-between rounded-lg border border-border/40 bg-muted/30 p-4">
                  <Label htmlFor="input-a" className="font-mono text-lg">
                    Input A
                  </Label>
                  <div className="flex items-center gap-3">
                    <Badge variant={inputA ? "default" : "secondary"} className="font-mono">
                      {inputA ? "1" : "0"}
                    </Badge>
                    <Switch id="input-a" checked={inputA} onCheckedChange={setInputA} />
                  </div>
                </div>

                {currentGate?.inputs === 2 && (
                  <div className="flex items-center justify-between rounded-lg border border-border/40 bg-muted/30 p-4">
                    <Label htmlFor="input-b" className="font-mono text-lg">
                      Input B
                    </Label>
                    <div className="flex items-center gap-3">
                      <Badge variant={inputB ? "default" : "secondary"} className="font-mono">
                        {inputB ? "1" : "0"}
                      </Badge>
                      <Switch id="input-b" checked={inputB} onCheckedChange={setInputB} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Visual Representation */}
            <div className="flex items-center justify-center py-8">
              <div className="relative flex items-center gap-8">
                {/* Input A */}
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`h-4 w-4 rounded-full transition-all ${
                      inputA ? "bg-primary shadow-lg shadow-primary/50" : "bg-muted-foreground/30"
                    }`}
                  />
                  <span className="text-xs font-mono">A</span>
                </div>

                {/* Gate Box */}
                <div className="flex h-24 w-32 items-center justify-center rounded-lg border-2 border-primary bg-primary/10 font-mono text-2xl font-bold">
                  {selectedGate}
                </div>

                {/* Input B (if needed) */}
                {currentGate?.inputs === 2 && (
                  <div className="absolute left-0 top-12 flex flex-col items-center gap-2">
                    <div
                      className={`h-4 w-4 rounded-full transition-all ${
                        inputB ? "bg-primary shadow-lg shadow-primary/50" : "bg-muted-foreground/30"
                      }`}
                    />
                    <span className="text-xs font-mono">B</span>
                  </div>
                )}

                {/* Output */}
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`h-6 w-6 rounded-full transition-all ${
                      output ? "bg-accent shadow-lg shadow-accent/50 animate-pulse" : "bg-muted-foreground/30"
                    }`}
                  />
                  <span className="text-xs font-mono">OUT</span>
                </div>
              </div>
            </div>

            {/* Output Display */}
            <div className="rounded-lg border-2 border-accent bg-accent/10 p-6 text-center">
              <p className="mb-2 text-sm font-semibold text-muted-foreground">Output</p>
              <p className="font-mono text-4xl font-bold text-accent">{output ? "1" : "0"}</p>
              <p className="mt-2 text-sm text-muted-foreground">{output ? "TRUE / HIGH" : "FALSE / LOW"}</p>
            </div>

            {/* Truth Table */}
            <div>
              <h3 className="mb-3 font-semibold">Truth Table</h3>
              <div className="overflow-hidden rounded-lg border border-border/40">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="border-r border-border/40 p-3 text-center font-mono">A</th>
                      {currentGate?.inputs === 2 && (
                        <th className="border-r border-border/40 p-3 text-center font-mono">B</th>
                      )}
                      <th className="p-3 text-center font-mono">Output</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {currentGate?.inputs === 1 ? (
                      <>
                        <tr className="border-t border-border/40">
                          <td className="border-r border-border/40 p-3 text-center">0</td>
                          <td className="p-3 text-center font-bold">{selectedGate === "NOT" ? "1" : "0"}</td>
                        </tr>
                        <tr className="border-t border-border/40">
                          <td className="border-r border-border/40 p-3 text-center">1</td>
                          <td className="p-3 text-center font-bold">{selectedGate === "NOT" ? "0" : "1"}</td>
                        </tr>
                      </>
                    ) : (
                      <>
                        {[
                          [false, false],
                          [false, true],
                          [true, false],
                          [true, true],
                        ].map(([a, b], i) => {
                          let result = false
                          switch (selectedGate) {
                            case "AND":
                              result = a && b
                              break
                            case "OR":
                              result = a || b
                              break
                            case "XOR":
                              result = a !== b
                              break
                            case "NAND":
                              result = !(a && b)
                              break
                            case "NOR":
                              result = !(a || b)
                              break
                          }
                          return (
                            <tr key={i} className="border-t border-border/40">
                              <td className="border-r border-border/40 p-3 text-center">{a ? "1" : "0"}</td>
                              <td className="border-r border-border/40 p-3 text-center">{b ? "1" : "0"}</td>
                              <td className="p-3 text-center font-bold">{result ? "1" : "0"}</td>
                            </tr>
                          )
                        })}
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
