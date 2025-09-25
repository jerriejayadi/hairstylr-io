"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ImageUpload } from "@/components/image-upload";
import {
  HairstyleSelection,
  type Hairstyle,
} from "@/components/hairstyle-selection";
import { ResultDisplay } from "@/components/result-display";
import { Sparkles, Scissors } from "lucide-react";

interface GenerationResult {
  id: string;
  originalImage: string;
  generatedImage: string;
  hairstyleName: string;
  generatedAt: Date;
  processingTime: number;
  status: "generating" | "completed" | "error";
}

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string>();
  const [selectedFile, setSelectedFile] = useState<File>();
  const [selectedHairstyle, setSelectedHairstyle] = useState<Hairstyle>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<GenerationResult | null>(null);

  const handleImageSelect = (file: File, preview: string) => {
    setSelectedFile(file);
    setSelectedImage(preview);
    setResult(null); // Clear previous results
  };

  const handleImageClear = () => {
    setSelectedFile(undefined);
    setSelectedImage(undefined);
    setResult(null);
  };

  const handleHairstyleSelect = (hairstyle: Hairstyle) => {
    setSelectedHairstyle(hairstyle);
  };

  const handleGenerate = async () => {
    if (!selectedFile || !selectedHairstyle) return;

    setIsGenerating(true);
    setProgress(0);
    setResult(null);

    // Simulate AI processing with progress updates
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(progressInterval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 500);

    // Simulate API call delay (replace this with actual AI service call)
    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);

      // Mock result (replace with actual API response)
      setResult({
        id: Date.now().toString(),
        originalImage: selectedImage!,
        generatedImage: selectedImage!, // In real app, this would be the AI-generated image
        hairstyleName: selectedHairstyle.name,
        generatedAt: new Date(),
        processingTime: Math.floor(Math.random() * 20) + 10,
        status: "completed",
      });

      setIsGenerating(false);
    }, 3000);
  };

  const handleDownload = async () => {
    // Implement download functionality
    console.log("Downloading result...");
  };

  const handleShare = () => {
    // Implement share functionality
    console.log("Sharing result...");
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  const canGenerate = selectedFile && selectedHairstyle && !isGenerating;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-primary/10 rounded-full">
              <Scissors className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              HairStylr.io
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Try on different hairstyles with AI. Upload your selfie, choose a
            style, and see how you&apos;d look!
          </p>
        </div>

        <div className="space-y-8">
          {/* Step 1: Upload Image */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                1
              </div>
              <h2 className="text-xl font-semibold">Upload Your Selfie</h2>
            </div>
            <ImageUpload
              onImageSelect={handleImageSelect}
              selectedImage={selectedImage}
              onClear={handleImageClear}
            />
          </section>

          <Separator />

          {/* Step 2: Select Hairstyle */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                2
              </div>
              <h2 className="text-xl font-semibold">Choose Your Hairstyle</h2>
            </div>
            <HairstyleSelection
              selectedHairstyle={selectedHairstyle}
              onHairstyleSelect={handleHairstyleSelect}
            />
          </section>

          <Separator />

          {/* Step 3: Generate */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
                3
              </div>
              <h2 className="text-xl font-semibold">Generate Your New Look</h2>
            </div>

            {!isGenerating && !result && (
              <div className="text-center py-8">
                <Button
                  onClick={handleGenerate}
                  disabled={!canGenerate}
                  size="lg"
                  className="text-lg px-8 py-6"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate My New Look
                </Button>
                {!canGenerate && (
                  <p className="text-sm text-muted-foreground mt-3">
                    Please upload a selfie and select a hairstyle to continue
                  </p>
                )}
              </div>
            )}

            <ResultDisplay
              isGenerating={isGenerating}
              progress={progress}
              result={result || undefined}
              onDownload={handleDownload}
              onShare={handleShare}
              onRegenerate={handleRegenerate}
            />
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted-foreground">
          <p>
            © 2025 HairStylr.io - AI-powered hairstyle visualization - By Jerrie
            Jayadi
          </p>
        </footer>
      </div>
    </div>
  );
}
