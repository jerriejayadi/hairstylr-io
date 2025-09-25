"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Download, Share2, RefreshCw, Sparkles, Clock } from "lucide-react";
import Image from "next/image";

interface GenerationResult {
  id: string;
  originalImage: string;
  generatedImage: string;
  hairstyleName: string;
  generatedAt: Date;
  processingTime: number;
  status: "generating" | "completed" | "error";
}

interface ResultDisplayProps {
  isGenerating: boolean;
  progress: number;
  result?: GenerationResult;
  onDownload?: () => void;
  onShare?: () => void;
  onRegenerate?: () => void;
}

export function ResultDisplay({
  isGenerating,
  progress,
  result,
  onDownload,
  onShare,
  onRegenerate,
}: ResultDisplayProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!result || !onDownload) return;

    setIsDownloading(true);
    try {
      await onDownload();
    } finally {
      setIsDownloading(false);
    }
  };

  if (isGenerating) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 animate-pulse text-primary" />
            Generating Your New Look
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing your image...</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="bg-muted/50 rounded-lg p-6 text-center">
            <div className="animate-pulse space-y-4">
              <div className="bg-muted-foreground/20 h-64 rounded-lg" />
              <div className="space-y-2">
                <div className="bg-muted-foreground/20 h-4 rounded w-3/4 mx-auto" />
                <div className="bg-muted-foreground/20 h-3 rounded w-1/2 mx-auto" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span className="text-sm">This usually takes 15-30 seconds</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Your New Look
          </div>
          <Badge
            variant={result.status === "completed" ? "default" : "destructive"}
            className="capitalize"
          >
            {result.status}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {result.status === "completed" && (
          <>
            {/* Before/After Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-center">Original</h3>
                <div className="aspect-square relative rounded-lg overflow-hidden">
                  <Image
                    src={result.originalImage}
                    alt="Original photo"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-center">
                  With {result.hairstyleName}
                </h3>
                <div className="aspect-square relative rounded-lg overflow-hidden ring-2 ring-primary">
                  <Image
                    src={result.generatedImage}
                    alt="Generated result"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleDownload}
                disabled={isDownloading}
                className="flex-1"
              >
                <Download className="mr-2 h-4 w-4" />
                {isDownloading ? "Downloading..." : "Download Result"}
              </Button>

              <Button variant="outline" onClick={onShare} className="flex-1">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>

              <Button variant="outline" onClick={onRegenerate}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
            </div>

            {/* Generation Info */}
            <div className="bg-muted/50 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Generated:</span>
                  <p className="font-medium">
                    {result.generatedAt.toLocaleDateString()} at{" "}
                    {result.generatedAt.toLocaleTimeString()}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">
                    Processing Time:
                  </span>
                  <p className="font-medium">{result.processingTime}s</p>
                </div>
              </div>
            </div>
          </>
        )}

        {result.status === "error" && (
          <div className="text-center space-y-4 py-8">
            <div className="text-destructive">
              <p className="font-semibold">Generation Failed</p>
              <p className="text-sm text-muted-foreground">
                Something went wrong while processing your image. Please try
                again.
              </p>
            </div>
            <Button onClick={onRegenerate} variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
