import { combinedPalette, palette } from '../theme/palette';

// Application constants
export const DISPLAY_NAME = 'Kate Sprague';
export const APP_TITLE = 'Kate Sprague - Portfolio';
export const APP_GREETING = 'Welcome to my portfolio! 👋';
export const APP_BUTTON_TEXT = 'Click here to learn more about Kate!';
export const APP_DESCRIPTION = 'Welcome to my GitHub Pages Portfolio.';
export const APP_SUBTEXT =
  'This is a React app with TypeScript and Material UI hosted on GitHub Pages.';
export const ABOUT_BIO = [
  'Kate Sprague is a Full-Stack Software Engineer local to the Seattle, Washington area. She has earned a Bachelor of Science from the University of Washington school of Computer Science in Bothell. She combines a strong technical foundation in full-stack development with a background in design, security, and user experience testing.',
  'Her work centers on building modern, full-stack web applications that are secure, scalable, and intuitive from the ground up. She brings hands-on expertise across React, TypeScript, JavaScript, Python, Java, C#, C++, and cloud-based technologies, always with an eye toward creating software that is maintainable, accessible, and genuinely user-centered.',
  "As a researcher with the University of Washington's Intelligent Networks Laboratory, Kate contributed to the BrainGrid academic software ecosystem by evaluating and integrating software engineering tools and development workflows to improve software quality, maintainability, collaboration, and long-term sustainability for scientific research applications.",
  'This website was built with code Kate wrote. You can review and fork the project on GitHub Pages.',
];

export const PROFESSIONAL_SUMMARY: Array<{ heading: string; body: string }> = [
  {
    heading: 'Senior Full-Stack Software Engineer',
    body: 'who combines a strong classical backend-leaning Computer Science foundation, self-taught fronend-leaning expertise, deep AI research expertise, a passion for Security and background in Digital Media Arts to build robust, intuitive, user-centered, secure, and scalable AI-enabled web applications. Experienced in developing modern single-page applications using React, TypeScript, Java, Python, and .NET, delivering production-ready solutions across diverse industries with unique technical and business requirements.',
  },
  {
    heading: 'Proven track record, diverse product experience',
    body: 'in building and deploying greenfield production-grade AI systems, including Computer Vision enabled mobile apps, Agentic AI workflows, CNNs, auto-encoders to solve critical problems in health-tech and e-commerce.',
  },
  {
    heading: 'Experienced in designing and leading development of APIs',
    body: 'for multi-region, highly available solutions, while prioritizing security for both RESTful and GraphQL APIs with scalable data storage warehousing.',
  },
  {
    heading: 'Proficient in software architecture for cloud platforms',
    body: '(AWS, Google Cloud, Microsoft Azure) with hands-on experience in Compute, Networking, Containers, CDNs, Storage, and Serverless.',
  },
  {
    heading: 'Specialist in frontend application development',
    body: 'using HTML, CSS, Tailwind CSS, JavaScript, TypeScript, NodeJS, and major Frameworks like React, Redux, and React Native. Adept at using Tailwind CSS, Vite, and Webpack for efficient front-end build optimization.',
  },
];

export interface WorkExperienceEntry {
  company: string;
  location: string;
  years: string;
  title: string;
  bullets: string[];
}

