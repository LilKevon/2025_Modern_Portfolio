const navLinks = [
  {
    name: "About",
    link: "#about",
  },

  {
    name: "Projects",
    link: "#projects",
  },
  {
    name: "Experiences",
    link: "#experiences",
  },

    {
        name: "Skills",
        link: "#skills",
    },

    {
        name: "Contact",
        link: "#contact",
    },
];

const words = [
  { text: "Developer", imgPath: "/images/ideas.svg" },
  { text: "Student", imgPath: "/images/concepts.svg" },
  { text: "Human", imgPath: "/images/designs.svg" },
  { text: "Employee", imgPath: "/images/code.svg" },
    { text: "Friend", imgPath: "/images/ideas.svg" },
    { text: "Athlete", imgPath: "/images/concepts.svg" },
    { text: "Son", imgPath: "/images/designs.svg" },
    { text: "Gamer", imgPath: "/images/code.svg" },

];

const counterItems = [
  { value: 4.0, suffix: ".0", label: "University GPA" },
  { value: 5, suffix: "+", label: "Years of Coding" },
  { value: 6, suffix: "", label: "Completed Projects" },
  { value: 100, suffix: "%", label: "Work Ethic" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/node.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/three.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review: "Kevin was wonderful to work with. He showed up everyday, was extremely friendly to his managers and co-workers, and always knew how to engage the customer, even if they were having a bad day. Kevin is a real people's person, and I couldn't have been happier with him on my team.",

    logoPath: "/images/logos/intouch.svg",
    title: "Customer Service Call Agent",
      location: "IntouchCX",
    date: "October 2023 - January 2024",
    responsibilities: [
      "Handled outbound and inbound calls regarding Canada Goose related requests; consistently exceeded the call agent average\n" +
      "every shift and regulated call volume during peak hours",
      "Solved customer issues from knowledge of complex procedures, implementing strong problem solving and critical thinking\n" +
      "skills to promote customer satisfaction",
      "Received employee of the month from highest survey rating; Praised by supervisors for exemplary organizational and time\n" +
      "management skills",
    ],
  },
  {
    review: "Kevin was a great team member, loved how he took the initiative every single time, and had a smile on his face with every customer.",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logos/cedar.png",
    title: "Food and Beverage Associate",
      location: "Wonderland",
    date: "May 2024 - August 2024",
    responsibilities: [
    "Handled food and beverage preparation and service across multiple locations in the park, including King’s Feast, Leviathan Refreshment Station, and Medieval ICEE, while following health and safety procedures\n",
      "Significantly shortened customer wait times and created rapidly moving line-ups due to excellent product knowledge, efficient cash handling, and proficiency with POS systems\n",
      "Praised by coworkers and managers for being calm and professional when managing conflicts during work periods with high volume of customers\n",
    ],
  },
    {
        review: "Kevin has been a wonderful volunteer, and exceptional at taking our website to the next level using Wordpress.",
        imgPath: "/images/exp2.png",
        logoPath: "/images/logos/bridger.svg",
        title: "Front-End Developer",
        location: "The Bridge - A Markham Community Church",
        date: "January 2025 - Present",
        responsibilities: [
            "Created complex and modernized webpages based on templates selected by management using Wordpress; enhanced UI/UX\n" +
            "and front-end development understanding",
            "Collaborated with manager to address key issues on website interactivity and spearheaded website management;\n" +
            "demonstrated excellent time management and communication skills",
            "Currently developing linktree design to be deployed on main website; requested by management to handle time-crunch tasks",
        ],
    },
    {
        review: "Being a first year, Kevin was great at finding problems in the code and solving them in a timely manner. His experience with Github and teamwork was a great addition to our small team.",
        imgPath: "/images/exp2.png",
        logoPath: "/images/logos/konfer_logo.svg",
        title: "Software Engineer",
        location: "Konfer",
        date: "February 2025 - August 2025",
        responsibilities: [
            "Utilized React with Next.js framework to construct front-end display for ”Hawk Hacks 2025” hackathon launch page and\n" +
            "applicant portal",

            "Quickly adapted to learning new environments and databases by reading ”Firebase” documentation while implementing and\n" +
            "maintaining site statistics on backend",
            "Collaborated with colleagues using GitHub in a work environment; demonstrated excellent knowledge of\n" +
            "github pull requests, commits, and repository management"
                ],

    },



];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Adrian was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/instagramfoot.png",
      url: "https://www.instagram.com/kxnli_05/"
  },
  {
    name: "github",
    imgPath: "/images/githubfoot.png",
      url: "https://github.com/LilKevon"
  },

  {
    name: "linkedin",
    imgPath: "/images/linkedinfoot.png",
  },
];
export const myProjects = [
    {
        id: 1,
        title: "Hawk-Hacks 2025 Applicant Portal",
        description:
            "Portal for Hawk-Hacks 2025 hackathon, allowing applicants schedule viewing, networking, smooth ticket retrieval, team building, and perks.",
        subDescription: [
            "Frontend built with React library, Tailwindcss for style format, and Chakra UI components.",
            "Backend developed using Firebase platform to track user credentials and ticket QR codes.",
            "Integrated Auth0 for authentication, supporting OAuth, JWT, and multi-factor authentication.",
            "Collaborated with Konfer team, emphasizing teamwork, communication and work ethic"
        ],
        href: "",
        logo: "",
        image: "/images/projectimages/HawkHacks.png",
        tags: [
            {
                id: 1,
                name: "React",
                path: "/images/logos/react.svg",
            },
            {
                id: 2,
                name: "Firebase",
                path: "/images/logos/firebase.svg",
            },
            {
                id: 3,
                name: "TailwindCSS",
                path: "/images/logos/css.svg",
            },

        ],
    },
    {
        id: 2,
        title: "2048 Simulation",
        description:
            "Single-player sliding tile puzzle game '2048' simulation",
        subDescription: [
            "Built robust and scalable frontend architecture using Java Swing paradigm",
            "Developed game logic by employing Java OOP, conceptualizing game as collection of interconnected objects",

        ],
        href: "",
        logo: "",
        image: "/images/projectimages/Connect.png",
        tags: [
            {
                id: 1,
                name: "Java",
                path: "/images/logos/java.svg",
            },

        ],
    },
    {
        id: 3,
        title: "Non-Profit Organization Website",
        description:
            "A old-school website built with pure HTML, CSS and JS.",
        subDescription: [
            "Developed front-end using HTML and CSS.",
            "Designed interactivity with JS for an enhanced and user-engaging UI. ",
            "Created usable contact form for applicants using PHP. ",

        ],
        href: "",
        logo: "",
        image: "/images/projectimages/OutputSucess.png",
        tags: [
            {
                id: 1,
                name: "HTML",
                path: "/images/logos/html.svg",
            },
            {
                id: 2,
                name: "CSS",
                path: "/images/logos/css.svg",
            },
            {
                id: 3,
                name: "JS",
                path: "/images/logos/javascript.svg",
            },

        ],
    },
    {
        id: 4,
        title: "Discord Bot",
        description:
            "A lightweight discord bot created with Java for server engagement and user fun!",
        subDescription: [
            "Built using Java Discord Library 'JDA', with several interactions including member joining and user poking.",

        ],
        href: "",
        logo: "",
        image: "/images/projectimages/Bot.png",
        tags: [
            {
                id: 1,
                name: "Java",
                path: "/images/logos/java.svg",
            },

        ],
    },
    {
        id: 5,
        title: "Snake",
        description:
            "Snake simulation built with Java and Java Swing",
        subDescription: [
            "Snake game developed using Java Swing as front end, and Java OOP for game logic.",
        ],
        href: "",
        logo: "",
        image: "/images/projectimages/Snake.png",
        tags: [
            {
                id: 1,
                name: "Java",
                path: "/images/logos/java.svg",
            },

        ],
    },
    {
        id: 6,
        title: "Personal Portfolio",
        description:
            "Modern personal portfolio to showcase projects, skills and experiences.",
        subDescription: [
            "Built using React and Tailwindcss alongside Vite build tool for seamless web development. ",
            "3D Models rendered using Three JS and developed using GLTB and GIB files.",
            "Useable contact form updated using online js library, 'emailjs'.",
            "Inspiration components taken from Magic UI library.",
        ],
        href: "",
        logo: "",
        image: "/images/projectimages/Portfolio.png",
        tags: [
            {
                id: 1,
                name: "React",
                path: "/images/logos/react.svg",
            },
            {
                id: 2,
                name: "TailwindCSS",
                path: "/images/logos/css.svg",
            },
            {
                id: 3,
                name: "Three JS",
                path: "/images/logos/next.svg",
            },

            {
                id: 3,
                name: "Vite",
                path: "/images/logos/vite.svg",
            },

        ],
    },
];

