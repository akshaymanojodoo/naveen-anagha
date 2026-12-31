// ===== Edit these =====
window.SITE = {
  groom: "Naveen",
  bride: "Anagha",
  weddingDate: "2026-01-01",       // love marriage, married 1 Jan 2026
  anniversaryDate: "2027-01-01",   // 1st anniversary
  sheetUrl: "",                    // paste Google Apps Script Web App URL here (see apps-script.gs)
  // Photos: local file in /assets first; if missing, falls back to Google Drive (save-the-date shoot) or is hidden.
  hero: { local: "prewed-02.jpg" },
  reel: "reel/DTj4EsmE-G-",           // featured Instagram reel
  song: "song.mp3",                  // romantic Malayalam song file (add song.mp3 to the repo; hidden if missing)
  wedding: { local: "wedding-01.jpg" },
  // Photos in time order, oldest to newest. A photo is a file in /assets or a Google Drive file ID.
  chapters: [
    { when: "October 2025", title: "Where it all felt right", photos: ["candid-01.jpg"] },
    { when: "December 2025", title: "Save the date, Dubai", photos: ["save-01.jpg","1AdqZ4JWhyTLZpjS2xTM3V6J7rO6Tm5Qb","1e7CrZCGiylyWkGPbKgDPHQloDddiQrnk","1MRClixEEUiZknXXwsCokG0aRwTdXS2hU"] },
    { when: "Late December 2025", title: "Before the vows", photos: ["prewed-02.jpg","prewed-01.jpg","prewed-03.jpg","prewed-04.jpg"] },
    { when: "1 January 2026", title: "The wedding", photos: ["wedding-02.jpg"] },
    { when: "2026", title: "Married life", photos: ["candid-02.jpg","candid-03.jpg"] }
  ],
  // Instagram posts shown as official embeds (public posts only)
  instagram: [
    "p/DS43I7EE0Uc","p/DS43iP3k3Tg","p/DS427wlE0ia","p/DS0PwH0kxcO","p/DSu111TCawH","reel/DSh0qaPCdYd"
  ],
  quotes: [
    "Out of all the people in the world, my heart chose you, and it would choose you again.",
    "Home is not a place. It is the person who feels like peace.",
    "Love isn't finding someone to live with. It's finding the one you can't imagine living without.",
    "Every love story is beautiful, but ours is my favourite.",
    "One year down, a lifetime to go, and I'd pick you in every one of them.",
    "You two are proof that love marriages are written in the stars and chosen by the heart."
  ]
};