export const WORK_EXPERIENCE: WorkExperienceEntry[] = [
  {
    company: 'Best Buy',
    location: 'Minneapolis, MN (Remote)',
    years: '2024 – Present',
    title: 'Senior Full-Stack Software Development Engineer',
    bullets: [
      'Built and shipped end-to-end features for Agentic AI applications using Node.js, Fastify, and Java Spring Boot to automate internal billing and UI workflows, prompt refinement systems, using agent frameworks.',
      'Design responsive, high-performance web interfaces in React that facilitate user interaction with production-grade AI and ML systems.',
      'Define and implement standardized evaluation and monitoring frameworks using Playwright, Storybook, and Jest to ensure the quality and stability of production AI applications.',
      'Deploy and optimize MLOps-aligned CI/CD pipelines via GitHub Actions and migrate from Jenkins, reducing system release time by 50% while maintaining strict data governance.',
      'Monitor system performance and mentor junior engineers on best practices for scaling distributed systems and complex API architectures, conducting code reviews, pair programming, and technical training to enable release of a major Billing Feature on Bestbuy.com.',
      'Built and shipped end-to-end features across Node environments using React (Vite, MUI, Redux, React Query) frontend and Node.js (Fastify and Java Spring Boot 8+ hybrid) backend, owning everything from UI workflows to API design and deployment.',
      'Built hyper-specific styled-components for responsive web interactivity, translating Figma and similar design specifications into scalable, production-ready components integrated with Best Buy design systems.',
      'Partnered with UX/UI designers to ensure pixel-perfect, accessible (WCAG) implementations.',
      'Leveraged proficiency in RESTful APIs and GraphQL (Apollo Client) for MyAds to provide high-touch, personalized services for partners who want to collaboratively create more innovative and comprehensive campaigns.',
      'Improved system reliability and code quality by introducing Playwright, Jest, and React Testing Library for robust end-to-end and unit test coverage across frontend and Node services.',
      'Developed scalable backend services in Node.js, designing REST and GraphQL APIs (Apollo) to power personalized advertising workflows and partner campaign management.',
      'Built and maintained reusable component libraries with Storybook, improving UI consistency and developer velocity.',
      'Independently built user workflows spanning frontend and backend, integrating authentication (OAuth, JWT Auth) and third-party services (payments, analytics).',
      'Successfully led multiple React projects from inception to deployment, meeting strict deadlines for the Advertisement software organization.',
      'Used proficiency with modern testing frameworks like Jest, React Testing Library, and Cypress to audit and update hundreds of frontend tests for core advertising software products.',
    ],
  },
  {
    company: 'Medidata',
    location: 'New York City, NY (Remote)',
    years: '2024',
    title: 'Senior Software Development Engineer (Full-Stack)',
    bullets: [
      'Created and curated internal knowledge graphs using Logical Observation Identifiers, Names and Codes (LOINC) and Medidata internal APIs, providing a common language for identifying health measurements, observations, and documents to ensure consistent and accurate data exchange between systems.',
      'Developed in-house ML algorithms in Python to enable scalable customer-interactable regression, dimensionality reduction, unsupervised clustering, KNN, and neural networks to implement automation data training workflows triggered from Clinical Data Studio.',
      'Developed a Python implementation of a knowledge graph leveraging existing biomedical concept data for regulatory submission of medical studies via a C# GraphQL service for submission to the FDA.',
      'Refactored and extended functionality for the core workflow for current team operations using React with design system-specific components, resulting in significant improvement in readability.',
      'Implemented a new build flow for the CI/CD system and local development for React with an internal registry of dependencies and automated testing for a novel micro-frontend implementation.',
      'Developed scalable backend services in Node, Python, and .NET, designing REST and GraphQL APIs (Apollo) to power personalized advertising workflows and partner campaign management.',
      'Created several new highly reusable custom components for the team library, including accessibility testing for modal workflow integration for Clinical Data Studio — a data management and quality experience that provides seamless access to integrated data from Medidata and non-Medidata sources.',
      'Leveraged AI workflows to streamline data aggregation, standardization, and management workflows so that multiple users can review real-time data to shorten timelines, reduce risk, and ensure safety.',
      'Updated the architecture of the product to enable more significant code reuse and removed duplicate entries from the Redux store, further improving application performance.',
      'Created standardization documentation and tooling to enable API integration across internal organizations horizontally and consistent expansion of API surface area.',
      'Leveraged a distributed model using Amazon EKS and ECS. Built automated testing framework and pipeline tooling for core team products.',
      'Updated the GitHub Actions pipeline to enable a Developer Operations workflow for a new product offering.',
    ],
  },
  {
    company: 'PROOV',
    location: 'Colorado Springs, CO (Remote)',
    years: '2022 – 2023',
    title: 'Senior/Lead Frontend Software Development Engineer (Full-Stack)',
    bullets: [
      'Led the build and deployment of mobile applications for iOS and Android, focusing on secure identity authentication and customer data privacy.',
      'Engineered Computer Vision models using Python and OpenCV for biometric-style data extraction from test strips, achieving high accuracy in medical diagnostics — specifically for reading at-home test strips via mobile device under a diverse set of lighting conditions.',
      'Authored software-as-a-medical-device documentation for FDA-approved applications, addressing critical data governance and safety requirements.',
      'Reported directly to CTO and CEO, translating business requirements into team goals and informing product owners with weekly updates on KPIs and technical product state.',
      'Managed cross-functional team responsible for everything digital for the PROOV product offering.',
      'Wrote the majority of the mobile and backend service code for this application.',
      'Integrated the core React Native product with TestFairy for remote logging and integrated testing solutions.',
      'Utilized the third-party library React Native Router to implement bottom and side navigation within the React Native product.',
      "Created raw SVG animations with React's useEffect hook for the React Native project home screen, with state changes informed by user input as well as backend state changes.",
      'Created custom hooks for specific iterative state changes of touchable opacity interactive elements on the home screen.',
      'Used the D3 library to create interactive animated data experiences for customers in React Native, enabling customers to view large sets of data seamlessly at a glance.',
      'Owned software-as-a-medical-device regulatory documentation and documentation pipeline to enable the release of FDA-approved Class 1 mobile applications for both iOS and Android built in React Native.',
      'Migrated backend at CEO request from AWS to Google Cloud to capitalize on a GCloud partnership.',
      'Drove technical decision-making in architecture design, technology stack selection, and best practices.',
    ],
  },
  {
    company: 'EcoCart',
    location: 'San Francisco, CA (Remote)',
    years: '2021 – 2022',
    title: 'Senior Software Development Engineer (Full-Stack)',
    bullets: [
      'Led the design, implementation, and delivery of software for API and service products for Cloud.',
      'Designed serverless API architectures using AWS Lambda and Python, integrating DynamoDB to handle high-concurrency data engineering tasks.',
      'Built core Python services for billing and fraud prevention edge services, enhancing the security of the cloud-based commerce platform.',
      'Defined cloud infrastructure blueprints using AWS CDK to automate MLOps deployment and service architecture across distributed environments.',
      'Monitored and maintained the entire cloud backend stack, prioritizing system quality and cost-efficiency for a rapidly scaling startup.',
      'Architected serverless API solutions using AWS Lambda with Node.js/Python and DynamoDB and CloudFront for high global availability.',
      'Created several core business logic services whole cloth in Python for deployment in 3-layer CI/CD environments (billing service, edge service offset computational workflow, offset currency localization, and initial offset-to-display service logic).',
      'Created deployment code for all services. Used CDK to create a basal blueprint repository that when forked created CI/CD in AWS CodeStar and a service architecture based on programmatic engineer CLI input (options for S3 connection, core DB connections to environments, Python Flask Service, Python Lambda with AWS API Gateway, or TS service with transpiling to JS as part of deployment).',
      'Established technical standards across the organization to improve engineering excellence, increase security, and enable 100x scaling using containerization.',
      'Applied Agile (Scrum/Kanban) methodologies, participating in sprint planning and retrospectives, to help create an engineering team from the first company senior hire. Responsible for standing up the entire EcoCart backend stack in CDK on cloud.',
      'Mentored and grew engineers across the team, leading by example, improving their skills, and cultivating an organization that solves for today and iteratively builds for tomorrow.',
    ],
  },
  {
    company: 'Amazon AWS',
    location: 'Seattle, WA',
    years: '2019 – 2021',
    title: 'Software Development Engineer (Full-Stack)',
    bullets: [
      'Led end-to-end development of a greenfield AWS internal React/GraphQL SPA supporting thousands of AWS Immersion Day events used by Solutions Architects worldwide, owning the full lifecycle from design documents through production launch and team offboarding.',
      "Developed the frontend for Amazon AppSec's internal rules-based security certification platform supporting mandatory launch approvals across Amazon, simplifying complex security workflows so engineers outside the security org could complete certifications independently.",
      'Introduced GraphQL/AppSync patterns within AWS frontend development, authoring internal documentation that drove standardization and adoption across additional engineering teams.',
      'Authored architecture, API design, database schema, and CI/CD for multiple internal platforms, owning technical direction from concept through implementation.',
      'Built and validated early product prototypes through usability testing with hundreds of internal and external users, applying an evolutionary prototyping SDLC to transform proof-of-concept work into production platforms.',
      'Integrated React applications with GraphQL/AppSync and multiple tier-one Amazon services while meeting elevated security, availability, and usability standards.',
      'Customized and extended Material UI component libraries to create reusable Amazon-branded design systems for internal applications.',
      'Collaborated across product, infrastructure, backend, API, and frontend teams to deliver scalable internal platforms supporting organization-wide business processes.',
      'Onboarded and mentored engineers on greenfield projects, establishing development workflows that accelerated feature delivery and long-term team growth; contributed to a 4x increase in engineering headcount through technical leadership and hiring.',
      'Led the first-place winning project at Amazon AI Developer Week, architecting an AI-driven application leveraging AWS AI services to clean, normalize, and model unstructured data — winning against 20+ competing teams.',
    ],
  },
  {
    company: 'Comcast',
    location: 'Seattle, WA',
    years: '2018 – 2019',
    title: 'Software Engineer (Full-Stack)',
    bullets: [
      "Integrated with, and extended Comcast's RESTful web service tool base by building a tools framework that interfaces with 70+ of Comcast's web services and enables end-users to manage and manipulate thousands of JSON files programmatically.",
      'Utilized communication and project management skills to gather customer requirements, to evaluate, prototype, implement, and document technical solution designs with multiple Fortune 500 Media Content Developers.',
      'Expanded internal use of containerization using Docker and orchestration with Kubernetes.',
      'Designed, developed, and maintained scalable and secure RESTful APIs and GraphQL endpoints for cloud-based applications serving video medidata, library mechanisms, and 3rd party customer payment processing.',
      'Conducted API testing and monitoring using Postman, Swagger, and AWS CloudWatch for reliability.',
    ],
  },
];

