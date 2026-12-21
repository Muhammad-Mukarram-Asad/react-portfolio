import nextPortfolio from "../assets/projects/next-portfolio.webp";
import ecommerce from "../assets/projects/ecommerce.webp";
import sportify from "../assets/projects/sportify.webp";
import blogApp from "../assets/projects/blog-app.webp";
import udemyClone from "../assets/projects/udemy-clone.webp";
import quizApp from "../assets/projects/quiz-app.webp";

export const projects = [
  {
    title: "Sportify — Cricket Scoring App",
    description:
      "Final-year project: a cricket scoring app with a React.js frontend, Node.js/Express.js API and MongoDB database.",
    image: sportify,
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Next.js Portfolio",
    description:
      "A portfolio built with Next.js, Tailwind CSS and Framer Motion, with smooth scrolling and animated sections.",
    image: nextPortfolio,
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "E-commerce Storefront",
    description:
      "A frontend e-commerce store in React.js using the Context API for cart state and React Router for navigation.",
    image: ecommerce,
    tags: ["React.js", "Context API", "React Router"],
  },
  {
    title: "CRUD Blog App",
    description: "A React.js blog for creating, editing, updating and deleting posts, persisted with session storage.",
    image: blogApp,
    tags: ["React.js", "CRUD"],
  },
  {
    title: "Udemy Clone",
    description: "An early layout exercise recreating a course-marketplace landing page with semantic HTML5 and CSS3.",
    image: udemyClone,
    tags: ["HTML5", "CSS3"],
  },
  {
    title: "Web Dev Quiz",
    description: "A 10-question web development quiz built with HTML, CSS and vanilla JavaScript.",
    image: quizApp,
    tags: ["HTML5", "CSS3", "JavaScript"],
  },
];
