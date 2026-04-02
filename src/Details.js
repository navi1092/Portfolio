// Logo images
import logogradient from "./assets/logo.svg";
import logo from "./assets/logo2.svg";

// Profile Image (replace this file with your image)
import profile from "./assets/profile.jpg";

// Tech stack images
import html from "./assets/techstack/html.png";
import css from "./assets/techstack/css.png";
import sass from "./assets/techstack/sass.png";
import js from "./assets/techstack/js.png";
import react from "./assets/techstack/react.png";
import redux from "./assets/techstack/redux.png";
import tailwind from "./assets/techstack/tailwind.png";
import bootstrap from "./assets/techstack/bootstrap.png";
import vscode from "./assets/techstack/vscode.png";
import github from "./assets/techstack/github.png";
import git from "./assets/techstack/git.png";
import npm from "./assets/techstack/npm.png";
import postman from "./assets/techstack/postman.png";
import figma from "./assets/techstack/figma.png";

// Project Images (keep these same or replace later)
import projectImage1 from "./assets/projects/project1.jpg";
import projectImage2 from "./assets/projects/project2.jpg";
import projectImage3 from "./assets/projects/project3.jpg";

// Logos
export const logos = {
  logogradient: logogradient,
  logo: logo,
};

// PERSONAL DETAILS
export const personalDetails = {
  name: "Naveen M. Salian",
  tagline: "Full Stack Developer | React | React Native | Fintech",
  img: profile,
  about: `Full Stack Developer with 2+ years of experience in MERN stack and React Native. 
  Specialized in fintech applications, payment gateway integration and cloud deployment. 
  Strong banking background gives deep understanding of financial systems and transactions.`,
};

// SOCIAL LINKS
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/naveen-salian-961548105",
  github: "https://github.com/navi1092",
  twitter: "",
  instagram: "",
};

// WORK EXPERIENCE
export const workDetails = [
  {
    Position: "Junior Developer",
    Company: "INBI NextGen Innovations Pvt. Ltd.",
    Location: "India",
    Type: "Full Time",
    Duration: "June 2025 – Present",
  },
  {
    Position: "Junior Web Developer",
    Company: "Swinkpay Fintech Pvt. Ltd.",
    Location: "India",
    Type: "Full Time",
    Duration: "Jan 2023 – Sep 2023",
  },
  {
    Position: "Relationship Assistant",
    Company: "Bharat Co-operative Bank",
    Location: "India",
    Type: "Full Time",
    Duration: "Jun 2018 – Jan 2022",
  },
];

// EDUCATION
export const eduDetails = [
  {
    Position: "Master of Computer Applications (MCA)",
    Company: "N.M.A.M Institute of Technology",
    Location: "Nitte",
    Type: "Full Time",
    Duration: "2014 – 2017",
  },
  {
    Position: "Bachelor of Science (B.Sc)",
    Company: "Mangalore University",
    Location: "Karnataka",
    Type: "Full Time",
    Duration: "2011 – 2013",
  },
];

// TECH STACK (DO NOT CHANGE STRUCTURE)
export const techStackDetails = {
  html: html,
  css: css,
  js: js,
  react: react,
  redux: redux,
  sass: sass,
  tailwind: tailwind,
  bootstrap: bootstrap,
  vscode: vscode,
  postman: postman,
  npm: npm,
  git: git,
  github: github,
  figma: figma,
};

// PROJECTS
export const projectDetails = [
  {
    title: "Unigs Mobile App",
    image: projectImage1,
    description: `Society management mobile app where users can view account details, transaction history and request fund transfers. Integrated payment gateway (CC Avenue) and handled deployment.`,
    techstack: "React Native",
    previewLink: "#",
    githubLink: "#",
  },
  {
    title: "Merchant Onboarding System",
    image: projectImage2,
    description: `Web portal for merchant onboarding, QR generation, reporting and transaction management. Integrated payment gateways and handled production support.`,
    techstack: "React, Redux, Tailwind",
    previewLink: "#",
    githubLink: "#",
  },
  {
    title: "Hungry Bites",
    image: projectImage3,
    description: `Food delivery application like Swiggy/Zomato with authentication, REST APIs and payment flow using MERN stack.`,
    techstack: "MERN Stack",
    previewLink: "#",
    githubLink: "https://github.com/navi1092",
  },
];

// CONTACT
export const contactDetails = {
  email: "navee1092@gmail.com",
  phone: "9611084405",
};