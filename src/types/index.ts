export type UserRole = 'student' | 'mentor' | 'employer' | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  activeRole: UserRole;
  direction?: string;
  level?: string;
  rating?: number;
  joinedAt: string;
}

export interface Course {
  id: string;
  title: string;
  thumbnail: string;
  direction: 'Frontend' | 'Backend' | 'Mobile' | 'Data' | 'UI/UX' | 'DevOps';
  mentor: { name: string; avatar: string };
  rating: number;
  studentsCount: number;
  price: number;
  originalPrice?: number;
  duration: string;
  lessonsCount: number;
  level: 'Boshlang\'ich' | 'O\'rta' | 'Yuqori';
  isFree?: boolean;
  progress?: number;
}

export interface Mentor {
  id: string;
  name: string;
  avatar: string;
  direction: string;
  level: 'Probation' | 'Beginner' | 'Junior' | 'Expert';
  rating: number;
  studentsCount: number;
  slotPrice: number;
  bio: string;
  skills: string[];
  isOnline: boolean;
  verified: boolean;
}

export interface Slot {
  id: string;
  mentorId: string;
  mentorName: string;
  mentorAvatar: string;
  topic: string;
  direction: string;
  startTime: string;
  duration: 60 | 90 | 120;
  price: number;
  maxParticipants: number;
  bookedCount: number;
  isAIRecommended?: boolean;
  format: 'live' | 'recorded';
}

export interface Job {
  id: string;
  company: string;
  logo: string;
  position: string;
  format: 'Remote' | 'Office' | 'Hybrid';
  salary: string;
  level: 'Junior' | 'Middle' | 'Senior';
  stack: string[];
  postedAt: string;
  deadline: string;
  location?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: string;
  deadline: string;
  stack: string[];
  clientName: string;
  status: 'open' | 'in_progress' | 'completed';
  bidsCount: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  earnedAt?: string;
  isEarned: boolean;
  xp: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  codeBlocks?: { language: string; code: string }[];
}

export interface LearningPathStep {
  id: string;
  title: string;
  description: string;
  type: 'course' | 'slot' | 'project' | 'quiz';
  status: 'completed' | 'current' | 'locked';
  progress?: number;
  estimatedTime: string;
}

export interface Notification {
  id: string;
  type: 'slot' | 'course' | 'job' | 'message' | 'achievement' | 'payment';
  title: string;
  description: string;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}
