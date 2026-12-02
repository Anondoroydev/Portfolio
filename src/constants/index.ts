import { Code2, Layers, Server } from 'lucide-react'

export const skills1 = ['React.js', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit', 'Zustand', 'Figma']
export const skills2 = ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Prisma ORM', 'Docker', 'AWS', 'REST APIs']

export const testimonials = [
  { 
    name: "Alex Thompson", 
    role: "Proprietor @ Pulse Media", 
    content: "Anondo's ability to translate complex requirements into a seamless user experience is extraordinary. He builds solutions that truly scale.", 
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "Sophia Chen", 
    role: "Lead Engineer @ Nexus Labs", 
    content: "Finding a developer who understands both aesthetic design and robust backend architecture is rare. Delivered our dashboard ahead of schedule.", 
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "Marcus Wright", 
    role: "Founder @ EcoStream", 
    content: "The performance optimizations implemented on our platform were game-changing. Our conversion rate increased significantly after the redesign.", 
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "Isabella Rossi", 
    role: "Creative Director @ Studio9", 
    content: "Exceptional eye for detail. The micro-interactions and animations he integrated made our brand feel truly premium. Highly recommended.", 
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "David Miller", 
    role: "Product Manager @ FinTech", 
    content: "Very impressed with the clean code and architectural decisions. It made our recent feature migration smooth and painless.", 
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "Emma Watson", 
    role: "Tech Startup Founder", 
    content: "A reliable partner for any complex web project. His communication was top-notch, and the final output surpassed our expectations.", 
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "James Wilson", 
    role: "CTO @ CloudScale", 
    content: "His expertise in Next.js and server-side rendering helped us achieve a perfect lighthouse score. Truly a high-performance developer.", 
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "Linda Garcia", 
    role: "Director @ WebSolutions", 
    content: "Working with Anondo was a breeze. He took our rough ideas and turned them into a polished digital reality that our users love.", 
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "Robert Pores", 
    role: "Lead Designer @ Artify", 
    content: "The best implementation of Framer Motion I've seen. He brings designs to life with a smoothness that is hard to find elsewhere.", 
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop" 
  },
  { 
    name: "Sarah Jenkins", 
    role: "CEO @ RetailGlobal", 
    content: "Our e-commerce platform's traffic doubled after the revamp. The user flow is now seamless, and the mobile experience is flawless.", 
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop" 
  },
]

export const aboutCards = [
  {
    icon: Code2,
    title: 'Modern Frontend',
    desc: 'Specializing in high-performance React and Next.js applications with pixel-perfect attention to detail.',
    color: 'from-cyan-500/20 to-cyan-600/5',
    iconColor: 'text-cyan-400',
    glow: 'group-hover:shadow-cyan-500/20',
  },
  {
    icon: Layers,
    title: 'Architecture & Scalability',
    desc: 'Designing sustainable, type-safe codebases that are easy to maintain and scale with your business growth.',
    color: 'from-indigo-500/20 to-indigo-600/5',
    iconColor: 'text-indigo-400',
    glow: 'group-hover:shadow-indigo-500/20',
  },
  {
    icon: Server,
    title: 'Full-Stack Integration',
    desc: 'Building secure, robust backend systems and seamless APIs to power your digital ecosystem.',
    color: 'from-fuchsia-500/20 to-fuchsia-600/5',
    iconColor: 'text-fuchsia-400',
    glow: 'group-hover:shadow-fuchsia-500/20',
  },
]

export const projects = [
  {
    title: "Nova Horizon SaaS",
    description: "A comprehensive enterprise-grade dashboard featuring real-time data analytics and multi-tenant management.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "TypeScript", "PostgreSQL"],
    githubUrl: undefined,
    liveUrl: undefined
  },
  {
    title: "EcoSpark Marketplace",
    description: "High-performance e-commerce platform for sustainable products with integrated headless CMS and Stripe.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Shopify", "Tailwind"],
    githubUrl: undefined,
    liveUrl: undefined
  },
  {
    title: "Sentient AI Engine",
    description: "A creative playground for generating AI-driven assets using custom-trained models and streaming responses.",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop1",
    tags: ["Python", "React", "AWS"],
    githubUrl: undefined,
    liveUrl: undefined
  },
  {
    title: "Vortex Crypto Wallet",
    description: "Secure Web3 interface with real-time token tracking, swap functionality, and hardware wallet support.",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1000&auto=format&fit=crop",
    tags: ["Ethereum", "Web3.js", "Zustand"],
    githubUrl: undefined,
    liveUrl: undefined
  },
  {
    title: "Aura Social Space",
    description: "Next-gen social platform focused on privacy, offering real-time encrypted messaging and community hubs.",
    image: "https://images.unsplash.com/photo-1516251193007-45ef944ab0c6?q=80&w=1000&auto=format&fit=crop",
    tags: ["Socket.io", "Express", "React"],
    githubUrl: undefined,
    liveUrl: undefined
  },
  {
    title: "Apex Travel Planner",
    description: "An intelligent travel companion with AI-curated itineraries and real-time flight synchronization.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1000&auto=format&fit=crop",
    tags: ["Next.js", "Mapbox", "Prisma"],
    githubUrl: undefined,
    liveUrl: undefined
  }
]
