
'use client';

import { useMemo } from 'react';
import { Clock, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { useFirestore, useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function TopBar() {
  const firestore = useFirestore();
  const topBarDocRef = useMemo(() => {
    if (!firestore) return null;
    return doc(firestore, 'pages', 'topbar');
  }, [firestore]);

  const { data: topBarData } = useDoc(topBarDocRef);

  const officeTime = topBarData?.officeTime || 'Office Time: 10:00 AM - 6:00 PM';
  const phone = topBarData?.phone || '+8801716955035';
  const email = topBarData?.email || 'infospaceing@gmail.com';
  const facebookUrl = topBarData?.facebookUrl || '#';
  const twitterUrl = topBarData?.twitterUrl || '#';
  const instagramUrl = topBarData?.instagramUrl || '#';
  const linkedinUrl = topBarData?.linkedinUrl || '#';

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container flex justify-between items-center text-sm py-2">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{officeTime}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href={facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity"><Facebook className="w-4 h-4" /></Link>
            <Link href={twitterUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity"><Twitter className="w-4 h-4" /></Link>
            <Link href={instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity"><Instagram className="w-4 h-4" /></Link>
            <Link href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity"><Linkedin className="w-4 h-4" /></Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <a href={`tel:${phone}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Phone className="w-4 h-4" />
            <span>{phone}</span>
          </a>
          <a href={`mailto:${email}`} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Mail className="w-4 h-4" />
            <span>{email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
