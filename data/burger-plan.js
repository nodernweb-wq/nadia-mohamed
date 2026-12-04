// Burger In Box (BNB) — June content plan (typed from Burger_inbox.pdf). Edit here; the modal renders everything from this object.
// Media (you add): public/docs/plan/burger/<day>.webp  (creative preview) · <day>.mp4 (reels & stories) · content-plan.pdf
const P = (...a) => encodeURI(a.join("/"));
const DIR = "/docs/plan/burger";
const RATIO = { post: "4/5", reel: "9/16", story: "9/16", carousel: "4/5" };
// [day, type, objective, platforms, keywords, caption]
const RAW = [
  [
    2,
    "post",
    "sales",
    ["Instagram"],
    "Work lunch, sauce mess, prestige, clean box.",
    `Forget about the endless meetings and mid-day emails. Take a well-deserved break and unwind with the box that maintains your prestige and keeps your desk spotless. Tired of the daily 'what should we eat at work?' dilemma? BNB has you covered.
Tell us in the comments... do you eat your burger at the office like a pro, or do you wait until you get home and get covered in sauces?
Order your lunch now and leave the rest to us: 19639`,
  ],
  [
    5,
    "reel",
    "sales",
    ["TikTok", "Instagram Reels"],
    "Work lunch, sauce mess, prestige, clean box.",
    `Why is a burger "In Box" better than traditional wrapping?
The engineered, insulated cardboard in BNB boxes seals the sandwich to ensure it reaches you hot and with the bun as crunchy as if it just came off the grill. Plus, it's secure on the outside so the sauce doesn't mess up your clothes. Enjoy the taste of 100% pure beef with total cleanliness, wherever you are!
Visit us at our branches`,
  ],
  [
    8,
    "reel",
    "engagement",
    ["Instagram Reels"],
    "Contest, design your dream burger, free meal, weekend.",
    `The unboxing experience your heart deserves this weekend! Real taste and melting cheese are waiting for you inside the magic box.
Weekend Contest: Design your dream burger in the comments (How many patties? What sauces and toppings?). The most creative recipe our chef picks will be crafted specifically for you in a custom box with your name on it, and it will be your free meal today!
Tag your squad and show us your creations!`,
  ],
  [
    11,
    "story",
    "sales",
    ["Instagram"],
    "Double cheeseburger, classic burger, comparison, the eternal debate.",
    `The eternal debate every time we order... The double cheeseburger drowning in sauce and cheese, or the classic, chill one that lets the authentic flavor of the meat shine through?
At BNB, we love both, but we want to know what our "Magic Box" fans lean toward more. Settle the debate in the comments!
Order your favorite pick now at: 19639`,
  ],
  [
    15,
    "reel",
    "engagement",
    ["TikTok", "Instagram Reels"],
    "From inside the kitchen, pure beef, cheddar, premium quality.",
    `Headline: Celebrating the Burger Day spirit... because one day isn't enough!
Body: We know International Burger Day was back on May 28th, but let's be real—at BNB, every day is a celebration of the perfect burger!
We decided to keep the party going, and we want to hear from you: If your burger was the main star of the meal, which side dish or drink is its ultimate soulmate?
Drop your picks in the comments below! The most creative/engaging answer will get a sweet surprise on their next order!
Craving the real deal?`,
  ],
  [
    17,
    "post",
    "sales",
    ["TikTok", "Instagram Reels"],
    "University squad, mention, hang out, the big combo.",
    `The outing isn't complete without the squad, and the gathering needs a real burger box that sets the mood without overthinking the bill.
Mention that friend who always finishes their combo and is already eyeing someone else's sandwich, and tell them, "This time it's on you from BNB".
The boxes are ready for enjoyment, order now at: 19639`,
  ],
  [
    20,
    "reel",
    "sales",
    ["TikTok"],
    "Trend, quick reel, midnight cravings, quick rescue.",
    `When midnight cravings decide to pay you a visit and you have no idea what to do...
There's only one sound that will put your mind at ease—the sound of opening the magic seal of a BNB box! A warm double burger is enough to end all that exhaustion and get you ready for a good night's sleep.
The magic box is ready to rescue you at any time, order at: 19639`,
  ],
  [
    22,
    "post",
    "engagement",
    ["Instagram"],
    "Trend, quick reel, midnight cravings, quick rescue.",
    `Food isn't just about satisfying hunger; it's an experience, a photo, and a chic story to share.
The minimalist red BNB box is designed to be photo-ready and elevate your feed. Show us your photography skills!
Tag us in your stories, and we'll repost the best shots immediately—plus, there's a surprise waiting for you in your next order`,
  ],
  [
    25,
    "post",
    "awareness",
    ["Instagram", "Facebook"],
    "The story of BNB, the beginning, classic burger, passion.",
    `Headline: Our journey began with a single passion.
At BurgerInBox, we believe that the perfect burger is more than just a meal; it is a complete experience. We spent years searching for a place that serves a truly authentic, classic burger—one with premium quality, the perfect texture, and stylish packaging that preserves the sandwich's integrity until it reaches you.
When we couldn't find that experience, we decided to create it ourselves. We committed to the highest global standards because we believe you deserve nothing less than the best.
BurgerInBox was built with passion, crafted for quality, and dedicated entirely to you. Discover the difference that true passion makes.`,
  ],
  [
    27,
    "post",
    "sales",
    ["Instagram"],
    "Weekend plans, going out, delivery, indecision.",
    `The perfect weekend plan: Hanging out at home with your favorite movie, or going for a drive with your best friend?
Either way, you need a sealed red box in your hand to complete the experience with cleanliness. BNB is with you at home or in the car, ready to satisfy your cravings anytime.
What's your pick for today? Call us wherever you are at: 19639`,
  ],
  [
    28,
    "post",
    "sales",
    ["Instagram"],
    "Riddle, puzzle, focus, BNB box.",
    `Hungry... and it's a long night?
Your rescue is in a box! Order your favorite Double Burger now. If your order arrives in under 30 minutes, a surprise is waiting for you on your next one!
The magic box is ready for immediate intervention.
Call us at: 19639`,
  ],
  [
    30,
    "carousel",
    "sales",
    ["TikTok", "Instagram Reels"],
    "Amr Sherif, review, trust, real experience.",
    `The BNB box is the secret to happiness that makes you forget all ordinary food. Our premium beef patties paired with our signature sauces will transport you to another world.
Don't believe us? Amr Sherif told you: 'This box has real magic in it.'
Now it's your turn to discover the magic for yourself. The weekend has started... experience the magic and order now: 19637`,
  ],
];
const ITEMS = RAW.map(
  ([day, type, objective, platforms, keywords, caption]) => ({
    day,
    type,
    objective,
    platforms,
    keywords: keywords.replace(/\.$/, "").split(", "),
    caption,
    ratio: RATIO[type],
    img: P(DIR, day + ".webp"),
    video: type === "reel" || type === "story" ? P(DIR, day + ".mp4") : "",
  }),
);
const MONTH = "June";
export const BURGER_PLAN = {
  brand: "Burger In Box (BNB)",
  title: "Content Plan",
  monthLabel: MONTH,
  monthShort: "JUN",
  rangeLabel: `${MONTH} ${ITEMS[0].day} – ${MONTH} ${ITEMS[ITEMS.length - 1].day}`,
  accent: "#c8380c",
  accent2: "#8f2307",
  pdf: P(DIR, "content-plan.pdf"),
  types: {
    post: { label: "Post" },
    reel: { label: "Reel" },
    story: { label: "Story" },
    carousel: { label: "Carousel" },
  },
  objectives: {
    sales: { label: "Sales", color: "#ffc72c" },
    engagement: { label: "Engagement", color: "#9ec9ff" },
    awareness: { label: "Awareness", color: "#b6e2b8" },
  },
  labels: {
    total: "Pieces",
    type: "Type",
    objective: "Objective",
    platform: "Platform",
    keywords: "Keywords",
    caption: "Caption",
    copy: "Copy caption",
    copied: "Copied ✓",
    more: "Read full caption",
    less: "Show less",
    schedule: "Schedule",
    pdf: "Download PDF",
    all: "All",
    empty: "No pieces match this filter.",
    preview: "Preview",
  },
  items: ITEMS,
};
