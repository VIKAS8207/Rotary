// src/data/events.ts
import { StaticImageData } from 'next/image';

// 1. Import your event icons/images here
import iconShineTank from '@/assets/think-tank.png';
import iconDebate from '@/assets/arguing.png';
import iconGroupDance from '@/assets/arguing.png';
// ... import the rest of your 12 icons here

export interface EventDetails {
  id: string;
  name: string;
  slug: string;
  time: string;
  venue: string;
  min: number;
  max: number;
   icon: StaticImageData; // Add your image path here (e.g., '/images/events/shine-tank.jpg')
  rules: string[]; // Add your HTML-formatted rules here
}

export const EVENT_DB: Record<string, EventDetails> = {
  'shine-tank': {
    id: '01',
    name: 'Shine Tank',
    slug: 'shine-tank',
    time: '10:00 AM - 12:00 PM', // Replace with actual time
    venue: 'Main Auditorium',    // Replace with actual venue
    min: 2,
    max: 5,
    icon: iconShineTank, 
    rules: [
      "<strong>Eligibility:</strong>",
      "• Senior section only",
      "• One team from each school comprising of min 2 and max 5 members",
      "<strong>Format:</strong>",
      "• You have to come-up with unique, creative business ideas with execution road map with good prospect of becoming a high value brand in future",
      "• Presentation will be done though PPT maximum 10 slides including title andthank you slide",
      "• All presentations have to uploaded on the “Upload Media” section on the registration website link given above. Carry a copy on Pen Drive as a backup.",
      "<strong>Time Alloted: </strong>",
      "• 8 minsfor presentation and 2 min for Q & A by jury members",
      "<strong>Suggestive Slide Content Order:</strong>",
      "• Welcome & Introduction– Team name, members, catchy opening.",
      "• Problem Statement– Clearly define the issue in simple words.",
      "• Why It Matters – Explain the real-life impact with relatable examples or stats.",
      "• Solution Overview – Short and clear description of your idea.",
      "• Target Audience– Who benefits and how.",
      "• Financial Model– Basic costs, funding sources, and expected results.",
      "• Team Roles & Responsibilities– Member names and roles.",
      "• Roadmap– Steps/timeline for execution.",
      "• Impact & Future Scope– Benefits and long-term potential",

    ]
  },
  
  'debate': {
    id: '02',
    name: 'Debate',
    slug: 'debate',
    time: '',
    venue: '',
    min: 1,
    max: 2,
    icon: iconShineTank,
    rules: []
  },

  'group-discussion': {
    id: '03',
    name: 'Group Discussion',
    slug: 'group-discussion',
    time: '',
    venue: '',
    min: 1,
    max: 6,
    icon: iconShineTank,
    rules: []
  },

  'open-your-mind': {
    id: '04',
    name: 'Open Your Mind',
    slug: 'open-your-mind',
    time: '',
    venue: '',
    min: 1,
    max: 4,
    icon: iconShineTank,
    rules: []
  },

  'mathematical-aptitude': {
    id: '05',
    name: 'Mathematical Aptitude',
    slug: 'mathematical-aptitude',
    time: '',
    venue: '',
    min: 1,
    max: 1,
    icon: iconShineTank,
    rules: []
  },

  'quiz': {
    id: '06',
    name: 'Quiz',
    slug: 'quiz',
    time: '',
    venue: '',
    min: 2,
    max: 2,
    icon: iconShineTank,
    rules: []
  },

  'rubiks-cube': {
    id: '07',
    name: "Rubik's Cube",
    slug: 'rubiks-cube',
    time: '',
    venue: '',
    min: 1,
    max: 1,
    icon: iconShineTank,
    rules: []
  },

  'chess': {
    id: '08',
    name: 'Chess',
    slug: 'chess',
    time: '',
    venue: '',
    min: 1,
    max: 1,
    icon: iconShineTank,
    rules: []
  },

  'group-dance': {
    id: '09',
    name: 'Group Dance',
    slug: 'group-dance',
    time: '',
    venue: '',
    min: 4,
    max: 12,
    icon: iconShineTank,
    rules: []
  },

  'rock-the-band': {
    id: '10',
    name: 'Rock The Band',
    slug: 'rock-the-band',
    time: '',
    venue: '',
    min: 3,
    max: 8,
    icon: iconShineTank,
    rules: []
  },

  'drawing': {
    id: '11',
    name: 'Drawing',
    slug: 'drawing',
    time: '',
    venue: '',
    min: 1,
    max: 1,
    icon: iconShineTank,
    rules: []
  },

  'secret-super-star': {
    id: '12',
    name: 'Secret Super Star',
    slug: 'secret-super-star',
    time: '',
    venue: '',
    min: 1,
    max: 1,
    icon: iconShineTank,
    rules: []
  }
};