import React from 'react'
// ==========================================
// TECHNOLOGY LOGOS
// ==========================================

const logo = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`

// Android Development
const javaLogo = logo('java')
const kotlinLogo = logo('kotlin')
const androidLogo = logo('android')
const springbootLogo = logo('spring')
const firebaseLogo = logo('firebase')

// Web Development
const reactjsLogo = logo('react')
const javascriptLogo = logo('javascript')
const htmlLogo = logo('html5')
const cssLogo = logo('css3')
const tailwindLogo = logo('tailwindcss')

// Backend
const mysqlLogo = logo('mysql')

// Tools
const gitLogo = logo('git')
const githubLogo = 'https://cdn.simpleicons.org/github/ffffff'
const vscodeLogo = logo('vscode')
const postmanLogo = logo('postman')
const bitbucketLogo = 'https://cdn.simpleicons.org/bitbucket/2684FF'
// Additional technology logos
const androidStudioLogo = logo('androidstudio')
const intellijLogo = logo('intellij')
const nodejsLogo = logo('nodejs')
const mongodbLogo = logo('mongodb')
const typescriptLogo = logo('typescript')
const pythonLogo = logo('python')
const figmaLogo = logo('figma')
const reduxLogo = logo('redux')

// Fallback logo for technologies without a dedicated image
const fallbackLogo = logo('devicon')

// Android technologies without dedicated Devicon logos
const composeLogo = logo('jetpackcompose')
const xmlLogo = htmlLogo
const mvvmLogo = androidLogo
const coroutinesLogo = kotlinLogo
const roomLogo = androidLogo

// Backend technologies
const restLogo = logo('fastapi')
const jwtLogo = logo('spring')

// Experience Section Logos
const webverseLogo = reactjsLogo
const agcLogo = fallbackLogo
const newtonschoolLogo = fallbackLogo

// Education Section Logos
const glaLogo = fallbackLogo
const bsaLogo = fallbackLogo
const vpsLogo = fallbackLogo

// Project Section Logos
const githubdetLogo = githubLogo
const csprepLogo = reactjsLogo
const movierecLogo = reactjsLogo
const taskremLogo = javascriptLogo
const npmLogo = nodejsLogo
const webverLogo = reactjsLogo
const cmLogo = reactjsLogo
const imagesearchLogo = reactjsLogo
const removebgLogo = reactjsLogo


// ==========================================
// SKILLS
// ==========================================

export const SkillsInfo = [
  {
    title: 'Android Development',
    experience: '6 Years Professional Experience',
    skills: [
      { name: 'Kotlin', logo: kotlinLogo, level: 85 },
      { name: 'Java', logo: javaLogo, level: 85 },
      { name: 'Android SDK', logo: androidLogo, level: 85 },
      { name: 'XML Layouts', logo: xmlLogo, level: 85 },
      { name: 'MVVM Architecture', logo: mvvmLogo, level: 80 },
      { name: 'Jetpack Compose', logo: composeLogo, level: 65 },
      { name: 'Coroutines & Flow', logo: coroutinesLogo, level: 70 },
      { name: 'Room Database', logo: roomLogo, level: 70 },
      { name: 'Firebase', logo: firebaseLogo, level: 65 },
    ],
  },
  {
    title: 'Backend Development',
    experience: 'Currently Learning',
    skills: [
      { name: 'Java', logo: javaLogo, level: 65 },
      { name: 'Spring Boot', logo: springbootLogo, level: 40 },
      { name: 'REST APIs', logo: restLogo, level: 55 },
      { name: 'JWT Authentication', logo: jwtLogo, level: 40 },
      { name: 'MySQL', logo: mysqlLogo, level: 45 },
    ],
  },
  {
    title: 'Web Development',
    experience: 'Currently Learning',
    skills: [
      { name: 'HTML', logo: htmlLogo, level: 50 },
      { name: 'CSS', logo: cssLogo, level: 45 },
      { name: 'JavaScript', logo: javascriptLogo, level: 40 },
      { name: 'React.js', logo: reactjsLogo, level: 35 },
      { name: 'Tailwind CSS', logo: tailwindLogo, level: 35 },
    ],
  },
  {
    title: 'Tools',
    experience: 'Practical Experience',
    skills: [
      { name: 'Android Studio', logo: androidStudioLogo, level: 85 },
      { name: 'IntelliJ IDEA', logo: intellijLogo, level: 65 },
      { name: 'Git', logo: gitLogo, level: 75 },
      { name: 'GitHub', logo: githubLogo, level: 75 },
      { name: 'Bitbucket', logo: bitbucketLogo, level: 70 },
      { name: 'Postman', logo: postmanLogo, level: 65 },
      { name: 'VS Code', logo: vscodeLogo, level: 45 },
    ],
  },
];

// ==========================================
// EXPERIENCE
// ==========================================

export const experiences = [
  {
    id: 0,
    img: webverseLogo,
    role: "Fullstack Developer",
    company: "Webverse Digital",
    date: "April 2024 - Present",
    desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "TypeScript",
      "Node JS",
      "Tailwind CSS",
      "MongoDB",
      "Redux",
      "Next JS",
    ],
  },
  {
    id: 1,
    img: agcLogo,
    role: "Fullstack Engineer",
    company: "Agumentik Group of Companies",
    date: "July 2023 - March 2024",
    desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
    skills: [
      "ReactJS",
      "Redux",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "SQL",
    ],
  },
  {
    id: 2,
    img: newtonschoolLogo,
    role: "Frontend Intern",
    company: "Newton School",
    date: "September 2021 - August 2022",
    desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Figma",
      "Material UI",
    ],
  },
]


// ==========================================
// EDUCATION
// ==========================================


export const education = [
  {
    id: 0,
    icon: "university",
    school: "Biju Patnaik University of Technology (BPUT)",
    year: "2017",
    percentage: "63.94%",
    degree: "Bachelor of Technology (B.Tech)",
    desc: "Earned a Bachelor of Technology degree, developing a strong foundation in engineering principles, technical problem-solving, analytical thinking, and practical application of technology."
  },
  {
    id: 1,
    icon: "college",
    school: "Bihar School Examination Board (BSEB)",
    year: "2013",
    percentage: "65.4%",
    degree: "Senior Secondary Education (Class XII)",
    desc: "Completed Senior Secondary Education under the Bihar School Examination Board, building a strong academic foundation and analytical skills."
  },
  {
    id: 2,
    icon: "school",
    school: "Bihar School Examination Board (BSEB)",
    year: "2010",
    percentage: "65.4%",
    degree: "Secondary Education (Class X)",
    desc: "Completed Secondary Education under the Bihar School Examination Board, establishing a foundation in core academic subjects."
  }
]




// ==========================================
// PROJECTS
// ==========================================


export const projects = [

  // ==========================================
  // 1. ANZ GOMONEY – INTERNATIONAL BANKING
  // ==========================================
  {
    id: 1,
    title: "ANZ goMoney – Mobile Banking",
    category: "commercial",
    description:
      "ANZ goMoney is a comprehensive digital banking application developed by ANZ Bank New Zealand, offering a secure, seamless, and convenient mobile banking experience. It enables customers to manage personal, business, lending, and investment accounts through a unified platform. Key features include real-time balance monitoring, domestic and international fund transfers, automatic payments, transaction history, card management, and Google Pay integration. The application also provides home loan management, business banking, employee and tax payments, and KiwiSaver account monitoring. With advanced encryption, secure authentication, biometric verification, and behavioural monitoring, it prioritizes customer privacy and financial security. Overall, ANZ goMoney simplifies everyday financial management through an intuitive interface and comprehensive digital banking services.",
    image: "https://images.openai.com/static-rsc-4/CxVb9IfIqwX1VVVa1a5b05LtphV8I5qgojYHzso1ebJGWHfOWWzhUc64xk_rM4fYPCNlZGO2yeE1DkguTFNvDPLXxzmAKu-toxAW36gjZjWuBttCY2My3mYfwwgaIKnlbOHBlExLWsPjXOnSmkwDsrvIcVQb6z-BevpRK3qX9tRZ7PwhQCrwMOUgbQ5gFuka?purpose=fullsize",
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "Android SDK",
      "MVVM",
      "REST APIs",
      "Clean Architecture"
    ],
    link: "https://play.google.com/store/apps/details?id=nz.co.anz.android.mobilebanking&hl=en_IN",
  },
  // ==========================================
  // 2. SBI MUTUAL FUND – ENTERPRISE FINTECH
  // ==========================================
  {
    id: 2,
    title: "SBI Mutual Fund – InvesTap Nxt",
    category: "commercial",
    description:
      "Investap Nxt is an advanced mutual fund investment and wealth management application designed to deliver a seamless, intelligent, and personalized investment experience. It features AI-powered Smart Assist, allowing users to explore financial products, access mutual fund information, and make investments through a personalized AI assistant. The Wealth Index provides a consolidated overview of investments across mutual funds, stocks, ETFs, and bank balances. The application also offers convenient investment features, including Quick SIP with one-time OTP verification, goal-based investing with progress tracking, multiple payment options, intelligent watchlists with NAV alerts, and quick access to frequently used transactions. Additionally, users can manage their SBIMF folio details, invest in Specialised Investment Funds (SIFs), monitor transaction statuses, access tax-related statements, and track investments across multiple PAN accounts, making portfolio management more efficient, accessible, and convenient.",
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800",
    tags: [
      "Kotlin",
      "XML",
      "Android SDK",
      "MVP",
      "REST APIs",
      "Firebase"
    ],
    link: "https://play.google.com/store/apps/details?id=com.sbi.mf&hl=en_IN",
  },

  // ==========================================
  // 3. SCHOOL DIARY – SCHOOL MANAGEMENT
  // ==========================================
  {
    id: 3,
    title: "School Diary",
    category: "commercial",
    description:
      "A comprehensive Android application designed to simplify communication between schools and parents. Provides real-time school announcements, private messaging, homework updates, attendance tracking, activity reports, event reminders, and student progress monitoring. Also includes school bus tracking, daycare updates, and fee management to deliver a seamless school management and parent engagement experience.",
    image: "https://images.openai.com/static-rsc-4/6pV1mYUFr4tOntt-UY_fxNSwRTNqa0VF4-p1GpaC79tVbSuyoFNV5Gr5rojWULNeaWVX0fGfjJywdUdN8dFL4oO8s1bepMvKv9T9GytmpYWpgLVm8eY4GHJadVASuwbaSsDZ9PQpmkEAoT--R7r7mOEQW6NDQCn6XA5L2B53iNCQUYby5RZal7GBosBFAmNM?purpose=fullsize",
    tags: [
      "Kotlin",
      "XML",
      "Android SDK",
      "MVVM",
      "REST APIs",
      "Firebase"
    ],
    link: "https://play.google.com/store/apps/details?id=com.ufony.SchoolDiary&hl=en_IN",
  },

  // ==========================================
  // 4. LUMINOUS MPARTNER – ENTERPRISE APP
  // ==========================================
  {
    id: 4,
    title: "Luminous mPartner",
    category: "commercial",
    description:
      "A business-focused Android application developed for Luminous channel partners to streamline business operations and partner engagement. Provides access to product catalogs, price lists, exclusive schemes, sales registration, digital warranty management, and performance tracking. Designed to simplify partner communication through real-time notifications, in-app search, and multilingual support.",
    image: "https://images.openai.com/static-rsc-4/EsTKIHgm0S0UjZ42hptzSk38C6J77Nm_WXTghg_3uviwsgwkxWhLn0SnmYczYGLIAiJEbcvnjw0jR9dBM49CS_qztNAoTVntl2GVSiS6VazL571t0YwOvekgy3KLd3mn6-TT4JtP561fFvv5ED7SnJS66IBu8-NXd286pZ5-oFgofHvpZ02A-NmZQv9zlUPY?purpose=fullsize",
    tags: [
      "Java",
      "XML",
      "Android SDK",
      "REST APIs",
      "Firebase",
      "Android Development"
    ],
    link: "https://play.google.com/store/apps/details?id=com.luminous.mpartner&hl=en_IN",
  },

  

  

  // ==========================================
  // 5. BACHAT KHATA – PERSONAL FINANCE
  // ==========================================
  {
    id: 5,
    title: "Bachat Khata – Smart Finance",
    category: "personal",
    description:
      "A smart Android finance management application built using Kotlin and Jetpack Compose. Helps users manage daily income, expenses, and savings with scheduled transactions, offline functionality, UPI payment tracking, automatic transaction history, and timely reminders. Features a clean interface designed to make personal financial management simple and efficient.",
    image: "https://play-lh.googleusercontent.com/SHF5wJX1DZ3cDtvf8ak2DeLPkQyltPV_eqgSEJezIJp_c6N2nY1tIQI1yJM3s93z0b8xtH-lRCDnPyXEdPnwcQ",
    tags: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Room Database",
      "UPI Integration",
      "Android"
    ],
    link: "https://play.google.com/store/apps/details?id=com.raitech.kharchakhaata&hl=en_IN",
  },

  // ==========================================
  // 6. FACE RECOGNITION – AI / ML
  // ==========================================
  {
    id: 6,
    title: "Face Recognition Authentication",
    category: "personal",
    description:
      "A Flutter-based face recognition authentication application that enables secure user registration and login using facial recognition. Built with TensorFlow Lite, Google ML Kit, and SQLite (sqflite) for face detection, recognition, and local user data management.",
    image: "https://user-images.githubusercontent.com/106380471/170828807-1de963a3-6900-497b-b6c1-a78f8ab17075.png",
    tags: [
      "Flutter",
      "Dart",
      "TensorFlow Lite",
      "Google ML Kit",
      "SQLite",
      "Face Recognition"
    ],
    link: "https://github.com/raiTech7867/Face_recognition_authentication",
  },

  // ==========================================
  // 7. SHILPQR – QR & BARCODE
  // ==========================================
  {
    id: 7,
    title: "ShilpQR – Custom QR Maker",
    category: "personal",
    description:
      "A feature-rich Android application built using Kotlin and XML that allows users to scan, generate, customize, save, and share QR codes and barcodes. Supports QR code generation for URLs, text, Wi-Fi, email, phone numbers, SMS, and contacts. Includes custom colors, logo integration, personalized backgrounds, scan history, favorites, and easy sharing.",
    image: "https://play-lh.googleusercontent.com/Ly0VYOCjxRX4eSRHveZBf1zsdXqGu3B_zP7Y2mvTCLCNDGE7HNxdGcCOvFb5_-jE2uF_1NchiU1WPjAOubnF0A=w1052-h592-rw",
    tags: [
      "Kotlin",
      "XML",
      "MVVM",
      "Android SDK",
      "QR Code Generation",
      "Barcode Scanning"
    ],
    link: "https://play.google.com/store/apps/details?id=com.raitech.shilpqrcustomqrmaker&hl=en_IN",
  },

  // ==========================================
  // 8. LOTTIEPOPUP – ANDROID LIBRARY
  // ==========================================
  {
    id: 8,
    title: "LottiePopup",
    category: "personal",
    description:
      "A lightweight Android library for displaying beautiful liquid-style animated popups using Lottie animations. Designed for easy integration, smooth transitions, and modern UI experiences, helping Android developers create engaging popup interactions with minimal setup.",
    image: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f680/512.png?utm_source=chatgpt.com",
    tags: [
      "Android",
      "Kotlin",
      "Lottie Animation",
      "Jetpack Compose",
      "Material UI"
    ],
    link: "https://github.com/raiTech7867/LottiePopup",
  },

  // ==========================================
  // 9. BLUETOOTH CHAT – CONNECTIVITY
  // ==========================================
  {
    id: 9,
    title: "Bluetooth Chat",
    category: "personal",
    description:
      "An Android-based Bluetooth chat application that enables real-time two-way text communication between nearby devices without requiring an internet connection. Features Bluetooth device discovery, device pairing, connection management, and seamless message exchange.",
    image: "https://play-lh.googleusercontent.com/CNu8L8Pf7Dh6HeTFfzoarcHbNfNpcj7VfRl6BS2bMzW9--jYenMylscScvkSj1MMJPfaoFRfH4d_3qsB7ICmbA",
    tags: [
      "Android",
      "Java",
      "Kotlin",
      "Bluetooth API",
      "XML",
      "Android Studio"
    ],
    link: "https://github.com/raiTech7867/BluetoothChat",
  },

  // ==========================================
  // 10. GENERATE QR APP – iOS DEVELOPMENT
  // ==========================================
  {
    id: 10,
    title: "Generate QR App",
    category: "personal",
    description:
      "An iOS application that allows users to generate QR codes quickly and easily from text, URLs, and other information. Features a simple and intuitive interface for creating, saving, and sharing QR codes.",
    image: "https://plus.unsplash.com/premium_photo-1685086785333-976367da9210?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    tags: [
      "iOS",
      "Swift",
      "QR Code Generation",
      "Xcode"
    ],
    link: "https://github.com/raiTech7867/GenerateQRApp",
  },

  // ==========================================
  // 11. PRO STATUS DOWNLOADER – ANDROID UTILITY
  // ==========================================
  {
    id: 11,
    title: "Pro Status Downloader",
    category: "personal",
    description:
      "An Android application designed to save WhatsApp statuses, including images and videos, directly to your device. Provides a simple and user-friendly interface for browsing and managing downloaded status media.",
    image: "https://cdn.community.kodular.io/original/3X/2/7/27537c74f4d939dabdd7c018d323b4c6df1d3774.png",
    tags: [
      "Android",
      "Java",
      "XML",
      "Android Studio",
      "Status Saver"
    ],
    link: "https://github.com/raiTech7867/ProStatusDownloader",
  },

  {
    id: 12,
    title: "eNotes – REST API Service",
    category: "personal",
    description:
      "A backend-focused eNotes API service built using Java and Spring Boot. Designed to provide RESTful endpoints for managing electronic notes, demonstrating backend application development, API design, and server-side architecture.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
    tags: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "REST APIs",
      "Backend Development",
      "API Development"
    ],
    link: "https://github.com/raiTech7867/enotes-api-service",
  },

]

