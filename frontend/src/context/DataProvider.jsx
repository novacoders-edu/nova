import React, { createContext } from "react";
import {
  
  FaInstagram,
  FaLinkedinIn,
  FaLaptopCode,
  FaMobileAlt,
  FaPalette,
  FaGithub,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";
import {
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  PenTool,
  Phone,
  Search,
  Users,
  Zap,
  Workflow,
} from "lucide-react";
export const DataContext = createContext(null);

const initialData = {
  services: [
    {
      imageSrc: "",
      number: 1,
      icon: FaLaptopCode,
      title: "Website Design & Development",
      description:
        "We build modern, mobile-friendly and fast-loading websites that showcase your business, attract customers and generate enquiries.",
      showOnHome: true,
      slug: "web-development",
      tagline: "Fast, reliable websites built around your business goals.",
      details:
        "From a polished business website to a full-featured web application, we build responsive digital experiences that are easy to use, simple to maintain, and ready to grow with your audience.",
      features: [
        "Responsive websites and custom web applications",
        "Modern, accessible interfaces for desktop and mobile",
        "Performance, search-engine, and security best practices",
        "Scalable integrations, APIs, and content management",
      ],
      idealFor:
        "Startups, small businesses, and growing organizations that need a professional online presence or a custom web platform.",
      benefits: [
        "Help customers find and understand your business with a clear, polished online presence.",
        "Make it easy to browse and take action on phones, tablets, and desktops.",
        "Build on a maintainable foundation that can evolve as your needs change.",
      ],
      process: [
        {
          title: "Understand your goals",
          description:
            "We discuss your audience, requirements, content, and priorities before recommending an approach.",
        },
        {
          title: "Design and build",
          description:
            "We shape the experience, develop the agreed features, and share progress so you can give feedback.",
        },
        {
          title: "Review and launch",
          description:
            "We test the finished experience, help prepare it for launch, and discuss practical next steps.",
        },
      ],
      buttonLink: "/services/web-development",
    },
    {
      imageSrc: "",
      number: 2,
      icon: FaLaptopCode,
      title: "Custom Software Development",
      description:
        "We develop software tailored to your business requirements, helping you manage customers, employees, inventory, payments and daily operations efficiently.",
      showOnHome: true,
      slug: "custom-software-development",
      tagline: "Purpose-built software for the way your business works.",
      details:
        "We plan and build software around your team's real workflows, bringing the tools and information you need into a practical, maintainable system.",
      features: [
        "Customer, employee, and inventory management tools",
        "Payment workflows and operational dashboards",
        "Role-based access and business-specific workflows",
        "Integrations with your existing systems",
      ],
      idealFor:
        "Businesses that rely on manual processes or disconnected tools to manage day-to-day operations.",
      benefits: [
        "Bring essential business information together in one tailored system.",
        "Reduce repetitive administrative work with workflows that fit your team.",
        "Start with the capabilities you need and expand as your business grows.",
      ],
      process: [
        {
          title: "Understand your operations",
          description:
            "We map your current workflows, users, and requirements before defining a practical scope.",
        },
        {
          title: "Build and review",
          description:
            "We develop the agreed features in stages and gather feedback from the people who will use them.",
        },
        {
          title: "Launch and improve",
          description:
            "We test key workflows, prepare your team for launch, and plan future improvements.",
        },
      ],
      buttonLink: "/services/custom-software-development",
    },
    {
      imageSrc: "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='100'%20height='100'%3E%3Crect%20width='100'%20height='100'%20fill='%234169E1'/%3E%3Ctext%20x='50%25'%20y='50%25'%20dominant-baseline='middle'%20text-anchor='middle'%20fill='%23FFFFFF'%20font-family='Arial,sans-serif'%20font-size='14'%3EApp%3C/text%3E%3C/svg%3E",
      number: 10,
      icon: FaMobileAlt,
      title: "App Development",
      description:
        "We design and build mobile apps that help your customers or team complete important tasks with a smooth, dependable experience.",
      slug: "app-development",
      tagline: "Mobile experiences that feel right on every device.",
      details:
        "We turn app ideas into practical mobile products, combining intuitive workflows with dependable performance. From planning and interface design through development and release, we focus on making the app useful for the people who rely on it.",
      features: [
        "Cross-platform apps for iOS and Android",
        "Thoughtful onboarding and user-friendly navigation",
        "Secure account, data, and API integrations",
        "Testing and performance tuning across devices",
      ],
      idealFor:
        "Teams and businesses looking to give customers or staff a convenient, purpose-built mobile experience.",
      benefits: [
        "Give users a focused experience designed around the tasks they need to complete.",
        "Reach iOS and Android users with an approach suited to your product and budget.",
        "Connect app screens with the data and services your product depends on.",
      ],
      process: [
        {
          title: "Shape the product",
          description:
            "We clarify who the app is for, what problem it solves, and which features matter most.",
        },
        {
          title: "Prototype and develop",
          description:
            "We map key user journeys, refine the interface, and build the agreed app experience.",
        },
        {
          title: "Test and prepare",
          description:
            "We check core flows across devices and help you plan release and future improvements.",
        },
      ],
      buttonLink: "/services/app-development",
    },
    {
      imageSrc: "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='100'%20height='100'%3E%3Crect%20width='100'%20height='100'%20fill='%233CB371'/%3E%3Ctext%20x='50%25'%20y='50%25'%20dominant-baseline='middle'%20text-anchor='middle'%20fill='%23FFFFFF'%20font-family='Arial,sans-serif'%20font-size='12'%3EUI%2FUX%3C/text%3E%3C/svg%3E",
      number: 11,
      icon: FaPalette,
      title: "UI/UX Design",
      description:
        "We design clear, intuitive digital experiences that help people navigate your website, app or software with confidence.",
      slug: "ui-ux-design",
      tagline: "Clear, cohesive experiences designed for real people.",
      details:
        "We make complex products feel straightforward. By understanding your users and goals, we shape the information architecture, interactions, and visual language into a consistent experience your team can confidently build and grow.",
      features: [
        "User flows, wireframes, and interactive prototypes",
        "Consistent visual systems and reusable components",
        "Responsive layouts and accessibility-minded design",
        "Usability feedback and design refinements",
      ],
      idealFor:
        "Businesses and product teams that want to improve an existing experience or create a clear design direction for a new product.",
      benefits: [
        "Help users understand where to go and what to do with clearer journeys.",
        "Create a consistent look and feel across pages, screens, and devices.",
        "Give developers practical designs and reusable patterns to build from.",
      ],
      process: [
        {
          title: "Learn about your users",
          description:
            "We align on your audience, product goals, and the challenges the design should address.",
        },
        {
          title: "Explore and prototype",
          description:
            "We organize content, explore visual directions, and make key interactions easy to review.",
        },
        {
          title: "Refine and hand off",
          description:
            "We incorporate feedback and prepare clear design assets and guidance for implementation.",
        },
      ],
      buttonLink: "/services/ui-ux-design",
    },
    {
      imageSrc: "",
      number: 4,
      icon: FaPalette,
      title: "Website Redesign",
      description:
        "We transform outdated websites into modern, responsive and user-friendly platforms with improved design, speed and functionality.",
      slug: "website-redesign",
      tagline: "Make your existing website work better for your business.",
      details:
        "We review your current website, identify what is getting in the way, and redesign the experience to better serve your customers and business goals.",
      features: [
        "Review of your current website and user journeys",
        "Modern, responsive page layouts",
        "Usability, speed, and functionality improvements",
        "Content and visual design recommendations",
      ],
      idealFor:
        "Businesses whose websites look dated, are difficult to use on mobile, or no longer reflect their services.",
      benefits: [
        "Give visitors a clearer path to the information and actions they need.",
        "Present a current, consistent image of your business across devices.",
        "Improve the experience without rebuilding more than your needs require.",
      ],
      process: [
        {
          title: "Review the current site",
          description:
            "We understand your goals and assess the content, design, and key user journeys.",
        },
        {
          title: "Redesign and refine",
          description:
            "We propose updated layouts and improve the agreed pages and functionality.",
        },
        {
          title: "Test and relaunch",
          description:
            "We check the redesigned experience across devices and help prepare it for launch.",
        },
      ],
      buttonLink: "/services/website-redesign",
    },
    {
      imageSrc: "",
      number: 5,
      icon: Search,
      title: "SEO & Local SEO",
      description:
        "We improve your website’s visibility on search engines and help potential customers discover your products and services online.",
      showOnHome: true,
      homeTitle: "SEO & Google Business",
      homeDescription:
        "Improve search visibility and make it easier for nearby customers to find your business through Google Search and Maps.",
      slug: "seo",
      tagline: "Help the right customers discover your website.",
      details:
        "We improve the foundations that help search engines understand your website and help visitors find useful answers. Our SEO work can include a site review, keyword and content recommendations, local search improvements, Google Business Profile guidance, and technical fixes prioritized around your goals.",
      features: [
        "Website and technical SEO reviews",
        "Search intent and keyword research",
        "On-page content and metadata recommendations",
        "Local SEO and Google Business Profile guidance",
        "Performance and indexing improvement guidance",
      ],
      idealFor:
        "Businesses that want to strengthen their organic search presence and make their website easier to discover.",
      benefits: [
        "Make important pages clearer for both visitors and search engines.",
        "Prioritize improvements based on your audience and business goals.",
        "Build a useful foundation for ongoing content and search growth.",
      ],
      process: [
        {
          title: "Review your website",
          description:
            "We learn about your goals and review your pages, content, and technical foundations.",
        },
        {
          title: "Prioritize opportunities",
          description:
            "We identify relevant search topics and recommend practical improvements in order of impact.",
        },
        {
          title: "Improve and measure",
          description:
            "We help apply agreed changes and review available performance data to guide next steps.",
        },
      ],
      buttonLink: "/services/seo",
    },
    {
      imageSrc: "",
      number: 6,
      icon: MapPin,
      title: "Google Business & Digital Presence",
      description:
        "We set up and optimise your Google Business Profile, Google Maps presence and online business information to reach more local customers.",
      slug: "google-business-digital-presence",
      tagline: "Help local customers find and trust your business online.",
      details:
        "We help you establish and maintain accurate business information across Google Search and Maps, making it easier for nearby customers to discover your services.",
      features: [
        "Google Business Profile setup or profile review",
        "Business details and service-area updates",
        "Google Maps presence and listing consistency",
        "Guidance for keeping your profile current",
      ],
      idealFor:
        "Local businesses that want accurate, useful business information to appear when customers search nearby.",
      benefits: [
        "Make it easier for customers to find your location and contact details.",
        "Present consistent business information across your online presence.",
        "Build a stronger foundation for local discovery.",
      ],
      process: [
        {
          title: "Review your online details",
          description:
            "We confirm your business information, service area, and local discovery goals.",
        },
        {
          title: "Set up and optimize",
          description:
            "We configure or improve your profile and ensure important details are accurate.",
        },
        {
          title: "Keep it up to date",
          description:
            "We share practical guidance for maintaining your profile as your business changes.",
        },
      ],
      buttonLink: "/services/google-business-digital-presence",
    },
    {
      imageSrc: "",
      number: 3,
      icon: Workflow,
      title: "AI Automation & AI Agents",
      description:
        "We automate repetitive tasks, customer support, WhatsApp enquiries and follow-ups using AI to save time and reduce manual work.",
      showOnHome: true,
      slug: "ai-automation",
      tagline: "Spend less time on repetitive tasks and handoffs.",
      details:
        "We automate suitable business workflows and build focused AI agents for defined tasks, customer support, WhatsApp enquiries, and follow-ups. Solutions are planned around your existing tools and include clear review steps where people need to stay involved.",
      features: [
        "Workflow discovery and automation planning",
        "Integrations between your existing tools and services",
        "AI agents for defined customer and business workflows",
        "AI-assisted sorting, drafting, and information extraction",
        "WhatsApp enquiries, customer support, and follow-ups",
        "Human review steps, error handling, and documentation",
      ],
      idealFor:
        "Teams with recurring administrative tasks, manual handoffs, or information processing that could be made more efficient.",
      benefits: [
        "Free up time by reducing repetitive steps in agreed workflows.",
        "Connect tools so information moves with fewer manual handoffs.",
        "Keep people in control with review points for important decisions.",
      ],
      process: [
        {
          title: "Map the workflow",
          description:
            "We understand the current steps, tools, edge cases, and where human approval is needed.",
        },
        {
          title: "Design and prototype",
          description:
            "We propose an approach and validate it with a focused automation prototype.",
        },
        {
          title: "Integrate and improve",
          description:
            "We test the workflow, document how it works, and refine it from real-world feedback.",
        },
      ],
      buttonLink: "/services/ai-automation",
    },
    {
      imageSrc: "",
      number: 7,
      icon: PenTool,
      title: "Logo & Brand Design",
      description:
        "We create professional logos, business cards and brand identities that make your business recognisable and memorable.",
      showOnHome: true,
      homeTitle: "Branding & Graphic Design",
      homeDescription:
        "Create a recognizable brand with professional logos, business cards, social media posts, promotional banners and marketing graphics.",
      slug: "logo-design",
      tagline: "Give your brand a clear and memorable visual mark.",
      details:
        "We develop logo concepts and brand assets around your organization, audience, and visual direction. We can also create coordinated graphics for your social channels and marketing materials.",
      features: [
        "Brand discovery and visual direction",
        "Custom logo concepts and refinement",
        "Color and typography recommendations",
        "Social media and promotional graphic design",
        "Export-ready logo files for digital and print use",
      ],
      idealFor:
        "New businesses, student projects, and established teams that need a new identity or a more consistent logo.",
      benefits: [
        "Present a more recognizable and consistent identity to customers.",
        "Use a logo designed to remain legible across different sizes and formats.",
        "Receive organized assets that are ready to use across key channels.",
      ],
      process: [
        {
          title: "Discover your brand",
          description:
            "We discuss your audience, values, preferences, and where the logo will be used.",
        },
        {
          title: "Explore concepts",
          description:
            "We create visual directions and gather your feedback to guide refinement.",
        },
        {
          title: "Refine and deliver",
          description:
            "We finalize the selected logo and prepare files for your agreed use cases.",
        },
      ],
      buttonLink: "/services/logo-design",
    },
    {
      imageSrc: "",
      number: 8,
      icon: FaInstagram,
      title: "Social Media & Graphic Design",
      description:
        "We design attractive social media posts, promotional banners, festival creatives and marketing materials to promote your business.",
      slug: "social-media-graphic-design",
      tagline: "Share a consistent, engaging visual story across your channels.",
      details:
        "We create on-brand graphics for social media and marketing, from regular posts and promotional banners to festival creatives and campaign materials.",
      features: [
        "Social media posts and reusable templates",
        "Promotional banners and campaign graphics",
        "Festival creatives and announcements",
        "Marketing materials aligned with your brand",
      ],
      idealFor:
        "Businesses that want consistent, professional visuals for social channels, promotions, and customer communications.",
      benefits: [
        "Keep your communications visually consistent across channels.",
        "Present offers and updates in clear, engaging formats.",
        "Save time with creative assets tailored to your brand and audience.",
      ],
      process: [
        {
          title: "Understand your brand",
          description:
            "We learn about your audience, visual identity, channels, and upcoming promotions.",
        },
        {
          title: "Create the designs",
          description:
            "We prepare the agreed graphics and share them for your review.",
        },
        {
          title: "Refine and deliver",
          description:
            "We incorporate feedback and provide final assets sized for their intended use.",
        },
      ],
      buttonLink: "/services/social-media-graphic-design",
    },
    {
      imageSrc: "",
      number: 9,
      icon: Clock,
      title: "Maintenance & Support",
      description:
        "We provide regular updates, bug fixes, performance improvements, backups and technical support to keep your digital platforms running smoothly.",
      showOnHome: true,
      slug: "maintenance-support",
      tagline: "Keep your digital platforms dependable and up to date.",
      details:
        "We help maintain your website and digital products with planned updates, troubleshooting, backups, and practical technical support.",
      features: [
        "Regular software and dependency updates",
        "Bug fixes and troubleshooting",
        "Performance checks and improvements",
        "Backups and ongoing technical support",
      ],
      idealFor:
        "Businesses that need reliable help keeping their website or software secure, current, and working smoothly.",
      benefits: [
        "Address issues before they disrupt important business workflows.",
        "Keep software and content up to date as your needs change.",
        "Get ongoing technical help from a team familiar with your platform.",
      ],
      process: [
        {
          title: "Review your platform",
          description:
            "We learn how your website or software works and identify maintenance priorities.",
        },
        {
          title: "Plan the support",
          description:
            "We agree on the updates, checks, response expectations, and support scope.",
        },
        {
          title: "Maintain and improve",
          description:
            "We carry out agreed maintenance and keep you informed about issues and improvements.",
        },
      ],
      buttonLink: "/services/maintenance-support",
    },
    {
      imageSrc: "",
      number: 12,
      icon: Clock,
      title: "Custom Services",
      description:
        "We offer tailored solutions to meet your unique business needs and challenges.",
      showOnHome: false,
      slug: "custom-services",
      tagline: "Personalized solutions for your specific requirements.",
      details:
        "Our custom services are designed to address your particular business objectives and provide unique value propositions.",
      features: [
        "Tailored development and implementation",
        "Custom integration with existing systems",
        "Dedicated support and maintenance",
      ],
      idealFor:
        "Businesses with specific requirements that don't fit standard offerings.",
      benefits: [
        "Solutions designed specifically for your needs.",
        "Enhanced functionality and performance.",
        "Improved user experience and satisfaction.",
      ],
      process: [
        {
          title: "Understand your needs",
          description:
            "We work closely with you to understand your goals and constraints.",
        },
        {
          title: "Design the solution",
          description:
            "We create a customized plan that aligns with your vision and requirements.",
        },
        {
          title: "Implement and deliver",
          description:
            "We build and deploy the solution, ensuring it meets all specified criteria.",
        },
      ],
      buttonLink: "/services/custom-services",
    }
  ],
  team: [
    {
      id: "t1",
      name: "Gaurav Kumar",
      role: "Founder & Full Stack Developer",
      avatar: "https://ik.imagekit.io/novacoders/Photos/Snapchat-4965591~2.jpg",
      socialLinks: [
        {
          icon: FaLinkedinIn,
          url: "https://www.linkedin.com/in/gaurav-lodhi9090/",
        },
        { icon: FaGithub, url: "https://github.com/Gauravlodhi530" },
      ],
    },
    {
      id: "t2",
      name: "Harsh Vardhan",
      role: "Python Developer",
      avatar: "https://ik.imagekit.io/novacoders/Photos/Snapchat-387145606.jpg",
      socialLinks: [
        {
          icon: FaLinkedinIn,
          url: "https://www.linkedin.com/in/harsh-vardhan-285122235/",
        },
        { icon: FaGithub, url: "https://github.com/HarshVardhanLab" },
      ],
    },
    {
      id: "t3",
      name: "Shivam Pratap Singh",
      role: "Frontend Developer",
      avatar:
        "https://ik.imagekit.io/novacoders/Photos/WhatsApp%20Image%202025-08-28%20at%2022.08.05_0ebe7733.jpg?updatedAt=1760639298405",
      socialLinks: [
        {
          icon: FaLinkedinIn,
          url: "https://www.linkedin.com/in/shivampratap2005/",
        },
        { icon: FaGithub, url: "https://github.com/2005shivam" },
      ],
    },
    {
      id: "t4",
      name: "Hritik Sharma",
      role: "Full Stack Developer",
      avatar:
        "https://ik.imagekit.io/novacoders/Photos/hack%20gear%201.0%20logo%20(1).png",
      socialLinks: [
        {
          icon: FaLinkedinIn,
          url: "https://www.linkedin.com/in/hritik-sharma-oct04/",
        },
        { icon: FaGithub, url: "https://github.com/hritik2004-cse" },
      ],
    },
  ],
  social: [
    { icon: FaWhatsapp, url:"https://chat.whatsapp.com/JVzL8OjwWlj2AsF99uXGs4" },
    { icon: FaInstagram, url: "https://www.instagram.com/nova_coders_007/" },
    { icon: FaLinkedinIn, url: "https://www.linkedin.com/company/novacoders007/" },
    { icon: FaGithub, url: "https://github.com/novacoders-edu" },
  ],


  events: [
    {
      title: "Hack Gear 2.0",
      date: "April 11, 2026",
      description: "Nova Coders' second hackathon with industry partnerships and exciting challenges.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/Hack%20Gear%202.0%20Event",
      status: "Complete",
    },
    {
      title: "Hack Gear 1.0",
      date: "April 30, 2025",
      description: "Nova Coders' first-ever hackathon at VIT Aligarh.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/Hack%20Gear%201.0%20event",
      status: "Complete",
    },
    {
      title: "TechVerse Workshop",
      date: "November 4-7, 2025",
      description: "A 3-day hands-on workshop by Nova Coders.",
      image: "https://ik.imagekit.io/novacoders/Photos/image(1).png",
      status: "Complete",
    },
    {
      title: "DevSphere",
      date: "11 Oct 2025",
      description:
        "A technical seminar introducing students to AI agents, workflow automation, GitHub, LinkedIn, APIs and modern development tools.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/Blue%20Purple%20and%20White%20Gradient%20Modern%20Digital%20Marketing%20Technology%20Blog%20Article%20Instagram%20Post.png?updatedAt=1764951936288",
      status: "Complete",
    },
  ],
  timeline: [
    {
      year: "2024",
      title: "The Beginning",
      description:
        "Nova Coders started with a vision to bring passionate students and developers together to learn technology, share knowledge and build practical projects.",
      icon: "🚀",
    },
    {
      year: "2024",
      title: "First Technical Workshop",
      description:
        "We conducted our first web development workshop, helping students understand programming fundamentals and gain practical experience through hands-on learning.",
      icon: "📚",
    },
    {
      year: "2025",
      title: "Community Expansion",
      description:
        "We expanded our developer community through technical workshops, mentorship, collaborative projects and learning opportunities for aspiring professionals.",
      icon: "👥",
    },
    {
      year: "2025",
      title: "Hack Gear 1.0",
      description:
        "We organised our first hackathon, bringing students, developers, mentors and industry professionals together to build solutions for real-world challenges.",
      icon: "🏆",
    },
    {
      year: "2026",
      title: "Hack Gear 2.0 & Business Expansion",
      description:
        "We began planning the next edition of Hack Gear while expanding Nova Coders into software development, website design and AI automation services for businesses.",
      icon: "🏆",
    },
  ],
  whyChooseUs: [
    {
      icon: "🧭",
      title: "Business First",
      description:
        "We understand your business challenges before suggesting the right solution.",
    },
    {
      icon: "💬",
      title: "Affordable & Transparent",
      description:
        "Clear pricing and practical solutions designed around your requirements and budget.",
    },
    {
      icon: "👥",
      title: "Community Powered",
      description:
        "Our technology community encourages collaboration, continuous learning and fresh ideas.",
    },
    {
      icon: "🛠️",
      title: "Reliable Support",
      description:
        "We provide guidance, technical assistance and maintenance based on your project requirements.",
    },
  ],
  projects: [
    {
      id: 1,
      title: "Nova Coders Official Website",
      description:
        "A central platform for businesses to explore our services and projects, while students and developers can discover events, workshops and community opportunities.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/image.png?updatedAt=1764952365478",
      technologies: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Node.js",
        "Context API",
      ],
      githubUrl: "https://github.com/novacoders-edu/nova",
      liveUrl: "https://novacoders.in",
      category: "web",
      teamSize: 2,
      status: "completed",
    },
    {
      id: 6,
      title: "Lodhi Medical Store",
      description:
        "A website for a medical store in Faridabad that helps customers explore healthcare services, request medicine delivery through WhatsApp and find the store on Google Maps.",
      image: "",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://lodhimedicalstore.vercel.app/",
      category: "web",
      categoryLabel: "Business Website",
    },
    {
      id: 7,
      title: "Attendance Management System",
      description:
        "A digital management system designed to simplify attendance tracking, student registration, membership management and report generation through an admin dashboard.",
      image: "",
      technologies: [],
      category: "web",
      categoryLabel: "Custom Software",
    },
    {
      id: 8,
      title: "Library Management System",
      description:
        "A management platform designed to help libraries manage student registrations, attendance, memberships and daily administrative activities.",
      image: "",
      technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      category: "web",
      categoryLabel: "Custom Software",
    },
    {
      id: 9,
      title: "Lodhi Property",
      description:
        "A real estate website concept designed to showcase properties, simplify property discovery and connect interested buyers with property dealers.",
      image: "",
      technologies: ["React.js", "Tailwind CSS"],
      category: "web",
      categoryLabel: "Real Estate Website",
    },
    {
      id: 10,
      title: "BHOJEYORA",
      description:
        "A vegetarian recipe discovery platform where users can explore different food categories, discover recipes and follow step-by-step cooking instructions.",
      image: "",
      technologies: [],
      category: "web",
      categoryLabel: "Recipe Website",
    },
    {
      id: 4,
      title: "AI Chatbot with Memory",
      description:
        "An AI-powered chat application that remembers previous conversations, understands user context and provides relevant responses without requiring users to repeat the same information.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/image.png",
      technologies: [
        "MongoDB",
        "Express",
        "React",
        "Node.js",
        "Socket.io",
        "Gemini",
      ],
      githubUrl: "https://github.com/novacoders/ai-memory-bot",
      liveUrl: "https://memorybot.novacoders.dev",
      category: "ai/ml",
      teamSize: 2,
      status: "completed",
    },
    {
      id: 11,
      title: "Zeno AI",
      description:
        "An AI-powered conversational application featuring multiple chats, persistent conversation history, user authentication and context-aware responses.",
      image: "",
      technologies: ["React.js", "Node.js", "MongoDB", "Socket.io", "Gemini AI"],
      liveUrl: "https://zeno-ai-chi.vercel.app/",
      category: "ai/ml",
      categoryLabel: "Artificial Intelligence",
    },
    {
      id: 12,
      title: "AI Code Reviewer",
      description:
        "An AI-powered development tool that analyses source code, identifies potential errors and provides suggestions to improve code quality and readability.",
      image: "",
      technologies: ["React.js", "Node.js", "Gemini AI", "PrismJS"],
      liveUrl: "https://code-reviewer-iota-tawny.vercel.app/",
      category: "ai/ml",
      categoryLabel: "Artificial Intelligence",
    },
    {
      id: 5,
      title: "Blockchain Voting System",
      description:
        "A blockchain-based voting application designed to record votes, improve transparency and simplify result tracking through decentralised technology.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/maxresdefault.jpg?updatedAt=1764952814444",
      technologies: ["Solidity", "Web3.js", "React", "Ethereum", "MetaMask"],
      githubUrl: "https://github.com/novacoders/blockchain-voting",
      category: "blockchain",
      teamSize: 5,
      status: "in-progress",
    },
    {
      id: 13,
      title: "Microservices Platform",
      description:
        "A software architecture project that demonstrates how applications can be organised into independent services for easier maintenance and future expansion.",
      image: "",
      technologies: [],
      githubUrl: "https://github.com/Gauravlodhi530/Microservices-Platform",
      category: "web",
      categoryLabel: "Backend Development",
    },
    {
      id: 2,
      title: "Hack Gear 2.0 – Hackathon Platform",
      description:
        "A dedicated hackathon platform where participants can explore event details, registration information, schedules, challenges and important announcements in one place.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/hackgear2.0?updatedAt=1778776786385",
      technologies: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Node.js",
        "Context API",
        "Spline"
      ],
      githubUrl: "https://github.com/novacoders-edu/Hack_Gear_2.0",
      liveUrl: "https://www.hackgearv2.live/",
      category: "web",
      teamSize: 4,
      status: "completed",
    },
    {
      id: 3,
      title: "Hack Gear 1.0 – Event Website",
      description:
        "An event website designed to simplify hackathon participation by providing registration details, competition guidelines, event timelines and participant information.",
      image:
        "https://ik.imagekit.io/novacoders/Photos/Hack%20Gear%201.0",
      technologies: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Node.js",
        "Context API",
      ],
      githubUrl: "https://github.com/novacoders/website",
      liveUrl: "https://hack-gear-1-o.vercel.app/",
      category: "web",
      teamSize: 4,
      status: "completed",
    },
  ],
  faqs: [
    {
      question: "How quickly do you respond to messages?",
      answer:
        "We typically reply within 24 hours on business days. For urgent matters, reach us directly on WhatsApp.",
    },
    {
      question: "Can I collaborate on a project with Nova Coders?",
      answer:
        "Absolutely. We're always open to collaborations — whether it's a hackathon partnership, a community event, or a tech project. Drop us a message with your idea.",
    },
    {
      question: "How do I join the Nova Coders community?",
      answer:
        "Reach out through our Contact page or via WhatsApp. We welcome students and developers of all skill levels.",
    },
    {
      question: "Do you offer mentorship or workshops?",
      answer:
        "Yes. We run regular workshops, seminars, and mentorship sessions. Follow our social channels to stay updated on upcoming events.",
    },
    {
      question: "Where are you based?",
      answer:
        "We're based in Aligarh, Uttar Pradesh, India — but our community is fully online and open to everyone.",
    },
  ],
  infoCards: [
    {
      icon: MapPin,
      label: "Location",
      value: "Aligarh, UP, India",
      sub: "Serving a global online community",
      color: "text-rose-400",
      border: "border-rose-500/25",
      bg: "bg-rose-500/8",
      glow: "hover:shadow-[0_0_30px_rgba(244,63,94,0.15)]",
    },
    {
      icon: Mail,
      label: "Email",
      value: "novacoder007@gmail.com",
      href: "mailto:novacoder007@gmail.com",
      sub: "For general inquiries",
      color: "text-cyan-400",
      border: "border-cyan-500/25",
      bg: "bg-cyan-500/8",
      glow: "hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
    },
    {
      icon: Phone,
      label: "Phone / WhatsApp",
      value: "+91 6397973513",
      href: "tel:+916397973513",
      sub: "Mon – Sat, 10 AM – 7 PM",
      color: "text-emerald-400",
      border: "border-emerald-500/25",
      bg: "bg-emerald-500/8",
      glow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]",
    },
    {
      icon: Clock,
      label: "Response Time",
      value: "Within 24 hours",
      sub: "On business days",
      color: "text-violet-400",
      border: "border-violet-500/25",
      bg: "bg-violet-500/8",
      glow: "hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
    },
  ],
  reasons: [
    {
      icon: MessageSquare,
      title: "Project Collaboration",
      desc: "Partner with us on web, app, or AI projects and bring your ideas to life.",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10",
      border: "border-cyan-500/20",
    },
    {
      icon: Users,
      title: "Community & Events",
      desc: "Join hackathons, workshops, and seminars with 500+ active members.",
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      icon: Zap,
      title: "Mentorship",
      desc: "Get guidance from experienced developers and grow your skills faster.",
      color: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/20",
    },
  ],
