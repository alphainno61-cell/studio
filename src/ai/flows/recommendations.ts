import type { Property } from '@/lib/data';
import { properties } from '@/lib/data';

// This is a mock AI flow. In a real application, this would involve a call to a GenAI model.
// It takes a user ID and returns a list of recommended properties.
export async function getRecommendedProperties(userId: string): Promise<Property[]> {
  console.log(`Fetching recommendations for user ${userId}...`);

  // Mock logic: return a few random properties.
  // A real implementation would use user's search history, saved properties, etc.
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
  const shuffled = [...properties].sort(() => 0.5 - Math.random());
  
  return shuffled.slice(0, 3);
}
