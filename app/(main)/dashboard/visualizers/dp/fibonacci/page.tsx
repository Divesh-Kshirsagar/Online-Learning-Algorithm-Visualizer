"use client";

// TODO: Refactor to use VisualizerPageLayout with custom DPConfigPanel
// This page has specialized UI features:
// - Custom playback controls (different from standard)
// - Information tabs (About, Complexity, Key Insights)
// - 1D DP table with equation display
// - Custom progress bar
// Consider creating:
// - DPConfigPanel for input configuration
// - DPInfoTabs component for algorithm information
// - FibonacciMetadata in lib/algorithms/metadata/dp.ts

import { useState, useCallback, useMemo } from "react";
import { DPTableVisualizer } from "@/components/visualizers/DPTableVisualizer";
import { fibonacciDPGenerator, fibonacciInfo } from "@/lib/algorithms/dp-fibonacci";
import { useVisualizerPlayback } from "@/hooks/use-visualizer-playback";
import { DPStep } from "@/types/dp";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  SkipBack, 
  SkipForward, 
  Info,
  Code2,
  BookOpen,
  Lightbulb
} from "lucide-react";

export default function FibonacciPage() {
  const [n, setN] = useState<number>(10);
  const [inputValue, setInputValue] = useState<string>("10");
  const [error, setError] = useState<string>("");

  // Generate algorithm steps
  const generatorFn = useCallback(() => {
    return fibonacciDPGenerator(n);
  }, [n]);

  const {
    currentStep,
    currentStepIndex,
    totalSteps,
    playbackState,
    speed,
    play,
    pause,
    reset,
    stepForward,
    stepBackward,
    setSpeed,
  } = useVisualizerPlayback<DPStep>({ generatorFn });

  // Handle input change
  const handleInputChange = (value: string) => {
    setInputValue(value);
    const num = parseInt(value);
    
    if (value === "") {
      setError("");
      return;
    }
    
    if (isNaN(num)) {
      setError("Please enter a valid number");
      return;
    }
    
    if (num < 0) {
      setError("N must be non-negative");
      return;
    }
    
    if (num > 30) {
      setError("N must be ≤ 30 (to prevent overflow)");
      return;
    }
    
    setError("");
    setN(num);
  };

  // Handle regenerate
  const handleRegenerate = () => {
    reset();
    setError("");
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            {fibonacciInfo.name}
            <Badge variant="outline" className="ml-2">
              {fibonacciInfo.difficulty}
            </Badge>
          </h1>
          <p className="text-muted-foreground mt-2">
            Classic DP problem demonstrating overlapping subproblems and optimal substructure
          </p>
        </div>
      </div>

      {/* Input Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code2 className="w-5 h-5" />
            Configuration
          </CardTitle>
          <CardDescription>
            Set the target Fibonacci number to visualize
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-end gap-4">
            <div className="flex-1 max-w-xs space-y-2">
              <Label htmlFor="n-input">Target Number (n)</Label>
              <Input
                id="n-input"
                type="number"
                min="0"
                max="30"
                value={inputValue}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="Enter n (0-30)"
              />
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}
            </div>
            
            <Button 
              onClick={handleRegenerate}
              disabled={!!error || inputValue === ""}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Regenerate
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Info className="w-4 h-4" />
            <span>
              The Fibonacci sequence: F(n) = F(n-1) + F(n-2), with F(0) = 0, F(1) = 1
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Visualization</CardTitle>
          <CardDescription>
            {currentStep?.message || "Click Regenerate to start"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Visualizer */}
          <div className="flex justify-center bg-slate-950 rounded-lg p-6">
            <DPTableVisualizer
              step={currentStep}
              stepIndex={currentStepIndex}
              width={1000}
              height={500}
              showEquation={true}
              showCallStack={false}
              is1D={true}
            />
          </div>

          {/* Playback Controls */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={reset}
                disabled={totalSteps === 0}
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={stepBackward}
                disabled={currentStepIndex === 0 || totalSteps === 0}
              >
                <SkipBack className="w-4 h-4" />
              </Button>

              <Button
                size="icon"
                onClick={playbackState === "playing" ? pause : play}
                disabled={totalSteps === 0}
                className="w-16"
              >
                {playbackState === "playing" ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </Button>

              <Button
                variant="outline"
                size="icon"
                onClick={stepForward}
                disabled={
                  currentStepIndex === totalSteps - 1 || totalSteps === 0
                }
              >
                <SkipForward className="w-4 h-4" />
              </Button>
            </div>

            {/* Progress & Speed */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Step {currentStepIndex + 1} of {totalSteps}
              </span>
              
              <div className="flex items-center gap-2">
                <Label htmlFor="speed">Speed:</Label>
                <select
                  id="speed"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="border rounded px-2 py-1 bg-background"
                >
                  <option value={0.5}>0.5x</option>
                  <option value={1}>1x</option>
                  <option value={2}>2x</option>
                  <option value={4}>4x</option>
                </select>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{
                  width: totalSteps > 0
                    ? `${((currentStepIndex + 1) / totalSteps) * 100}%`
                    : "0%",
                }}
              />
            </div>
          </div>

          {/* Current Step Info */}
          {currentStep && (
            <Alert>
              <Code2 className="w-4 h-4" />
              <AlertDescription>
                <div className="space-y-1">
                  <div className="font-mono text-sm">
                    {currentStep.code}
                  </div>
                  {currentStep.equation && (
                    <div className="text-sm text-muted-foreground">
                      {currentStep.equation}
                    </div>
                  )}
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Information Tabs */}
      <Tabs defaultValue="about" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="about">
            <BookOpen className="w-4 h-4 mr-2" />
            About
          </TabsTrigger>
          <TabsTrigger value="complexity">
            <Info className="w-4 h-4 mr-2" />
            Complexity
          </TabsTrigger>
          <TabsTrigger value="insights">
            <Lightbulb className="w-4 h-4 mr-2" />
            Key Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>About Fibonacci Sequence</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {fibonacciInfo.description}
              </p>

              <div>
                <h4 className="font-semibold mb-2">Use Cases</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {fibonacciInfo.useCases.map((useCase, index) => (
                    <li key={index}>{useCase}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Related Problems</h4>
                <div className="flex flex-wrap gap-2">
                  {fibonacciInfo.relatedProblems.map((problem, index) => (
                    <Badge key={index} variant="secondary">
                      {problem}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="complexity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Time & Space Complexity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-semibold">Time Complexity</h4>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="font-mono">
                      {fibonacciInfo.timeComplexity}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      Linear time - single pass through n values
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold">Space Complexity</h4>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono">
                        {fibonacciInfo.spaceComplexity}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        Tabulation (DP array)
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono">
                        {fibonacciInfo.spaceOptimized}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        Optimized (two variables)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">DP Equation</h4>
                <div className="bg-slate-900 p-4 rounded-lg font-mono text-sm">
                  {fibonacciInfo.equation}
                  <br />
                  <span className="text-muted-foreground">
                    Base cases: {fibonacciInfo.baseCase}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold">Comparison</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2">Approach</th>
                        <th className="text-left p-2">Time</th>
                        <th className="text-left p-2">Space</th>
                        <th className="text-left p-2">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr className="border-b">
                        <td className="p-2">Naive Recursion</td>
                        <td className="p-2">O(2ⁿ)</td>
                        <td className="p-2">O(n)</td>
                        <td className="p-2">Very slow, repeated calculations</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-2">Memoization</td>
                        <td className="p-2">O(n)</td>
                        <td className="p-2">O(n)</td>
                        <td className="p-2">Top-down, cache results</td>
                      </tr>
                      <tr className="border-b">
                        <td className="p-2">Tabulation</td>
                        <td className="p-2">O(n)</td>
                        <td className="p-2">O(n)</td>
                        <td className="p-2">Bottom-up, this visualizer</td>
                      </tr>
                      <tr>
                        <td className="p-2">Optimized</td>
                        <td className="p-2">O(n)</td>
                        <td className="p-2">O(1)</td>
                        <td className="p-2">Only store last 2 values</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Key Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-blue-500" />
                    Overlapping Subproblems
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    F(5) requires F(4) and F(3). F(4) also requires F(3). 
                    Without DP, F(3) would be calculated twice. Dynamic programming 
                    stores the result of F(3) to avoid redundant computation.
                  </p>
                </div>

                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-emerald-500" />
                    Optimal Substructure
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    The optimal solution to F(n) contains the optimal solutions 
                    to F(n-1) and F(n-2). This property allows us to build the 
                    solution from smaller subproblems.
                  </p>
                </div>

                <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    Space Optimization
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Since we only need the previous two values, we can optimize 
                    space from O(n) to O(1) by using just two variables instead 
                    of an entire array. This is common in 1D DP problems.
                  </p>
                </div>

                <div className="p-4 bg-violet-500/10 border border-violet-500/20 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-violet-500" />
                    Bottom-Up vs Top-Down
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    This visualizer uses bottom-up (tabulation), starting from 
                    F(0) and F(1), then building up to F(n). Top-down (memoization) 
                    would start from F(n) and recursively solve subproblems, 
                    caching results.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
