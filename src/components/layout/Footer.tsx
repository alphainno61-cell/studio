
import Link from 'next/link';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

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
            <h3 className="font-headline text-lg font-semibold mt-6 mb-2">Space Engineering.</h3>
            <p className="text-sm text-muted-foreground">
              Space Engineering is a Bangladeshi real estate company that focuses on development, design, and construction. The company works on creating residential and commercial spaces with careful planning and quality construction.
            </p>
             <div className="flex items-start gap-3 mt-4 text-sm">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-primary" />
                <span className="text-muted-foreground">74/E, Matikata Bazar Road (Near ECB Circle), Dhaka Cantonment, Dhaka, Bangladesh</span>
              </div>
          </div>

          {/* Services & Contact Section */}
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-headline text-lg font-semibold mb-4">SERVICES</h3>
              <div className='text-sm space-y-2 text-muted-foreground'>
                <p className='font-semibold text-card-foreground'>Design</p>
                <ul className='space-y-1'>
                  <li>Architectural design</li>
                  <li>Structural design</li>
                  <li>Electrical design</li>
                  <li>Plumbing design</li>
                  <li>Interior Design</li>
                </ul>
                 <p className='font-semibold text-card-foreground pt-2'>Plan</p>
                 <ul className='space-y-1'>
                  <li>Rajuk Plan Pass</li>
                  <li>Municipality Plan Pass</li>
                  <li>Cantonment board Plan Pass</li>
                </ul>
              </div>
            </div>
            <div>
              <h3 className="font-headline text-lg font-semibold mb-4">SERVICES</h3>
              <div className='text-sm space-y-2 text-muted-foreground'>
                <p className='font-semibold text-card-foreground'>Building Construction</p>
                 <ul className='space-y-1'>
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
               <h3 className="font-headline text-lg font-semibold mb-4">PROJECTS</h3>
               <div className='text-sm space-y-2 text-muted-foreground'>
                <p className='font-semibold text-card-foreground'>Portfolio</p>
                 <ul className='space-y-1'>
                  <li>Commercial Building</li>
                  <li>Residential Building</li>
                  <li>Hotel & Resort</li>
                  <li>Interior Design</li>
                  <li>Landscaping</li>
                </ul>
              </div>
            </div>
             <div>
               <h3 className="font-headline text-lg font-semibold mb-4">CONTACT</h3>
               <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 mt-1 shrink-0 text-primary" />
                    <div>
                      <a href="tel:+8801521248366" className="hover:text-primary">+8801521248366</a><br />
                      <a href="tel:+8801716955035" className="hover:text-primary">+8801716955035</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 mt-1 shrink-0 text-primary" />
                    <div>
                      <a href="mailto:infospaceing@gmail.com" className="hover:text-primary">infospaceing@gmail.com</a><br />
                      <a href="mailto:spaceengineering.bd@gmail.com" className="hover:text-primary">spaceengineering.bd@gmail.com</a>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Image
                      src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.facebook.com"
                      alt="Facebook QR Code"
                      width={150}
                      height={150}
                      className="rounded-md"
                      data-ai-hint="QR code"
                    />
                     <p className="text-muted-foreground text-xs mt-2">Scan to visit our Facebook page</p>
                  </div>
                </div>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