hackGear1: [
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20250503-WA0374.jpg?updatedAt=1780674647285",
    teamName: "Dream Coders",
    projectTitle: " FinTrack - Smart Finance Management Platform",
    prize: "1st Place",
    price: "₹10,000",
    tag: "Winner",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20250503-WA0306.jpg?updatedAt=1780674560385",
    teamName: "CureCoders",
    projectTitle: "Hack4Health - AI-Powered Healthcare Assistant",
    prize: "2nd Place",
    price: "₹7,500",
    tag: "Runner-up",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20250503-WA0185.jpg?updatedAt=1780674495733",
    teamName: "Perplexians",
    projectTitle: "ByteLearn - smart Learning Platform with AI Tutors",
    prize: "3rd Place",
    price: "₹5,000",
    tag: "Runner-up",
  },
],
hackgear2:[
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20250503-WA0374.jpg?updatedAt=1780674647285",
    teamName: "Dream Coders",
    projectTitle: " FinTrack - Smart Finance Management Platform",
    prize: "1st Place",
    price: "₹10,000",
    tag: "Winner",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20250503-WA0306.jpg?updatedAt=1780674560385",
    teamName: "CureCoders",
    projectTitle: "Hack4Health - AI-Powered Healthcare Assistant",
    prize: "2nd Place",
    price: "₹7,500",
    tag: "Runner-up",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20250503-WA0185.jpg?updatedAt=1780674495733",
    teamName: "Perplexians",
    projectTitle: "ByteLearn - smart Learning Platform with AI Tutors",
    prize: "3rd Place",
    price: "₹5,000",
    tag: "Runner-up",
  }
]
};

