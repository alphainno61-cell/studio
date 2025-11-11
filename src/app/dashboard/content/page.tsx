
'use client';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function ContentPage() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Content Management</h1>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Section
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Homepage</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Manage the content for the main landing page.</p>
          </CardContent>
          <CardFooter>
             <Button variant="outline" size="sm">Edit</Button>
          </CardFooter>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>About Us</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Manage the content for the about us page.</p>
          </CardContent>
          <CardFooter>
             <Button variant="outline" size="sm">Edit</Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Manage the content for the contact page.</p>
          </CardContent>
          <CardFooter>
             <Button variant="outline" size="sm">Edit</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
