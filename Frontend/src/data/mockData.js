export const mockRequests = [
  {
    id: 1,
    title: "Need help",
    description: "helpn needed",
    category: "Web Development",
    urgency: "High",
    status: "Solved",
    author: "Ayesha Khan",
    location: "Karachi",
    helpers: 1,
    tags: []
  },
  {
    id: 2,
    title: "Need help making my portfolio responsive before demo day",
    description: "My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.",
    category: "Web Development",
    urgency: "High",
    status: "Solved",
    author: "Sara Noor",
    location: "Karachi",
    helpers: 1,
    tags: ["HTML/CSS", "Responsive", "Portfolio"]
  },
  {
    id: 3,
    title: "Looking for Figma feedback on a volunteer event poster",
    description: "I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.",
    category: "Design",
    urgency: "Medium",
    status: "Open",
    author: "Ayesha Khan",
    location: "Lahore",
    helpers: 1,
    tags: ["Figma", "Poster", "Design Review"]
  },
  {
    id: 4,
    title: "Need mock interview support for internship applications",
    description: "Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.",
    category: "Career",
    urgency: "Low",
    status: "Solved",
    author: "Sara Noor",
    location: "Remote",
    helpers: 2,
    tags: ["Interview Prep", "Career", "Frontend"]
  }
];

export const mockMessages = [
  {
    id: 1,
    from: "Ayesha Khan",
    to: "Sara Noor",
    text: "I checked your portfolio request. Share the breakpoint screenshots and I can suggest fixes.",
    time: "09:45 AM",
    status: "unread"
  },
  {
    id: 2,
    from: "Hassan Ali",
    to: "Ayesha Khan",
    text: "Your event poster concept is solid. I would tighten the CTA and reduce the background texture.",
    time: "11:10 AM",
    status: "read"
  }
];

export const mockNotifications = [
  { id: 1, title: '"Need help" was marked as solved', type: "Status", time: "Just now", status: "unread" },
  { id: 2, title: 'Ayesha Khan offered help on "Need help"', type: "Match", time: "Just now", status: "unread" },
  { id: 3, title: 'Your request "Need help" is now live in the community feed', type: "Request", time: "Just now", status: "unread" },
  { id: 4, title: '"Need help making my portfolio responsive..." was marked as solved', type: "Status", time: "Just now", status: "unread" },
  { id: 5, title: 'New helper matched to your responsive portfolio request', type: "Match", time: "12 min ago", status: "unread" },
  { id: 6, title: 'Your trust score increased after a solved request', type: "Reputation", time: "1 hr ago", status: "unread" },
  { id: 7, title: 'AI Center detected rising demand for interview prep', type: "Insight", time: "Today", status: "read" }
];

export const mockUsers = [
  {
    id: "ayesha",
    name: "Ayesha Khan",
    location: "Karachi",
    role: "Both",
    trustScore: 100,
    contributions: 35,
    skills: ["Figma", "UI/UX", "HTML/CSS", "Career Guidance"],
    badges: ["Design Ally", "Fast Responder", "Top Mentor"],
    interests: ["Hackathons", "UI/UX", "Community Building"]
  },
  {
    id: "hassan",
    name: "Hassan Ali",
    location: "Lahore",
    role: "Helper",
    trustScore: 88,
    contributions: 24,
    skills: ["JavaScript", "React", "Git/GitHub"],
    badges: ["Code Rescuer", "Bug Hunter"],
    interests: ["Open Source", "Scalability"]
  },
  {
    id: "sara",
    name: "Sara Noor",
    location: "Karachi",
    role: "Requester",
    trustScore: 74,
    contributions: 11,
    skills: ["Python", "Data Analysis"],
    badges: ["Community Voice"],
    interests: ["Data Science", "AI"]
  }
];
