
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
          <div className="md:col-span-4">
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

          {/* Services, Projects, Portfolio */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-headline text-lg font-semibold mb-4">SERVICE:</h3>
              <div className='text-sm space-y-2 text-muted-foreground'>
                <p className='font-semibold text-card-foreground'>Design -&gt;&gt;</p>
                <ul className='space-y-1 pl-2'>
                  <li>&gt;&gt; Architectural design</li>
                  <li>&gt;&gt; Structural design</li>
                  <li>&gt;&gt; Electrical design</li>
                  <li>&gt;&gt; Plumbing design</li>
                  <li>&gt;&gt; Interior Design</li>
                </ul>
                <p className='font-semibold text-card-foreground pt-2'>Plan -</p>
                 <ul className='space-y-1 pl-2'>
                  <li>&gt;&gt; Rajuk Plan Pass</li>
                  <li>&gt;&gt; Municipality Plan Pass</li>
                  <li>&gt;&gt; Cantonment board Plan Pass</li>
                </ul>
                <p className='font-semibold text-card-foreground pt-2'>Building Construction-</p>
                 <ul className='space-y-1 pl-2'>
                  <li>&gt;&gt; Stamatimating</li>
                  <li>&gt;&gt; Digital Survay</li>
                  <li>&gt;&gt; Soil Test</li>
                  <li>&gt;&gt; Pailing</li>
                  <li>&gt;&gt; Construction</li>
                  <li>&gt;&gt; Rooftop water and heat proofing</li>
                  <li>&gt;&gt; Site Supervission</li>
                </ul>
              </div>
            </div>
             <div>
              <h3 className="font-headline text-lg font-semibold mb-4">Projects</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Construction</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Developer</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Interior installation</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Flat for sale</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-lg font-semibold mb-4">Portfolio</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Commercial Building</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Residential Building</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Hotel & Resort</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Interior Design</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Landscaping</Link></li>
              </ul>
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
