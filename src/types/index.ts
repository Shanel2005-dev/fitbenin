export interface Coach {
  id: string;
  name: string;
  avatar: string;
  specialty: string[];
  rating: number;
  reviewCount: number;
  sessionPrice: number;
  location: string;
  bio: string;
  experience: number;
  available: boolean;
}

export interface WorkoutProgram {
  id: string;
  title: string;
  level: 'débutant' | 'intermédiaire' | 'avancé';
  duration: number;
  category: string;
  description: string;
  sessions: WorkoutSession[];
  coachId: string;
}

export interface WorkoutSession {
  id: string;
  name: string;
  duration: number;
  exercises: Exercise[];
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: number;
}

export interface UserStats {
  weight: number[];
  calories: number[];
  sessions: number[];
  labels: string[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  duration: number;
  participants: number;
  reward: string;
  category: string;
}
