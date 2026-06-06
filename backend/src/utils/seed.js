require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Skill = require('../models/Skill');
const Project = require('../models/Project');
const SocialLink = require('../models/SocialLink');

const seedData = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB for seeding...');

  await Promise.all([User.deleteMany({}), Skill.deleteMany({}), Project.deleteMany({}), SocialLink.deleteMany({})]);
  console.log('Cleared existing data');

  const admin = await User.create({
    name: 'Koppu Rohitha',
    email: process.env.ADMIN_EMAIL || 'rohithakoppu2007@gmail.com',
    password: process.env.ADMIN_PASSWORD || 'Admin@123',
    role: 'admin',
    location: 'Nandigama, Andhra Pradesh, India',
    title: 'CSE Student | AI Enthusiast | Full Stack Developer',
    bio: 'Computer Science Engineering student with 9.2 CGPA, passionate about AI, Web Development, and building practical solutions. Aspiring software engineer with strong problem-solving mindset.',
    cgpa: '9.2',
    college: 'B.Tech Computer Science Engineering',
  });
  console.log('Admin user created:', admin.email);

  const skills = [
    { name: 'Java', category: 'Programming Languages', proficiency: 78, color: '#F89820', order: 1 },
    { name: 'Python', category: 'Programming Languages', proficiency: 75, color: '#3776AB', order: 2 },
    { name: 'C', category: 'Programming Languages', proficiency: 70, color: '#A8B9CC', order: 3 },
    { name: 'C++', category: 'Programming Languages', proficiency: 72, color: '#00599C', order: 4 },
    { name: 'HTML', category: 'Web Development', proficiency: 90, color: '#E34F26', order: 1 },
    { name: 'CSS', category: 'Web Development', proficiency: 88, color: '#1572B6', order: 2 },
    { name: 'JavaScript', category: 'Web Development', proficiency: 82, color: '#F7DF1E', order: 3 },
    { name: 'Responsive Design', category: 'Web Development', proficiency: 85, color: '#8B5CF6', order: 4 },
    { name: 'Data Structures', category: 'Core Subjects', proficiency: 80, color: '#10B981', order: 1 },
    { name: 'DBMS', category: 'Core Subjects', proficiency: 75, color: '#3B82F6', order: 2 },
    { name: 'Operating Systems', category: 'Core Subjects', proficiency: 72, color: '#EC4899', order: 3 },
    { name: 'VS Code', category: 'Tools', proficiency: 92, color: '#007ACC', order: 1 },
    { name: 'Git', category: 'Tools', proficiency: 80, color: '#F05032', order: 2 },
    { name: 'GitHub', category: 'Tools', proficiency: 82, color: '#181717', order: 3 },
    { name: 'Chrome DevTools', category: 'Tools', proficiency: 78, color: '#4285F4', order: 4 },
    { name: 'Prompt Engineering', category: 'AI/ML', proficiency: 85, color: '#8B5CF6', order: 1 },
    { name: 'AI Assisted Dev', category: 'AI/ML', proficiency: 88, color: '#EC4899', order: 2 },
    { name: 'AI Workflow Design', category: 'AI/ML', proficiency: 80, color: '#60A5FA', order: 3 },
    { name: 'AI Automation', category: 'AI/ML', proficiency: 75, color: '#10B981', order: 4 },
  ];
  await Skill.insertMany(skills);
  console.log(`${skills.length} skills seeded`);

  const projects = [
    {
      title: 'AI Chatbot Assistant',
      description: 'An intelligent chatbot built with OpenAI API integration and React. Supports natural language conversations.',
      longDescription: 'A full-featured AI chatbot application using React frontend and Node.js backend with OpenAI GPT integration for natural, context-aware conversations.',
      technologies: ['React', 'Node.js', 'OpenAI API', 'Express'],
      category: 'AI/ML',
      tags: ['AI', 'Chatbot', 'React', 'OpenAI'],
      featured: true,
      status: 'completed',
      order: 1,
    },
    {
      title: 'Portfolio Website',
      description: 'Premium full-stack portfolio with admin dashboard, MongoDB, and modern React UI.',
      longDescription: 'This very portfolio website — built with React, TypeScript, Node.js, Express, and MongoDB. Features an admin dashboard for managing all content.',
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      category: 'Full Stack',
      tags: ['Portfolio', 'Full Stack', 'React', 'MongoDB'],
      featured: true,
      status: 'completed',
      order: 2,
    },
    {
      title: 'E-Commerce Website',
      description: 'Full stack MERN e-commerce platform with cart, payments, and admin panel.',
      longDescription: 'Complete e-commerce solution with product listings, shopping cart, user authentication, and admin dashboard for inventory management.',
      technologies: ['React', 'Express', 'MongoDB', 'Node.js'],
      category: 'Full Stack',
      tags: ['E-Commerce', 'MERN', 'Full Stack'],
      featured: true,
      status: 'completed',
      order: 3,
    },
    {
      title: 'Interest Calculator App',
      description: 'Web application to calculate simple and compound interest with visual charts.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend',
      tags: ['Calculator', 'JavaScript', 'Finance'],
      featured: false,
      status: 'completed',
      order: 4,
    },
    {
      title: 'AirDraw Project',
      description: 'Creative drawing application using hand gesture recognition via webcam.',
      technologies: ['Python', 'OpenCV', 'MediaPipe'],
      category: 'AI/ML',
      tags: ['Computer Vision', 'Python', 'AI', 'Hand Gesture'],
      featured: false,
      status: 'completed',
      order: 5,
    },
    {
      title: 'College Mini Website',
      description: 'Responsive college information website with modern design and smooth navigation.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend',
      tags: ['College', 'Responsive', 'Web Design'],
      featured: false,
      status: 'completed',
      order: 6,
    },
  ];
  await Project.insertMany(projects);
  console.log(`${projects.length} projects seeded`);

  const socialLinks = [
    { platform: 'GitHub', url: 'https://github.com/rohithakoppu', icon: 'FaGithub', order: 1 },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/rohithakoppu', icon: 'FaLinkedin', order: 2 },
    { platform: 'Twitter', url: 'https://twitter.com/rohithakoppu', icon: 'FaTwitter', order: 3 },
    { platform: 'Instagram', url: 'https://instagram.com/rohithakoppu', icon: 'FaInstagram', order: 4 },
    { platform: 'Email', url: 'mailto:rohithakoppu2007@gmail.com', icon: 'FaEnvelope', order: 5 },
  ];
  await SocialLink.insertMany(socialLinks);
  console.log(`${socialLinks.length} social links seeded`);

  console.log('\n✅ Seeding complete!');
  console.log('Admin Login → Email:', process.env.ADMIN_EMAIL || 'rohithakoppu2007@gmail.com');
  console.log('Admin Login → Password:', process.env.ADMIN_PASSWORD || 'Admin@123');
  process.exit(0);
};

seedData().catch(err => { console.error(err); process.exit(1); });
