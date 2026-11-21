import portrait from "./assets/portrait.jpg";
import leetcode3d from "./assets/leetcode-3d.png";
import LeetCodeIcon from "./components/LeetCodeIcon";
import { Code2, Globe, Database, Layers, Bot, Wrench, Linkedin, Github, Mail, Trophy, Medal, Award, Flag, Presentation, GraduationCap } from "lucide-react";

export const profile = {
  name: "Tharun Balaji",
  email: "tharunbalaji130507@gmail.com",
  phone: "+91 8940511357",
  showPhone: false, // set true to show your phone number on the Contact section
  location: "Erode, Tamil Nadu, India",
  photo: portrait, // src/assets/portrait.jpg - replace that file to change it
  resume: "/Tharun_Balaji_Resume.docx", // file lives in /public
  links: {
    linkedin: "https://www.linkedin.com/in/tharun-balaji-26a462336/",
    leetcode: "https://leetcode.com/u/tharun_balaji_1305/",
    github: "", // TODO: add your GitHub profile URL (it is not on your resume)
  },
  roles: ["Full-Stack Developer", "AI and ML enthusiast", "Robotics and IoT builder"],
  intro: "Computer Science undergraduate building end-to-end software across AI, robotics and smart agriculture, from ML-driven web platforms to autonomous ROS 2 rovers.",
  summary: [
    "I am a Computer Science undergraduate at Nandha Engineering College with a CGPA of 8.89 and a strong foundation in software development, data structures and algorithms, and object-oriented programming.",
    "I like designing scalable, efficient software for real-world problems, and I have built end-to-end applications across AI, robotics and smart agriculture. My work has been recognised at national-level hackathons and innovation competitions, including a Best Innovator Award presented by an ISRO scientist.",
  ],
  stats: [["8.89", "CGPA"], ["600+", "LeetCode problems solved"], ["4", "end-to-end projects"], ["5", "awards and competition placements"]],
  interests: ["AI and ML", "Robotics", "Smart agriculture", "Software development", "Computer vision", "IoT"],
  languages: ["Tamil", "English"],
  hobbies: ["Travel", "Robotics and embedded systems", "Coding challenges", "Games"],
};

export const skills = [
  { title: "Languages", icon: Code2, items: ["Python", "Java", "C"] },
  { title: "Web", icon: Globe, items: ["HTML", "CSS", "JavaScript"] },
  { title: "Database", icon: Database, items: ["MySQL"] },
  { title: "CS fundamentals", icon: Layers, items: ["Data structures and algorithms", "OOP", "DevOps"] },
  { title: "AI and robotics", icon: Bot, items: ["Machine learning", "ROS 2", "Computer vision", "GPS navigation"] },
  { title: "Tools", icon: Wrench, items: ["Git", "GitHub", "VS Code", "Antigravity"] },
];

// Add `github` and/or `demo` URLs to a project and the buttons appear automatically.
export const projects = [
  {
    title: "ThinAI360 AI", tag: "Smart agriculture", github: "", demo: "",
    description: "An AI-powered agriculture platform that combines soil, weather, water availability and market analytics to recommend the right crops, turning farm data into confident decisions.",
    features: ["Intelligent crop recommendations", "Disease and pest advisory", "Multilingual guidance", "Weather alerts", "Labour and machinery booking", "Marketplace"],
    tech: ["Python", "ML", "SQL", "HTML/CSS/JS"],
  },
  {
    title: "AI Agricultural Rover", tag: "Robotics", github: "", demo: "",
    description: "An autonomous ROS 2 rover that plans its own routes and monitors crops with AI assistance.",
    features: ["A* path planning", "GPS localization", "Live video streaming", "AI-assisted crop monitoring"],
    tech: ["ROS 2", "Python", "Computer vision", "GPS"],
  },
  {
    title: "Biosphere Collar", tag: "Livestock monitoring", github: "", demo: "",
    description: "An AI-powered smart collar that tracks cattle health and activity using IoT sensors and real-time data analysis.",
    features: ["Location, activity and temperature monitoring", "Early detection of abnormal behaviour and health conditions", "Real-time alerts and tracking for livestock management"],
    tech: ["Python", "AI/ML", "IoT", "GPS", "Sensors"],
  },
  {
    title: "Zero Waste", tag: "Waste management", github: "", demo: "",
    description: "An AI and IoT smart waste management system that makes collection smarter and recycling rewarding.",
    features: ["Smart-bin monitoring", "GPS route optimization", "AI chatbot", "Eco-reward features"],
    tech: ["AI", "IoT", "GPS"],
  },
];

// Your resume lists no work experience or internships, so this stays empty and the
// section is hidden. Add entries like { role, org, period, points: [] } and it appears.
export const experience = [];

export const education = {
  degree: "B.E. Computer Science and Engineering",
  institution: "Nandha Engineering College, Erode",
  period: "", // TODO: add study dates, e.g. "2023 - 2027" (not on your resume)
  scores: [["CGPA", "8.89 / 10"], ["Class XII", "88%"], ["Class X", "75%"]],
};

export const achievements = [
  { title: "Best Innovator Award", detail: "Presented by an ISRO scientist", icon: Award },
  { title: "2nd Prize", detail: "Nandha Hackathon 4.0", icon: Trophy },
  { title: "Finalist", detail: "IIT Madras Idea to Impact", icon: Medal },
  { title: "Top 32 teams", detail: "The Next G.D. Naidu Challenge", icon: Medal },
  { title: "District-level qualifier", detail: "Nimirthunil Hackathon", icon: Flag },
  { title: "Industry presentation", detail: "Presented solutions to Titan industry experts", icon: Presentation },
  { title: "NPTEL Cloud Computing", detail: "Elite Silver certification", icon: GraduationCap },
  {
    title: "600+ LeetCode problems",
    detail: "Data structures and algorithms practice",
    icon: LeetCodeIcon,
    href: profile.links.leetcode,
    isLeetCode: true,
  },
];

export const socials = [
  { label: "LinkedIn", href: profile.links.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.links.github, icon: Github },
  { label: "LeetCode", href: profile.links.leetcode, icon: LeetCodeIcon },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
].filter((s) => s.href);

export { leetcode3d };
