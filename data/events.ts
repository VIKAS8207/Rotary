// src/data/events.ts

export interface EventConfig {
  name: string;
  min: number;
  max: number;
  time: string;
  venue: string;
  rules: string[];
}

export const EVENT_DB: Record<string, EventConfig> = {
  'shine-tank': { 
    name: 'Shine Tank', 
    min: 2, 
    max: 4, 
    time: '09:00 AM - 11:00 AM', 
    venue: 'Main Auditorium',
    rules: [
      "Presentations must strictly adhere to the 10-minute time limit.",
      "A working prototype or detailed business model canvas is mandatory.",
      "Q&A session with the jury will last for 5 minutes post-presentation."
    ]
  },
  'debate': { 
    name: 'Debate', 
    min: 1, 
    max: 2, 
    time: '10:00 AM - 12:00 PM', 
    venue: 'Seminar Hall A',
    rules: [
      "Each speaker is allotted 3 minutes for their constructive speech.",
      "Personal attacks or unparliamentary language will lead to immediate disqualification.",
      "Topics will be given 24 hours prior to the event."
    ]
  },
  'group-dance': { 
    name: 'Group Dance', 
    min: 4, 
    max: 12, 
    time: '03:00 PM - 05:00 PM', 
    venue: 'Main Auditorium',
    rules: [
      "Tracks must be uploaded in MP3 format on the portal by 25th August.",
      "Use of fire, water, or heavy props on stage is strictly prohibited.",
      "Performance duration must be between 4 to 6 minutes."
    ]
  },
  // ... Add the rest of your 12 events here following this exact structure
};