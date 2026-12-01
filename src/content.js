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
  { label: 'YouTube', url: 'https://www.youtube.com/@santhoshesram6953' },
  { label: 'BCHC on Instagram', url: 'https://www.instagram.com/bheemchildrenhappinesscentre/' },
]

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'BCHC', href: '#bchc' },
  { label: 'Videos', href: '#videos' },
  { label: 'Press', href: '#press' },
  { label: 'Gallery', href: '#gallery' },
]

// Shown directly under the hero. Only coverage that names him or the centre.
export const featuredIn = [
  { outlet: 'CNA Insider', url: 'https://www.youtube.com/watch?v=a5JgxJ4LTfM' },
  { outlet: 'Eenadu', url: 'https://www.eenadu.net/telugu-article/youth/a-special-feature-on-the-bheem-childrens-happiness-centre/0103/126206501' },
  { outlet: 'Telangana Today', url: 'https://telanganatoday.com/eight-decades-after-independence-45-tribal-families-in-mulugu-still-await-basic-amenities' },
  { outlet: 'Namasthe Telangana', url: 'https://www.ntnews.com/success-story/esram-santhosh-success-story-2362400' },
  { outlet: 'The News Minute', url: 'https://www.thenewsminute.com/article/how-three-friends-started-school-tribal-kids-telangana-during-lockdown-127725' },
]

export const about = {
  heading: 'Filmmaking and research on who gets represented, and how.',
  lead: 'I am a documentary filmmaker, researcher, photographer and media educator, currently pursuing my PhD at the Indian Institute of Technology Hyderabad.',
  body: 'My academic interests lie in visual communication, documentary studies, self-representation and the politics of representation, particularly concerning marginalised communities. Alongside research, I have spent over a decade behind the camera on independent and institutional projects.',
}

export const work = [
  {
    title: 'Documentary filmmaking',
    body: 'Independent and institutional documentaries, including productions for the Government of Telangana, NABARD and educational institutions.',
    skills: ['Field research', 'Storytelling', 'Videography', 'Editing'],
  },
  {
    title: 'Photography',
    body: 'Over a decade of photographic practice, including a photo exhibition at Ravindra Bharathi, Hyderabad, in 2019.',
    skills: ['Documentary photography', 'Field documentation', 'Visual storytelling'],
  },
  {
    title: 'Research',
    body: 'Doctoral research at IIT Hyderabad. I study visual communication, documentary, self-representation and how marginalised communities are represented.',
    skills: ['Visual communication', 'Documentary studies', 'Representation'],
  },
  {
    title: 'Media education',
    body: 'Photography and filmmaking workshops for students and academic institutions, built on observation, creativity, practice and everyday tools, especially smartphones.',
    skills: ['Workshops', 'Training sessions', 'Smartphone filmmaking'],
  },
  {
    title: 'Live production',
    body: 'Multi-camera live broadcasting, alongside video production for institutional projects.',
    skills: ['Multi-camera setup', 'Live broadcasting', 'Video production'],
  },
]

export const bchc = {
  motto: 'We believe health and happiness go together in learning.',
  intro: 'I founded Bheem Children Happiness Centre (BCHC), an educational initiative working with children in remote tribal hamlets, with learning centres in the tribal parts of northern Telangana. Through it, I explore visual storytelling as a tool for learning, documentation and representation.',
  origin: 'The idea took shape in Neelam Thogu, a small Gotti Koya hamlet in the forest, reached by crossing two streams and almost cut off during the rains. It followed more than a year of observing village life and studying local conditions.',
  // Latest published figures. Update these and the source line together.
  figures: [
    { value: '7', label: 'learning centres' },
    { value: '200+', label: 'children' },
    { value: '16', label: 'staff members' },
  ],
  figuresSource: {
    label: 'As reported by Eenadu, November 2026',
    url: 'https://www.eenadu.net/telugu-article/youth/a-special-feature-on-the-bheem-childrens-happiness-centre/0103/126206501',
  },
  // Taken from the founding plan described in the centre's inauguration video.
  pillars: [
    { title: 'Learning through play', text: 'Telugu and basic English, taught alongside games, stories and songs.' },
    { title: 'A path to school', text: 'Building the habit of learning so children can move on to formal schooling, with follow-ups after they join.' },
    { title: 'Nourishment', text: 'A founding plan that pairs lessons with nutritious food such as eggs, milk and bananas.' },
  ],
}

