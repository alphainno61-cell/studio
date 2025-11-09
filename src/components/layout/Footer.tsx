
import Link from 'next/link';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* About Section */}
          <div className="md:col-span-3">
            <Link href="/" className="mb-4 inline-block">
              <Logo className="h-10" />
            </Link>
            <p className="text-sm text-muted-foreground mt-2">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
            <h3 className="font-headline text-lg font-semibold mt-6 mb-2">Space Engineering.</h3>
            <p className="text-sm text-muted-foreground">
              Space Engineering is a Bangladeshi real estate company that focuses on development, design, and construction. The company works on creating residential and commercial spaces with careful planning and quality construction.
            </p>
             <div className="flex items-start gap-3 mt-4 text-sm">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-primary" />
                <span className="text-muted-foreground">74/E, Matikata Bazar Road (Near ECB Circle), Dhaka Cantonment, Dhaka, Bangladesh</span>
              </div>
            <div className="flex space-x-4 mt-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><span className="sr-only">Facebook</span><Facebook className="w-5 h-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><span className="sr-only">Twitter</span><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><span className="sr-only">Instagram</span><Instagram className="w-5 h-5" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors"><span className="sr-only">LinkedIn</span><Linkedin className="w-5 h-5" /></Link>
            </div>
          </div>

          {/* Services Section */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-headline text-lg font-semibold mb-4">SERVICE:</h3>
              <div className='text-sm space-y-2 text-muted-foreground'>
                <p className='font-semibold text-card-foreground'>Design</p>
                <ul className='space-y-1 pl-2'>
                  <li>Architectural design</li>
                  <li>Structural design</li>
                  <li>Electrical design</li>
                  <li>Plumbing design</li>
                  <li>Interior Design</li>
                </ul>
                 <p className='font-semibold text-card-foreground pt-2'>Plan</p>
                 <ul className='space-y-1 pl-2'>
                  <li>Rajuk Plan Pass</li>
                  <li>Municipality Plan Pass</li>
                  <li>Cantonment board Plan Pass</li>
                </ul>
              </div>
            </div>
            <div>
              <div className='text-sm space-y-2 text-muted-foreground sm:pt-11'>
                <p className='font-semibold text-card-foreground'>Building Construction</p>
                 <ul className='space-y-1 pl-2'>
                  <li>Stamating</li>
                  <li>Digital Survay</li>
                  <li>Soil Test</li>
                  <li>Pailing</li>
                  <li>Construction</li>
                  <li>Rooftop water and heat proofing</li>
                  <li>Site Supervission</li>
                </ul>
              </div>
            </div>
            <div>
               <div className='text-sm space-y-2 text-muted-foreground sm:pt-11'>
                <p className='font-semibold text-card-foreground'>Portfolio</p>
                 <ul className='space-y-1 pl-2'>
                  <li>Commercial Building</li>
                  <li>Residential Building</li>
                  <li>Hotel & Resort</li>
                  <li>Interior Design</li>
                  <li>Landscaping</li>
                </ul>
              </div>
            </div>
          </div>
         
          {/* Contact Info */}
          <div className="md:col-span-3">
             <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0 text-primary" />
                <a href="mailto:infospaceing@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">infospaceing@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0 text-primary" />
                <a href="tel:+8801521248366" className="text-muted-foreground hover:text-primary transition-colors">+8801521248366</a>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </footer>
  );
}
