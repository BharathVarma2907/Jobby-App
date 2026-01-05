const jobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    rating: 4.3,
    location: 'Hyderabad',
    employmentType: 'FULLTIME',
    packagePerAnnum: '20 LPA',
    jobDescription: 'Build responsive, accessible UI with React, manage state, and collaborate closely with designers to deliver high-quality features.',
    skills: ['React', 'JavaScript', 'CSS', 'HTML', 'Testing'],
    lifeAtCompany: {
      description: 'We value craftsmanship, continuous learning, and a healthy work-life balance. Expect mentorship, hack days, and supportive peers.',
      imageUrl: '/assets/life1.svg'
    },
  },
  {
    id: 2,
    title: 'Backend Developer',
    rating: 4.1,
    location: 'Bengaluru',
    employmentType: 'FULLTIME',
    packagePerAnnum: '25 LPA',
    jobDescription: 'Design scalable APIs, optimize performance, and write clean code for microservices and integrations.',
    skills: ['Node.js', 'Express', 'SQL', 'Docker'],
    lifeAtCompany: {
      description: 'We run blameless postmortems, keep feedback loops tight, and celebrate wins together.',
      imageUrl: '/assets/life2.svg'
    },
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    rating: 4.5,
    location: 'Remote',
    employmentType: 'FREELANCE',
    packagePerAnnum: '15 LPA',
    jobDescription: 'Create intuitive designs, conduct usability testing, and deliver polished assets and prototypes.',
    skills: ['Figma', 'Prototyping', 'Accessibility'],
    lifeAtCompany: {
      description: 'Design critique sessions and close collaboration with PMs keep our product focused.',
      imageUrl: '/assets/life3.svg'
    },
  },
  {
    id: 4,
    title: 'Data Analyst Intern',
    rating: 4.0,
    location: 'Chennai',
    employmentType: 'INTERNSHIP',
    packagePerAnnum: '10 LPA',
    jobDescription: 'Analyze datasets, build dashboards, and present insights to stakeholders.',
    skills: ['Python', 'SQL', 'Tableau'],
    lifeAtCompany: {
      description: 'Interns pair with mentors and present projects during demo days.',
      imageUrl: '/assets/life4.svg'
    },
  },
  {
    id: 5,
    title: 'Mobile Developer',
    rating: 4.2,
    location: 'Pune',
    employmentType: 'PARTTIME',
    packagePerAnnum: '12 LPA',
    jobDescription: 'Deliver high-quality mobile features and performance improvements across platforms.',
    skills: ['React Native', 'TypeScript', 'CI/CD'],
    lifeAtCompany: {
      description: 'We ship fast, iterate, and learn from user feedback.',
      imageUrl: '/assets/life5.svg'
    },
  },
  {
    id: 6,
    title: 'DevOps Engineer',
    rating: 4.4,
    location: 'Noida',
    employmentType: 'FULLTIME',
    packagePerAnnum: '30 LPA',
    jobDescription: 'Automate deployments, improve observability, and keep systems resilient and secure.',
    skills: ['AWS', 'Kubernetes', 'Terraform'],
    lifeAtCompany: {
      description: 'Infra as code and strong monitoring help us sleep well.',
      imageUrl: '/assets/life6.svg'
    },
  },
  {
    id: 7,
    title: 'QA Engineer',
    rating: 4.1,
    location: 'Delhi',
    employmentType: 'FULLTIME',
    packagePerAnnum: '18 LPA',
    jobDescription: 'Write reliable tests, improve coverage, and strengthen release quality.',
    skills: ['Cypress', 'Playwright', 'Jest'],
    lifeAtCompany: {
      description: 'We invest in tooling and guardrails to keep quality high.',
      imageUrl: '/assets/life7.svg'
    },
  },
  {
    id: 8,
    title: 'Product Manager',
    rating: 4.6,
    location: 'Mumbai',
    employmentType: 'FULLTIME',
    packagePerAnnum: '28 LPA',
    jobDescription: 'Own roadmaps, align teams, and deliver user-centric outcomes.',
    skills: ['Strategy', 'Analytics', 'Communication'],
    lifeAtCompany: {
      description: 'We prioritize outcomes, not outputs—users come first.',
      imageUrl: '/assets/life8.svg'
    },
  },
]

export default jobs
