
'use client';

import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { articles, Article } from '@/lib/articles';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Card, CardContent } from '@/components/ui/card';
import ArticleCard from '@/components/articles/ArticleCard';
import { Separator } from '@/components/ui/separator';
import { Facebook, Twitter, Linkedin, Mail, Phone } from 'lucide-react';

export default function ArticlePage() {
  const params = useParams();
  const slug = params.slug as string;

  const article = articles.find((a) => a.slug === slug);
  
  if (!article) {
    notFound();
  }

  const recentPosts = articles
    .filter((a) => a.slug !== slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  const categories = [...new Set(articles.map(a => a.category))];
  
  const otherArticles = articles
    .filter(a => a.slug !== slug)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);


  return (
    <div className="bg-primary/5 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
            
          {/* Main Article Content */}
          <main className="lg:col-span-8">
            <article className="bg-card p-6 sm:p-8 md:p-10 rounded-lg shadow-md">
              <header className="mb-8">
                <Badge variant="secondary" className="mb-4">{article.category}</Badge>
                <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  {article.title}
                </h1>
                <div className="flex items-center gap-4 mt-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={article.author.avatarUrl} alt={article.author.name} />
                      <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold text-foreground">{article.author.name}</p>
                        <p>{format(new Date(article.date), 'MMMM d, yyyy')}</p>
                    </div>
                  </div>
                </div>
              </header>

              <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden mb-8">
                <Image
                  src={article.imageUrl}
                  alt={article.title}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint={article.imageHint}
                />
              </div>

              <div className="prose prose-lg max-w-none text-foreground/90 prose-headings:text-foreground prose-strong:text-foreground">
                {article.content.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
              </div>
            </article>
          </main>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-headline text-xl font-semibold mb-4">Categories</h3>
                <ul className="space-y-2">
                  {categories.map((category) => (
                    <li key={category}>
                      <Link href="#" className="flex justify-between items-center text-muted-foreground hover:text-primary transition-colors">
                        <span>{category}</span>
                        <Badge variant="outline">{articles.filter(a => a.category === category).length}</Badge>
                      </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-headline text-xl font-semibold mb-4">Recent Posts</h3>
                <ul className="space-y-4">
                  {recentPosts.map((post) => (
                    <li key={post.id} className="flex items-start gap-4">
                      <Link href={`/articles/${post.slug}`} className="shrink-0">
                        <Image
                          src={post.imageUrl}
                          alt={post.title}
                          width={80}
                          height={80}
                          className="rounded-md object-cover aspect-square"
                          data-ai-hint={post.imageHint}
                        />
                      </Link>
                      <div>
                        <Link href={`/articles/${post.slug}`} className="block font-semibold text-sm leading-snug hover:text-primary transition-colors line-clamp-2">
                            {post.title}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-1">{format(new Date(post.date), 'MMM d, yyyy')}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="font-headline text-xl font-semibold mb-4">Connect With Us</h3>
                <div className="space-y-4">
                  <a href="tel:+8801716955035" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                    <Phone className="h-5 w-5" />
                    <span>+8801716955035</span>
                  </a>
                  <a href="mailto:infospaceing@gmail.com" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="h-5 w-5" />
                    <span>infospaceing@gmail.com</span>
                  </a>
                </div>
                <Separator className="my-4" />
                <div className="flex items-center justify-center gap-4">
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="h-6 w-6" /></a>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="h-6 w-6" /></a>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="h-6 w-6" /></a>
                </div>
              </CardContent>
            </Card>

          </aside>
        </div>

        {/* More Articles Section */}
        <section className="mt-16 md:mt-24">
            <Separator className="mb-12" />
            <h2 className="font-headline text-3xl font-bold text-center mb-12">More Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                ))}
            </div>
        </section>

      </div>
    </div>
  );
}
