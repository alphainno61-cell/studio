"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { properties, Property } from "@/lib/data";
import PropertyCard from "@/components/properties/PropertyCard";
import { getRecommendedProperties } from "@/ai/flows/recommendations";
import { Skeleton } from "@/components/ui/skeleton";

function SavedPropertiesTab() {
  const savedProperties = properties.slice(0, 2); // Mock saved properties

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {savedProperties.length > 0 ? (
        savedProperties.map(property => <PropertyCard key={property.id} property={property} />)
      ) : (
        <p className="text-muted-foreground col-span-full text-center">You haven't saved any properties yet.</p>
      )}
    </div>
  );
}

function RecommendationsTab() {
  const [recommendations, setRecommendations] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      setLoading(true);
      // Assuming a mock user ID 'user123'
      const recommended = await getRecommendedProperties('user123');
      setRecommendations(recommended);
      setLoading(false);
    }
    fetchRecommendations();
  }, []);

  if (loading) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
            <Card key={i}>
                <Skeleton className="h-56 w-full" />
                <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-2 p-6 pt-0">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </CardContent>
            </Card>
        ))}
        </div>
    );
  }

  return (
    <div>
        <Card className="mb-6 bg-accent/50 border-accent">
            <CardHeader>
                <CardTitle className="font-headline text-accent-foreground">Just For You</CardTitle>
                <CardDescription className="text-accent-foreground/80">
                    Based on your activity, we think you'll love these properties. This is powered by our AI recommendation engine.
                </CardDescription>
            </CardHeader>
        </Card>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.length > 0 ? (
            recommendations.map(property => <PropertyCard key={property.id} property={property} />)
        ) : (
            <p className="text-muted-foreground col-span-full text-center">No recommendations available at the moment.</p>
        )}
        </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">My Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your activity.</p>
      </div>
      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="recommendations">AI Recommendations</TabsTrigger>
          <TabsTrigger value="saved">Saved Properties</TabsTrigger>
        </TabsList>
        <TabsContent value="recommendations" className="mt-6">
          <RecommendationsTab />
        </TabsContent>
        <TabsContent value="saved" className="mt-6">
          <SavedPropertiesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
