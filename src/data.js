// All portfolio content lives here so it is easy to edit without touching components.
import {
  GraduationCap, Hotel, UtensilsCrossed, Pill, MessagesSquare, Users, Target, Lightbulb, TrendingUp, Home, BarChart3, ShoppingCart, Network,
  ClipboardList, RefreshCw, KanbanSquare, Briefcase, Cloud, Crown, Bug, ShieldCheck,
} from 'lucide-react'

export const profile = {
  name: 'Arun Mon V',
  role: 'Project Manager',
  tagline:
    'Driving innovation through strategic project management, delivering high-impact solutions in technology and business.',
  email: 'arunmonv@gmail.com',
  linkedin: 'https://linkedin.com/in/arunmonv',
  github: 'https://github.com/arunmonv',
  phone: '+917010922012',
  phoneDisplay: '+91 70109 22012',
  linkedinDisplay: 'linkedin.com/in/arunmonv',
  // WhatsApp: country code + number, digits only (no + or spaces)
  whatsapp: '917010922012',
  whatsappMessage: 'Hi Arun, I came across your portfolio and would like to connect.',
  photo: '/photos/arun-mon-v-cutout.webp', // transparent cut-out of arun-mon-v-profile.png
  resume: '/Arun_Mon_V_Resume_Project_Manager.pdf', // put the PDF in /public
}

export const nav = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact']

// Figures taken from the updated resume
export const stats = [
  { value: '5+', label: 'Years PM Experience' },
  { value: '30+', label: 'Team Members Led' },
  { value: '1000+', label: 'Real Estate Websites' },
  { value: '5+', label: 'Year Client Partnership' },
]

export const strengths = [
  { icon: Users, title: 'Project Leadership', text: 'Lead cross-functional teams to achieve goals' },
  { icon: Target, title: 'Strategic Planning', text: 'Plan and deliver projects on time and within scope' },
  { icon: Lightbulb, title: 'Problem Solving', text: 'Find innovative solutions for complex challenges' },
  { icon: TrendingUp, title: 'Continuous Growth', text: 'Learn, improve and mentor teams' },
]

export const about =
  'Project Manager with 5+ years in IT, leading teams of 30+ in Agile/Scrum across web, mobile, backend and CRM platforms. I delivered 1000+ real estate websites on a shared SaaS platform for Canada-based clients. Earlier, I spent 6 years as an Assistant Professor in Computer Science and Engineering.'

