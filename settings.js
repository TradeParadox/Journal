/* Everything you may want to change on the site, in one place. Leave "" or null for anything you do not have yet.
   This file is public: never put lesson links, member names or passwords here. */
window.SITE = {
  version: "32",
  // A small message at the bottom of the screen, for example { bold: "New lesson.", text: "Read it on the Lessons page." }. Leave text empty to hide it.
  notice: { bold: "", text: "" },

  // Your Discord invite goes in social.js. Add your WhatsApp link here, for example "https://wa.me/911234567890"
  whatsapp: "",

  // Prices show only when you fill them in. Example: price: { monthly: "₹2,999", quarterly: "₹7,999" }
  plans: [
    { name: "Foundations", who: "For people new to trading.", price: null,
      items: ["Recorded lessons", "Weekly Q&A", "Market structure", "Risk and position sizing", "Your first written trading plan"] },
    { name: "Live mentorship", who: "For traders a few months in.", price: null, main: true,
      items: ["Small-group live sessions", "Weekly trade reviews", "Backtest your own setup", "Review it together"] },
    { name: "One-to-one", who: "For serious traders who want a personal plan.", price: null,
      items: ["Private sessions", "Built around your capital and schedule", "Your trades reviewed together", "A risk framework made for you"] }
  ],

  // Your real trading results, one line per day. The Results page stays out of the menu until this has entries.
  // { date: "2026-12-01", r: 1.5, money: 3000, note: "What happened and why" }      no trade that day: { date: "2026-12-02", none: true }
  currency: "₹",
  results: []
};
