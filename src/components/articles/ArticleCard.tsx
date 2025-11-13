
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { type Article } from '@/lib/articles';
import { format } from 'date-fns';

type ArticleCardProps = {
  article: Article;
};

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card className="overflow-hidden group transition-all duration-300 ease-smooth hover:shadow-xl hover:-translate-y-1">
      <Link href={`/articles/${article.slug}`} className="block">
        <div className="relative aspect-[16/9]">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 ease-smooth group-hover:scale-105"
            data-ai-hint={article.imageHint}
          />
        </div>
      </Link>
      <CardContent className="p-6">
        <div className="mb-3">
            <Badge variant="secondary">{article.category}</Badge>
        </div>
        <Link href={`/articles/${article.slug}`} className="block">
            <h3 className="font-headline text-xl font-bold mb-2 leading-tight group-hover:text-primary transition-colors">
            {article.title}
            </h3>
        </Link>
        <p className="text-muted-foreground text-sm line-clamp-3">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-3 mt-4 pt-4 border-t">
          <Avatar className="h-9 w-9">
            <AvatarImage src={article.author.avatarUrl} alt={article.author.name} />
            <AvatarFallback>{article.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-foreground">{article.author.name}</p>
            <p className="text-xs text-muted-foreground">{format(new Date(article.date), 'MMMM d, yyyy')}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