export const mySocials = [
    {
        name: "WhatsApp",
        href: "",
        icon: "/assets/socials/whatsApp.svg",
    },
    {
        name: "Linkedin",
        href: "https://www.linkedin.com/in/ali-sanati/",
        icon: "/assets/socials/linkedIn.svg",
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/ali.sanatidev/reels/",
        icon: "/assets/socials/instagram.svg",
    },
];


export const reviews = [
    {
        name: "Time Management",
        body: "Able to meet deadlines in a timely manner, even with multiple tasks.",
        img: "/images/timemanage.png",
    },
    {
        name: "Developer Skills",
        body: "Polished developer skills, able to learn any language.",
        img: "/images/dev.png",
    },
    {
        name: "Communication",
        body: "Great at communicating problems and solutions.",
        img: "/images/com.png",
    },
    {
        name: "Teamwork",
        body: "Loving working with a team, adaptable to any team style.",
        img: "/images/team.png",
    },
    {
        name: "Problem Solving",
        body: "Able to identify issues and develop creative and effective solutions.",
        img: "/images/problem.png",
    },
    {
        name: "Creativity",
        body: "I love to brainstorm new ideas and strategies!",
        img: "/images/creativty.png",
    },
    {
        name: "Leadership",
        body: "Leadership of others begins with leadership of self, requiring understanding of self.",
        img: "/images/leadership.png",
    },
    {
        name: "Critical Thinking",
        body: "Critical Thinker, Healthy Skeptic, System 2 Thinking",
        img: "/images/critical.png",
    },
];
export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