// Role details taken from the resume (Project Manager version + Assistant Professor roles)
export const experience = [
  {
    period: '09/2021 – Present',
    role: 'Project Manager',
    org: 'Maple Tech Space Pvt. Ltd.',
    place: 'Koratty, Kerala, India',
    points: [
      ['Platform ownership', 'Managed a Canada-based real estate brokerage platform with a website, Flutter mobile app, Laravel API backend, SEO and CRM lead ingestion, covering planning, requirements, delivery, releases and client communication for 5+ years.'],
      ['Team leadership', 'Led a team of 30+ members across Laravel API (backend), React front-end, Flutter mobile app, design, and manual and automation testing, from planning through release.'],
      ['SaaS delivery', 'Delivered 1000+ real estate websites on a shared subscription (monthly) SaaS platform, with a common property database and a CRM for each website, plus e-commerce and social media projects, for Canada-based clients.'],
      ['Client relationship growth', 'Proposed additional features during a product demo, which helped turn a 1-year engagement into a 5+ year partnership with the client.'],
      ['Requirements, planning and estimation', 'Turned customer requirements into project plans, estimated effort and timelines, and tracked progress against budget and schedule.'],
      ['Requirement documents', 'Prepared BRD, SRS and FSD documents with clients and business owners, so developers knew exactly what to build.'],
      ['Wireframes and prototypes', 'Made wireframes, mock-ups and clickable prototypes in Figma, and reviewed them with the client and team before development.'],
      ['Product tracking', 'Used Google Analytics and Microsoft Clarity for websites, Firebase for the mobile app, and App Store and Google Play numbers to see how the product was doing and decide what to improve.'],
      ['Agile delivery and deployment', 'Ran Agile and Scrum meetings, resolved blockers with internal and external teams, and coordinated hosting, environments and deployments with the infrastructure team.'],
      ['Releases and quality', 'Managed work, documentation and releases in Jira and Confluence (Zoho Projects for project management), and coordinated manual and automation testing through release to maintain quality.'],
      ['Post-release monitoring', 'After each release, monitored Sentry for new errors and checked hosting for CPU usage spikes, and reported issues to the development and infrastructure teams for follow-up.'],
      ['Bot protection', 'Used Cloudflare to protect the platform from bot attacks and unwanted traffic, alongside post-release monitoring.'],
      ['Stakeholder management and reporting', 'Kept Canada-based clients, management and internal teams aligned on requirements, progress and releases; tracked team utilization, kept risk logs with mitigation plans, and presented status reports and risks.'],
      ['Product design and improvement', 'Defined product logic and workflows across the website, mobile app, backend and CRM, including CRM process flows; added features and user-friendly UI options and monitored product performance.'],
      ['AI productivity', 'Used Claude, ChatGPT and Gemini to accelerate requirements, status reports, risk logs and research.'],
    ],
  },
  {
    period: '06/2017 – 10/2021',
    role: 'Assistant Professor',
    org: 'St. Thomas College of Engineering',
    place: 'Kannur, Kerala',
    points: [
      ['Recognition', 'Received the staff excellence award from St. Thomas College of Engineering.'],
      ['KTU coordinator', 'Coordinated the internal and external audits of KTU (APJ Abdul Kalam Technological University) for the college.'],
      ['Examinations', 'Coordinated department-level examination activities through the exam cell.'],
      ['Teaching', 'Taught in the Computer Science and Engineering department as an Assistant Professor.'],
    ],
  },
  {
    period: '07/2015 – 06/2017',
    role: 'Assistant Professor',
    org: 'Government Engineering College',
    place: 'Wayanad, Kerala, India',
    points: [
      ['Project coordination', 'Coordinated departmental projects during the 2015–2016 academic year.'],
      ['Accreditation', 'Contributed to the National Board of Accreditation (NBA) process; Government Engineering College, Wayanad received 3-year NBA accreditation.'],
    ],
  },
]