export const CONTACT_INQUIRY_URL = '';
export const CONTACT_EMAIL_URL = 'mailto:kcodes.sde@gmail.com';
export const CONTACT_LINKEDIN_URL = 'https://www.linkedin.com/in/kate-codes/';
export const CONTACT_GITHUB_URL = 'https://github.com/kate-codes';

export const RESUME_HEADLINE = 'Product Engineer | Full Stack | AI Systems | Human-Centered Design';
export const RESUME_AVAILABILITY =
  'Local to Seattle, Available for Hybrid, Relocation, or Remote Work';
export const RESUME_TAGLINE = 'Building software that users love and teams can scale with.';

export const EDUCATION = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'University of Washington',
  location: 'Bothell, WA',
  graduated: 'June 2018',
};

export interface SkillCategory {
  key: string;
  label: string;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    key: 'software',
    label: 'Software Proficiencies',
    skills: [
      'C#',
      'C++',
      'Python',
      'Java',
      'HTML5',
      'CSS',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'React',
      'React Native',
      'MySQL',
      'NoSQL',
      'SQL',
      'Docker',
      'Flask',
      'x86 Assembly',
    ],
  },
  {
    key: 'ml',
    label: 'Machine Learning',
    skills: [
      'TensorFlow',
      'TensorBoard',
      'Keras',
      'MATLAB',
      'Jupyter Notebook',
      'OpenCV',
      'Scikit-Image',
      'Supervisely',
      'OpenMMLab',
    ],
  },
  {
    key: 'devtools',
    label: 'Development Tools',
    skills: [
      'Git',
      'Splunk',
      'Postman',
      'Visual Studio',
      'VS Code',
      'IntelliJ',
      'Jenkins',
      'Cypress',
      'Jest',
      'Grafana',
      'Bootstrap',
    ],
  },
  {
    key: 'workflow',
    label: 'Workflow Tools',
    skills: [
      'Jira',
      'Trello',
      'Miro',
      'Figma',
      'Confluence',
      'LucidChart',
      'LucidSpark',
      'Mermaid.js',
      'TestFairy',
      'PlantUML',
      'Adobe XD',
      'Adobe Illustrator',
      'CorelDRAW',
      'GIMP',
    ],
  },
  {
    key: 'design',
    label: 'Manufacturing & Design',
    skills: [
      'Autodesk Maya',
      '3ds Max',
      'After Effects',
      'Photoshop',
      'Premiere Pro',
      'AutoCAD',
      'Unity',
      'Unreal',
      'Fusion 360',
      'GCode',
      'CNC',
    ],
  },
  {
    key: 'os',
    label: 'Operating Systems',
    skills: ['Windows', 'Linux', 'Mac OS'],
  },
  {
    key: 'general',
    label: 'General Skills',
    skills: [
      'Communication',
      'Problem-Solving',
      'Team Leadership',
      'Project Management',
      'Visual Design',
      'UX/UI Prototyping',
      'UX Design',
      'Developing Securely',
    ],
  },
  {
    key: 'languages',
    label: 'Language Proficiencies',
    skills: ['English (Native)', 'Spanish (Professional)', 'Japanese (N5, studying)'],
  },
];

