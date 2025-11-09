
import { Clock, Mail, Phone, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

export default function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center text-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Office Time: 10:00 AM - 6:00 PM</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="#" className="hover:opacity-80 transition-opacity"><Facebook className="w-4 h-4" /></Link>
            <Link href="#" className="hover:opacity-80 transition-opacity"><Twitter className="w-4 h-4" /></Link>
            <Link href="#" className="hover:opacity-80 transition-opacity"><Instagram className="w-4 h-4" /></Link>
            <Link href="#" className="hover:opacity-80 transition-opacity"><Linkedin className="w-4 h-4" /></Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <a href="tel:+8801716955035" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Phone className="w-4 h-4" />
            <span>+8801716955035</span>
          </a>
          <a href="mailto:infospaceing@gmail.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Mail className="w-4 h-4" />
            <span>infospaceing@gmail.com</span>
          </a>
        </div>
      </div>
    </div>
  );
}
