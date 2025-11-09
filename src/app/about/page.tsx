
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Award, Building, Heart, Target, Users } from 'lucide-react';

const teamMembers = [
  {
    name: 'John Doe',
    role: 'CEO & Founder',
    avatar: 'https://i.pravatar.cc/150?u=john-doe',
    description: 'Visionary leader with 20+ years in real estate, driving the company towards new horizons.',
  },
  {
    name: 'Jane Smith',
    role: 'Head of Architecture',
    avatar: 'https://i.pravatar.cc/150?u=jane-smith',
    description: 'Award-winning architect known for innovative and sustainable designs that inspire.',
  },
  {
    name: 'Mike Johnson',
    role: 'Lead Engineer',
    avatar: 'https://i.pravatar.cc/150?u=mike-johnson',
    description: 'Expert in structural engineering, ensuring every project is built to last with utmost quality.',
  },
  {
    name: 'Emily Davis',
    role: 'Client Relations Manager',
    avatar: 'https://i.pravatar.cc/150?u=emily-davis',
    description: 'Dedicated to providing exceptional service and building lasting relationships with our clients.',
  },
];

const values = [
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: 'Quality',
    description: 'We are committed to the highest standards of craftsmanship and excellence in every project we undertake.',
  },
  {
    icon: <Heart className="h-10 w-10 text-primary" />,
    title: 'Integrity',
    description: 'Our business is built on a foundation of honesty, transparency, and trust with our clients and partners.',
  },
  {
    icon: <Building className="h-10 w-10 text-primary" />,
    title: 'Innovation',
    description: 'We embrace creativity and cutting-edge technology to deliver modern, sustainable, and functional spaces.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/about-hero/1920/1080')" }}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 container mx-auto px-4 text-white">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">About Space Engineering</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">Building the future of Bangladesh, one project at a time, with precision, passion, and integrity.</p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://picsum.photos/seed/company-story/800/600"
                alt="Our Company's Journey"
                fill
                className="object-cover"
                data-ai-hint="office building modern"
              />
            </div>
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Story</h2>
              <p className="mt-4 text-muted-foreground">
                Founded in Dhaka with a vision to redefine the urban landscape, Space Engineering has grown from a small team of passionate developers into a leading name in the Bangladeshi real estate industry. Our journey is one of relentless dedication to quality, innovation, and customer satisfaction.
              </p>
              <p className="mt-4 text-muted-foreground">
                From residential complexes to commercial hubs, we have consistently delivered projects that not only meet but exceed expectations, creating spaces that are both functional and inspiring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex flex-col items-center text-center p-8">
              <Target className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-headline text-2xl font-bold">Our Mission</h3>
              <p className="mt-2 text-muted-foreground">
                To create exceptional living and working spaces through innovative design, quality construction, and a deep commitment to our clients and communities. We strive to be a trusted partner in building a better, more sustainable future for Bangladesh.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-8">
              <Users className="h-12 w-12 text-primary mb-4" />
              <h3 className="font-headline text-2xl font-bold">Our Vision</h3>
              <p className="mt-2 text-muted-foreground">
                To be the most respected and sought-after real estate developer in Bangladesh, known for our architectural excellence, unwavering integrity, and our positive impact on the lives of the people we serve.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Core Values Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Core Values</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">The principles that guide our work and define our character.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-8 border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="flex flex-col items-center">
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="font-headline text-xl font-bold">{value.title}</h3>
                  <p className="mt-2 text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Meet The Team Section */}
      <section className="py-16 md:py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Experts</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">The talented individuals driving Space Engineering forward.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="p-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/20">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-headline text-lg font-semibold">{member.name}</h3>
                  <p className="text-primary font-medium text-sm">{member.role}</p>
                  <p className="text-muted-foreground text-sm mt-2">{member.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Start Your Journey?</h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Whether you're looking to buy, rent, or partner with us on a new project, we're here to help. Explore our properties or get in touch with our team today.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/projects">View Projects</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