// Optimized images with WebP format and multiple sizes
const allimages = [
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_170636.jpg?updatedAt=1760639131433&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_170636.jpg?updatedAt=1760639131433&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG_20250503_170636.jpg?updatedAt=1760639131433&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 1",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_172507.jpg?updatedAt=1760639131470&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_172507.jpg?updatedAt=1760639131470&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG_20250503_172507.jpg?updatedAt=1760639131470&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 2",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_093659.jpg?updatedAt=1760639131355&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_093659.jpg?updatedAt=1760639131355&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG_20250503_093659.jpg?updatedAt=1760639131355&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 3",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_170534.jpg?updatedAt=1760639131430&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_170534.jpg?updatedAt=1760639131430&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG_20250503_170534.jpg?updatedAt=1760639131430&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 4",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_084932.jpg?updatedAt=1760639131475&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG_20250503_084932.jpg?updatedAt=1760639131475&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG_20250503_084932.jpg?updatedAt=1760639131475&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 5",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0013.jpg?updatedAt=1760639131382&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0013.jpg?updatedAt=1760639131382&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0013.jpg?updatedAt=1760639131382&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 6",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0042.jpg?updatedAt=1760639131271&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0042.jpg?updatedAt=1760639131271&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0042.jpg?updatedAt=1760639131271&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 8",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-800",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 9",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/DSC08079.jpg",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 10",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/DSC08060.jpg",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 11",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/DSC07931.jpg",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 12",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/DSC08060.jpg",
    srcSet:
      "https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-400 400w, https://ik.imagekit.io/novacoders/Photos/IMG-20251011-WA0014.jpg?updatedAt=1760639131364&tr=f-webp,q-80,w-800 800w",
    alt: "Photo 13",
    loading: "lazy",
  },
];

