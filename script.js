// NEWS SECTIONS LOGIC AND VARIABLES

const news = [
  // TECHNOLOGY
  {
    title: "Breakthrough AI Model Revolutionizes Chatbots",
    category: "technology",
    description:
      "A new AI model promises more natural and accurate conversations in chat applications.",
    date: "2026-03-14",
    author: "Sophia Clarke",
  },
  {
    title: "Quantum Computing Startup Raises $50M",
    category: "technology",
    description:
      "The startup aims to make quantum computing accessible for scientific research.",
    date: "2026-03-13",
    author: "Liam Nguyen",
  },
  {
    title: "Next-Gen Smartphones to Feature Foldable Screens",
    category: "technology",
    description:
      "Manufacturers unveil new foldable smartphone designs with enhanced durability.",
    date: "2026-03-12",
    author: "Emily Roberts",
  },
  {
    title: "Cybersecurity Threats Increase Globally",
    category: "technology",
    description:
      "Experts warn about the rising number of cyberattacks targeting small businesses.",
    date: "2026-03-11",
    author: "David Kim",
  },
  {
    title: "Breakthrough in Battery Technology Extends EV Range",
    category: "technology",
    description:
      "Researchers develop batteries that could allow electric cars to travel 1000km on a single charge.",
    date: "2026-03-10",
    author: "Olivia Martinez",
  },
  {
    title: "Tech Giants Invest in Renewable Energy Projects",
    category: "technology",
    description:
      "Companies aim to reduce carbon footprints by investing in solar and wind power.",
    date: "2026-03-09",
    author: "Ethan Johnson",
  },
  {
    title: "Breakthrough in AR Glasses Promises Smarter Experience",
    category: "technology",
    description:
      "The latest augmented reality glasses can track eye movement and gestures more accurately.",
    date: "2026-03-08",
    author: "Mia Chen",
  },
  {
    title: "Satellite Internet Coverage Expands Worldwide",
    category: "technology",
    description:
      "More remote areas will now have high-speed internet access via satellite networks.",
    date: "2026-03-07",
    author: "Noah Singh",
  },
  {
    title: "Robotics Firm Launches Household Helper Robot",
    category: "technology",
    description:
      "The robot can clean, cook, and manage daily household chores autonomously.",
    date: "2026-03-06",
    author: "Emma White",
  },
  {
    title: "AI-Powered Translation App Breaks Language Barriers",
    category: "technology",
    description:
      "Travelers can now communicate seamlessly using AI translation in real time.",
    date: "2026-03-05",
    author: "Lucas Brown",
  },

  // SPORT
  {
    title: "National Soccer Team Wins Continental Championship",
    category: "sport",
    description:
      "An exciting final match saw the home team triumph in extra time.",
    date: "2026-03-14",
    author: "Ava Wilson",
  },
  {
    title: "Top Sprinter Breaks World Record in 100m",
    category: "sport",
    description:
      "The new record is set at 9.52 seconds, thrilling fans worldwide.",
    date: "2026-03-13",
    author: "Mason Taylor",
  },
  {
    title: "Basketball League Announces Season Schedule",
    category: "sport",
    description:
      "The season starts next month with exciting matchups lined up.",
    date: "2026-03-12",
    author: "Isabella Moore",
  },
  {
    title: "Olympic Committee Unveils New Venues for 2028",
    category: "sport",
    description:
      "Modern stadiums and arenas will host upcoming Olympic events.",
    date: "2026-03-11",
    author: "Ethan Garcia",
  },
  {
    title: "Tennis Star Announces Retirement After 20 Years",
    category: "sport",
    description:
      "Fans worldwide honor the athlete's incredible career and achievements.",
    date: "2026-03-10",
    author: "Sophia Martinez",
  },
  {
    title: "New Training Program Boosts Young Athletes’ Performance",
    category: "sport",
    description:
      "Coaches implement advanced methods to improve fitness and skills.",
    date: "2026-03-09",
    author: "Liam Harris",
  },
  {
    title: "Soccer Club Signs Star Forward for Record Fee",
    category: "sport",
    description: "The high-profile transfer excites fans and analysts alike.",
    date: "2026-03-08",
    author: "Olivia Davis",
  },
  {
    title: "Marathon Raises Funds for Charity Organizations",
    category: "sport",
    description:
      "Thousands participated to support local and international causes.",
    date: "2026-03-07",
    author: "Noah Lewis",
  },
  {
    title: "Extreme Sports Competition Draws Global Audience",
    category: "sport",
    description:
      "Athletes from 20 countries compete in skateboarding, climbing, and more.",
    date: "2026-03-06",
    author: "Emma Walker",
  },
  {
    title: "Gymnast Wins Historic Gold Medal at World Championship",
    category: "sport",
    description:
      "The performance included unprecedented acrobatics and precision.",
    date: "2026-03-05",
    author: "Lucas Hall",
  },

  // GAMES
  {
    title: "New RPG Launches to Critical Acclaim",
    category: "games",
    description:
      "Gamers praise the immersive story and detailed graphics of the new release.",
    date: "2026-03-14",
    author: "Aiden Scott",
  },
  {
    title: "Esports Tournament Offers Record Prize Pool",
    category: "games",
    description:
      "Top teams compete for millions in this high-stakes online event.",
    date: "2026-03-13",
    author: "Lily Adams",
  },
  {
    title: "Indie Game Studio Releases Innovative Puzzle Game",
    category: "games",
    description:
      "The game challenges players with unique mechanics and storytelling.",
    date: "2026-03-12",
    author: "Ethan Baker",
  },
  {
    title: "Virtual Reality Game Wins 'Game of the Year' Award",
    category: "games",
    description:
      "The VR experience captivates players with realistic worlds and interactions.",
    date: "2026-03-11",
    author: "Mia Collins",
  },
  {
    title: "Classic Game Remastered for Modern Consoles",
    category: "games",
    description:
      "The beloved title returns with improved graphics and new levels.",
    date: "2026-03-10",
    author: "Noah Brooks",
  },
  {
    title: "Mobile Game Becomes Global Sensation",
    category: "games",
    description:
      "Millions of downloads highlight the addictive gameplay and design.",
    date: "2026-03-09",
    author: "Emma Reed",
  },
  {
    title: "Game Studio Announces Multiplayer Expansion",
    category: "games",
    description: "Players can explore new maps and modes starting next month.",
    date: "2026-03-08",
    author: "Liam Parker",
  },
  {
    title: "New Strategy Game Combines AI with Player Choices",
    category: "games",
    description:
      "The game adapts to the player's style, offering dynamic challenges.",
    date: "2026-03-07",
    author: "Sophia Carter",
  },
  {
    title: "Speedrun Competition Draws Thousands Online",
    category: "games",
    description:
      "Gamers compete to finish games in record times during a global livestream.",
    date: "2026-03-06",
    author: "Lucas Rivera",
  },
  {
    title: "Puzzle Adventure Game Inspires Fan Community",
    category: "games",
    description:
      "Fans create guides, artwork, and mods for this popular release.",
    date: "2026-03-05",
    author: "Olivia Bennett",
    image: "assets/images/news30.jpg",
  },

  // ENTERTAINMENT
  {
    title: "Blockbuster Movie Breaks Box Office Records",
    category: "entertainment",
    description: "The film draws huge audiences and receives critical acclaim.",
    date: "2026-03-14",
    author: "Ethan Cooper",
  },
  {
    title: "Music Festival Lineup Announced for Summer",
    category: "entertainment",
    description:
      "Top artists from around the world will perform live on stage.",
    date: "2026-03-13",
    author: "Mia Reed",
  },
  {
    title: "TV Series Finale Leaves Fans in Awe",
    category: "entertainment",
    description:
      "The emotional finale wraps up multiple storylines in unexpected ways.",
    date: "2026-03-12",
    author: "Noah Parker",
  },
  {
    title: "Award-Winning Actor Stars in New Drama",
    category: "entertainment",
    description:
      "The performance is hailed as career-defining and highly praised.",
    date: "2026-03-11",
    author: "Sophia Johnson",
  },
  {
    title: "New Streaming Service Launches Exclusive Content",
    category: "entertainment",
    description:
      "Subscribers can watch unique shows and movies not available elsewhere.",
    date: "2026-03-10",
    author: "Liam Martinez",
  },
  {
    title: "Celebrity Wedding Captivates Fans Worldwide",
    category: "entertainment",
    description: "Photos and videos of the ceremony go viral on social media.",
    date: "2026-03-09",
    author: "Olivia Brown",
  },
  {
    title: "Broadway Musical Wins Multiple Awards",
    category: "entertainment",
    description:
      "Critics praise the performances, music, and production quality.",
    date: "2026-03-08",
    author: "Lucas Scott",
  },
  {
    title: "Art Exhibition Explores Modern Culture",
    category: "entertainment",
    description:
      "The exhibit features contemporary works from international artists.",
    date: "2026-03-07",
    author: "Emma Hall",
  },
  {
    title: "Documentary Highlights Environmental Challenges",
    category: "entertainment",
    description:
      "The film raises awareness about climate change and sustainability.",
    date: "2026-03-06",
    author: "Mason Lewis",
  },
  {
    title: "Podcast Series Explores True Crime Stories",
    category: "entertainment",
    description:
      "Each episode dives into unsolved mysteries and investigations.",
    date: "2026-03-05",
    author: "Ava Davis",
  },
];

