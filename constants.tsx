
import React from 'react';
import { Project, Skill, NavItem } from './types';

export const SOCIAL_LINKS = {
  github: "https://github.com/bibiaisha793",
  linkedin: "https://www.linkedin.com/in/bibiaisha-m-s-bibiaisha-m-s-b1b438237",
  instagram: "https://www.instagram.com/jaanuayesha2022/profilecard/?igsh=MTB0OGVubHVlcWF5aQ==",
  email: "mailto:bbibiaishams@gmail.com",
  phone: "tel:+918431457848",
  phoneDisplay: "+91-8431457848",
  resumeUrl: "#" 
};

export const RESUME_DATA = {
  objective: "To actively contribute to the development and growth of the organization where my analytical, technical skills and practical experience could be fully utilized and, in the process, gaining more knowledge and experience to achieve my career objective of being in a responsible position and taking challenging job.",
  personal: {
    dob: "02-05-2003",
    father: "Shaik Ahamad",
    mother: "Shahina",
    maritalStatus: "No",
    gender: "Female",
    languages: ["English", "Kannada", "Hindi"],
    nationality: "Indian"
  },
  education: [
    {
      degree: "Bachelor of Engineering (B.E) in Computer Science & engineering (YOP: 2025)",
      institution: "VTU Belgaum from UBDT Davanagere",
      score: "First class with distinction (80.55% & CGPA: 8.48)",
      location: "Karnataka"
    },
    {
      degree: "Pre-University Course (PUC)",
      institution: "Saint Pauls P U College, Davanagere",
      score: "distinction (97.17%)",
      location: "Karnataka"
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "Karnataka Public School, Bilichod",
      score: "distinction (95.04%)",
      location: "Karnataka"
    }
  ]
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'Java', level: 90, category: 'Programming' },
  { name: 'Spring Boot', level: 85, category: 'Backend' },
  { name: 'JavaScript', level: 80, category: 'Programming' },
  { name: 'HTML/CSS', level: 85, category: 'Web' },
  { name: 'MySQL', level: 80, category: 'Database' },
  { name: 'OOPs', level: 90, category: 'Core CS' },
  { name: 'DSA', level: 75, category: 'Core CS' },
  { name: 'Problem Solving', level: 85, category: 'Core CS' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Percentage and CGPA Calculator',
    description: 'A precision engineering tool designed for VTU students to calculate CGPA, SGPA, and aggregate percentages with high accuracy. It implements specific academic grading algorithms ensuring a reliable performance metric tracking system.',
    tags: ['Java', 'JavaScript', 'Logic Optimization', 'Academic Tech'],
    githubUrl: 'https://github.com/bibiaisha793',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800', 
  },
  {
    id: '2',
    title: 'Interactive Quiz Application',
    description: 'A full-stack dynamic assessment platform allowing users to engage with timed quizzes across various categories. Features real-time scoring, result analysis, and a robust backend built with Spring Boot and MySQL.',
    tags: ['Spring Boot', 'MySQL', 'Full-Stack', 'REST API'],
    githubUrl: 'https://github.com/bibiaisha793',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
  }
];
