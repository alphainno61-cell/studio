'use client';

import { useState, useEffect, useMemo, ChangeEvent } from 'react';
import { useFirestore, useDoc } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload } from 'lucide-react';
import Image from 'next/image';

function PortfolioHeroPreview({ title, description, imageUrl }: { title: string, description: string, imageUrl: string }) {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Live Preview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <section className="relative h-[40vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: `url('${imageUrl}')` }}>
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 container mx-auto px-4 text-white">
              <h1 className="font-headline text-3xl md:text-5xl font-bold">{title}</h1>
              <p className="mt-4 text-md md:text-lg max-w-3xl mx-auto">{description}</p>
            </div>
          </section>
        </div>
      </CardContent>
    </Card>
  );
}


export default function PortfolioContentPage() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const portfolioDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'portfolio');
  }, [firestore]);

  const { data: portfolioData, isLoading } = useDoc(portfolioDocRef);

  const [heroTitle, setHeroTitle] = useState('');
  const [heroDescription, setHeroDescription] = useState('');
  const [heroImageUrl, setHeroImageUrl] = useState('');
  const [heroImageFile, setHeroImageFile] = useState<File | null>(null);
  const [heroImagePreview, setHeroImagePreview] = useState<string>('');

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (portfolioData) {
      setHeroTitle(portfolioData.heroTitle || '');
      setHeroDescription(portfolioData.heroDescription || '');
      setHeroImageUrl(portfolioData.heroImageUrl || '');
      setHeroImagePreview(portfolioData.heroImageUrl || '');
    }
  }, [portfolioData]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setHeroImageFile(file);
      setHeroImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!firestore || !portfolioDocRef) {
      toast({ variant: 'destructive', title: 'Error', description: 'Firestore is not available.' });
      return;
    }
    setIsSaving(true);
    
    let newImageUrl = heroImageUrl;

    if (heroImageFile) {
      const storage = getStorage();
      const imageStorageRef = ref(storage, `portfolio/${Date.now()}_${heroImageFile.name}`);
      try {
        const snapshot = await uploadBytes(imageStorageRef, heroImageFile);
        newImageUrl = await getDownloadURL(snapshot.ref);
      } catch (error: any) {
        toast({ variant: "destructive", title: "Image Upload Failed", description: error.message });
        setIsSaving(false);
        return;
      }
    }

    try {
      const dataToSave = {
        heroTitle,
        heroDescription,
        heroImageUrl: newImageUrl
      };
      await setDoc(portfolioDocRef, dataToSave, { merge: true });

      toast({ title: 'Success!', description: 'Portfolio content has been updated.' });
      setHeroImageFile(null);
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Uh oh! Something went wrong.', description: error.message });
    } finally {
      setIsSaving(false);
    }
  };
  
  if (isLoading) {
    return <div className="p-8">Loading content editor...</div>;
  }

  return (
    <div className="p-8 space-y-8">
      <PortfolioHeroPreview 
        title={heroTitle}
        description={heroDescription}
        imageUrl={heroImagePreview || 'https://picsum.photos/seed/portfolio-hero/1920/1080'}
      />
      
      <Card>
        <CardHeader>
          <CardTitle>Portfolio Page Hero Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <Label htmlFor="heroTitle">Hero Title</Label>
            <Input id="heroTitle" value={heroTitle} onChange={(e) => setHeroTitle(e.target.value)} placeholder="e.g., Our Portfolio" />
          </div>
          <div>
            <Label htmlFor="heroDescription">Hero Description</Label>
            <Textarea id="heroDescription" value={heroDescription} onChange={(e) => setHeroDescription(e.target.value)} placeholder="e.g., Explore our completed projects..." />
          </div>
          <div>
            <Label>Hero Background Image</Label>
            <div className="flex items-center gap-4 mt-2">
                {heroImagePreview && (
                    <div className="relative w-48 h-24 rounded-md border p-1 bg-muted">
                        <Image src={heroImagePreview} alt="Hero Preview" layout="fill" objectFit="cover" />
                    </div>
                )}
                <Button asChild variant="outline">
                    <label htmlFor="heroImageUpload" className="cursor-pointer">
                        <Upload className="mr-2 h-4 w-4" />
                        {heroImageFile ? "Change Image" : "Upload Image"}
                    </label>
                </Button>
                <Input id="heroImageUpload" type="file" className="hidden" onChange={handleImageChange} accept="image/png, image/jpeg, image/webp" />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Upload a background image for the hero section.</p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8">
        <Button onClick={handleSave} disabled={isSaving} size="lg">
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>
    </div>
  );
}