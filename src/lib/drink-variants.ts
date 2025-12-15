export interface DrinkVariant {
  name: string;
  subtitle: string;
  description: string;
  themeColor: string; // HSL format for CSS variables
  webpSequenceUrl: string;
  frameCount: number;
}

export const drinkVariants: DrinkVariant[] = [
  {
    name: 'Cherry',
    subtitle: 'Soda',
    description: 'A modern take on a classic soda with a perfect blend of sweet and tart, full of nostalgic flavor.',
    themeColor: '0 84% 60%', // Red
    webpSequenceUrl: 'https://iktcwfxlpewtffwllrjg.supabase.co/storage/v1/object/public/Cherry%20Coke/frame_000_delay-0.04s.webp',
    frameCount: 180,
  },
  {
    name: 'Lime',
    subtitle: 'Zest',
    description: 'A vibrant burst of citrusy goodness. Crisp, clean, and utterly refreshing with a tangy lime kick.',
    themeColor: '120 73% 60%', // Green
    webpSequenceUrl: 'https://iktcwfxlpewtffwllrjg.supabase.co/storage/v1/object/public/Lime/frame_000_delay-0.04s.webp',
    frameCount: 180,
  },
  {
    name: 'Grape',
    subtitle: 'Fizz',
    description: 'Rich, juicy, and bursting with bold grape flavor. A sweet and satisfying treat for any time of day.',
    themeColor: '270 70% 65%', // Purple
    webpSequenceUrl: 'https://iktcwfxlpewtffwllrjg.supabase.co/storage/v1/object/public/Grape/frame_000_delay-0.04s.webp',
    frameCount: 180,
  },
];