const category =
  window.location.pathname.replace("/", "").replace(".html", "") || "index";
const categoryNews = news.filter((elem) => elem.category === category);
const main = document.querySelector("main");

if (category === "index") {
  const newsNumber = Math.floor(Math.random() * 8) + 1;
  console.log(newsNumber);
  const technologyNews = news.filter((elem) => elem.category === "technology");
  const sportNews = news.filter((elem) => elem.category === "sport");
  const gamesNews = news.filter((elem) => elem.category === "games");
  const entertainmentNews = news.filter(
    (elem) => elem.category === "entertainment",
  );
  const newsArray = [technologyNews, sportNews, gamesNews, entertainmentNews];

  newsArray.forEach((news) => {
    main.insertAdjacentHTML(
      "beforeend",
      `
    <section>
    <h2>${news[newsNumber].category[0].toUpperCase() + news[newsNumber].category.slice(1)}</h2>
    <article>
    <h2>${news[newsNumber - 1].title}</h2>
    <div class="container-for-date-and-author-and-image">
    <img src="https://picsum.photos/id/${Math.floor(Math.random() * 200) + 1}/150" alt="News Image">
    <div>
    <p class="article-date">${news[newsNumber - 1].date}</p>
    <p class="article-author"> By ${news[newsNumber - 1].author}</p>
    </div>
    </div>
    <p>${news[newsNumber - 1].description}</p>
    </article>
    <article>
    <h2>${news[newsNumber].title}</h2>
    <div class="container-for-date-and-author-and-image">
    <img src="https://picsum.photos/id/${Math.floor(Math.random() * 200) + 1}/150" alt="News Image">
    <div>
    <p class="article-date">${news[newsNumber].date}</p>
    <p class="article-author"> By ${news[newsNumber].author}</p>
    </div>
    </div>
    <p>${news[newsNumber].description}</p>
    </article>
    <article>
    <h2>${news[newsNumber + 1].title}</h2>
    <div class="container-for-date-and-author-and-image">
    <img src="https://picsum.photos/id/${Math.floor(Math.random() * 200) + 1}/150" alt="News Image">
    <div>
    <p class="article-date">${news[newsNumber + 1].date}</p>
    <p class="article-author"> By ${news[newsNumber + 1].author}</p>
    </div>
    </div>
    <p>${news[newsNumber + 1].description}</p>
    </article>
    </section>
    `,
    );
  });
}