// Project details come from the resume's Key Projects + Maple Tech Space Pvt. Ltd. role.
// Client names are intentionally not mentioned.
export const projects = [
  {
    icon: Home, img: '/projects/real-estate-brokerage.svg',
    title: 'Real Estate Brokerage Platform',
    text: 'React website, Flutter app, Laravel API, SEO and CRM lead ingestion; team of 30+.',
    role: 'Project & Product Manager',
    client: 'Canada-based real estate brokerage',
    duration: '5+ years (ongoing)',
    summary: 'Planned and built this platform from scratch based on the client’s requirements, and owned it end to end – planning, requirements, delivery, releases and client communication – for 5+ years.',
    highlights: [
      'Gathered the client’s requirements and turned them into project plans, product workflows, wireframes and logic diagrams.',
      'Delivered the React website, Flutter mobile app, Laravel API backend, SEO and CRM lead ingestion.',
      'Led a team of 30+ across backend, front-end, mobile, design, and manual and automation testing, from planning through release.',
      'Proposed a simple, cost-effective Meilisearch solution when the client needed faster search, instead of a costlier setup, and coordinated its implementation.',
      'After each release, monitored Sentry for new errors and hosting for CPU spikes; used Cloudflare for bot-attack protection.',
      'Proposed additional features during a product demo, which helped turn a 1-year engagement into a 5+ year partnership.',
    ],
    capabilitiesTitle: 'Website features',
    capabilities: [
      {
        title: 'Property search',
        items: [
          'One search box for address, city, neighbourhood or MLS number, with a use-my-location option.',
          'Filters for property type, price range, beds and baths, type of house, city and more.',
          'Map Search and View in Map to explore homes on a map.',
          'Open Houses view for upcoming viewing times.',
        ],
      },
      {
        title: 'Listings',
        items: [
          'Listing sections such as For Sale and Homes Below Sold Price, each with See More.',
          'Listing cards with photo, price, bedrooms, bathrooms, parking, property type and how recently the listing was added.',
          'Highlight badges such as Open House times, Featured and price-reduction notes.',
          'Price-change indicator compared with the last sold price.',
        ],
      },
      {
        title: 'Visitor engagement',
        items: [
          'Save favourite homes with a heart button and enquire about a home directly from its card.',
          'Buy, Rent and Sell sections, plus a Blog and Market Trends for content and SEO.',
          'User account and notifications, and a chat assistant on the site.',
        ],
      },
    ],
    stack: ['React', 'Flutter', 'Laravel API', 'Meilisearch', 'Sentry', 'Cloudflare', 'Jira & Confluence'],
  },
  {
    icon: BarChart3, img: '/projects/real-estate-saas.svg',
    title: 'Real Estate SaaS Platform',
    text: '1000+ client websites on a shared platform with a CRM for each website.',
    role: 'Project Manager',
    client: 'Canada-based clients',
    duration: 'Ongoing',
    summary: 'Managed delivery of 1000+ client websites on a shared platform, sold to Canada-based clients on a monthly subscription.',
    highlights: [
      'Delivered 1000+ real estate websites on one shared subscription (monthly) SaaS platform.',
      'Common property database shared across all websites.',
      'A separate CRM for each website.',
      'Also delivered e-commerce and social media projects for Canada-based clients.',
    ],
    capabilitiesTitle: 'Features on every client website',
    capabilities: [
      {
        title: 'Property search and listings',
        items: [
          'Search by address, city, neighbourhood or MLS number, with filters for price, beds and baths, type of house and city.',
          'Map search and open-house views.',
          'Listing cards with photo, price, beds, baths, parking, property type and how recently the listing was added.',
          'Listings come from the common property database shared by all client websites.',
        ],
      },
      {
        title: 'Visitor engagement',
        items: [
          'Save favourite homes and enquire about a home from its listing.',
          'Buy, Rent and Sell sections, plus Blog and Market Trends content.',
        ],
      },
      {
        title: 'CRM for each website',
        items: [
          'Every website has its own CRM, so each client manages their own leads.',
          'Leads from the website flow into that website’s CRM, with filters, tags and activity tracking.',
        ],
      },
      {
        title: 'Subscription model',
        items: [
          'Sold to Canada-based clients on a monthly subscription, all running on one shared platform.',
        ],
      },
    ],
    stack: ['SaaS', 'Shared property database', 'CRM per website'],
  },
  {
    icon: Network, img: '/projects/crm-platform.svg',
    title: 'CRM Platform for Real Estate',
    text: 'CRM process flows and lead-ingestion workflows connecting websites and CRM.',
    role: 'Project Manager',
    client: 'Real estate websites and brokerage platform',
    duration: 'Ongoing',
    summary: 'Defined how leads move from the websites into the CRM, and coordinated the build and testing.',
    highlights: [
      'Defined CRM process flows.',
      'Defined lead-ingestion workflows connecting the websites and the CRM.',
      'Coordinated development and testing.',
    ],
    capabilitiesTitle: 'CRM capabilities',
    capabilities: [
      {
        title: 'Lead management',
        items: [
          'Central lead list with search and quick filters: Total Leads, Recent Active, Last 7 Days, Hot Lead, Prospect, Future Buyer and Seller.',
          'Add Lead and Import Lead options for manual entry and bulk upload.',
          'Contact details with email and phone verification status.',
          'Leads Pool and Lead Claim Requests for assigning and claiming leads.',
        ],
      },
      {
        title: 'Lead tracking and tagging',
        items: [
          'Activity tracking for each lead, such as viewing a property, viewing a pre-construction property, clicking a banner or requesting a mortgage agent contact.',
          'Tags for buyer type and intent, such as Just Browsing, First-time Homebuyer, Renter and Repeat Buyer.',
        ],
      },
      {
        title: 'Wider CRM modules',
        items: [
          'Dashboard, Market Watch, Listings, Call Enquiries and Precon Registration.',
          'Alerts, Action Plan and Task management for follow-ups.',
          'Reports, Settings and in-app Training Videos.',
        ],
      },
    ],
    stack: ['CRM', 'Lead ingestion', 'Process flows'],
  },
  {
    icon: ShoppingCart, img: '/projects/ecommerce-store.svg',
    title: 'E-commerce Website & App',
    text: 'End-to-end delivery across development, design and QA teams.',
    role: 'Project Manager',
    client: 'Canada-based client',
    duration: 'Delivered',
    summary: 'Managed end-to-end delivery of an e-commerce website and mobile app.',
    highlights: [
      'Managed delivery end to end for a Canada-based client.',
      'Coordinated development, design and QA teams through release.',
    ],
    capabilitiesTitle: 'E-commerce features',
    capabilities: [
      {
        title: 'Shopping experience',
        items: [
          'Product catalogue with categories, product pages, images and descriptions.',
          'Search and filters to find products quickly.',
          'Wishlist and shopping cart.',
        ],
      },
      {
        title: 'Checkout and orders',
        items: [
          'Secure checkout with online payment options.',
          'Order confirmation and order tracking.',
          'Customer accounts with order history and saved details.',
        ],
      },
      {
        title: 'Store management',
        items: [
          'Admin panel to manage products, stock, orders and customers.',
          'Offers and discount codes.',
        ],
      },
      {
        title: 'Website and mobile app',
        items: [
          'Responsive website and a mobile app for shopping on any device.',
          'Same account, catalogue and orders across the website and the app.',
        ],
      },
    ],
    stack: ['Website', 'Mobile app', 'QA coordination'],
  },,
  {
    icon: Pill, img: '/projects/medicine-delivery.svg',
    title: 'Medicine Delivery App',
    text: 'Mobile app to order medicines online and get them delivered to your door.',
    role: 'Project Manager',
    summary: 'A mobile app that lets customers order medicines online and have them delivered.',
    highlights: [
      'Coordinated development, design and QA teams through release.',
      'Turned the client’s requirements into project plans, workflows and timelines.',
    ],
    capabilitiesTitle: 'App features',
    capabilities: [
      {
        title: 'Ordering',
        items: [
          'Search medicines by name and browse by category, with product details.',
          'Cart and easy re-ordering of previous orders.',
          'Prescription upload for medicines that need one.',
        ],
      },
      {
        title: 'Delivery',
        items: [
          'Saved delivery addresses and delivery options.',
          'Order status updates and delivery tracking, with notifications.',
        ],
      },
      {
        title: 'Accounts and payments',
        items: [
          'Customer sign-up and login with order history.',
          'Secure online payment options.',
        ],
      },
      {
        title: 'Pharmacy management',
        items: [
          'Admin panel to manage medicines, stock, orders and deliveries.',
        ],
      },
    ],
    stack: ['Mobile app', 'Admin panel', 'QA coordination'],
  },
  {
    icon: MessagesSquare, img: '/projects/social-media.svg',
    title: 'Social Media App',
    text: 'Community app to connect, share posts and chat with friends.',
    role: 'Project Manager',
    client: 'Canada-based clients',
    summary: 'A social app for connecting with people, sharing posts and staying in touch. Delivered as part of the social media projects for Canada-based clients.',
    highlights: [
      'Coordinated development, design and QA teams through release.',
      'Turned the client’s requirements into project plans, workflows and timelines.',
    ],
    capabilitiesTitle: 'App features',
    capabilities: [
      {
        title: 'Profiles and connections',
        items: [
          'Sign-up and login, with a personal profile.',
          'Find and connect with friends or follow other people.',
        ],
      },
      {
        title: 'Posts and feed',
        items: [
          'Create posts with text and photos, and see them in a feed.',
          'Like, comment on and share posts.',
        ],
      },
      {
        title: 'Messaging and notifications',
        items: [
          'Chat with friends.',
          'Push notifications for messages, likes, comments and new connections.',
        ],
      },
      {
        title: 'Safety and admin',
        items: [
          'Report content and users, with an admin panel for moderation.',
        ],
      },
    ],
    stack: ['Mobile app', 'Admin panel', 'QA coordination'],
  },
  {
    icon: GraduationCap, img: '/projects/college-website.svg',
    title: 'College Websites',
    text: 'Websites for colleges in Canada: programs, admissions and campus information.',
    role: 'Project Manager',
    client: 'Colleges in Canada',
    summary: 'Websites for colleges in Canada that present programs, admissions and campus life to prospective students.',
    highlights: [
      'Coordinated development, design and QA teams through release.',
      'Turned each college’s requirements into project plans, page structures and timelines.',
    ],
    capabilitiesTitle: 'Website features',
    capabilities: [
      {
        title: 'Programs and admissions',
        items: [
          'Program and course pages with duration, fees and entry requirements.',
          'Online application and enquiry forms for prospective students.',
          'Information and deadlines for domestic and international students.',
        ],
      },
      {
        title: 'Campus and community',
        items: [
          'About the college, faculty, campus facilities and student life.',
          'News, events and announcements.',
          'Contact page with map and location.',
        ],
      },
      {
        title: 'Site management',
        items: [
          'Admin panel so the college team can update pages, programs and news.',
          'Responsive design for mobile and desktop, with SEO set up.',
        ],
      },
    ],
    stack: ['Website', 'Admin panel', 'SEO', 'QA coordination'],
  },
  {
    icon: Hotel, img: '/projects/hotel-website.svg',
    title: 'Hotel Websites',
    text: 'Websites for hotels in Canada with rooms, online booking and enquiries.',
    role: 'Project Manager',
    client: 'Hotels in Canada',
    summary: 'Websites for hotels in Canada that show rooms and offers and let guests book online.',
    highlights: [
      'Coordinated development, design and QA teams through release.',
      'Turned each hotel’s requirements into project plans, workflows and timelines.',
    ],
    capabilitiesTitle: 'Website features',
    capabilities: [
      {
        title: 'Rooms and booking',
        items: [
          'Room pages with photos, amenities and rates.',
          'Online booking with check-in and check-out dates, guests and availability.',
          'Booking confirmation by email.',
        ],
      },
      {
        title: 'Hotel information',
        items: [
          'Photo gallery, facilities, dining and nearby attractions.',
          'Special offers and packages.',
          'Location map, contact details and enquiry form.',
          'Guest reviews and ratings.',
        ],
      },
      {
        title: 'Hotel management',
        items: [
          'Admin panel to manage rooms, rates, availability and bookings.',
          'Responsive design for mobile and desktop, with SEO set up.',
        ],
      },
    ],
    stack: ['Website', 'Booking', 'Admin panel', 'SEO'],
  },
  {
    icon: UtensilsCrossed, img: '/projects/food-ordering.svg',
    title: 'Online Food Ordering Website & App',
    text: 'Order food and book online through a website and a mobile app.',
    role: 'Project Manager',
    summary: 'A website and mobile app where customers browse menus, order food and book online.',
    highlights: [
      'Coordinated development, design and QA teams across the website and the mobile app through release.',
      'Turned the client’s requirements into project plans, workflows and timelines.',
    ],
    capabilitiesTitle: 'Website and app features',
    capabilities: [
      {
        title: 'Browse and order',
        items: [
          'Restaurant and menu browsing with categories, search and photos.',
          'Cart with item options and special instructions.',
          'Delivery or pickup, and table booking.',
        ],
      },
      {
        title: 'Payments and tracking',
        items: [
          'Secure online payment options.',
          'Live order status and push notifications in the app.',
          'Order history and easy re-ordering.',
        ],
      },
      {
        title: 'Accounts and offers',
        items: [
          'Customer sign-up and login with saved addresses.',
          'Offers and discount codes.',
        ],
      },
      {
        title: 'Restaurant management',
        items: [
          'Admin panel to manage menus, prices, orders and bookings.',
        ],
      },
    ],
    stack: ['Website', 'Mobile app', 'Admin panel', 'QA coordination'],
  }
]

