export const profile = {
  name: 'Bennett Tuibeo',
  role: 'Second-year IT student, Gaming Addict',
  tagline: 'Nothing Ventured, Nothing Gained.',
  github: 'Bennett-Tuibeo',
  email: 'bptuibeo@student.apc.edu.ph',
  linkedin: 'https://www.linkedin.com/in/bennett-tuibeo-060482399/',
}

export const profileImage = 'images/profile.jpg'

export const contactLinks = [
  { id: 'email', label: 'Email', value: profile.email, href: `mailto:${profile.email}`, mark: '@', external: false },
  { id: 'linkedin', label: 'LinkedIn', value: 'View my profile', href: profile.linkedin, mark: 'in', external: true },
  { id: 'github', label: 'GitHub', value: `@${profile.github}`, href: `https://github.com/${profile.github}`, mark: 'GH', external: true },
]

export const navLinks = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'quests', label: 'Quest Log', path: '/quests' },
  { id: 'contact', label: 'Contact', path: '/contact' },
]

export const skills = [
  { group: 'Front-end', items: ['HTML', 'CSS Grid', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'React'] },
  { group: 'Tools', items: ['Git & GitHub', 'VS Code', 'Vite', 'Figma'] },
  { group: 'Learning', items: ['Flutter', 'Azure', 'AWS Cloud', 'Database'] },
]

export const journey = [
  { id: 'j1', title: 'Wireframes to code', text: 'Rebuilt the USERDES Lazada Hi-Fi design as a Bootstrap site, then again in React and Tailwind.' },
  { id: 'j2', title: 'Layout and responsiveness', text: 'Built a game blog with CSS Grid and a mobile layout, using a Hollow Knight palette.' },
  { id: 'j3', title: 'JavaScript fundamentals', text: 'Practiced spread, destructuring, filter, map and reduce in a vanilla JS expense tracker.' },
]

export const categories = ['All', 'React', 'Web', 'JavaScript']

export const projects = [
  {
    id: 'userdes-react',
    title: 'USERDES React Rebuild',
    category: 'React',
    blurb: 'The Lazada Hi-Fi wireframe rebuilt as a component-based React app.',
    details: 'Reusable components, data-driven product lists rendered with map(), and a Tailwind layout that follows the original Figma spacing and color choices.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'lazada-bootstrap',
    title: 'Lazada Hi-Fi (Bootstrap)',
    category: 'Web',
    blurb: 'The same USERDES wireframe, built with Bootstrap grid and components.',
    details: 'Focused on translating a mobile-first design into a responsive grid, with consistent type, spacing and buttons.',
    tags: ['HTML', 'Bootstrap'],
  },
  {
    id: 'game-blog',
    title: 'Game Blog',
    category: 'Web',
    blurb: 'A CSS Grid blog covering Arknights, Genshin, ZZZ and No Man\'s Sky.',
    details: 'A Hollow Knight inspired palette, a grid that reflows from one column on phones to multiple columns on desktop.',
    tags: ['HTML', 'CSS Grid', 'Responsive'],
  },
  {
    id: 'expense-tracker',
    title: 'Mini Expense Tracker',
    category: 'JavaScript',
    blurb: 'Add expenses, filter them by category and see the running total.',
    details: 'Built in vanilla JavaScript with spread, destructuring, filter, map and reduce to keep state changes simple.',
    tags: ['JavaScript', 'DOM', 'Array methods'],
  },
]

export const quests = [
  { id: 'q-router', title: 'Learn the needle: react-router-dom', status: 'Active', text: 'Covering multi-page routes in class on Dec 11. Plan: move this portfolio from section anchors to clean routes.' },
  { id: 'q-flutter', title: 'Cross Pharloom: Flutter', status: 'Active', text: 'Working through the MOBPROG activities, starting with Container and Scaffold layouts.' },
  { id: 'q-git', title: 'Properly Naming Commits', status: 'Planned', text: 'Keep a clean commit history on every project, with small commits and clear messages.' },
  { id: 'q-lazada', title: 'Rebuild the Lazada wireframe', status: 'Done', text: 'Shipped the USERDES Hi-Fi design in Bootstrap and in React with Tailwind.' },
]

export const backgroundImage = 'images/background.jpg'

export const musicFile = 'music/cogwork-core.mp3'

export const musicCredit = {
  title: 'Cogwork Core',
  artist: 'Christopher Larkin',
  game: 'Hollow Knight: Silksong (Team Cherry)',
}
