// All site content lives here. Edit this file to update the page.

export const person = {
  name: "Jing Chen",
  fullName: "Yi-Chun (Jing) Chen",
  headline: "I build backends where the numbers have to be right.",
  intro:
    "I'm Jing, a software engineer finishing a master's at Carnegie Mellon. I've worked on bookings, payments and event pipelines, the kind of code that fails quietly unless someone checks.",
  email: "jingchenyc@gmail.com",
  resume: `${process.env.PUBLIC_URL}/Jing-Chen-Resume.pdf`,
  links: [
    {label: "GitHub", url: "https://github.com/jingchenyc"},
    {label: "LinkedIn", url: "https://www.linkedin.com/in/yi-chun-chen-tw/"}
  ]
};

export const eyepal = {
  title: "EyePal",
  summary:
    "A Chrome extension that reminds you to look away from your screen. It skips the reminder when you're in a meeting or fullscreen, and a small tree grows with each break you finish.",
  detail:
    "Vanilla JavaScript on Manifest V3. The timer survives service worker restarts, everything stays in local storage, and CI drives the real extension in Chromium.",
  links: [
    {
      label: "Chrome Web Store",
      url: "https://chromewebstore.google.com/detail/ggnajgjcjloiniedlnimamegnmohffoe"
    },
    {
      label: "Source",
      url: "https://github.com/jingchenyc/EyePal-Chrome-Extension"
    }
  ]
};

export const projects = [
  {
    title: "New York trip assistant",
    stack: "LangGraph, Vertex AI, XGBoost, RAG",
    text: "Answers two kinds of questions and routes them differently. Taxi fares go to a trained model; questions about sights are answered from retrieved sources. The language model never guesses a price."
  },
  {
    title: "Chat app, split into services",
    stack: "Spring Boot, Kubernetes, Helm, GitHub Actions",
    text: "Broke a monolith into three services that deploy on their own to GKE and AKS, with health-based routing between the two clouds. Docker images came out about 75% smaller."
  }
];

export const projectsNote =
  "Both are course projects, so the code stays private. I'm glad to walk through the design.";

export const experience = [
  {
    company: "TikTok",
    role: "Software Engineer Intern in Testing",
    date: "May – Aug 2026",
    points: [
      "Built a Kafka pipeline that recalculates daily screen time from raw events and flags mismatches with production.",
      "Added event replay, so a mismatch can be reproduced in a test environment and the fix checked against the same input.",
      "Automated regression tests for more than 50 Digital Wellbeing APIs with Python and pytest."
    ]
  },
  {
    company: "SpeakDuo",
    role: "Software Engineer Intern",
    date: "Jan – May 2025",
    points: [
      "Built a multi-stage Celery pipeline that turns over 3,000 hours of lesson recordings a month into AI feedback.",
      "Cut the recovery script's peak memory by 75% with database-side filtering and cursor batching."
    ]
  },
  {
    company: "Firewall Enterprise",
    role: "Software Engineer",
    date: "Nov 2023 – Aug 2024",
    points: [
      "Built booking APIs in Laravel, using MySQL transactions and row locks to prevent overlapping reservations.",
      "Integrated NewebPay with signature checks and safe handling of repeated callbacks, so no payment is confirmed twice."
    ]
  },
  {
    company: "TAITRA",
    role: "Accounting Specialist",
    date: "May 2021 – Jul 2022",
    points: [
      "Automated a manual data entry process with Python, saving 60% of the time it took."
    ]
  }
];

export const education = [
  {
    school: "Carnegie Mellon University",
    degree: "Master of Science in Software Engineering",
    date: "Aug 2025 – Dec 2026"
  },
  {
    school: "National Taiwan University",
    degree: "Bachelor of Business Administration",
    date: "Sep 2016 – Jun 2020"
  }
];

export const writing = [
  {
    title: "A Case Study on Improving Extensibility in Open Source Projects",
    url: "https://www.linkedin.com/pulse/case-study-improving-extensibility-open-source-projects-yichun-chen-o1fic/"
  },
  {
    title: "Cracking Coding: Proven Paths to Learn Programming",
    url: "https://jingchenyc.medium.com/cracking-coding-proven-paths-to-learn-programming-cfdc18ba75c3"
  },
  {
    title: "Phone Interview Hacks: 5 Common Questions and How to Answer Them",
    url: "https://jingchenyc.medium.com/phone-interview-hacks-5-common-interview-questions-and-how-to-answer-them-correctly-0eae0afb19a0"
  }
];
