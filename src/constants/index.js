import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  infuzex,
  iiitm,
  carrent,
  jobit,
  tripguide,
  threejs,
  social,
} from '../assets';

export const navLinks = [
  {
    id: 'about',
    title: 'About',
  },
  {
    id: 'work',
    title: 'Work',
  },
  {
    id: 'contact',
    title: 'Contact',
  },
  {
    id: 'https://drive.google.com/file/d/1EV7Sa877Av9iG1pXDkG2_-_qENgLrCro/view?usp=sharing',
    title: 'Resume',
  },
];

const services = [
  {
    title: 'Fullstack Developer',
    icon: web,
  },
  {
    title: 'Meachine Learning Enthusiast',
    icon: backend,
  },
  {
    title: 'Competitive Programmer',
    icon: creator,
  },
];

const technologies = [
  {
    name: 'HTML 5',
    icon: html,
  },
  {
    name: 'CSS 3',
    icon: css,
  },
  {
    name: 'JavaScript',
    icon: javascript,
  },
  {
    name: 'React JS',
    icon: reactjs,
  },
  {
    name: 'Redux Toolkit',
    icon: redux,
  },
  {
    name: 'Tailwind CSS',
    icon: tailwind,
  },
  {
    name: 'Node JS',
    icon: nodejs,
  },
  {
    name: 'MongoDB',
    icon: mongodb,
  },
  {
    name: 'TypeScript',
    icon: typescript,
  },
  {
    name: 'git',
    icon: git,
  },
];

const experiences = [
  {
    title: 'Full stack Developer',
    company_name: 'Infuzex Ventures',
    icon: infuzex,
    iconBg: '#E6DEDD',
    date: 'Aug 2023 - Present',
    points: [
      'Developed and maintained a multi-level cross-language academics management system using React.js, NodeJS having 50,000+ registered users.',
      'Integrated 25+ REST APIs with the ReactJS. Developed efficient backend scripts for various user activities.',
      'Implemented responsive design and ensuring cross-browser compatibility.',
      'Participated in providing constructive ideas that lead to a scalable backend to exchange data using REST APIs',
    ],
  },
  {
    title: 'Research Intern',
    company_name: 'IIIT Gwalior',
    icon: iiitm,
    iconBg: '#383E56',
    date: 'May 2023 - Jul 2023',
    points: [
      'Developed a violence detection hybrid fusion model, by effectively combining spatial insights from CNNs',
      'Delivered an impressive 17% increase in accuracy.',
      'Implemented advanced 3D Convolutional Neural Networks to analyze dynamic spatiotemporal patterns',
      'Enhancing the precision and robustness of violence detection algorithms.',
    ],
  },
];

const projects = [
  {
    name: 'Ecochamber Characterisation and Mitigation',
    description:
      'This project involved building scale-free social networks in NetworkX to simulate PageRank-weighted opinion dynamics over 100 steps across 42 nodes, incorporating structural hole detection via betweenness centrality.The effectiveness of structural hole spanners was quantified through homophily/heterophily patterns (EI-Index), clustering coefficients, Louvain-based community detection, and comparative simulations that visualized opinion trajectory shifts, volatility reduction, and enhanced cross-group exposure using matplotlib/seaborn dashboards',
    tags: [
      {
        name: 'OpinionDynamics(HK+PageRank,FJ)',
        color: 'blue-text-gradient',
      },
      {
        name: 'NetworkX',
        color: 'green-text-gradient',
      },
      {
        name: 'Matplotlib/seaborn',
        color: 'pink-text-gradient',
      },
    ],
    image: carrent,
    source_code_link: 'https://github.com/Rajshekar-246/Echochamber-one',
  },
  {
    name: 'Portfolio Website',
    description: 'A Three.JS based personal portfolio application',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'threejs',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwindcss',
        color: 'pink-text-gradient',
      },
    ],
    image: jobit,
    source_code_link: 'https://github.com/KarthikSharma-7/portfolio',
  },
  {
    name: 'Food Restaurant Website',
    description:
      'A Food Restaurant web application, where users can search Restaurant Name/Country Name to Find , can Select Food Items from menu And Can Order Food. Authentication and Authorization are taken care of to keep the user identity private.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'Nodejs',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwindcss',
        color: 'pink-text-gradient',
      },
      {
        name: 'MongoDB',
        color: 'blue-text-gradient',
      },
      {
        name: 'Typescript',
        color: 'green-text-gradient',
      },
      {
        name: 'Cloudinary',
        color: 'pink-text-gradient',
      },
      {
        name: 'Zustand',
        color: 'blue-text-gradient',
      },
      {
        name: 'Stripe',
        color: 'green-text-gradient',
      },
    ],
    image: social,
    source_code_link: 'https://github.com/Rajshekar-246/Mern-FoodApp',
  },
  {
    name: 'Student Teacher Appointment Booking System',
    description:
      'A web application that facilitates the booking of appointments between students and teachers. Users can view available time slots, book appointments, and manage their bookings. The system includes authentication and authorization features to ensure user privacy.',
    tags: [
      {
        name: 'react',
        color: 'blue-text-gradient',
      },
      {
        name: 'Nodejs',
        color: 'green-text-gradient',
      },
      {
        name: 'tailwindcss',
        color: 'pink-text-gradient',
      },
      {
        name: 'MongoDB',
        color: 'blue-text-gradient',
      },
    ],
    image: social,
    source_code_link: 'https://github.com/Rajshekar-246/StudenTeacherAppointmentBookingRaj',
  },
];

export { services, technologies, experiences, projects };
