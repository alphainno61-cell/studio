
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function ContentPage() {
  const firestore = useFirestore();
  const { toast } = useToast();

  // TopBar Section State & Refs
  const topBarDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'topbar');
  }, [firestore]);
  const { data: topBarData, isLoading: isLoadingTopBar } = useDoc(topBarDocRef);
  const [officeTime, setOfficeTime] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [twitterUrl, setTwitterUrl] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');

  // Hero Section State & Refs
  const heroDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'hero');
  }, [firestore]);
  const { data: heroData, isLoading: isLoadingHero } = useDoc(heroDocRef);
  const [heroTitle, setHeroTitle] = useState('');
  const [heroDescription, setHeroDescription] = useState('');

  // Filters Section State & Refs
  const filtersDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'filters');
  }, [firestore]);
  const { data: filtersData, isLoading: isLoadingFilters } = useDoc(filtersDocRef);
  const [locationLabel, setLocationLabel] = useState('');
  const [locationPlaceholder, setLocationPlaceholder] = useState('');
  const [propertyTypeLabel, setPropertyTypeLabel] = useState('');
  const [propertyTypePlaceholder, setPropertyTypePlaceholder] = useState('');


  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (heroData) {
      setHeroTitle(heroData.title || '');
      setHeroDescription(heroData.description || '');
    }
  }, [heroData]);

  useEffect(() => {
    if (topBarData) {
      setOfficeTime(topBarData.officeTime || '');
      setPhone(topBarData.phone || '');
      setEmail(topBarData.email || '');
      setFacebookUrl(topBarData.facebookUrl || '');
      setTwitterUrl(topBarData.twitterUrl || '');
      setInstagramUrl(topBarData.instagramUrl || '');
      setLinkedinUrl(topBarData.linkedinUrl || '');
    }
  }, [topBarData]);

  useEffect(() => {
    if (filtersData) {
        setLocationLabel(filtersData.locationLabel || '');
        setLocationPlaceholder(filtersData.locationPlaceholder || '');
        setPropertyTypeLabel(filtersData.propertyTypeLabel || '');
        setPropertyTypePlaceholder(filtersData.propertyTypePlaceholder || '');
    }
  }, [filtersData]);

  const handleSave = async () => {
    if (!firestore) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firestore is not available.',
      });
      return;
    }
    setIsSaving(true);
    try {
      if (heroDocRef) {
        await setDoc(heroDocRef, { title: heroTitle, description: heroDescription }, { merge: true });
      }
      if (topBarDocRef) {
        await setDoc(topBarDocRef, { 
          officeTime, 
          phone, 
          email,
          facebookUrl,
          twitterUrl,
          instagramUrl,
          linkedinUrl 
        }, { merge: true });
      }
      if (filtersDocRef) {
        await setDoc(filtersDocRef, { 
            locationLabel, 
            locationPlaceholder, 
            propertyTypeLabel, 
            propertyTypePlaceholder 
        }, { merge: true });
      }
      toast({
        title: 'Success!',
        description: 'Content has been updated.',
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

  const isLoading = isLoadingHero || isLoadingTopBar || isLoadingFilters;

  if (isLoading) {
    return <div className="p-8">Loading content editor...</div>;
  }
  
  return (
    <div className="p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Top Bar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="officeTime">Office Time</Label>
                <Input
                  id="officeTime"
                  value={officeTime}
                  onChange={(e) => setOfficeTime(e.target.value)}
                  placeholder="e.g., 10:00 AM - 6:00 PM"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., +8801716955035"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g., infospaceing@gmail.com"
                />
              </div>

              <div className="space-y-2 pt-4">
                  <Label>Social Media Links</Label>
                  <div className="flex items-center gap-2">
                      <Facebook className="h-5 w-5 text-muted-foreground" />
                      <Input
                          id="facebookUrl"
                          value={facebookUrl}
                          onChange={(e) => setFacebookUrl(e.target.value)}
                          placeholder="Facebook URL"
                      />
                  </div>
                  <div className="flex items-center gap-2">
                      <Twitter className="h-5 w-5 text-muted-foreground" />
                      <Input
                          id="twitterUrl"
                          value={twitterUrl}
                          onChange={(e) => setTwitterUrl(e.target.value)}
                          placeholder="Twitter URL"
                      />
                  </div>
                  <div className="flex items-center gap-2">
                      <Instagram className="h-5 w-5 text-muted-foreground" />
                      <Input
                          id="instagramUrl"
                          value={instagramUrl}
                          onChange={(e) => setInstagramUrl(e.target.value)}
                          placeholder="Instagram URL"
                      />
                  </div>
                  <div className="flex items-center gap-2">
                      <Linkedin className="h-5 w-5 text-muted-foreground" />
                      <Input
                          id="linkedinUrl"
                          value={linkedinUrl}
                          onChange={(e) => setLinkedinUrl(e.target.value)}
                          placeholder="LinkedIn URL"
                      />
                  </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Hero Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                    <Label htmlFor="heroTitle">Title</Label>
                    <Input
                        id="heroTitle"
                        value={heroTitle}
                        onChange={(e) => setHeroTitle(e.target.value)}
                        placeholder="e.g., Find Your Dream Space"
                    />
                    </div>
                    <div>
                    <Label htmlFor="heroDescription">Description</Label>
                    <Textarea
                        id="heroDescription"
                        value={heroDescription}
                        onChange={(e) => setHeroDescription(e.target.value)}
                        placeholder="e.g., The perfect property is just a click away."
                    />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Filters Section</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="locationLabel">Location Label</Label>
                        <Input
                            id="locationLabel"
                            value={locationLabel}
                            onChange={(e) => setLocationLabel(e.target.value)}
                            placeholder="e.g., Location"
                        />
                    </div>
                    <div>
                        <Label htmlFor="locationPlaceholder">Location Placeholder</Label>
                        <Input
                            id="locationPlaceholder"
                            value={locationPlaceholder}
                            onChange={(e) => setLocationPlaceholder(e.target.value)}
                            placeholder="e.g., Gulshan, Dhaka"
                        />
                    </div>
                    <div>
                        <Label htmlFor="propertyTypeLabel">Property Type Label</Label>
                        <Input
                            id="propertyTypeLabel"
                            value={propertyTypeLabel}
                            onChange={(e) => setPropertyTypeLabel(e.target.value)}
                            placeholder="e.g., Property Type"
                        />
                    </div>
                    <div>
                        <Label htmlFor="propertyTypePlaceholder">Property Type Placeholder</Label>
                        <Input
                            id="propertyTypePlaceholder"
                            value={propertyTypePlaceholder}
                            onChange={(e) => setPropertyTypePlaceholder(e.target.value)}
                            placeholder="e.g., Any Type"
                        />
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>

      <div className="mt-8">
        <Button onClick={handleSave} disabled={isSaving} size="lg">
          {isSaving ? 'Saving...' : 'Save All Changes'}
        </Button>
      </div>
    </div>
  );
}