export const videoGroups = [
  {
    title: 'Documentaries and news',
    featured: true,
    videos: [
      { id: 'a5JgxJ4LTfM', source: 'CNA Insider', date: 'April 2022', title: 'Asia’s Most Remote Schools: Telangana, India', note: 'Part 4 of “Never Out Of Reach”, on the Bheem Children Happiness Centre and the Gutti Koya community of Neelam Thogu.' },
      { id: 'fnpbXREmEFI', source: 'BBC News Telugu', date: 'November 2020', title: 'Young people teaching Adivasi children their letters', original: 'ఆదివాసీ బిడ్డలతో అక్షరాలు దిద్దిస్తున్న యువకులు', note: 'A special story on three young people who set up a school in a remote hamlet in Mulugu district.' },
      { id: 'elNafd6GC0E', source: 'Asianet News Telugu', date: 'December 2020', title: 'Young people providing education to tribal children in Mulugu', note: 'A report on the Bheem Children Happiness Centre.' },
      { id: 'JnvQDlIvVO0', source: 'Studio N News', date: 'April 2022', title: 'Young people educating children of the forest', original: 'అడవి బిడ్డలకు చదువు నేర్పిస్తున్న యువకులు', note: 'A Telugu news report on the centre in Tadvai, Mulugu.' },
    ],
  },
  {
    title: 'Interviews and podcasts',
    videos: [
      { id: 'pHIb0B7ut_s', source: 'Packup Media Telugu', date: 'September 2024', title: 'Podcast with Veeru: the founder of BCHC', note: 'A long conversation in Telugu about the centre and its work with tribal communities.' },
      { id: 'UNjheCFhJz8', source: 'Aesthetic Blue Production', date: 'March 2024', title: 'Significance of education to tribals and Dalits', note: 'The Aesthetic Blue Podcast, episode 5.' },
      { id: 'lHLpOYwC6Uk', source: 'Dr. Yalala Nirmala', date: 'October 2021', title: 'Santhosh Esram, founder of Bheem Children Happiness Centre' },
    ],
  },
  {
    title: 'From my channel',
    videos: [
      { id: 'z0n3I1Ae24Q', source: 'Santhosh Esram', date: 'June 2020', title: 'Bheem Children Happiness Centre: the inauguration' },
      { id: 'Vcq5G4MoEpQ', source: 'Santhosh Esram', date: 'September 2021', title: 'Teaching method: play-way teaching' },
      { id: 'HSQhuAzOixI', source: 'Santhosh Esram', date: 'June 2024', title: 'Kakatiya University Vice-Chancellor and professors visit the centre' },
    ],
  },
]

// Newest first. Summaries are written for this site; headlines are as published.
export const press = [
  { date: 'November 2026', outlet: 'Eenadu', lang: 'te', title: 'అడవి బిడ్డలకు అఆ..', translation: 'The alphabet for children of the forest', summary: 'A feature on how I took school to children in forest hamlets.', url: 'https://www.eenadu.net/telugu-article/youth/a-special-feature-on-the-bheem-childrens-happiness-centre/0103/126206501' },
  { date: 'August 2026', outlet: 'Telangana Today', title: 'Eight decades after Independence, 45 tribal families in Mulugu still await basic amenities', summary: 'Includes the centre’s classroom at Dandupalli and the children it has helped move on to an ashram school hostel.', url: 'https://telanganatoday.com/eight-decades-after-independence-45-tribal-families-in-mulugu-still-await-basic-amenities' },
  { date: 'April 2026', outlet: 'Namasthe Telangana', lang: 'te', title: 'అడవి బిడ్డల అక్షరజ్యోతి', translation: 'A light of learning for children of the forest', summary: 'A first-person success story about my childhood, studies, photography and the centres.', url: 'https://www.ntnews.com/success-story/esram-santhosh-success-story-2362400' },
  { date: 'March 2026', outlet: 'V6 Velugu', lang: 'te', title: 'తాడ్వాయి మండలంలో హ్యాపీనెస్ సెంటర్ ను సందర్శించిన ట్రైనీ డీఎస్పీలు', translation: 'Trainee DSPs visit the Happiness Centre in Tadvai mandal', summary: 'Police trainees visit the centre at Takkallapalli and praise its work.', url: 'https://www.v6velugu.com/trainee-dsp-promote-adivasi-education-at-bheem-children-happiness-centre-in-tadvai' },
  { date: 'January 2025', outlet: 'Humans of Hyderabad', title: 'Breaking Stereotypes, Building Dreams: The Bheem Children Happiness Centre Story', summary: 'My own account of why I started the centre.', url: 'https://humansofhyderabad.co.in/breaking-stereotypes-building-dreams-the-bheem-children-happiness-centre-story/' },
  { date: 'December 2024', outlet: 'Telangana Today', title: 'Hyderabad: International recognition for Osmania University’s short film', summary: 'On an award for Osmania University’s film “Reaching the Unreached”. The report also covers the BCHC schools and a cash prize from the Vice-Chancellor to our group.', url: 'https://telanganatoday.com/hyderabad-international-recognition-for-osmania-universitys-short-film' },
  { date: 'July 2021', outlet: 'Chai Bisket', title: 'Meet The OU Graduate Who Has Been Running A Free School For Tribal Children Over An Year Now', summary: 'A look at the first year of the school in Neelam Thogu.', url: 'https://www.chaibisket.com/blogs/blog/santhosh-tribal-school' },
  { date: 'July 2020', outlet: 'The News Minute', title: 'How three friends started a school for tribal kids in Telangana during the lockdown', summary: 'How the first centre came together in the Mulugu forest.', url: 'https://www.thenewsminute.com/article/how-three-friends-started-school-tribal-kids-telangana-during-lockdown-127725' },
  { date: 'June 2020', outlet: 'NewsMeter', title: 'No road, no building: How a Telangana school teaches tribal kids under a hut in Mulugu', summary: 'A report from the days after the school opened in a renovated hut.', url: 'https://newsmeter.in/no-road-no-building-how-a-telangana-school-teaches-tribal-kids-amid-lockdown' },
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
