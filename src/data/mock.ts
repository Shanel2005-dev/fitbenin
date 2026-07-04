import type { Coach, WorkoutProgram, UserStats, Challenge } from '../types';

export const mockCoaches: Coach[] = [
  { id: 'c1', name: 'Romain Adjovi', avatar: 'https://i.pravatar.cc/150?img=7', specialty: ['Musculation', 'HIIT', 'Cardio'], rating: 4.9, reviewCount: 88, sessionPrice: 15000, location: 'Cotonou', bio: 'Coach certifié BPJEPS. Champion de Bodybuilding du Bénin 2022. Spécialisé prise de masse et perte de poids.', experience: 8, available: true },
  { id: 'c2', name: 'Mariama Kinde', avatar: 'https://i.pravatar.cc/150?img=25', specialty: ['Yoga', 'Pilates', 'Stretching'], rating: 4.8, reviewCount: 64, sessionPrice: 12000, location: 'Cotonou', bio: 'Coach bien-être et yoga certifiée. Approche holistique corps-esprit. Sessions individuelles et groupes.', experience: 6, available: true },
  { id: 'c3', name: 'Théo Hounsou', avatar: 'https://i.pravatar.cc/150?img=3', specialty: ['Football', 'Course à pied', 'Endurance'], rating: 4.7, reviewCount: 45, sessionPrice: 10000, location: 'Porto-Novo', bio: 'Ex-footballeur professionnel reconverti en coach fitness. Spécialiste endurance et préparation physique.', experience: 5, available: false },
];

export const mockPrograms: WorkoutProgram[] = [
  {
    id: 'p1', title: 'Programme Perte de Poids 30 jours', level: 'débutant', duration: 30, category: 'Cardio', coachId: 'c1',
    description: 'Programme complet pour perdre 5-8kg en 30 jours avec exercices à faire chez soi.',
    sessions: [
      { id: 's1', name: 'Jour 1 - Cardio démarrage', duration: 30, exercises: [
        { name: 'Jumping Jacks', sets: 3, reps: '30 reps', rest: 30 },
        { name: 'High Knees', sets: 3, reps: '20 reps', rest: 30 },
        { name: 'Burpees', sets: 3, reps: '10 reps', rest: 60 },
      ]},
      { id: 's2', name: 'Jour 2 - Renforcement', duration: 40, exercises: [
        { name: 'Pompes', sets: 4, reps: '15 reps', rest: 45 },
        { name: 'Squats', sets: 4, reps: '20 reps', rest: 45 },
        { name: 'Planche', sets: 3, reps: '45 sec', rest: 60 },
      ]},
    ],
  },
  {
    id: 'p2', title: 'Prise de Masse Sèche', level: 'intermédiaire', duration: 60, category: 'Musculation', coachId: 'c1',
    description: 'Programme 5 jours/semaine pour développer la masse musculaire sans prise de gras.',
    sessions: [
      { id: 's3', name: 'Push Day - Pectoraux & Épaules', duration: 60, exercises: [
        { name: 'Développé couché', sets: 4, reps: '8-10 reps', rest: 90 },
        { name: 'Dips', sets: 3, reps: '12 reps', rest: 60 },
        { name: 'Élévations latérales', sets: 3, reps: '15 reps', rest: 45 },
      ]},
    ],
  },
];

export const mockStats: UserStats = {
  weight: [82, 81.2, 80.5, 80, 79.3, 78.8, 78],
  calories: [2200, 1900, 2100, 1850, 2000, 1800, 1950],
  sessions: [0, 1, 1, 0, 1, 1, 1],
  labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
};

export const mockChallenges: Challenge[] = [
  { id: 'ch1', title: 'Challenge Planche 30 jours', description: 'Tenir la planche chaque jour en augmentant la durée progressivement.', duration: 30, participants: 234, reward: 'Badge Acier 🏅', category: 'Renforcement' },
  { id: 'ch2', title: '10K Cardio en 21 jours', description: 'Courir ou marcher 10km total sur 21 jours pour booster votre endurance.', duration: 21, participants: 456, reward: 'Badge Endurance 🏃', category: 'Cardio' },
  { id: 'ch3', title: 'Morning Yoga Flow', description: 'Pratiquer 10 min de yoga chaque matin pendant 14 jours.', duration: 14, participants: 189, reward: 'Badge Sérénité 🧘', category: 'Yoga' },
];

export const categories = ['Tous', 'Cardio', 'Musculation', 'Yoga', 'HIIT', 'Endurance'];
