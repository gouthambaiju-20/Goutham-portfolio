export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
  fullDescription: string;
  architecture: string;
  features: string[];
  screenshots: string[];
}

export const projects: Project[] = [
  {
    title: "Strike",
    subtitle: "Gaming Community Platform",
    description:
      "Gaming platform with clans, tournaments, authentication and real-time communication.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    image: "/projects/strike.png",
    github: "#",
    demo: "#",
    fullDescription:
      "Strike is a cutting-edge platform designed for esports competitors and casual gaming clans. It lets users organize local tournaments, build custom team spaces, track live bracket statistics, and converse in real time. Built using Socket.io to dispatch events instantly and MongoDB to manage clan structures dynamically.",
    architecture:
      "Client-Server Real-time Architecture using React for client SPA, Express.js for REST services, and Socket.io for bi-directional live communications.",
    features: [
      "Live Clan chat rooms with user presence tracking",
      "Real-time Swiss and Single Elimination tournament bracket updates",
      "Secure JWT-based user authentication and route guards",
      "Interactive Clan administration boards and invite logic",
    ],
    screenshots: ["/projects/strike.png"],
  },

  {
    title: "CitizenPlus",
    subtitle: "Smart Panchayat Governance Platform",
    description:
      "Digital governance platform for grievance management and citizen services.",
    tech: ["React", "Express", "MongoDB"],
    image: "/projects/citizenplus.png",
    github: "#",
    demo: "#",
    fullDescription:
      "CitizenPlus is a smart panchayat governance platform that digitizes town council services. Citizens can register civic issues (potholes, sanitation, street lights), trace progress, and request official documents. Administrators get an analytics panel to map pending tasks, assign field agents, and publish official village notices.",
    architecture:
      "RESTful API Architecture built with Express.js back-end, MongoDB document aggregation schemas, and a responsive React client front-end.",
    features: [
      "Interactive grievance registration with image uploads and category tags",
      "Live progress tracking status (Submitted, Assigned, In Progress, Resolved)",
      "Admin moderator console for grievance mapping and agent dispatching",
      "Public announcement board with real-time push alerts",
    ],
    screenshots: ["/projects/citizenplus.png"],
  },

  {
    title: "IT Fest Management System",
    subtitle: "Event Management Platform",
    description:
      "Online platform for event registration, judge allocation and result publishing.",
    tech: ["Django", "SQLite"],
    image: "/projects/itfest.png",
    github: "#",
    demo: "#",
    fullDescription:
      "IT Fest Management System coordinates academic tech competitions and hackathons. It manages student team registrations, automates judge grading sheets, aggregates points across diverse events, and prints real-time leaderboards. The solution eliminates manual score aggregation errors during fast-paced college festivals.",
    architecture:
      "Django MVC Pattern utilizing the Django ORM for SQL transactions, integrated SQLite relational database, and server-side HTML template rendering.",
    features: [
      "Custom registration forms with validation rules for team members",
      "Automated judge grading allocation and rubric scoring forms",
      "Live festival leaderboard publishing with automatic tie-breakers",
      "PDF score sheet generator and event statistics dashboard",
    ],
    screenshots: ["/projects/itfest.png"],
  },
];
