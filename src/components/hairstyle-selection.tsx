"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Scissors } from "lucide-react";

export interface Hairstyle {
  id: string;
  name: string;
  description: string;
  category: "classic" | "modern" | "edgy" | "casual";
  difficulty: "easy" | "medium" | "hard";
}

const hairstyles: Hairstyle[] = [
  {
    id: "pompadour",
    name: "Pompadour",
    description: "Classic swept-back style with volume on top",
    category: "classic",
    difficulty: "medium",
  },
  {
    id: "quiff",
    name: "Quiff",
    description: "Modern textured style with height and volume",
    category: "modern",
    difficulty: "medium",
  },
  {
    id: "buzz-cut",
    name: "Buzz Cut",
    description: "Short, uniform length all around",
    category: "casual",
    difficulty: "easy",
  },
  {
    id: "fade",
    name: "Fade",
    description: "Gradual length transition from short to long",
    category: "modern",
    difficulty: "hard",
  },
  {
    id: "undercut",
    name: "Undercut",
    description: "Long on top, very short on sides and back",
    category: "edgy",
    difficulty: "medium",
  },
  {
    id: "crew-cut",
    name: "Crew Cut",
    description: "Short tapered style, longer on top than sides",
    category: "classic",
    difficulty: "easy",
  },
  {
    id: "man-bun",
    name: "Man Bun",
    description: "Long hair tied back in a bun",
    category: "modern",
    difficulty: "easy",
  },
  {
    id: "slick-back",
    name: "Slick Back",
    description: "Hair combed straight back with product",
    category: "classic",
    difficulty: "easy",
  },
];

const categoryColors = {
  classic: "bg-blue-100 text-blue-800 hover:bg-blue-200",
  modern: "bg-green-100 text-green-800 hover:bg-green-200",
  edgy: "bg-red-100 text-red-800 hover:bg-red-200",
  casual: "bg-gray-100 text-gray-800 hover:bg-gray-200",
};

const difficultyColors = {
  easy: "bg-emerald-100 text-emerald-800",
  medium: "bg-yellow-100 text-yellow-800",
  hard: "bg-red-100 text-red-800",
};

interface HairstyleSelectionProps {
  selectedHairstyle?: Hairstyle;
  onHairstyleSelect: (hairstyle: Hairstyle) => void;
}

export function HairstyleSelection({
  selectedHairstyle,
  onHairstyleSelect,
}: HairstyleSelectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredHairstyles = selectedCategory
    ? hairstyles.filter((style) => style.category === selectedCategory)
    : hairstyles;

  const categories = Array.from(
    new Set(hairstyles.map((style) => style.category))
  );

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scissors className="h-5 w-5" />
          Choose Your Hairstyle
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Category Filter */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Filter by category:</p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Hairstyle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHairstyles.map((hairstyle) => (
            <Card
              key={hairstyle.id}
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                selectedHairstyle?.id === hairstyle.id
                  ? "ring-2 ring-primary bg-primary/5"
                  : "hover:border-primary/50"
              )}
              onClick={() => onHairstyleSelect(hairstyle)}
            >
              <CardContent className="p-4 space-y-3">
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">{hairstyle.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {hairstyle.description}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant="secondary"
                    className={cn(
                      "capitalize text-xs",
                      categoryColors[hairstyle.category]
                    )}
                  >
                    {hairstyle.category}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn(
                      "capitalize text-xs",
                      difficultyColors[hairstyle.difficulty]
                    )}
                  >
                    {hairstyle.difficulty}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {selectedHairstyle && (
          <div className="bg-muted/50 rounded-lg p-4">
            <p className="text-sm font-medium mb-2">Selected Hairstyle:</p>
            <div className="flex items-center gap-2">
              <Badge variant="default">{selectedHairstyle.name}</Badge>
              <span className="text-sm text-muted-foreground">
                {selectedHairstyle.description}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
