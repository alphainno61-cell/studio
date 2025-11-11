
'use client';

import { useState, useEffect, useMemo, ChangeEvent } from 'react';
import { useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Facebook, Instagram, Linkedin, Twitter, Upload } from 'lucide-react';
import Image from 'next/image';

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

  // Header Section State & Refs
  const headerDocRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'header');
  }, [firestore]);
  const { data: headerData, isLoading: isLoadingHeader } = useDoc(headerDocRef);
  const [logoUrl, setLogoUrl] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>('');
  const [bookNowText, setBookNowText] = useState('');
  const [bookNowLink, setBookNowLink] = useState('');
  const [menuHome, setMenuHome] = useState('');
  const [menuAbout, setMenuAbout] = useState('');
  const [menuProjects, setMenuProjects] = useState('');
  const [menuPortfolio, setMenuPortfolio] = useState('');
  const [menuArticles, setMenuArticles] = useState('');
  const [menuContact, setMenuContact] = useState('');

  const [isSaving, setIsSaving] = useState(false);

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
    if (headerData) {
      setLogoUrl(headerData.logoUrl || '');
      setLogoPreview(headerData.logoUrl || '');
      setBookNowText(headerData.bookNowText || '');
      setBookNowLink(headerData.bookNowLink || '');
      setMenuHome(headerData.menuHome || 'Home');
      setMenuAbout(headerData.menuAbout || 'About Us');
      setMenuProjects(headerData.menuProjects || 'Projects');
      setMenuPortfolio(headerData.menuPortfolio || 'Portfolio');
      setMenuArticles(headerData.menuArticles || 'Articles');
      setMenuContact(headerData.menuContact || 'Contact Us');
    }
  }, [headerData]);

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setLogoFile(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };
  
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
    
    let newLogoUrl = logoUrl;

    if (logoFile) {
      const storage = getStorage();
      const logoStorageRef = ref(storage, `logos/${Date.now()}_${logoFile.name}`);
      try {
        const snapshot = await uploadBytes(logoStorageRef, logoFile);
        newLogoUrl = await getDownloadURL(snapshot.ref);
      } catch (error: any) {
        console.error("Error uploading logo:", error);
        toast({
          variant: "destructive",
          title: "Logo Upload Failed",
          description: error.message || "Could not upload the new logo.",
        });
        setIsSaving(false);
        return;
      }
    }


    try {
      const savePromises = [];
      if (topBarDocRef) {
        savePromises.push(setDoc(topBarDocRef, { 
          officeTime, 
          phone, 
          email,
          facebookUrl,
          twitterUrl,
          instagramUrl,
          linkedinUrl 
        }, { merge: true }));
      }
      if (headerDocRef) {
        savePromises.push(setDoc(headerDocRef, { 
          logoUrl: newLogoUrl,
          bookNowText,
          bookNowLink,
          menuHome,
          menuAbout,
          menuProjects,
          menuPortfolio,
          menuArticles,
          menuContact,
        }, { merge: true }));
      }
      await Promise.all(savePromises);
      toast({
        title: 'Success!',
        description: 'Content has been updated.',
      });
      setLogoFile(null); // Reset file input after successful save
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

  const isLoading = isLoadingTopBar || isLoadingHeader;

  if (isLoading) {
    return <div className="p-8">Loading content editor...</div>;
  }
  
  return (
    <div className="p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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

            <Card>
            <CardHeader>
                <CardTitle>Header</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <Label>Logo Image</Label>
                    <div className="flex items-center gap-4 mt-2">
                        {logoPreview && (
                            <div className="relative w-24 h-16 rounded-md border p-1 bg-muted">
                                <Image src={logoPreview} alt="Logo Preview" layout="fill" objectFit="contain" />
                            </div>
                        )}
                        <Button asChild variant="outline">
                            <label htmlFor="logoUpload" className="cursor-pointer">
                                <Upload className="mr-2 h-4 w-4" />
                                {logoFile ? "Change Logo" : "Upload Logo"}
                            </label>
                        </Button>
                        <Input id="logoUpload" type="file" className="hidden" onChange={handleLogoChange} accept="image/png, image/jpeg, image/svg+xml" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Upload your company logo. PNG, JPG, or SVG recommended.</p>
                </div>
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

      <Card>
        <CardHeader>
            <CardTitle>Navigation Menu</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                    <Label htmlFor="menuHome">Home</Label>
                    <Input id="menuHome" value={menuHome} onChange={(e) => setMenuHome(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="menuAbout">About Us</Label>
                    <Input id="menuAbout" value={menuAbout} onChange={(e) => setMenuAbout(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="menuProjects">Projects</Label>
                    <Input id="menuProjects" value={menuProjects} onChange={(e) => setMenuProjects(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="menuPortfolio">Portfolio</Label>
                    <Input id="menuPortfolio" value={menuPortfolio} onChange={(e) => setMenuPortfolio(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="menuArticles">Articles</Label>
                    <Input id="menuArticles" value={menuArticles} onChange={(e) => setMenuArticles(e.target.value)} />
                </div>
                <div>
                    <Label htmlFor="menuContact">Contact Us</Label>
                    <Input id="menuContact" value={menuContact} onChange={(e) => setMenuContact(e.target.value)} />
                </div>
            </div>
            <p className="text-muted-foreground text-sm mt-4">Note: Sub-menu items are not editable here. To change sub-menus, the application code must be updated.</p>
        </CardContent>
      </Card>


      <div className="mt-8">
        <Button onClick={handleSave} disabled={isSaving} size="lg">
          {isSaving ? 'Saving...' : 'Save All Changes'}
        </Button>
      </div>
    </div>
  );
}
