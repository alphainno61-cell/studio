
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

export function ContactForm() {
    // In a real app, you would handle form submission here
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted!');
    };

    return (
        <Card className="shadow-lg border-0">
            <CardContent className="p-0">
                <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="firstName-modal">First Name</Label>
                            <Input id="firstName-modal" placeholder="John" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="lastName-modal">Last Name</Label>
                            <Input id="lastName-modal" placeholder="Doe" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email-modal">Email</Label>
                        <Input id="email-modal" type="email" placeholder="john.doe@example.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="subject-modal">Subject</Label>
                        <Input id="subject-modal" placeholder="Question about a property" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message-modal">Message</Label>
                        <Textarea id="message-modal" placeholder="Your message..." rows={5} />
                    </div>
                    <div>
                        <Button type="submit" size="lg" className="w-full">Send Message</Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
