export type NewsArticle = {
  slug: string;
  category: string;
  section: "Humanitarian News" | "Community Development" | "Global Diaspora" | "Education" | "Healthcare" | "Human Rights";
  date: string;
  dateTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "largest-scholarship-drive-2026",
    category: "Community",
    section: "Education",
    date: "July 15, 2026",
    dateTime: "2026-07-15",
    title: "Orakzai Foundation Launches Largest Scholarship Drive in Organisation History",
    excerpt: "Over 120 students from across Orakzai District will benefit from the 2026 scholarship programme, covering university tuition, accommodation, and stipends.",
    image: "/education-scholarships.jpg",
    imageAlt: "Education and scholarship programme imagery",
  },
  {
    slug: "clean-water-reaches-14-villages",
    category: "Field Report",
    section: "Humanitarian News",
    date: "July 8, 2026",
    dateTime: "2026-07-08",
    title: "Clean Water Reaches 14 Villages in South Orakzai",
    excerpt: "The completion of Phase II of our WASH infrastructure project has delivered safe drinking water to more than 4,200 residents across remote communities.",
    image: "/clean-water-sanitation.jpg",
    imageAlt: "Clean water and sanitation programme imagery",
  },
  {
    slug: "global-fundraising-summit-pkr-8-2-million",
    category: "Diaspora",
    section: "Global Diaspora",
    date: "June 28, 2026",
    dateTime: "2026-06-28",
    title: "Global Fundraising Summit Raises PKR 8.2 Million in a Single Day",
    excerpt: "Members from the UAE, UK, and Australia joined a live fundraising summit that broke previous records and will fund three new field programmes.",
    image: "/global-diaspora.jpg",
    imageAlt: "Global Orakzai diaspora network imagery",
  },
  {
    slug: "mobile-health-clinic-expands-six-districts",
    category: "Health",
    section: "Healthcare",
    date: "June 14, 2026",
    dateTime: "2026-06-14",
    title: "Mobile Health Clinic Expands to 6 New Districts",
    excerpt: "Our mobile clinic fleet now covers six districts in Khyber Pakhtunkhwa, providing free medical consultations, vaccinations, and maternal health support.",
    image: "/healthcare-infrastructure.jpg",
    imageAlt: "Healthcare infrastructure and access imagery",
  },
  {
    slug: "delegation-meets-federal-minister-overseas-pakistanis",
    category: "Policy",
    section: "Human Rights",
    date: "May 30, 2026",
    dateTime: "2026-05-30",
    title: "Orakzai Foundation Delegation Meets Federal Minister for Overseas Pakistanis",
    excerpt: "A formal delegation presented policy recommendations on migrant protection, diaspora remittance access, and skills training at a meeting in Islamabad.",
    image: "/rights-representation.jpg",
    imageAlt: "Rights and representation programme imagery",
  },
  {
    slug: "six-government-schools-rehabilitated-central-orakzai",
    category: "Education",
    section: "Community Development",
    date: "May 18, 2026",
    dateTime: "2026-05-18",
    title: "Six Government Schools Fully Rehabilitated in Central Orakzai",
    excerpt: "Classrooms rebuilt, solar panels installed, and libraries stocked — six primary schools are now fully operational ahead of the new academic term.",
    image: "/education-scholarships.jpg",
    imageAlt: "Education and community development imagery",
  },
];

export const newsCategories = ["Humanitarian News", "Community Development", "Global Diaspora", "Education", "Healthcare", "Human Rights"] as const;

export function getNewsArticle(slug: string) {
  return newsArticles.find((article) => article.slug === slug);
}
