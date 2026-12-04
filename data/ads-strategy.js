// Ads content strategy — pages 1–4 of the ads PDF. Shown as the "Ads strategy" tab inside the Content Strategy modal.
export const ADS_STRATEGY = {
  stages: [
    {
      id: "awareness",
      label: "Awareness",
      color: "#b6e2b8",
      points: [
        "Short-form video content (Reels & TikTok) capturing the box-unboxing experience, burger slicing, melting cheese, and bold visual hooks designed to stop the scroll in the first three seconds.",
        'Eye-catching visual posts highlighting the signature "burger in a box" concept and setting the brand apart from standard burger spots.',
      ],
      kpis: ["Reach", "Video views", "3-second hook rate"],
    },
    {
      id: "conversion",
      label: "Conversion",
      color: "#ffc72c",
      points: [
        "Direct-response ads spotlighting bundle boxes, sharing deals, and clear value propositions to drive immediate orders.",
        "High-craving creatives featuring best-selling burgers, signature sauces, and fresh ingredients to prompt fast purchase decisions.",
      ],
      kpis: ["Click-through rate (CTR)", "Cost per result", "Incoming orders or DMs"],
    },
    {
      id: "retargeting",
      label: "Retargeting",
      color: "#9ec9ff",
      points: [
        "Social proof and UGC campaigns showcasing real customer reactions, food moments, and community shares to build trust and credibility.",
        "Reminder ads targeting engaged users or profile visitors with timely incentives to encourage repeat orders.",
      ],
      kpis: ["Engagement rate", "Saves / shares", "Repeat order rate"],
    },
  ],
  pillars: [
    { name: "The Box Experience", text: "Positioning the box itself as a core brand signature—practical, neat, and made for easy enjoyment or sharing." },
    { name: "Craft & Craving", text: "Highlighting ingredient quality, cooking execution, and balanced flavors that make every bite stand out." },
    { name: "Playful Storytelling", text: "Pairing relatable humor and everyday cravings with high-impact food visuals." },
    { name: "Shared Moments", text: "Connecting BurgerInBox with hangouts, late-night cravings, and casual gatherings." },
  ],
  channels: ["Instagram (Reels, Stories, Carousels)", "TikTok", "Facebook", "Direct ordering touchpoints"],
  labels: { funnel: "Ads content strategy", kpis: "KPIs", pillars: "Core content pillars", channels: "Channels" },
};
