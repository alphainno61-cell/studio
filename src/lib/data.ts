
export type Property = {
  id: string;
  title: string;
  description: string;
  price: number;
  location: {
    address: string;
    city: string;
    position: {
      lat: number;
      lng: number;
    };
  };
  type: 'Apartment' | 'House' | 'Condo' | 'Villa' | 'Commercial';
  status: 'For Sale' | 'For Rent';
  specs: {
    bedrooms: number;
    bathrooms: number;
    area: number; // in sqft
  };
  amenities: string[];
  images: {
    id: string;
    url: string;
    alt: string;
    hint: string;
  }[];
  agent: {
    name: string;
    avatarUrl: string;
  };
};

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Apartment in Gulshan',
    description: 'A stunning and spacious 3-bedroom apartment located in the heart of Gulshan. Enjoy modern amenities, a beautiful city view, and a serene environment. Perfect for families looking for comfort and luxury.',
    price: 25000000,
    location: {
      address: 'House 12, Road 2, Gulshan 1',
      city: 'Dhaka',
      position: { lat: 23.7937, lng: 90.4069 }
    },
    type: 'Apartment',
    status: 'For Sale',
    specs: {
      bedrooms: 3,
      bathrooms: 3,
      area: 2200,
    },
    amenities: ['Swimming Pool', 'Gym', '24/7 Security', 'Parking', 'Elevator', 'Generator'],
    images: [
      { id: 'prop1', url: 'https://storage.googleapis.com/gcs-public-prod.appspot.com/blobs/2c114f6b-cb79-4d92-9653-e962a71d187b/image.png', alt: 'Modern apartment entryway with wood paneling and marble floors', hint: 'apartment entryway' },
      { id: 'prop1_int1', url: 'https://picsum.photos/seed/prop1int1/800/600', alt: 'Modern apartment kitchen', hint: 'apartment kitchen' },
      { id: 'prop1_int2', url: 'https://picsum.photos/seed/prop1int2/800/600', alt: 'Modern apartment bedroom', hint: 'apartment bedroom' }
    ],
    agent: {
      name: 'Mr. Rahim',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent1',
    },
  },
  {
    id: '2',
    title: 'Spacious Family House in Agrabad',
    description: 'A beautiful family house with a large garden in the peaceful residential area of Agrabad. Features 4 bedrooms, a large living space, and close proximity to schools and hospitals.',
    price: 80000,
    location: {
      address: 'Road 5, Agrabad',
      city: 'Chittagong',
      position: { lat: 22.3323, lng: 91.8101 }
    },
    type: 'House',
    status: 'For Rent',
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      area: 3000,
    },
    amenities: ['Garden', 'Parking', 'Servant Quarters', 'Security'],
    images: [
        { id: 'prop2', url: 'https://picsum.photos/seed/building2/800/600', alt: 'Real estate building exterior', hint: 'building exterior' }
    ],
    agent: {
      name: 'Mrs. Sonia',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent2',
    },
  },
  {
    id: '3',
    title: 'Cozy Condo with Lake View',
    description: 'A cozy 2-bedroom condo in a high-rise building, offering breathtaking views of the lake. Comes fully furnished with modern interior design. Ideal for young professionals or couples.',
    price: 15000000,
    location: {
      address: 'Uposhohor',
      city: 'Sylhet',
      position: { lat: 24.8993, lng: 91.8727 }
    },
    type: 'Condo',
    status: 'For Sale',
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      area: 1500,
    },
    amenities: ['Gym', 'Rooftop Garden', 'Community Hall', '24/7 Security'],
    images: [
        { id: 'prop3', url: 'https://picsum.photos/seed/building3/800/600', alt: 'High-rise real estate building', hint: 'high-rise building' }
    ],
    agent: {
      name: 'Mr. Kamal',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent3',
    },
  },
  {
    id: '4',
    title: 'Luxury Villa in Nirala',
    description: 'An exquisite luxury villa featuring a private swimming pool, home theater, and beautifully landscaped gardens. This is the pinnacle of luxury living in a highly secure and prestigious neighborhood.',
    price: 500000,
    location: {
      address: 'Nirala R/A',
      city: 'Khulna',
      position: { lat: 22.8087, lng: 89.5532 }
    },
    type: 'Villa',
    status: 'For Rent',
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      area: 5500,
    },
    amenities: ['Private Pool', 'Home Theater', 'Landscaped Garden', 'Gym', 'Parking'],
    images: [
        { id: 'prop4', url: 'https://picsum.photos/seed/building4/800/600', alt: 'Luxury real estate villa building', hint: 'luxury villa' }
    ],
    agent: {
      name: 'Mr. Abdullah',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent4',
    },
  },
  {
    id: '5',
    title: 'Suburban Home in Uttara',
    description: 'A charming home in the quiet suburbs of Uttara, perfect for those who prefer peace and quiet. Features a large front yard and is close to parks and the airport.',
    price: 18000000,
    location: {
      address: 'Sector 11, Uttara',
      city: 'Dhaka',
      position: { lat: 23.8759, lng: 90.3907 }
    },
    type: 'House',
    status: 'For Sale',
    specs: {
      bedrooms: 3,
      bathrooms: 3,
      area: 2500,
    },
    amenities: ['Front Yard', 'Parking', 'Quiet Neighborhood'],
    images: [
        { id: 'prop5', url: 'https://picsum.photos/seed/building5/800/600', alt: 'Suburban home with a large garden', hint: 'suburban home' }
    ],
    agent: {
      name: 'Mrs. Fatima',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent5',
    },
  },
  {
    id: '6',
    title: 'Modern Office Space in Motijheel',
    description: 'Prime commercial office space in the bustling business district of Motijheel. Fully equipped with high-speed internet, conference rooms, and a professional environment.',
    price: 120000,
    location: {
      address: 'Motijheel C/A',
      city: 'Dhaka',
      position: { lat: 23.7268, lng: 90.4220 }
    },
    type: 'Commercial',
    status: 'For Rent',
    specs: {
      bedrooms: 0,
      bathrooms: 2,
      area: 4000,
    },
    amenities: ['High-Speed Internet', 'Conference Rooms', 'Reception', 'Parking'],
    images: [
        { id: 'prop6', url: 'https://picsum.photos/seed/building6/800/600', alt: 'Commercial office space in a business district', hint: 'office space' }
    ],
    agent: {
      name: 'Mr. Enterprise',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent6',
    },
  },
  {
    id: '7',
    title: 'Riverside Apartment in Baridhara',
    description: 'Enjoy tranquil mornings by the river in this elegant 3-bedroom apartment in Baridhara. Features a wrap-around balcony and premium fittings.',
    price: 32000000,
    location: {
      address: 'Baridhara Diplomatic Zone',
      city: 'Dhaka',
      position: { lat: 23.8039, lng: 90.4214 }
    },
    type: 'Apartment',
    status: 'For Sale',
    specs: {
      bedrooms: 3,
      bathrooms: 4,
      area: 2800,
    },
    amenities: ['River View', 'Balcony', 'Gym', '24/7 Security', 'Elevator'],
    images: [
      { id: 'prop7', url: 'https://picsum.photos/seed/building7/800/600', alt: 'Riverside apartment building', hint: 'apartment building' }
    ],
    agent: {
      name: 'Mr. Rahim',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent1',
    },
  },
  {
    id: '8',
    title: 'Penthouse with Rooftop Terrace',
    description: 'Exclusive penthouse in Banani with a private rooftop terrace, offering panoramic views of Dhaka city. The ultimate urban sanctuary.',
    price: 200000,
    location: {
      address: 'Road 11, Banani',
      city: 'Dhaka',
      position: { lat: 23.7925, lng: 90.4078 }
    },
    type: 'Apartment',
    status: 'For Rent',
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      area: 4500,
    },
    amenities: ['Rooftop Terrace', 'Jacuzzi', 'City View', 'Smart Home System', 'Parking'],
    images: [
      { id: 'prop8', url: 'https://picsum.photos/seed/building8/800/600', alt: 'Luxury penthouse exterior', hint: 'luxury penthouse' }
    ],
    agent: {
      name: 'Mrs. Sonia',
      avatarUrl: 'https://i.pravatar.cc/150?u=agent2',
    },
  }
];