categoryNews.forEach((oneNews) => {
  main.insertAdjacentHTML(
    "beforeend",
    `
    <article>
    <h2>${oneNews.title}</h2>
    <div class="container-for-date-and-author-and-image">
    <img src="https://picsum.photos/id/${Math.floor(Math.random() * 200) + 1}/150" alt="News Image">
    <div>
    <p class="article-date">${oneNews.date}</p>
    <p class="article-author"> By ${oneNews.author}</p>
    </div>
    </div>
    <p>${oneNews.description}</p>
    </article>
    `,
  );
});

// FOOTER LOGIC AND VARIABLES

const socialMediaAnchors = document.querySelectorAll(".social-media-anchor");

socialMediaAnchors.forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    event.preventDefault();
    const name = anchor.id.split("-")[0].replace("_", "/");
    alert(
      `This link is working! Normally, it will deliver you to the ${name} profile of our NewsPaper`,
    );
  });
});

const appDownloadAnchor = document.querySelectorAll(".app-download-anchor");
appDownloadAnchor.forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    event.preventDefault();
    const name = anchor.id.split("-")[0].replace("_", " ");
    alert(
      `This link is working! Normally, it will deliver you to the ${name} to download our app from there!`,
    );
  });
});

// CHANGING THEMES LOGIC AND VARIABLES

document.body.className = localStorage.getItem("userTheme") || "";

const toggleTheme = document.querySelector("#toggle-theme");
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    toggleTheme.textContent = "Change to light theme";
    localStorage.setItem("userTheme", "dark");
  } else {
    toggleTheme.textContent = "Change to dark theme";
    localStorage.setItem("userTheme", "light");
  }
});
