export const siteMeta = {
  name: 'Adem Ouerhani',
  // Place your profile photo in public/profile/adem-ouerhani.png (or update this path)
  profileImage: '/profile/adem-ouerhani.png',
  title: 'Développeur Full Stack | Responsable IT | Consultant en Transformation Digitale',
  slogan: "Je transforme les idées en solutions numériques performantes grâce au développement web et à l'innovation technologique.",
  birthDate: '2005-05-03',
  email: 'ouerhaniade0805@gmail.com',
  phone: '+21629763603',
  github: 'https://github.com/ADEM2005373',
  linkedin: 'www.linkedin.com/in/adem-ouerhani-724743349'
}

export const skills = [
  { category: 'Frontend', items: ['HTML5','CSS3','JavaScript','React','Vue.js'] },
  { category: 'Backend', items: ['Node.js','Express.js','Laravel'] },
  { category: 'Databases', items: ['MongoDB','SQLite','SQL'] },
  { category: 'Tools', items: ['Git','GitHub','VS Code','API REST'] },
  { category: 'Professional', items: ['Gestion de projet','Analyse des besoins','Transformation digitale','Architecture logicielle','Travail en équipe'] }
]

export const projects = [
  {
    id: 'dizy-web',
    title: 'Dizy Web',
    category: 'Transformation Digitale',
    description: "Plateforme développée pour digitaliser l'ensemble du parcours agent/client ainsi que les flux internes de Dizy Marketing.",
    image: '/projects/dizy2.png',
    gallery: ['/projects/dizy2.png','/projects/dizy5.svg','/projects/dizy6.svg'],
    tech: ['MongoDB','Express.js','Vue.js','Node.js'],
    role: 'Responsable IT & Développeur Full Stack',
    featured: false
  },
  {
    id: 'stoki',
    title: 'Stoki',
    category: 'Application de Gestion de Stock',
    description: 'Application de gestion de stock permettant le suivi des produits, la gestion des inventaires et l\'administration des mouvements de stock.',
    image: '/projects/dizy3.png',
    gallery: ['/projects/dizy3.png','/projects/dizy7.svg'],
    tech: ['Laravel','Vue.js','SQLite'],
    role: 'Développeur Full Stack'
  },
  {
    id: 'enactus-site',
    title: 'Site Web Enactus ISET Djerba',
    category: 'Site Institutionnel',
    description: "Conception et développement d'un site web statique destiné à la présentation des activités, événements et projets.",
    image: '/projects/dizy4.png',
    gallery: ['/projects/dizy4.png'],
    tech: ['HTML','CSS','JavaScript'],
    link: 'https://enactus-alt.github.io/Enactus-ISET-JB-/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnr_oiORyv5kRGXXrRoarZsjwXM9RWAm9enX58DXCB4CdQhVlWub9HVsxad9g_aem_lcubBsfuCKV85duv7AZNyw#home'
  },
  {
    id: 'oa-group',
    title: 'OA Group',
    category: 'Plateforme de Services Numériques',
    description: 'Création d\'une plateforme spécialisée dans le développement web, les solutions digitales et l\'accompagnement stratégique des entreprises.',
    image: '/projects/dizy5.svg',
    gallery: ['/projects/dizy5.svg','/projects/dizy8.svg'],
    tech: ['React'],
    role: 'Fondateur & Développeur',
    link: 'https://oa-group.vercel.app'
  }
]