export const skills = [
  { icon: Briefcase, label: 'Project Management' },
  { icon: RefreshCw, label: 'Agile & Scrum' },
  { icon: KanbanSquare, label: 'Jira & Confluence' },
  { icon: ClipboardList, label: 'Requirements Analysis' },
  { icon: Cloud, label: 'Release Management' },
  { icon: Bug, label: 'QA Coordination' },
  { icon: ShieldCheck, label: 'Sentry & Cloudflare' },
  { icon: Crown, label: 'Team Leadership' },
]

export const achievements = [
  'Led a team of 30+ across backend, frontend, mobile, design and QA',
  'Delivered 1000+ real estate websites on a SaaS platform',
  'Grew a 1-year engagement into a 5+ year client partnership',
  'Outstanding Performer Award – 2022',
  'Staff excellence award (St. Thomas College of Engineering)',
  'Teaching results: six university subjects handled for B.Tech and M.Tech students with 90% to 100% results, including All-Kerala 5th and 14th positions',
]

export const education = [
  { degree: 'M.E. Computer Science and Engineering', school: 'CSI Institute of Technology – 2014' },
  { degree: 'B.E. Computer Science and Engineering', school: 'CSI Institute of Technology – 2011' },
]

export const certifications = [
  'Professional Scrum Master (PSM I) Training – Infosys Springboard',
  'Scrum in Practice – Infosys Springboard',
  'Software Engineering and Agile Software Development – Infosys Springboard',
  'Design Thinking – Infosys Springboard',
  'Introduction to Entity Relationship (ER) Modeling – Infosys Springboard',
]

