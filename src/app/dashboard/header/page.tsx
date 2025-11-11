
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function HeaderPage() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const headerDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'header');
  }, [firestore]);

  const { data: headerData, isLoading: isLoadingHeader } = useDoc(headerDocRef);

  const [bookNowText, setBookNowText] = useState('');
  const [bookNowLink, setBookNowLink] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (headerData) {
      setBookNowText(headerData.bookNowText || '');
      setBookNowLink(headerData.bookNowLink || '');
    }
  }, [headerData]);

  const handleSave = async () => {
    if (!headerDocRef) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firestore is not available.',
      });
      return;
    }
    setIsSaving(true);
    try {
      await setDoc(headerDocRef, { 
        bookNowText,
        bookNowLink
      }, { merge: true });
      toast({
        title: 'Success!',
        description: 'Header content has been updated.',
      });
    } catch (error: any) {
      console.error('Error updating document:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: error.message || 'Could not save changes.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoadingHeader) {
    return <div className="p-8">Loading header editor...</div>;
  }
  
  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Book Now Button</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="bookNowText">Button Text</Label>
              <Input
                id="bookNowText"
                value={bookNowText}
                onChange={(e) => setBookNowText(e.target.value)}
                placeholder="e.g., Book Now"
              />
            </div>
            <div>
              <Label htmlFor="bookNowLink">Button Link</Label>
              <Input
                id="bookNowLink"
                value={bookNowLink}
                onChange={(e) => setBookNowLink(e.target.value)}
                placeholder="e.g., /booking"
              />
            </div>
          </CardContent>
        </Card>
      </div>

       <div className="md:col-span-2">
        {/* Placeholder for Menu Items Management */}
        <Card>
           <CardHeader>
            <CardTitle>Menu Items</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Menu management coming soon.</p>
          </CardContent>
        </Card>
      </div>
      
      <div className="md:col-span-3 mt-8">
        <Button onClick={handleSave} disabled={isSaving} size="lg">
          {isSaving ? 'Saving...' : 'Save Header Changes'}
        </Button>
      </div>
    </div>
  );
}