// Optimized partner logos
const imageLogos = [
  {
    src: "https://ik.imagekit.io/novacoders/Photos/image.avif?updatedAt=1760639131274&tr=f-webp,q-90,w-200",
    alt: "cyberfort tech",
    href: "https://www.cyberfort.tech/",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/primary_logo.webp?updatedAt=1760639131302&tr=f-webp,q-90,w-200",
    alt: "where u elevate",
    href: "https://whereuelevate.com/",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/logo-B44AG4cU.png?updatedAt=1760639131348&tr=f-webp,q-90,w-200",
    alt: "techiehelp",
    href: "https://www.techiehelp.in/",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/551101046_17857560783510599_1229464419472107943_n.jpg?updatedAt=1760639131249&tr=f-webp,q-90,w-200",
    alt: "nerdsroom",
    href: "https://www.linkedin.com/company/nerds-room/",
    loading: "lazy",
  },
  {
    src: "https://ik.imagekit.io/novacoders/Photos/527571807_17865813603429598_6175066066889160637_n.jpg?updatedAt=1760639131255&tr=f-webp,q-90,w-200",
    alt: "devsphereindia",
    href: "https://www.linkedin.com/company/devsphereindia-community/",
    loading: "lazy",
  },

];

initialData.services.sort((first, second) => first.number - second.number);
initialData.images = allimages;
initialData.partners = imageLogos;
Object.assign(initialData, {
  automationContent: {
    backgroundImage:
      "url(https://i.pinimg.com/736x/ea/f8/78/eaf8789fbb4811b4d425c5fa3bf74fbb.jpg)",
    eyebrow: "AI & Business Automation",
    headingSegments: [
      { text: "Let " },
      { text: "AI", highlight: true },
      { text: " Handle Your " },
      { text: "Repetitive Work", highlight: true },
    ],
    description:
      "Spend less time on routine tasks and more time growing your business. We build AI-powered solutions that automate customer enquiries, follow-ups, bookings and everyday business operations.",
    capabilitiesHeading: "What We Can Automate",
    workflowHeading: "AI Automation in Action",
    workflowDescription: "See how a customer enquiry becomes a business lead.",
    demoLabel: "Interactive Demo",
    workflowAriaLabel: "Example automated enquiry workflow",
    activityHeading: "Example activity",
    activityType: "Frontend demo",
    activityDisclaimer:
      "Example business enquiry — no live services connected.",
    completionMessage:
      "Customer details saved and follow-up scheduled.",
    ctaHeading: "What Would You Like to Automate?",
    ctaDescription:
      "Tell us which tasks take up most of your time. We'll help you find a suitable AI automation solution for your business.",
    consultationLabel: "Get Free AI Consultation",
    consultationUrl: "/contact",
    servicesLabel: "Explore Services",
    servicesUrl: "/services/ai-automation",
    requestDemoLabel: "Request a Demo",
    requestDemoUrl: "/demo",
  },
  automationCapabilities: [
    { id: "whatsapp-ai-assistants", title: "WhatsApp AI Assistants", description: "Automatically respond to messages and answer common questions.", icon: "MessageCircle" },
    { id: "automated-customer-enquiries", title: "Automated Customer Enquiries", description: "Collect customer requirements and manage incoming enquiries.", icon: "MessagesSquare" },
    { id: "lead-follow-up-automation", title: "Lead Follow-up Automation", description: "Send timely reminders and follow-ups to interested customers.", icon: "Workflow" },
    { id: "appointment-booking", title: "Appointment Booking", description: "Manage bookings, confirmations and appointment reminders.", icon: "CalendarCheck" },
    { id: "invoice-report-automation", title: "Invoice & Report Automation", description: "Prepare invoices and routine business reports with less manual effort.", icon: "FileSpreadsheet" },
    { id: "ai-customer-support", title: "AI Customer Support", description: "Answer routine questions and pass complex requests to your team.", icon: "Headphones" },
    { id: "email-automation", title: "Email Automation", description: "Automate email responses, notifications and customer follow-ups.", icon: "MailCheck" },
    { id: "custom-ai-agents", title: "Custom AI Agents", description: "Build intelligent assistants around your business requirements.", icon: "Bot" },
  ],
  workflowSteps: [
    { id: "whatsapp-message", title: "WhatsApp Message", subtitle: "Customer sends an enquiry.", icon: "MessageCircle" },
    { id: "ai-assistant", title: "AI Assistant", subtitle: "Understands the customer request.", icon: "BrainCircuit", pulseOnActive: true },
    { id: "instant-response", title: "Instant Response", subtitle: "Answers common questions.", icon: "MessagesSquare" },
    { id: "collect-customer-details", title: "Collect Customer Details", subtitle: "Saves name and requirements.", icon: "UserPlus" },
    { id: "update-crm", title: "Update CRM", subtitle: "Records the new enquiry.", icon: "Database" },
    { id: "notify-business-owner", title: "Notify Business Owner", subtitle: "Sends a new lead notification.", icon: "MailCheck" },
    { id: "schedule-follow-up", title: "Schedule Follow-Up", subtitle: "Sets a reminder for the next conversation.", icon: "CalendarClock" },
  ],
  activityItems: [
    { id: "customer-message", step: 0, title: "Customer message", content: "“Hi, I want to know the cost of a business website.”" },
    { id: "ai-response", step: 2, title: "AI response", content: "“Hello! Thanks for contacting us. Could you share your business name and the features you need?”" },
    { id: "customer-details", step: 3, title: "Customer details", content: "Rahul · ABC Enterprises · Business Website" },
    { id: "crm-status", step: 4, title: "CRM status", content: "New enquiry added." },
    { id: "owner-notification", step: 5, title: "Owner notification", content: "New website enquiry received from Rahul." },
    { id: "follow-up", step: 6, title: "Follow-up", content: "Reminder scheduled for tomorrow." },
  ],
  automationTechnologies: [
    { id: "google-gemini", name: "Google Gemini", icon: "Sparkles" },
    { id: "node-js", name: "Node.js", icon: "Workflow" },
    { id: "mongodb", name: "MongoDB", icon: "Database" },
    { id: "rest-apis", name: "REST APIs", icon: "Webhook" },
    { id: "whatsapp-business-api", name: "WhatsApp Business API", icon: "MessageCircle" },
  ],
  aiExpertise: [
    "Generative AI",
    "AI Agents",
    "Workflow Automation",
    "API Integration",
    "Chatbot Development",
    "Business Process Automation",
  ],
  businessProblemsContent: {
    headingLead: "Are These Problems ",
    headingHighlight: "Slowing Down Your Business?",
    problemLabel: "Customer Problem",
    revealLabel: "Reveal solution",
    solutionLabel: "Our Solution",
    flipHint: "Hover, focus, or tap to flip back",
    screenReaderDescription:
      "Business problems and the Nova Coders solutions available to address them.",
  },
  businessProblems: [
    { id: "online-discovery", problem: "Customers cannot find your business online", solution: "Business Website & Local SEO", icon: "Search" },
    { id: "manual-management", problem: "Managing everything on paper or Excel", solution: "Custom Management Software", icon: "Briefcase" },
    { id: "missed-enquiries", problem: "Missing customer enquiries", solution: "WhatsApp & AI Automation", icon: "Smartphone" },
    { id: "repetitive-work", problem: "Spending too much time on repetitive work", solution: "Business Automation", icon: "Settings" },
    { id: "outdated-website", problem: "Outdated or slow website", solution: "Website Redesign", icon: "Bot" },
    { id: "brand-identity", problem: "Poor brand identity", solution: "Logo & Graphic Design", icon: "Palette" },
    { id: "customer-follow-ups", problem: "Difficulty managing customer follow-ups", solution: "CRM & Lead Management", icon: "Users" },
  ],
  aboutSectionContent: {
    eyebrow: "About Nova Coders",
    headingStart: "Technology that makes ",
    headingHighlight: "business easier.",
    introduction:
      "Nova Coders is an Aligarh-based software development and AI automation agency helping businesses solve real-life problems, save time and grow through technology.",
    businessDescription: "Practical digital solutions for growing businesses.",
    communityDescription: "A tech community growing the next generation of builders.",
    communityIntroduction:
      "We empower students and developers through hackathons, workshops, mentorship and real-world projects.",
    valuesEyebrow: "What guides us",
    valuesHeadingStart: "Our ",
    valuesHeadingHighlight: "Core Values",
    valuesDescription:
      "The principles behind every solution we build and every community we grow.",
    ctaHeading: "Have a challenge in mind?",
    ctaDescription: "Let’s find a practical way forward together.",
    servicesLabel: "Explore services",
    servicesUrl: "/services",
    communityLabel: "Discover our community",
    communityUrl: "/about",
  },
  coreValues: [
    { id: "customer-first", name: "Customer First", description: "Understanding real problems before building solutions.", icon: "Heart", bgImage: "/Discussion.mp4" },
    { id: "innovation", name: "Innovation", description: "Exploring better ways to solve everyday challenges.", icon: "Lightbulb", bgImage: "/En_H_C_Soluciones_Inform_ticas_no_solo_integramos_tecnolog_a.mp4" },
    { id: "transparency", name: "Transparency", description: "Maintaining honest communication and fair pricing.", icon: "Eye", bgImage: "/Astronomy_space.mp4" },
    { id: "quality", name: "Quality", description: "Delivering reliable and practical solutions.", icon: "ShieldCheck", bgImage: "/10bdcee5acece5da5ea77a89d61ee653.jpg" },
    { id: "community-growth", name: "Community Growth", description: "Learning, sharing and growing together.", icon: "Users", bgImage: "/8ee24f184faf6e003bad128fd6869c11.jpg" },
    { id: "collaboration", name: "Collaboration", description: "Bringing businesses and talented people together.", icon: "Users", bgImage: "/2f0517c363a4f6677f78ae15abe86c05.jpg" },
  ],
  navigationContent: {
    ariaLabel: "Main navigation",
    homeUrl: "/",
    aboutUrl: "/about",
    servicesUrl: "/services",
    portfolioUrl: "/portfolio",
    contactUrl: "/contact",
    adminUrl: "/admin",
    logoSrc: "/logo.png",
    logoAlt: "Nova Coders logo",
    brandName: "Nova Coders",
    homeLabel: "Home",
    aboutLabel: "About",
    aboutMobileLabel: "About Us",
    servicesLabel: "Services",
    portfolioLabel: "Portfolio",
    moreLabel: "More",
    contactLabel: "Contact",
    adminLabel: "Admin",
    toggleMenuLabel: "Toggle navigation menu",
  },
  moreMenuItems: [
    { name: "Events", path: "/events" },
    { name: "Hackathons", path: "/hackathon-highlights" },
    { name: "careers", path: "/careers" },
    { name: "Verify Certificate", path: "/verify-certificate" },
  ],
  footerContent: {
    brandDescription:
      "Helping businesses grow through websites, custom software and AI automation while empowering future developers through practical learning and community initiatives.",
    quickLinksHeading: "Quick Links",
    servicesHeading: "Services",
    contactHeading: "Contact",
    connectedHeading: "Stay Connected",
    subscribeLabel: "Subscribe",
    subscribeAriaLabel: "Subscribe",
    emailPlaceholder: "Enter your email address",
    emailAriaLabel: "Email address",
    copyrightSuffix: "Nova Coders. All rights reserved.",
    privacyLabel: "Privacy",
    privacyUrl: "/privacy-policy",
    termsLabel: "Terms of Service",
    termsUrl: "/terms",
    socialAriaLabel: "Follow us on social media",
  },
  quickLinks: [
    { label: "Home", url: "/" },
    { label: "Services", url: "/services" },
    { label: "Free Consultation", url: "/consultation" },
    { label: "FAQs", url: "/faqs" },
    { label: "Portfolio", url: "/portfolio" },
    { label: "About Us", url: "/about" },
    { label: "Privacy Policy", url: "/privacy-policy" },
    { label: "Terms of Service", url: "/terms" },
  ],
  contactInfo: [
    { icon: FaMapMarkerAlt, text: "Aligarh, Uttar Pradesh, India" },
    { icon: FaEnvelope, text: "novacoders007@gmail.com", link: "mailto:novacoders007@gmail.com" },
    { icon: FaPhoneAlt, text: "+91 6397973513", link: "tel:+916397973513" },
  ],
});

const DataProvider = ({ children }) => {
  // All data is static — use a module-level constant object as the context value
  // so the reference never changes and no consumers ever re-render unnecessarily.
  return (
    <DataContext.Provider value={initialData}>
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;