// Testimonials: a card is shown ONLY when "quote" has text.
// Paste the exact words each person gave or approved. Do not write quotes on their behalf.
export const testimonials = [
  {
    name: 'Jithin Parakka',
    role: 'CTO',
    company: 'Maple Tech Space Pvt. Ltd.',
    quote: '',
  },
  {
    name: 'Joseph John',
    role: 'VP',
    company: 'Maple Tech Space Pvt. Ltd.',
    quote: '',
  },
  {
    name: 'Robin Cherian',
    role: 'Stakeholder',
    company: '',
    quote: '',
  },
  {
    name: 'Rohith Mohandas',
    role: 'Stakeholder',
    company: '',
    quote: '',
  },
]

// From the resume: Tools, Languages and Core Competencies sections
export const tools = ['Jira & Confluence', 'Zoho Projects', 'Sentry (Error Monitoring)', 'Cloudflare', 'AI Tools (Claude, ChatGPT, Gemini)']
export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Tamil', level: 'Native' },
  { name: 'Malayalam (Speaking)', level: 'Intermediate' },
]
export const competencies = [
  'Project Planning & Estimation', 'Budgeting & Resource Management', 'Agile & Scrum',
  'Release Management & Versioning', 'Risk Management', 'Stakeholder Management',
  'Client Communication', 'Status & Risk Reporting', 'Cross-functional Team Leadership',
  'Requirements Gathering & Analysis', 'Wireframing & Logic Diagrams',
  'Project & Requirements Documentation', 'Coordination of Laravel, React & Flutter Teams',
  'Software Development Lifecycle', 'QA Coordination & Process Monitoring',
  'Selenium Automation (Basics)', 'Programming Fundamentals (HTML, CSS, JavaScript, Python, Java, C)',
]