export interface ColorTheme {
  gradientPrimary: string;
  gradientSecondary: string;
  websiteBackground: string;
  defaultText: string;
  linkColor: string;
  cardHeadingText: string;
  cardAccentBorder: string; // Top border for cards
  headerBackground: string;
  headerText: string;
  headerAccent: string;
  footerBackground: string;
  footerText: string;
  footerHover: string;
  backButtonColor: string;
  paperBackground: string;
  resumeHeadingText: string;
  resumeSubheadingText: string;
  resumeBodyText: string;
  resumeMutedText: string;
  resumeAccent: string;
}

export const LIGHT_MODE_COLORS: ColorTheme = {
  gradientPrimary: palette.colors.linen.hex,
  gradientSecondary: palette.colors.floralWhite.hex,
  websiteBackground: palette.colors.floralWhite.hex,
  defaultText: palette.colors.black.hex,
  linkColor: palette.colors.ashBrown.hex,
  cardHeadingText: palette.colors.ashBrown.hex,
  cardAccentBorder: palette.colors.rosyTaupe.hex,
  headerBackground: palette.colors.rosyTaupe.hex,
  headerText: palette.colors.floralWhite.hex,
  headerAccent: palette.colors.rosyTaupe.hex,
  footerBackground: palette.colors.rosyTaupe.hex,
  footerText: palette.colors.floralWhite.hex,
  footerHover: palette.colors.rosyTaupe.hex,
  backButtonColor: palette.colors.ashBrown.hex,
  paperBackground: palette.colors.white.hex,
  resumeHeadingText: palette.colors.ashBrown.hex,
  resumeSubheadingText: palette.colors.dustyRose.hex,
  resumeBodyText: palette.colors.black.hex,
  resumeMutedText: palette.colors.smokyRose.hex,
  resumeAccent: palette.colors.rosyTaupe.hex,
};

