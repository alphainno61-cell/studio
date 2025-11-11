'use client';

import { useState, useEffect, useMemo } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { setDoc } from 'firebase/firestore';

export default function ContentPage() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const heroDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'hero');
  }, [firestore]);

  const { data: heroData, isLoading } = useDoc(heroDocRef);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (heroData) {
      setTitle(heroData.title || '');
      setDescription(heroData.description || '');
    }
  }, [heroData]);

  const handleSave = async () => {
    if (!firestore || !heroDocRef) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firestore is not available.',
      });
      return;
    }
    setIsSaving(true);
    try {
      await setDoc(heroDocRef, { title, description }, { merge: true });
      toast({
        title: 'Success!',
        description: 'Hero section has been updated.',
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

  if (isLoading) {
    return <div className="p-8">Loading content editor...</div>;
  }
  
  return (
    <div className="flex h-full">
      <div className="w-1/3 p-8 border-r overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-bold mb-4">Hero Section</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="heroTitle">Title</Label>
                <Input
                  id="heroTitle"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter hero title"
                />
              </div>
              <div>
                <Label htmlFor="heroDescription">Description</Label>
                <Textarea
                  id="heroDescription"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter hero description"
                />
              </div>
            </div>
          </div>

          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
      <div className="w-2/3">
        <iframe src="/" className="w-full h-full border-0" title="Homepage Preview" />
      </div>
    </div>
  );
}
