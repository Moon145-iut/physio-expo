import { PainArea } from '../context/UserContext';

export interface Exercise {
  id: string;
  name: string;
  category: 'desk' | 'sculpt' | 'musculoskeletal';
  targetPainAreas: PainArea[];
  durationSeconds: number;
  description: string;
  image: any;
  /**
   * Optional URL to a Lottie JSON animation for this exercise. When provided,
   * the ExerciseDetail screen will render the animation using a WebView.
   */
  lottieUrl?: string;
}

// NOTE: For demonstration purposes, we only include a couple of exercises.
// You can add more exercises and corresponding assets in the assets/exercises folder.

export const exercises: Exercise[] = [
  {
    id: 'high_stepping',
    name: 'High Stepping',
    category: 'musculoskeletal',
    targetPainAreas: ['general'],
    durationSeconds: 30,
    description: 'Run in place while pulling your knees as high as possible with each step.',
    image: require('../../assets/exercises/high_stepping.jpeg'),
    // Link to free Lottie animation hosted on LottieFiles. This file shows a person performing high stepping.
    lottieUrl: 'https://assets-v2.lottiefiles.com/a/495abe3a-1162-11ee-b34f-e74b6697a347/4t191yDWEk.json',
  },
  {
    id: 'side_hop',
    name: 'Side Hop',
    category: 'musculoskeletal',
    targetPainAreas: ['knee', 'general'],
    durationSeconds: 30,
    description: 'Jump from side to side with both feet together.',
    image: require('../../assets/exercises/side_hop.jpeg'),
  },
  // Additional exercises can be added here.
];