export const DARK_MODE_COLORS: ColorTheme = {
  gradientPrimary: combinedPalette.colors.midnightNavy.hex,
  gradientSecondary: combinedPalette.colors.deepNavy.hex,
  websiteBackground: combinedPalette.colors.black.hex,
  defaultText: combinedPalette.colors.neutralCream.hex,
  linkColor: combinedPalette.colors.floralWhite.hex,
  cardHeadingText: combinedPalette.colors.neutralCream.hex,
  cardAccentBorder: combinedPalette.colors.stoneTaupe.hex,
  headerBackground: combinedPalette.colors.deepNavy.hex,
  headerText: combinedPalette.colors.neutralCream.hex,
  headerAccent: combinedPalette.colors.parchment.hex,
  footerBackground: combinedPalette.colors.black.hex,
  footerText: combinedPalette.colors.neutralCream.hex,
  footerHover: combinedPalette.colors.stoneTaupe.hex,
  backButtonColor: combinedPalette.colors.parchment.hex,
  paperBackground: combinedPalette.colors.deepNavy.hex,
  resumeHeadingText: combinedPalette.colors.neutralCream.hex,
  resumeSubheadingText: combinedPalette.colors.parchment.hex,
  resumeBodyText: combinedPalette.colors.neutralCream.hex,
  resumeMutedText: combinedPalette.colors.stoneTaupe.hex,
  resumeAccent: combinedPalette.colors.mutedOlive.hex,
};
