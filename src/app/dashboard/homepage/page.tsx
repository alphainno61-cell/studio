
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Newspaper, Trash2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

// Helper to generate a simple unique ID
const generateUniqueId = () => `slide_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export default function HomepageEditorPage() {
  const firestore = useFirestore();
  const { toast } = useToast();

  const homepageDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'homepage');
  }, [firestore]);

  const { data: homepageData, isLoading } = useDoc(homepageDocRef);

  // State for all editable fields
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [projectsTitle, setProjectsTitle] = useState('');
  const [projectsDescription, setProjectsDescription] = useState('');
  const [qrTitle, setQrTitle] = useState('');
  const [qrDescription, setQrDescription] = useState('');
  const [bookingTitle, setBookingTitle] = useState('');
  const [bookingDescription, setBookingDescription] = useState('');
  const [portfolioTitle, setPortfolioTitle] = useState('');
  const [portfolioDescription, setPortfolioDescription] = useState('');
  const [consultationTitle, setConsultationTitle] = useState('');
  const [consultationDescription1, setConsultationDescription1] = useState('');
  const [consultationDescription2, setConsultationDescription2] = useState('');
  
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (homepageData) {
      // Ensure every slide has a unique, stable ID for React keys
      const slidesWithIds = (homepageData.heroSlides || []).map((slide: any) => ({
        ...slide,
        id: slide.id || generateUniqueId(),
      }));
      setHeroSlides(slidesWithIds);
      setProjectsTitle(homepageData.projectsTitle || '');
      setProjectsDescription(homepageData.projectsDescription || '');
      setQrTitle(homepageData.qrTitle || '');
      setQrDescription(homepageData.qrDescription || '');
      setBookingTitle(homepageData.bookingTitle || '');
      setBookingDescription(homepageData.bookingDescription || '');
      setPortfolioTitle(homepageData.portfolioTitle || '');
      setPortfolioDescription(homepageData.portfolioDescription || '');
      setConsultationTitle(homepageData.consultationTitle || '');
      setConsultationDescription1(homepageData.consultationDescription1 || '');
      setConsultationDescription2(homepageData.consultationDescription2 || '');
    }
  }, [homepageData]);

  const handleSlideChange = (id: string, field: string, value: string) => {
    const newSlides = heroSlides.map(slide => 
      slide.id === id ? { ...slide, [field]: value } : slide
    );
    setHeroSlides(newSlides);
  };

  const addSlide = () => {
    const newSlide = { 
      id: generateUniqueId(), 
      title: '', 
      description: '', 
      imageUrl: '', 
      videoUrl: '' 
    };
    setHeroSlides([...heroSlides, newSlide]);
  };

  const removeSlide = (id: string) => {
    const newSlides = heroSlides.filter(slide => slide.id !== id);
    setHeroSlides(newSlides);
  };


  const handleSave = async () => {
    if (!homepageDocRef) return;
    setIsSaving(true);

    try {
      await setDoc(homepageDocRef, {
        heroSlides,
        projectsTitle,
        projectsDescription,
        qrTitle,
        qrDescription,
        bookingTitle,
        bookingDescription,
        portfolioTitle,
        portfolioDescription,
        consultationTitle,
        consultationDescription1,
        consultationDescription2,
      }, { merge: true });
      toast({ title: 'Success!', description: 'Homepage content updated.' });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error saving content', description: error.message });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div className="p-8">Loading Homepage Editor...</div>;
  }

  return (
    <div className="p-8 space-y-8">
       <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-lg text-primary">
          <Newspaper className="h-8 w-8" />
        </div>
        <div>
          <h1 className="text-2xl font-bold">Homepage Content</h1>
          <p className="text-muted-foreground">Edit the content displayed on your main landing page.</p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Hero Section Carousel</CardTitle>
          <CardDescription>Manage the slides in your homepage hero section.</CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion type="multiple" className="space-y-4">
            {heroSlides.map((slide, index) => (
              <AccordionItem value={slide.id} key={slide.id} className="border rounded-md">
                <div className="flex items-center justify-between px-4">
                  <AccordionTrigger className="hover:no-underline flex-1">
                    <span>Slide {index + 1}: {slide.title || 'New Slide'}</span>
                  </AccordionTrigger>
                  <Button variant="ghost" size="icon" onClick={() => removeSlide(slide.id)} className="ml-2 shrink-0">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
                <AccordionContent className="space-y-4 pt-4 px-4">
                  <div>
                    <Label htmlFor={`slide-title-${slide.id}`}>Title</Label>
                    <Input id={`slide-title-${slide.id}`} value={slide.title} onChange={(e) => handleSlideChange(slide.id, 'title', e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor={`slide-desc-${slide.id}`}>Description</Label>
                    <Textarea id={`slide-desc-${slide.id}`} value={slide.description} onChange={(e) => handleSlideChange(slide.id, 'description', e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor={`slide-image-${slide.id}`}>Image URL</Label>
                    <Input id={`slide-image-${slide.id}`} value={slide.imageUrl} onChange={(e) => handleSlideChange(slide.id, 'imageUrl', e.target.value)} placeholder="https://..." />
                  </div>
                  <div>
                    <Label htmlFor={`slide-video-${slide.id}`}>Video URL (optional)</Label>
                    <Input id={`slide-video-${slide.id}`} value={slide.videoUrl} onChange={(e) => handleSlideChange(slide.id, 'videoUrl', e.target.value)} placeholder="https://... .mp4" />
                    <p className="text-xs text-muted-foreground mt-1">If a video URL is provided, it will be used instead of the image.</p>
                    {slide.videoUrl && (
                      <div className="mt-4 relative aspect-video w-full max-w-sm rounded-md overflow-hidden border">
                          <video
                              key={`${slide.id}-${index}`}
                              src={slide.videoUrl}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-cover"
                          />
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <Button onClick={addSlide} variant="outline" className="mt-4">Add Slide</Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
            <CardHeader>
                <CardTitle>Projects Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="projectsTitle">Title</Label>
                    <Input id="projectsTitle" value={projectsTitle} onChange={e => setProjectsTitle(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="projectsDescription">Description</Label>
                    <Textarea id="projectsDescription" value={projectsDescription} onChange={e => setProjectsDescription(e.target.value)} />
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Portfolio Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label htmlFor="portfolioTitle">Title</Label>
                    <Input id="portfolioTitle" value={portfolioTitle} onChange={e => setPortfolioTitle(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="portfolioDescription">Description</Label>
                    <Textarea id="portfolioDescription" value={portfolioDescription} onChange={e => setPortfolioDescription(e.target.value)} />
                </div>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
            <CardTitle>Booking Banner Sections</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4 p-4 border rounded-md">
                    <h3 className="font-semibold">QR Code Banner</h3>
                    <div>
                        <Label htmlFor="qrTitle">Title</Label>
                        <Input id="qrTitle" value={qrTitle} onChange={e => setQrTitle(e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="qrDescription">Description</Label>
                        <Textarea id="qrDescription" value={qrDescription} onChange={e => setQrDescription(e.target.value)} />
                    </div>
                </div>
                 <div className="space-y-4 p-4 border rounded-md">
                    <h3 className="font-semibold">Text Banner</h3>
                    <div>
                        <Label htmlFor="bookingTitle">Title</Label>
                        <Input id="bookingTitle" value={bookingTitle} onChange={e => setBookingTitle(e.target.value)} />
                    </div>
                    <div>
                        <Label htmlFor="bookingDescription">Description</Label>
                        <Textarea id="bookingDescription" value={bookingDescription} onChange={e => setBookingDescription(e.target.value)} />
                    </div>
                </div>
            </div>
             <div className="space-y-4 p-4 border rounded-md">
                <h3 className="font-semibold">Consultation Banner</h3>
                <div>
                    <Label htmlFor="consultationTitle">Title</Label>
                    <Input id="consultationTitle" value={consultationTitle} onChange={e => setConsultationTitle(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="consultationDescription1">Description Paragraph 1</Label>
                    <Textarea id="consultationDescription1" value={consultationDescription1} onChange={e => setConsultationDescription1(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="consultationDescription2">Description Paragraph 2</Label>
                    <Textarea id="consultationDescription2" value={consultationDescription2} onChange={e => setConsultationDescription2(e.target.value)} />
                </div>
            </div>
        </CardContent>
      </Card>


      <div className="mt-8 flex justify-end">
        <Button onClick={handleSave} disabled={isSaving} size="lg">
          {isSaving ? 'Saving...' : 'Save Homepage Changes'}
        </Button>
      </div>
    </div>
  );
}
