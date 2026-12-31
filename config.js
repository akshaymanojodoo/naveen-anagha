// ===== Edit these =====
window.SITE = {
  groom: "Naveen",
  bride: "Anagha",
  weddingDate: "2026-01-01",       // love marriage, married 1 Jan 2026
  anniversaryDate: "2027-01-01",   // 1st anniversary
  sheetUrl: "",                    // paste Google Apps Script Web App URL here (see apps-script.gs)
  // Photos: local file in /assets first; if missing, falls back to Google Drive (save-the-date shoot) or is hidden.
  hero: { local: "prewed-02.jpg" },
  reels: ["reel/DTj4EsmE-G-","reel/DSh0qaPCdYd"],   // the two Instagram reels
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
  
  from: "Akshay, Ajay & Nikitha",
  letter: {
    to: "Dear Naveen & Anagha,",
    body: [
      "In 2021 Akshay, Ajay and Naveen started a friendship, and somewhere along the way it turned into family. In 2023 Nikitha joined our circle, and it only got bigger. We never imagined where it would lead, and we are grateful for every step.",
      "Your love story began in Dubai in 2025, and a year ago we watched two people who chose each other make it forever. It was one of the happiest days we have been part of.",
      "Naveen, you found your person. Anagha, you found your home. The two of you make love look beautifully simple.",
      "Thank you for letting us be part of your story. Here is to year two, year ten, and every anniversary after, and we promise to be there for every single one."
    ],
    close: "With all our love,"
  },
  notes: [
    { when: "you need a smile", text: "Out of everyone in the world, you two found each other. Still the best plot twist." },
    { when: "you are both tired", text: "Rest. Order your favourite food. Hold hands. The world can wait, you two come first." },
    { when: "you reach your 10th anniversary", text: "We told you so. And yes, we are still bringing the cake. 🎂" }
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
