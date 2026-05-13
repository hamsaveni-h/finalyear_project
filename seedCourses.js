// backend/seedAllCourses.js
const mongoose = require('mongoose');
const Course = require('./models/Course');

const allCourses = [
  // ===== EXISTING COURSES =====
  {
    title: "Data Analyst",
    description: "A Data Analyst collects, cleans, and interprets data to provide actionable insights.",
    about: "Learn data analysis from basics to advanced.",
    category: "Tech",
    salary: "₹4L - ₹12L",
    rating: 4.7,
    outcomes: ["Master data cleaning", "Create visualizations", "Build dashboards"],
    testimonials: ["Great course!", "Very practical"],
    levels: {
      beginner: [
        { title: "Intro to Data Analytics", videoUrl: "https://www.youtube.com/embed/GwIo3gDZCVQ", duration: "15:30", order: 1 },
        { title: "Excel for Data Analysis", videoUrl: "https://www.youtube.com/embed/Vl0H-qTclOg", duration: "22:15", order: 2 }
      ],
      intermediate: [
        { title: "SQL for Data Analysis", videoUrl: "https://www.youtube.com/embed/HXV3zeQKqGY", duration: "20:30", order: 1 }
      ],
      advanced: [
        { title: "Real World Projects", videoUrl: "https://www.youtube.com/embed/9Pzj7Aj25lw", duration: "32:15", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Machine Learning Engineer",
    description: "Build intelligent systems using AI and deep learning.",
    about: "Master machine learning algorithms and frameworks.",
    category: "Tech",
    salary: "₹8L - ₹25L",
    rating: 4.9,
    outcomes: ["Build ML models", "Understand algorithms", "Deploy ML solutions"],
    testimonials: ["Excellent course!", "Got a job as ML Engineer"],
    levels: {
      beginner: [
        { title: "Intro to Machine Learning", videoUrl: "https://www.youtube.com/embed/GwIo3gDZCVQ", duration: "18:30", order: 1 },
        { title: "Types of ML", videoUrl: "https://www.youtube.com/embed/ukzFI9rgwfU", duration: "22:15", order: 2 }
      ],
      intermediate: [
        { title: "Regression Analysis", videoUrl: "https://www.youtube.com/embed/nk2CQITm_eo", duration: "28:30", order: 1 }
      ],
      advanced: [
        { title: "Deep Learning", videoUrl: "https://www.youtube.com/embed/aircAruvnKk", duration: "35:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Data Scientist",
    description: "Use machine learning and statistics to extract insights.",
    about: "Complete data science training.",
    category: "Tech",
    salary: "₹10L - ₹30L",
    rating: 4.8,
    outcomes: ["Analyze complex data", "Build predictive models", "Deploy solutions"],
    testimonials: ["Got promoted!", "Great learning experience"],
    levels: {
      beginner: [
        { title: "Intro to Data Science", videoUrl: "https://www.youtube.com/embed/X3paOmcrTjQ", duration: "20:30", order: 1 },
        { title: "Python Basics", videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw", duration: "25:15", order: 2 }
      ],
      intermediate: [
        { title: "Pandas Library", videoUrl: "https://www.youtube.com/embed/vmEHCJofslg", duration: "28:30", order: 1 }
      ],
      advanced: [
        { title: "ML Models", videoUrl: "https://www.youtube.com/embed/GwIo3gDZCVQ", duration: "35:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "UI/UX Designer",
    description: "Design user-friendly interfaces and digital experiences.",
    about: "Master UI/UX design principles.",
    category: "Design",
    salary: "₹5L - ₹18L",
    rating: 4.6,
    outcomes: ["Design beautiful apps", "Create wireframes", "Improve user experience"],
    testimonials: ["Very creative course!", "Best design course"],
    levels: {
      beginner: [
        { title: "Intro to UI/UX", videoUrl: "https://www.youtube.com/embed/3Y9g2v1R3mM", duration: "18:30", order: 1 },
        { title: "Design Basics", videoUrl: "https://www.youtube.com/embed/c9Wg6Cb_YlU", duration: "22:15", order: 2 }
      ],
      intermediate: [
        { title: "Wireframing", videoUrl: "https://www.youtube.com/embed/6t0p3b7g3cM", duration: "25:30", order: 1 }
      ],
      advanced: [
        { title: "Advanced UX", videoUrl: "https://www.youtube.com/embed/pV8p6S8E7pM", duration: "30:30", order: 1 }
      ]
    },
    isActive: true
  },

  // ===== BUSINESS COURSES =====
  {
    title: "Google Data Analytics",
    description: "Learn data analysis using Google tools.",
    about: "Master Google Analytics and data visualization.",
    category: "Business",
    salary: "₹6L - ₹15L",
    rating: 4.8,
    outcomes: ["Analyze real datasets", "Create dashboards", "Data-driven decisions"],
    testimonials: ["Very beginner friendly", "Excellent for job preparation"],
    levels: {
      beginner: [
        { title: "Intro to Data Analytics", videoUrl: "https://www.youtube.com/embed/GwIo3gDZCVQ", duration: "20:30", order: 1 },
        { title: "Data Basics", videoUrl: "https://www.youtube.com/embed/Vl0H-qTclOg", duration: "22:15", order: 2 },
        { title: "Tools Overview", videoUrl: "https://www.youtube.com/embed/TPMlZxRRaBQ", duration: "18:00", order: 3 }
      ],
      intermediate: [
        { title: "Data Cleaning", videoUrl: "https://www.youtube.com/embed/HXV3zeQKqGY", duration: "28:30", order: 1 },
        { title: "Visualization", videoUrl: "https://www.youtube.com/embed/6GUZXDef2U0", duration: "26:15", order: 2 }
      ],
      advanced: [
        { title: "Real Projects", videoUrl: "https://www.youtube.com/embed/9Pzj7Aj25lw", duration: "42:00", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Data Analysis with Python",
    description: "Learn data analysis using Python libraries.",
    about: "Master Pandas, NumPy for data analysis.",
    category: "Business",
    salary: "₹5L - ₹14L",
    rating: 4.7,
    outcomes: ["Work with Pandas", "Analyze datasets", "Build reports"],
    testimonials: ["Python made easy!", "Great hands-on practice"],
    levels: {
      beginner: [
        { title: "Python Basics", videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw", duration: "22:30", order: 1 },
        { title: "Pandas Intro", videoUrl: "https://www.youtube.com/embed/vmEHCJofslg", duration: "24:15", order: 2 }
      ],
      intermediate: [
        { title: "Data Cleaning", videoUrl: "https://www.youtube.com/embed/E7C0z7G0aQ0", duration: "30:30", order: 1 },
        { title: "Data Visualization", videoUrl: "https://www.youtube.com/embed/3Xc3CA655Y4", duration: "28:15", order: 2 }
      ],
      advanced: [
        { title: "Real Projects", videoUrl: "https://www.youtube.com/embed/9Pzj7Aj25lw", duration: "45:00", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Machine Learning",
    description: "Learn machine learning algorithms for business.",
    about: "Master ML algorithms and implementations.",
    category: "Business",
    salary: "₹8L - ₹25L",
    rating: 4.9,
    outcomes: ["Build ML models", "Understand algorithms", "Deploy ML"],
    testimonials: ["Excellent ML course!", "Very practical"],
    levels: {
      beginner: [
        { title: "Intro to ML", videoUrl: "https://www.youtube.com/embed/GwIo3gDZCVQ", duration: "22:30", order: 1 },
        { title: "Types of ML", videoUrl: "https://www.youtube.com/embed/ukzFI9rgwfU", duration: "24:15", order: 2 }
      ],
      intermediate: [
        { title: "Regression", videoUrl: "https://www.youtube.com/embed/nk2CQITm_eo", duration: "32:30", order: 1 },
        { title: "Classification", videoUrl: "https://www.youtube.com/embed/zM4VZR0px8E", duration: "30:15", order: 2 }
      ],
      advanced: [
        { title: "Deep Learning", videoUrl: "https://www.youtube.com/embed/aircAruvnKk", duration: "48:00", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Cloud Computing",
    description: "Learn AWS, Azure, and Google Cloud platforms.",
    about: "Master cloud infrastructure and services.",
    category: "Business",
    salary: "₹8L - ₹25L",
    rating: 4.8,
    outcomes: ["Deploy applications", "Cloud architecture", "AWS/Azure"],
    testimonials: ["Very industry relevant", "Cloud skills in demand"],
    levels: {
      beginner: [
        { title: "Intro to Cloud", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "20:30", order: 1 },
        { title: "Cloud Basics", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "22:15", order: 2 }
      ],
      intermediate: [
        { title: "AWS Basics", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "32:30", order: 1 },
        { title: "Cloud Security", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "28:45", order: 2 }
      ],
      advanced: [
        { title: "Cloud Architecture", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "45:00", order: 1 }
      ]
    },
    isActive: true
  },

  // ===== UNIVERSITIES COURSES =====
  {
    title: "AI in Education",
    description: "Learn how AI transforms teaching and learning.",
    about: "AI for personalized learning and automation.",
    category: "Education",
    salary: "₹5L - ₹12L",
    rating: 4.9,
    outcomes: ["Understand AI in classrooms", "Smart learning systems", "Education tech"],
    testimonials: ["Great for educators", "Very insightful"],
    levels: {
      beginner: [
        { title: "Intro to AI in Education", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "18:30", order: 1 },
        { title: "AI Basics", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "20:15", order: 2 }
      ],
      intermediate: [
        { title: "Smart Learning Systems", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "28:30", order: 1 },
        { title: "Adaptive Learning", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "26:15", order: 2 }
      ],
      advanced: [
        { title: "AI Platforms", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "35:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Curriculum Design",
    description: "Learn effective educational curriculum design.",
    about: "Master curriculum planning and development.",
    category: "Education",
    salary: "₹4L - ₹10L",
    rating: 4.8,
    outcomes: ["Design syllabi", "Learning outcomes", "Education systems"],
    testimonials: ["Very useful for teachers", "Practical approach"],
    levels: {
      beginner: [
        { title: "Intro to Curriculum", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "17:30", order: 1 },
        { title: "Learning Goals", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "21:00", order: 2 }
      ],
      intermediate: [
        { title: "Lesson Planning", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "26:30", order: 1 },
        { title: "Assessment Design", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "24:15", order: 2 }
      ],
      advanced: [
        { title: "Advanced Models", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "34:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Digital Learning",
    description: "Learn online education and digital tools.",
    about: "Master e-learning platforms and delivery.",
    category: "Education",
    salary: "₹4L - ₹11L",
    rating: 4.7,
    outcomes: ["Build e-learning platforms", "Use LMS", "Digital classrooms"],
    testimonials: ["Very modern approach", "Great for educators"],
    levels: {
      beginner: [
        { title: "Intro to E-Learning", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "16:30", order: 1 },
        { title: "Online Tools", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "18:15", order: 2 }
      ],
      intermediate: [
        { title: "LMS Systems", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "25:30", order: 1 },
        { title: "Content Delivery", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "23:15", order: 2 }
      ],
      advanced: [
        { title: "Advanced LMS", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "33:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Higher Education Strategy",
    description: "Strategic planning for universities.",
    about: "Master higher education leadership.",
    category: "Education",
    salary: "₹6L - ₹15L",
    rating: 4.8,
    outcomes: ["Strategic planning", "Education leadership", "Policy development"],
    testimonials: ["Great leadership insights", "Very informative"],
    levels: {
      beginner: [
        { title: "Intro to Strategy", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "18:30", order: 1 },
        { title: "Education Systems", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "20:15", order: 2 }
      ],
      intermediate: [
        { title: "Institution Planning", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "27:30", order: 1 },
        { title: "Funding Models", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "25:15", order: 2 }
      ],
      advanced: [
        { title: "Policy Strategy", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "36:30", order: 1 }
      ]
    },
    isActive: true
  },

  // ===== GOVERNMENT COURSES =====
  {
    title: "Public Policy",
    description: "Learn government policy creation and implementation.",
    about: "Master public policy analysis.",
    category: "Government",
    salary: "₹5L - ₹12L",
    rating: 4.8,
    outcomes: ["Policy analysis", "Governance", "Public administration"],
    testimonials: ["Very insightful", "Good for civil services"],
    levels: {
      beginner: [
        { title: "Intro to Policy", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "17:30", order: 1 },
        { title: "Policy Cycle", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "21:00", order: 2 }
      ],
      intermediate: [
        { title: "Policy Design", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "26:30", order: 1 },
        { title: "Governance Models", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "24:15", order: 2 }
      ],
      advanced: [
        { title: "Advanced Analysis", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "35:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Cybersecurity for Govt",
    description: "Protect government digital infrastructure.",
    about: "Master government cybersecurity.",
    category: "Government",
    salary: "₹7L - ₹18L",
    rating: 4.7,
    outcomes: ["Protect government systems", "Cyber defense", "National security"],
    testimonials: ["Highly relevant", "Very practical"],
    levels: {
      beginner: [
        { title: "Cyber Basics", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "18:30", order: 1 },
        { title: "Threat Overview", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "20:15", order: 2 }
      ],
      intermediate: [
        { title: "Network Security", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "27:30", order: 1 },
        { title: "Defense Tools", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "29:45", order: 2 }
      ],
      advanced: [
        { title: "Advanced Defense", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "38:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Digital Governance",
    description: "Digital tools for better governance.",
    about: "Master e-governance and digital services.",
    category: "Government",
    salary: "₹5L - ₹13L",
    rating: 4.8,
    outcomes: ["Digital transformation", "E-governance", "Citizen services"],
    testimonials: ["Very modern approach", "Great for officials"],
    levels: {
      beginner: [
        { title: "Intro to Digital Governance", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "16:30", order: 1 },
        { title: "E-Governance Basics", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "18:15", order: 2 }
      ],
      intermediate: [
        { title: "Service Delivery", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "25:30", order: 1 },
        { title: "Citizen Engagement", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "23:15", order: 2 }
      ],
      advanced: [
        { title: "Smart Cities", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "34:30", order: 1 }
      ]
    },
    isActive: true
  },
  {
    title: "Data for Public Sector",
    description: "Data analytics for government decisions.",
    about: "Master public sector data analysis.",
    category: "Government",
    salary: "₹5L - ₹14L",
    rating: 4.6,
    outcomes: ["Analyze public data", "Policy decisions", "Government datasets"],
    testimonials: ["Very useful", "Great analytics course"],
    levels: {
      beginner: [
        { title: "Intro to Public Data", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "17:30", order: 1 },
        { title: "Data Basics", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "19:15", order: 2 }
      ],
      intermediate: [
        { title: "Data Analysis", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "26:30", order: 1 },
        { title: "Visualization", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "24:15", order: 2 }
      ],
      advanced: [
        { title: "Policy Insights", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", duration: "35:30", order: 1 }
      ]
    },
    isActive: true
  }
];

async function seedAllCourses() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/teachora');
    console.log('Connected to MongoDB');
    
    // Clear existing courses
    await Course.deleteMany({});
    console.log('Cleared existing courses');
    
    // Insert all courses
    const inserted = await Course.insertMany(allCourses);
    console.log(`✅ Successfully inserted ${inserted.length} courses`);
    
    console.log('\n📚 COURSE IDs FOR REFERENCE (USE THESE IN YOUR FRONTEND):\n');
    inserted.forEach(course => {
      console.log(`"${course.title}": "${course._id}",`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedAllCourses();