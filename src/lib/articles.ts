
export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageHint: string;
  category: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  date: string;
};

export const articles: Article[] = [
  {
    id: '1',
    slug: 'the-future-of-urban-living',
    title: 'The Future of Urban Living: Smart Homes and Sustainable Cities',
    excerpt: 'Explore how technology and sustainable practices are shaping the cities of tomorrow. From IoT-powered homes to green infrastructure, the future is closer than you think.',
    imageUrl: 'https://picsum.photos/seed/article1/600/400',
    imageHint: 'futuristic cityscape',
    category: 'Innovation',
    author: {
      name: 'Jane Doe',
      avatarUrl: 'https://i.pravatar.cc/150?u=jane-doe'
    },
    date: '2024-07-15'
  },
  {
    id: '2',
    slug: 'maximizing-small-spaces',
    title: 'Interior Design Tips for Maximizing Small Spaces',
    excerpt: 'Living in a small apartment doesn\'t mean you have to compromise on style. Discover expert tips for making any space feel larger, brighter, and more functional.',
    imageUrl: 'https://picsum.photos/seed/article2/600/400',
    imageHint: 'compact apartment',
    category: 'Interior Design',
    author: {
      name: 'John Smith',
      avatarUrl: 'https://i.pravatar.cc/150?u=john-smith'
    },
    date: '2024-07-12'
  },
  {
    id: '3',
    slug: 'investing-in-real-estate-101',
    title: 'A Beginner\'s Guide to Investing in Real Estate',
    excerpt: 'Real estate can be a powerful investment tool. This guide breaks down the basics, from finding the right property to understanding market trends in Bangladesh.',
    imageUrl: 'https://picsum.photos/seed/article3/600/400',
    imageHint: 'property investment',
    category: 'Market Trends',
    author: {
      name: 'Ali Khan',
      avatarUrl: 'https://i.pravatar.cc/150?u=ali-khan'
    },
    date: '2024-07-10'
  },
  {
    id: '4',
    slug: 'eco-friendly-building-materials',
    title: 'The Rise of Eco-Friendly Building Materials in Construction',
    excerpt: 'Sustainability is no longer a buzzword; it\'s a necessity. Learn about the innovative, eco-friendly materials that are revolutionizing the construction industry.',
    imageUrl: 'https://picsum.photos/seed/article4/600/400',
    imageHint: 'green building',
    category: 'Construction',
    author: {
      name: 'Fatima Ahmed',
      avatarUrl: 'https://i.pravatar.cc/150?u=fatima-ahmed'
    },
    date: '2024-07-08'
  },
  {
    id: '5',
    slug: 'the-art-of-landscaping',
    title: 'The Art of Landscaping: Creating Your Personal Oasis',
    excerpt: 'Your outdoor space is an extension of your home. Discover landscaping principles that can transform your garden, patio, or rooftop into a serene escape.',
    imageUrl: 'https://picsum.photos/seed/article5/600/400',
    imageHint: 'beautiful garden',
    category: 'Landscaping',
    author: {
      name: 'David Lee',
      avatarUrl: 'https://i.pravatar.cc/150?u=david-lee'
    },
    date: '2024-07-05'
  },
  {
    id: '6',
    slug: 'navigating-dhaka-property-market',
    title: 'Navigating the Dhaka Property Market: A 2024 Overview',
    excerpt: 'The property market in Dhaka is dynamic and ever-changing. We provide an overview of the current trends, hotspots, and what to expect for the rest of the year.',
    imageUrl: 'https://picsum.photos/seed/article6/600/400',
    imageHint: 'Dhaka skyline',
    category: 'Market Trends',
    author: {
      name: 'Ali Khan',
      avatarUrl: 'https://i.pravatar.cc/150?u=ali-khan'
    },
    date: '2024-07-01'
  },
  {
    id: '7',
    slug: 'commercial-real-estate-trends',
    title: 'Top Trends in Commercial Real Estate for Businesses',
    excerpt: 'From flexible office spaces to mixed-use developments, the commercial real estate landscape is evolving. Find out what trends are most relevant for your business.',
    imageUrl: 'https://picsum.photos/seed/article7/600/400',
    imageHint: 'modern office',
    category: 'Commercial',
    author: {
      name: 'Jane Doe',
      avatarUrl: 'https://i.pravatar.cc/150?u=jane-doe'
    },
    date: '2024-06-28'
  },
  {
    id: '8',
    slug: 'benefits-of-natural-light',
    title: 'How Natural Light Can Improve Your Home and Well-being',
    excerpt: 'Good lighting can transform a space. Learn about the architectural and design techniques used to maximize natural light and its benefits for your health.',
    imageUrl: 'https://picsum.photos/seed/article8/600/400',
    imageHint: 'sunlit room',
    category: 'Interior Design',
    author: {
      name: 'John Smith',
      avatarUrl: 'https://i.pravatar.cc/150?u=john-smith'
    },
    date: '2024-06-25'
  },
  {
    id: '9',
    slug: 'community-living-advantages',
    title: 'The Advantages of Community Living in Modern Apartments',
    excerpt: 'Modern apartment complexes offer more than just a home; they offer a community. Explore the benefits of shared amenities and community-focused living.',
    imageUrl: 'https://picsum.photos/seed/article9/600/400',
    imageHint: 'community gathering',
    category: 'Lifestyle',
    author: {
      name: 'Fatima Ahmed',
      avatarUrl: 'https://i.pravatar.cc/150?u=fatima-ahmed'
    },
    date: '2024-06-22'
  },
  {
    id: '10',
    slug: 'pre-construction-investment',
    title: 'Is Investing in Pre-Construction Properties Right for You?',
    excerpt: 'Buying off-plan can be a great investment, but it comes with its own set of risks and rewards. We weigh the pros and cons to help you make an informed decision.',
    imageUrl: 'https://picsum.photos/seed/article10/600/400',
    imageHint: 'building blueprint',
    category: 'Investment',
    author: {
      name: 'Ali Khan',
      avatarUrl: 'https://i.pravatar.cc/150?u=ali-khan'
    },
    date: '2024-06-20'
  },
  {
    id: '11',
    slug: 'the-role-of-a-real-estate-developer',
    title: 'Understanding the Role of a Real Estate Developer',
    excerpt: 'What does a real estate developer actually do? From land acquisition to project completion, we look at the key responsibilities of a developer.',
    imageUrl: 'https://picsum.photos/seed/article11/600/400',
    imageHint: 'developer meeting',
    category: 'Industry',
    author: {
      name: 'David Lee',
      avatarUrl: 'https://i.pravatar.cc/150?u=david-lee'
    },
    date: '2024-06-18'
  },
  {
    id: '12',
    slug: 'biophilic-design-nature-indoors',
    title: 'Biophilic Design: Bringing Nature Indoors',
    excerpt: 'Biophilic design connects occupants more closely to nature. Learn how incorporating natural elements into our buildings can improve health, productivity, and well-being.',
    imageUrl: 'https://picsum.photos/seed/article12/600/400',
    imageHint: 'indoor plants',
    category: 'Interior Design',
    author: {
      name: 'John Smith',
      avatarUrl: 'https://i.pravatar.cc/150?u=john-smith'
    },
    date: '2024-06-15'
  },
  {
    id: '13',
    slug: 'the-importance-of-structural-engineering',
    title: 'The Unseen Hero: The Importance of Structural Engineering',
    excerpt: 'While architecture gets the spotlight, structural engineering is the backbone of any building. We explore its critical role in ensuring safety, durability, and resilience.',
    imageUrl: 'https://picsum.photos/seed/article13/600/400',
    imageHint: 'bridge structure',
    category: 'Construction',
    author: {
      name: 'Jane Doe',
      avatarUrl: 'https://i.pravatar.cc/150?u=jane-doe'
    },
    date: '2024-06-12'
  }
];
