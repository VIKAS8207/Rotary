// src/data/events.ts
import { StaticImageData } from 'next/image';

// 1. Import your event icons/images here
import iconShineTank from '@/assets/drive-shine.png';
import iconDebate from '@/assets/drive-debate.png';
import iconGroupDiscusion from '@/assets/drive-group.png';
import iconOpen from '@/assets/drive-open.png';
import iconMaths from '@/assets/drive-math.png';
import iconQuiz from '@/assets/drive-quiz.png';
import iconRubics from '@/assets/drive-cube.png';
import iconChess from '@/assets/drive-chess.png';
import iconDance from '@/assets/drive-dance.png';
import iconRock from '@/assets/drive-rock.png';
import iconDraw from '@/assets/drive-draw.png';
import iconStar from '@/assets/drive-star.png';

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
    icon: iconDebate,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle SectionOnly",
      "• MAXIMUM 2 STUDENTS FROM EACH SCHOOL",
      "<strong>Format:</strong>",
      "• Each student has to prepare for and against the topic both FOR ALL THE THREE ABOVE TOPICS",
      "• First round will befor and against the Debate",
      "• Final round will be rebuttal roundamong shortlisted students from 1 round",
      "<strong>Topics:</strong>",
      "• Whether social media should be banned for children below 16 yrs ",
      "• Tourism causes more harm than good to local communities and environments",
      "• Should the use of AI tools like ChatGPT be allowed in schools",
    ]
  },

  'group-discussion': {
    id: '03',
    name: 'Group Discussion',
    slug: 'group-discussion',
    time: '',
    venue: '',
    min: 1,
    max: 2,
    icon: iconGroupDiscusion,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle & SeniorSection Only",
      "• Maximum-2 students from each school",
      "<strong>Format:</strong>",
      "• In the preliminary round we will have aGroup Discussionamong students",
      "• Students shortlisted from Preliminary Roundwill have a group discussion in theFinal Round",
      "• Topics of Group Discussion will be Given on spot",
      "• Use of Electronic/Mobile/Tabs not allowed",
      "<strong>Topics:</strong>",
      "•  Students will be given 2 min on spot to prepare and the Group discussion will take place for 10 min ",
    ]
  },

  'open-your-mind': {
    id: '04',
    name: 'Open Your Mind',
    slug: 'open-your-mind',
    time: '',
    venue: '',
    min: 1,
    max: 4,
    icon: iconOpen,
    rules: [
      "<strong>Eligibility:</strong>",
      "• SeniorSection Only",
      "• MAXIMUM 4 STUDENTS FROM EACH SCHOOL",
      "<strong>Format:</strong>",
      "• It'll be a “Picture Perception” round. A picture will be shown to the students for 1 min and they have to speak about it for 2 mins",
      "• Final round will be a case study round among shortlisted students from first round.",
      "• Use of Electronic/Mobile/Tabs not allowed and anyone found using will be disqualified",
    ]
  },

  'mathematical-aptitude': {
    id: '05',
    name: 'Mathematical Aptitude',
    slug: 'mathematical-aptitude',
    time: '',
    venue: '',
    min: 2,
    max: 4,
    icon: iconMaths,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle and SeniorSection both.",
      "• MAXIMUM MIDDLE SECTION - 2 & SENIOR SECTION 2 STUDENTS FROM EACH SCHOOL",
      "<strong>Format:</strong>",
      "• There will be Preliminary MCQ round",
      "• Shortlisted students from Preliminary round will have second and final roundwhich will be MCQ again.",
      "• Use of Electronic/Mobile/Tabs not allowed",
      "<strong>Topics:</strong>",
      "• Students will be given 2 min on spot to prepare and the Group discussion will take place for 10 min",
    ]
  },

  'quiz': {
    id: '06',
    name: 'Quiz',
    slug: 'quiz',
    time: '',
    venue: '',
    min: 1,
    max: 2,
    icon: iconQuiz,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle and SeniorSection both.",
      "• Maximum 1 Team Of 2 Members From Middle Abd 1 Team Of 2 Members From Senior Section From Each Schoo",
      "<strong>Format:</strong>",
      "• First round of elimination will be MCQ",
      "• Second round will be played among shortlisted team from 1 round which will be conducted by quiz master",
      "• Use of Electronic/Mobile/Tabs not allowed",
    ]
  },


  'rubiks-cube': {
    id: '07',
    name: "Rubik's Cube",
    slug: 'rubiks-cube',
    time: '',
    venue: '',
    min: 3,
    max: 6,
    icon: iconRubics,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle and SeniorSection both.",
      "• Maximum Number Of Student From Each School Middle -3, Senior-3",
      "<strong>Format:</strong>",
      "• 3x3 Cubes will be provided by us. Own cube not allowed.",
      "• There will be 2 rounds, Elimination and Final.",
      "• All round winners will be decided on timing criteria.",
    ]
  },

  'chess': {
    id: '08',
    name: 'Chess',
    slug: 'chess',
    time: '',
    venue: '',
    min: 1,
    max: 1,
    icon: iconChess,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle and SeniorSection both.",
      "• Maximum Number Of Student From Each School Middle -3 & Senior - 3",
      "<strong>Format:</strong>",
      "• Games will be played as per international rules.",
      "• It will be a knockout tournament.",
      "• Arbiter's decision will be final.",
      "• Use of Electronic/Mobile/Tabs not allowed",
    ]
  },

  'group-dance': {
    id: '09',
    name: 'Group Dance',
    slug: 'group-dance',
    time: '',
    venue: '',
    min: 4,
    max: 12,
    icon: iconDance,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle and SeniorSection both.",
      "• Maximum 1 Team Of Middle & 1 Team Of Senior Section From Each School. Max 14 Students In One Team",
      "<strong>Format:</strong>",
      "• Maximum Time allowed: 3 Minutes For Each Group",
      "• Negative marking in case time limit exceeds.",
      "• All music/tracks/songs/presentations have to uploaded on the “Upload Media” section on the registration website link given above. Carry a copy on Pen Drive as a backup.",
      "• Use of props that are considered dangerous, messy or could cause potential harm or disruptions such as dry colours, weapons, sharp objects, flower petals and materials which could leave residue on stage is strictly prohibited"
    ]
  },

  'rock-the-band': {
    id: '10',
    name: 'Rock The Band',
    slug: 'rock-the-band',
    time: '',
    venue: '',
    min: 3,
    max: 7,
    icon: iconRock,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle and SeniorSection both.",
      "• MAXIMUM 1 TEAM FROM EACH SCHOOL COMPRISING OF MIN 2 AND MAX 7 MEMBERS",
      "<strong>Format:</strong>",
      "• Students have to bring their own musical instruments",
      "• Time limit for each performance will 4 minutes.",
      "• Band will be given additional time of 3 minutes to tune their instruments.",
      "• Students must bring instruments which do not need extra time for tuning.",
      "• Judgment will be given based on music, singing will be not considered for judgment. Vocals are not allowed in rock the band. It's purely instrumental prowess evaluation competition",
    ]
  },

  'drawing': {
    id: '11',
    name: 'Drawing',
    slug: 'drawing',
    time: '',
    venue: '',
    min: 1,
    max: 3,
    icon: iconDraw,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle Section Only",
      "• Maximum Number Of Student From Each School Middle -3",
      "<strong>Format:</strong>",
      "• Drawing sheet will be provided by the Organizers.",
      "• Use of Oil, Water & Pastel colors only allowed.",
      "• Students need to bring their own colors.",
      "• Students need to bring their own colors.",
    ]
  },

  'secret-super-star': {
    id: '12',
    name: 'Secret Super Star',
    slug: 'secret-super-star',
    time: '',
    venue: '',
    min: 1,
    max: 1,
    icon: iconStar,
    rules: [
      "<strong>Eligibility:</strong>",
      "• Middle and SeniorSection both.",
      "• MAXIMUM NUMBER OF STUDENT FROM EACH SCHOOL SENIOR-1, MIDDLE -1",
      "<strong>Format:</strong>",
      "• It is a solo singing competition only, no chorus is allowed.",
      "• Students have to bring their own musical instrument/karaoke track for background music.",
      "• Not required to upload media online.",
      "• Max time limit of each performance will be 3 minutes",
    ]
  }
};