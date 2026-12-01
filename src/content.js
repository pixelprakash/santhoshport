// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Santhosh Esram',
  firstName: 'Santhosh',
  lastName: 'Esram',
  portrait: `${import.meta.env.BASE_URL}santhosh.jpg`,
  roles: ['Documentary filmmaker', 'Researcher', 'Photographer', 'Media educator'],
  headline: 'Telling stories with people, not just about them.',
  // Add an email address here to show it in the contact section.
  email: '',
}

export const socials = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/santhosh-esram-8b7054260/' },
  { label: 'Instagram', url: 'https://www.instagram.com/santhosh.esram/' },
  { label: 'BCHC on Instagram', url: 'https://www.instagram.com/bheemchildrenhappinesscentre/' },
]

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'What I do', href: '#practice' },
  { label: 'BCHC', href: '#bchc' },
  { label: 'Films', href: '#films' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Education', href: '#education' },
]

export const about = {
  lead: 'I am a documentary filmmaker, researcher, photographer and media educator, currently pursuing my PhD at the Indian Institute of Technology Hyderabad.',
  body: 'My academic interests lie in visual communication, documentary studies, self-representation and the politics of representation, particularly concerning marginalised communities. Alongside research, I have spent over a decade behind the camera on independent and institutional projects.',
  interests: [
    'Visual communication',
    'Documentary studies',
    'Self-representation',
    'Politics of representation',
  ],
}

export const practice = [
  {
    id: 'documentary',
    title: 'Documentary filmmaking',
    statement: 'Documentary work that starts in the field and stays close to the people in it.',
    body: 'Independent and institutional documentaries, carried from field research and storytelling through to the final edit.',
    skills: ['Field research', 'Storytelling', 'Videography', 'Editing'],
  },
  {
    id: 'photography',
    title: 'Photography',
    statement: 'Photography as a way to observe patiently and document honestly.',
    body: 'Over a decade of photographic practice across independent work and institutional assignments.',
    skills: ['Documentary photography', 'Field documentation', 'Visual storytelling'],
  },
  {
    id: 'research',
    title: 'Research',
    statement: 'Asking who gets to represent whom, and how.',
    body: 'Doctoral research at IIT Hyderabad, with interests in documentary studies, self-representation and the politics of representation of marginalised communities.',
    skills: ['Visual communication', 'Documentary studies', 'Representation'],
  },
  {
    id: 'education',
    title: 'Media education',
    statement: 'Anyone with a smartphone can learn to tell their everyday story.',
    body: 'Photography and filmmaking workshops and training sessions for students and academic institutions.',
    skills: ['Workshops', 'Training sessions', 'Smartphone filmmaking'],
  },
  {
    id: 'live',
    title: 'Live production',
    statement: 'Bringing events to audiences as they happen.',
    body: 'Multi-camera live broadcasting, alongside video production for institutional projects.',
    skills: ['Multi-camera setup', 'Live broadcasting', 'Video production'],
  },
]

export const stats = [
  { value: '10+', label: 'Years in photography, video production and documentary filmmaking.' },
  { value: '2', label: 'Postgraduate degrees from Osmania University.' },
  { value: 'PhD', label: 'Research in progress at IIT Hyderabad.' },
  { value: 'NET', label: 'UGC-NET qualified in Journalism and Mass Communication.' },
]

export const clients = [
  { name: 'Government of Telangana', work: 'Documentary productions' },
  { name: 'NABARD', work: 'Documentary productions' },
  { name: 'Educational institutions', work: 'Documentaries, workshops and training' },
  { name: 'Independent projects', work: 'Photography, video and documentary' },
]

export const bchc = {
  motto: 'We believe health and happiness go together in learning.',
  intro: 'I founded Bheem Children Happiness Centre (BCHC), an educational initiative working with children in remote tribal hamlets, with learning centres in the tribal parts of northern Telangana. Through it, I explore visual storytelling as a tool for learning, documentation and representation.',
  origin: 'The idea took shape in Neelam Thogu, a small Gotti Koya hamlet in the forest, reached by crossing two streams and almost cut off during the rains. It followed more than a year of observing village life and studying local conditions.',
  // Taken from the founding plan described in the centre's inauguration video.
  pillars: [
    { title: 'Learning through play', text: 'Telugu and basic English, taught alongside games, stories and songs.' },
    { title: 'A path to school', text: 'Building the habit of learning so children can move on to formal schooling, with follow-ups after they join.' },
    { title: 'Nourishment', text: 'A founding plan that pairs lessons with nutritious food such as eggs, milk and bananas.' },
  ],
}

export const films = [
  {
    id: 'a5JgxJ4LTfM',
    kicker: 'Featured by CNA Insider',
    title: 'Asia’s Most Remote Schools: Telangana, India',
    text: 'Part 4 of the series “Never Out Of Reach” follows the Bheem Children Happiness Centre and the Gutti Koya community of Neelam Thogu. A film by CNA Insider.',
  },
  {
    id: 'z0n3I1Ae24Q',
    kicker: 'From my channel',
    title: 'Bheem Children Happiness Centre: the inauguration',
    text: 'The opening of a pre-primary play school, and the story of why it was started.',
  },
]

// Add photographs to public/gallery/ and list them here. The section and its
// menu link appear automatically once there is at least one entry.
// { src: 'gallery/photo-1.jpg', alt: 'What the photo shows', caption: 'Place, year' }
export const gallery = []

export const education = [
  { title: 'PhD (in progress)', place: 'Indian Institute of Technology Hyderabad' },
  { title: 'Postgraduate degree in Journalism & Mass Communication', place: 'Osmania University' },
  { title: 'Postgraduate degree in Sociology', place: 'Osmania University' },
  { title: 'UGC-NET, Journalism and Mass Communication', place: 'Qualified' },
]

export const approach = [
  { title: 'Observation', text: 'Look first. Good pictures begin with paying attention.' },
  { title: 'Creativity', text: 'Find your own way of framing what you see.' },
  { title: 'Practical engagement', text: 'Learn by shooting, reviewing and shooting again.' },
  { title: 'Accessible technology', text: 'Use what is in your pocket. A smartphone is enough to start.' },
]
