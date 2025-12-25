
import React from 'react';
import { Product, Project, TeamMember } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Advanced Fire Detection Systems',
    category: 'Active',
    description: 'Intelligent smoke and heat sensors with wireless integration and cloud monitoring.',
    image: 'https://picsum.photos/seed/fire1/600/400',
    features: ['Real-time Alerts', 'High Sensitivity', 'Cloud Sync']
  },
  {
    id: '2',
    name: 'High-Pressure Suppression Systems',
    category: 'System',
    description: 'Clean agent suppression systems designed for data centers and critical infrastructure.',
    image: 'https://picsum.photos/seed/fire2/600/400',
    features: ['Eco-Friendly', 'Fast Acting', 'Zero Residue']
  },
  {
    id: '3',
    name: 'Industrial Grade Extinguishers',
    category: 'Active',
    description: 'Comprehensive range of ABC, CO2, and Foam extinguishers for every hazard level.',
    image: 'https://picsum.photos/seed/fire3/600/400',
    features: ['Durable Build', 'Easy Operation', 'Certified']
  },
  {
    id: '4',
    name: 'Passive Fire Sealants',
    category: 'Passive',
    description: 'Intumescent seals and fire-stopping materials to prevent smoke and flame migration.',
    image: 'https://picsum.photos/seed/fire4/600/400',
    features: ['Heat Expansion', 'Long Lasting', 'Compliant']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Skyline Metro Tower',
    client: 'Urban Dev Corp',
    location: 'Kuala Lumpur',
    year: '2023',
    status: 'Completed',
    image: 'https://picsum.photos/seed/proj1/800/600',
    scope: ['Sprinkler Installation', 'Alarm Integration', 'Maintenance Contract']
  },
  {
    id: 'p2',
    title: 'Coastal Logistics Hub',
    client: 'Global Logistics Inc.',
    location: 'Penang Port',
    year: '2024',
    status: 'Ongoing',
    image: 'https://picsum.photos/seed/proj2/800/600',
    scope: ['Pump Room Setup', 'Fire Hydrant System', 'Consultancy']
  },
  {
    id: 'p3',
    title: 'Heritage Mall Refurbishment',
    client: 'Heritage Group',
    location: 'Melaka',
    year: '2023',
    status: 'Completed',
    image: 'https://picsum.photos/seed/proj3/800/600',
    scope: ['Legacy System Upgrade', 'Gas Suppression System']
  },
  {
    id: 'p4',
    title: 'Cyberjaya Data Center',
    client: 'TechLink Solutions',
    location: 'Cyberjaya',
    year: '2024',
    status: 'Ongoing',
    image: 'https://picsum.photos/seed/dc1/800/600',
    scope: ['Gas Suppression', 'VESDA Detection']
  },
  {
    id: 'p5',
    title: 'Northern Pharma Plant',
    client: 'MediChem Industries',
    location: 'Kedah',
    year: '2023',
    status: 'Completed',
    image: 'https://picsum.photos/seed/plant1/800/600',
    scope: ['Industrial Sprinklers', 'Fire Curtain Installation']
  },
  {
    id: 'p6',
    title: 'Borneo Resort & Spa',
    client: 'Wilderness Retreats',
    location: 'Kota Kinabalu',
    year: '2022',
    status: 'Completed',
    image: 'https://picsum.photos/seed/resort1/800/600',
    scope: ['Hydrant System', 'Portable Extinguishers']
  },
  {
    id: 'p7',
    title: 'Vantage Office Suites',
    client: 'Asset Holdings',
    location: 'Johor Bahru',
    year: '2024',
    status: 'Ongoing',
    image: 'https://picsum.photos/seed/office1/800/600',
    scope: ['Smart Alarm Integration', 'Emergency Lighting']
  },
  {
    id: 'p8',
    title: 'Central Logistics Park',
    client: 'Rapid Delivery Co.',
    location: 'Shah Alam',
    year: '2023',
    status: 'Completed',
    image: 'https://picsum.photos/seed/log1/800/600',
    scope: ['Foam System', 'Risk Assessment']
  },
  {
    id: 'p9',
    title: 'Merdeka Plaza Extension',
    client: 'Public Works Dept',
    location: 'Kuala Lumpur',
    year: '2024',
    status: 'Ongoing',
    image: 'https://picsum.photos/seed/plaza1/800/600',
    scope: ['Upgraded Pump Room', 'Automatic Sprinklers']
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 't1',
    name: 'Dr. Adrian Chen',
    role: 'Managing Director / CEO',
    department: 'Executive',
    level: 0,
    image: 'https://picsum.photos/seed/man1/400/400',
    bio: '25 years of engineering expertise in fire safety regulations.'
  },
  {
    id: 't2',
    name: 'Sarah Tan',
    role: 'Operations Director',
    department: 'Operations',
    level: 1,
    image: 'https://picsum.photos/seed/woman1/400/400',
    bio: 'Specializes in project logistics and multi-site safety coordination.'
  },
  {
    id: 't3',
    name: 'Marcus Wong',
    role: 'Head of Engineering',
    department: 'Technical',
    level: 1,
    image: 'https://picsum.photos/seed/man2/400/400',
    bio: 'Lead designer for high-rise suppression systems.'
  },
  {
    id: 't4',
    name: 'Linda Lopez',
    role: 'Compliance Manager',
    department: 'Quality Assurance',
    level: 2,
    image: 'https://picsum.photos/seed/woman2/400/400',
    bio: 'Ensures all products meet international UL/FM standards.'
  },
  {
    id: 't5',
    name: 'Kevin Lim',
    role: 'Senior Project Manager',
    department: 'Operations',
    level: 2,
    image: 'https://picsum.photos/seed/man3/400/400',
    bio: 'Oversees site implementations and safety compliance on-field.'
  },
  {
    id: 't6',
    name: 'Siti Nurhaliza',
    role: 'Lead Fire Auditor',
    department: 'Technical',
    level: 2,
    image: 'https://picsum.photos/seed/woman3/400/400',
    bio: 'Expert in NFPA standards and BOMBA safety audits.'
  }
];

export const CERT_LOGOS = [
  { name: 'UL Listed', url: '/images/cert.jpg' },
  { name: 'FM Global', url: '/images/cert.jpg' },
  { name: 'ISO 9001', url: '/images/cert.jpg' },
  { name: 'BOMBA Malaysia', url: '/images/cert.jpg' }
];

export const PARTNERS = [
  { name: 'Sunway Group', logo: '/logo/sunway.png' },
  { name: 'Sime Darby', logo: '/logo/sime-darby.png' },
  { name: 'Gamuda', logo: '/logo/gamuda.webp' },
  { name: 'EcoWorld', logo: '/logo/ecoworld.svg' },
  { name: 'UEM Sunrise', logo: '/logo/uem.jpg' }
];
