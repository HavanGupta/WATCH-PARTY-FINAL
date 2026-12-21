type Pick = {
  title: string;
  year: string;
  why: string;
};

const MOVIES: Record<string, Pick[]> = {
  thriller: [
    { title: "Shutter Island", year: "2010", why: "A gripping psychological mystery with shocking twists." },
    { title: "Gone Girl", year: "2014", why: "A suspenseful story full of secrets and deception." },
    { title: "Se7en", year: "1995", why: "A dark crime thriller involving a disturbing investigation." },
    { title: "Prisoners", year: "2013", why: "An intense mystery about a desperate search for missing children." },
    { title: "The Girl with the Dragon Tattoo", year: "2011", why: "A mysterious investigation filled with unexpected revelations." }
  ],
  horror: [
    { title: "The Conjuring", year: "2013", why: "A terrifying supernatural story based on paranormal investigations." },
    { title: "Hereditary", year: "2018", why: "A disturbing horror film with a deeply unsettling atmosphere." },
    { title: "A Quiet Place", year: "2018", why: "A family must survive in a world where sound attracts monsters." },
    { title: "The Exorcist", year: "1973", why: "A classic supernatural horror film." },
    { title: "Insidious", year: "2010", why: "A family encounters terrifying supernatural events." }
  ],
  comedy: [
    { title: "The Hangover", year: "2009", why: "A hilarious adventure after an unforgettable night." },
    { title: "21 Jump Street", year: "2012", why: "Two unlikely cops go undercover in a school." },
    { title: "Superbad", year: "2007", why: "A funny coming-of-age story about friendship." },
    { title: "Home Alone", year: "1990", why: "A young boy defends his house using clever traps." },
    { title: "Free Guy", year: "2021", why: "A hilarious adventure inside a video game world." }
  ],
  romance: [
    { title: "The Notebook", year: "2004", why: "An emotional love story that spans many years." },
    { title: "La La Land", year: "2016", why: "A beautiful musical romance about love and ambition." },
    { title: "About Time", year: "2013", why: "A heartwarming romance involving time travel." },
    { title: "10 Things I Hate About You", year: "1999", why: "A fun romantic comedy set in high school." },
    { title: "Me Before You", year: "2016", why: "An emotional story about an unexpected connection." }
  ],
  "sci-fi": [
    { title: "Interstellar", year: "2014", why: "An extraordinary journey through space and time." },
    { title: "Inception", year: "2010", why: "A mind-bending thriller involving dreams within dreams." },
    { title: "The Matrix", year: "1999", why: "A hacker discovers the shocking truth about reality." },
    { title: "Arrival", year: "2016", why: "A linguist tries to communicate with mysterious visitors." },
    { title: "The Martian", year: "2015", why: "An astronaut struggles to survive alone on Mars." }
  ],
  action: [
    { title: "Mad Max: Fury Road", year: "2015", why: "An explosive action adventure across a dangerous wasteland." },
    { title: "John Wick", year: "2014", why: "A retired assassin returns to the criminal underworld." },
    { title: "The Dark Knight", year: "2008", why: "Batman faces one of his greatest enemies." },
    { title: "Mission: Impossible - Fallout", year: "2018", why: "High-stakes espionage and spectacular action." },
    { title: "Top Gun: Maverick", year: "2022", why: "An exciting aviation adventure with incredible flying sequences." }
  ],
  drama: [
    { title: "The Shawshank Redemption", year: "1994", why: "A powerful story of hope and friendship." },
    { title: "Forrest Gump", year: "1994", why: "An inspiring journey through extraordinary life events." },
    { title: "The Pursuit of Happyness", year: "2006", why: "A moving story about determination and never giving up." },
    { title: "Whiplash", year: "2014", why: "An intense drama about ambition and musical perfection." },
    { title: "Good Will Hunting", year: "1997", why: "A gifted young man discovers his potential." }
  ],
  animation: [
    { title: "Spider-Man: Into the Spider-Verse", year: "2018", why: "A visually stunning superhero adventure." },
    { title: "Coco", year: "2017", why: "A heartwarming journey through family and music." },
    { title: "Inside Out", year: "2015", why: "An imaginative adventure inside a young girl's mind." },
    { title: "Your Name", year: "2016", why: "A beautiful animated story about two connected lives." },
    { title: "The Incredibles", year: "2004", why: "A superhero family tries to live an ordinary life." }
  ]
};

const GREETING = /^(hi+|hello+|hey+|yo|sup|hola|namaste|thanks?|thank you|thx|ok(ay)?|cool|nice|great|awesome|bye|good (morning|night|evening|afternoon)|how are you|who are you|what can you do|lol|haha+)\\b/i;

function getGenre(question: string): string {
  const q = question.toLowerCase();
  if (/thriller|suspense|mystery|crime/.test(q)) return "thriller";
  if (/horror|scary|terrifying|supernatural/.test(q)) return "horror";
  if (/comedy|funny|hilarious|feel.?good/.test(q)) return "comedy";
  if (/romanc|love stor|date night/.test(q)) return "romance";
  if (/sci.?fi|science fiction|space movie|mind.?bending/.test(q)) return "sci-fi";
  if (/action|adventure|superhero/.test(q)) return "action";
  if (/drama|emotional|tearjerker/.test(q)) return "drama";
  if (/animation|animated|cartoon/.test(q)) return "animation";
  return "general";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const question = String(body.question || "").trim().slice(0, 300);

    if (!question) {
      return Response.json({ error: "Type a question first." }, { status: 400 });
    }

    const roomCode = String(body.roomCode || "").trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(roomCode)) {
      return Response.json({ error: "Join a room first." }, { status: 400 });
    }

    if (/^(hi+|hello+|hey+|yo|sup|hola|namaste|thanks?|thank you|thx|ok(ay)?|cool|nice|great|awesome|bye|good (morning|night|evening|afternoon)|how are you|who are you|what can you do|lol|haha+)\s*[!.?]*$/i.test(question)) {
      const q = question.toLowerCase();
      let intro = "Hey! I'm MovieBot. Tell me what genre or mood you're in, and I'll recommend five movies.";
      if (/thank|thx/.test(q)) intro = "You're welcome! Happy watching!";
      if (/bye|good night/.test(q)) intro = "Goodbye! Enjoy your Watch Party!";
      if (/how are you/.test(q)) intro = "I'm doing great! Ready to find your next movie.";
      if (/who are you|what can you do/.test(q)) intro = "I'm MovieBot! I recommend movies based on genres and moods.";
      return Response.json({ intro, picks: [], source: "free" });
    }

    const genre = getGenre(question);
    let picks: Pick[];

    if (genre !== "general") {
      picks = MOVIES[genre];
    } else {
      picks = [
        { title: "The Dark Knight", year: "2008", why: "A gripping superhero crime story." },
        { title: "Interstellar", year: "2014", why: "An unforgettable science-fiction adventure." },
        { title: "The Shawshank Redemption", year: "1994", why: "A powerful story of hope and friendship." },
        { title: "The Hangover", year: "2009", why: "A hilarious comedy adventure." },
        { title: "Inception", year: "2010", why: "A mind-bending story full of twists." }
      ];
    }

    return Response.json({
      intro: "Here are five recommendations for you! To watch one, search for its title on YouTube, copy the video link, and paste it into the Add YouTube Video box in your room.",
      picks,
      source: "free"
    });
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
