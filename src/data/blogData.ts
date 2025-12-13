export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "evening-chai-networking-entrepreneurs",
    title: "Why Evening Chai Is the New Networking Tool for Young Entrepreneurs",
    excerpt: "Forget expensive coffee meetups. Discover how a cutting chai session can lead to your next big business partnership.",
    content: `In the startup ecosystem of Hyderabad and Bengaluru, a quiet revolution is brewing – quite literally. Young entrepreneurs are ditching the pretentious coffee shop meetings for authentic chai sessions at places like LYKITT.

**The Chai Advantage**

1. **Affordable**: A meeting over chai costs a fraction of fancy cafés
2. **Authentic**: Nothing builds trust like sharing a cup of masala chai
3. **Relaxed**: The casual vibe leads to more honest conversations

**Pro Tips for Chai Networking**

- Order a combo to share – it breaks the ice instantly
- Evening slots (5-7 PM) are perfect for first meetings
- Don't rush – chai conversations flow naturally

The next time you're planning a pitch meeting, consider the humble chai spot. Your wallet (and your investor) will thank you.`,
    author: "LYKITT Team",
    date: "2024-12-01",
    readTime: "4 min",
    tags: ["Entrepreneurship", "Networking", "Chai Culture"],
    featured: true,
  },
  {
    id: "b2",
    slug: "telangana-snacks-chai-pairing",
    title: "The Perfect Pair: Telangana Snacks That Elevate Your Chai Experience",
    excerpt: "From crunchy Murukulu to spicy Chekkalu – explore the traditional Telangana snacks that are made for chai.",
    content: `Telangana's culinary heritage offers some of the best chai companions you'll ever taste. At LYKITT, we've curated a selection that celebrates this tradition.

**Murukulu – The Classic**
These rice flour spirals are crispy, savory, and absolutely addictive. The mild spice pairs perfectly with a strong Masala Chai.

**Chekkalu – The Underrated Star**
Flat, crispy rice crackers seasoned with cumin and pepper. Try them with Elaichi Chai for a flavor revelation.

**Karam Boondi – The Bold Choice**
Spicy gram flour balls that add a kick to your chai break. Best with sweet, milky chai to balance the heat.

**The LYKITT Way**
We source these snacks from local Telangana makers and brand them with love. Every bite is a tribute to our roots.`,
    author: "Chef Suresh",
    date: "2024-11-15",
    readTime: "3 min",
    tags: ["Telangana Food", "Snacks", "Chai Pairing"],
  },
  {
    id: "b3",
    slug: "college-hangout-spots-hyderabad",
    title: "5 Reasons College Students Are Choosing Chai Spots Over Cafés",
    excerpt: "The chai revolution in college towns is real. Here's why students are sipping smarter.",
    content: `The college café culture is shifting. Students across Hyderabad, Warangal, and Vijayawada are increasingly choosing chai outlets like LYKITT. Here's why:

**1. Budget-Friendly**
A full meal at a café costs what you'd spend on 4-5 chai sessions. Smart math for tight budgets.

**2. Quick Turnaround**
Between lectures, you need quick service. Chai is ready in minutes, coffee takes ages.

**3. The Vibe**
Chai spots are less pretentious, more inclusive. Everyone's welcome, whether you're dressed up or in your hostel casuals.

**4. Group-Friendly**
Sharing a round of cutting chai is a bonding ritual. Try doing that with expensive lattes.

**5. Indian Flavors**
Gen-Z is embracing desi flavors. Masala chai hits different than generic coffee.

LYKITT gets this. That's why we designed our spaces for students – fast service, great WiFi, and prices that don't hurt.`,
    author: "LYKITT Team",
    date: "2024-11-01",
    readTime: "5 min",
    tags: ["College Life", "Student Tips", "Budget Friendly"],
  },
  {
    id: "b4",
    slug: "kashmiri-pink-tea-story",
    title: "The Story Behind Kashmiri Pink Tea: From Kashmir to Your Cup",
    excerpt: "Discover the fascinating history and health benefits of the Instagram-famous pink chai.",
    content: `Noon Chai, or Kashmiri Pink Tea, has taken social media by storm. But this beautiful beverage has a rich history dating back centuries.

**Origins in the Valley**
Made with special Kashmiri tea leaves, milk, baking soda (which creates the pink color), and often garnished with almonds and saffron.

**The Science of Pink**
The baking soda reacts with the tea compounds, creating that signature rosy hue. It's chemistry you can drink!

**Health Benefits**
- Warming for cold days
- Rich in antioxidants
- The nuts add protein and healthy fats

**LYKITT's Take**
We've stayed true to tradition while making it accessible. Our Kashmiri Pink Tea comes with crushed almonds and a hint of saffron – perfect for your next Instagram story.`,
    author: "Tea Master Arun",
    date: "2024-10-20",
    readTime: "4 min",
    tags: ["Tea History", "Kashmiri Chai", "Health"],
  },
  {
    id: "b5",
    slug: "side-hustle-franchise-guide",
    title: "Starting a Side Hustle? Why a Chai Franchise Makes Perfect Sense",
    excerpt: "Low investment, simple operations, and a product everyone loves. The chai franchise opportunity explained.",
    content: `Looking for a side business that won't consume your life? A chai franchise might be your answer.

**Why Chai Works**

- **Universal Appeal**: Everyone drinks chai, from students to CEOs
- **Low Wastage**: Tea leaves last long, minimal food prep
- **Simple Operations**: You don't need a chef, just training
- **High Margins**: The cost of a cup is minimal, margins are healthy

**The LYKITT Advantage**

We've designed our franchise models for people with full-time jobs:

- **Kiosk Model**: Needs just 2 staff, can run while you work
- **Express Model**: Part-time involvement possible
- **Weekend Launch**: We help you set up without disrupting your week

**Real Talk**

A LYKITT franchise isn't a get-rich-quick scheme. But it's a genuine opportunity to build something while maintaining your day job. We've seen software engineers, teachers, and even doctors successfully run outlets.

Ready to explore? Hit that "Start my Franchise Now" button.`,
    author: "LYKITT Business Team",
    date: "2024-10-05",
    readTime: "6 min",
    tags: ["Franchise", "Business", "Side Hustle"],
    featured: true,
  },
];
