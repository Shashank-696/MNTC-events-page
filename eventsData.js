const eventsData = [
    {
        id: "nasa-space-apps",
        title: "NASA Space Apps Challenge",
        date: "Sept 08, 2019 - Sept 09, 2019",
        category: "hackathon",
        badge: "Hackathon",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
        desc: "Does the name NASA give you goosebumps? Ever been stirred with the idea of being felicitated at NASA? This event was the perfect opportunity for all those whose answers are yes! The starting step of the roadmap for the opportunity to work on the NASA space app accelerator, this hackathon allowed you to dream your greatest dreams.",
        details: {
            organizer: "Maths N Tech Club x NASA Space Apps",
            prizes: "Certificate from NASA + Entry to Global Judging",
            format: "48-Hour Global Hackathon",
            overview: "NASA Space Apps Challenge is an international hackathon for coders, scientists, designers, storytellers, makers, builders, technologists, and innovators. Teams use NASA's free and open data to address real-world problems on Earth and in space.",
            rules: [
                "Open to all students across all disciplines.",
                "Teams of 2 to 6 participants.",
                "Use open-source NASA telemetry data.",
                "Submissions include a pitch video and GitHub repository."
            ]
        }
    },
    {
        id: "brain-darts",
        title: "Brain Darts",
        date: "April 01, 2021 - April 02, 2021",
        category: "math",
        badge: "Math & Logic",
        image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop",
        desc: "Just like a vector, the magnitude is not the only thing that matters in Brain Darts. As you witness your scores run riot, just by a correct sense of direction! Miss and see yourself fall behind on the leaderboard. Hit and you'll reach the pinnacle!",
        details: {
            organizer: "Maths N Tech Club (Team Aavishkar)",
            prizes: "Cash Prizes + Merit Certificates",
            format: "Vector & Mathematical Aim Competition",
            overview: "Brain Darts tests your precision, mathematical orientation, and speed solving under pressure. Arjuna aimed for the eye — can you aim for the exact solution in this high-speed showdown?",
            rules: [
                "Individual or team participation.",
                "Timed problem-solving rounds.",
                "Negative marking for incorrect directional vectors.",
                "Live leaderboard tracking."
            ]
        }
    },
    {
        id: "knock-knock",
        title: "Knock Knock",
        date: "April 02, 2021 - April 03, 2021",
        category: "math",
        badge: "Math & Logic",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
        desc: "Solve as many questions as you can in the least time possible and experience the thrill of seeing your name at the very top of the live scoreboard.",
        details: {
            organizer: "Maths N Tech Club, NIT Durgapur",
            prizes: "Exciting Goodies + Certificates",
            format: "Rapid-fire Logic Competition",
            overview: "Knock Knock is a fast-paced problem solving challenge designed to test agility, mathematical speed, and quick decision-making under intense time constraints.",
            rules: [
                "Time-bound speed rounds.",
                "Instant accuracy scoring.",
                "Tie-breaker based on submission speed."
            ]
        }
    },
    {
        id: "ankshala",
        title: "Ankshala",
        date: "May 18, 2021",
        category: "math",
        badge: "Math & Aptitude",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop",
        desc: "Is the adrenaline rush whilst solving reasoning problems, mind-boggling equations and sequences the reason math excites you? In association with Swadesh Academics powered by Swadesh Softwares, ANKSHALA analyzes your mathematical proficiency.",
        details: {
            organizer: "MNTC x Swadesh Academics x Swadesh Softwares",
            prizes: "Scholarship Vouchers & National Certificates",
            format: "National Math Proficiency Assessment",
            overview: "Ankshala is modeled after prestigious competitive exams like JEE, IMO, NTSE, KVPY, and ISI to evaluate analytical reasoning and logical aptitude across nationwide student participants.",
            rules: [
                "Multiple choice and numerical response questions.",
                "Sections on Algebra, Calculus, Combinatorics, and Geometry.",
                "National percentile scoring."
            ]
        }
    },
    {
        id: "tech-orbis-2",
        title: "Tech Orbis 2.0",
        date: "May 30, 2021",
        category: "hackathon",
        badge: "Global Tech Hunt",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
        desc: "Maths N Tech Club is back with the newest version of our Global tour event — TechOrbis 2.0. Technology is spread all over the world and so are our clues. Connect the global nodes to conquer.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "Cash Pool INR 15,000+",
            format: "Online Global Tech Treasure Hunt",
            overview: "Tech Orbis 2.0 spans global technology landmarks. Participants solve web clues, API puzzles, and cryptographic keys to navigate through virtual checkpoints.",
            rules: [
                "Teams of 1 to 3 members.",
                "Progressive clue unlocking system.",
                "Strict anti-plagiarism and cheat detection."
            ]
        }
    },
    {
        id: "ideathon",
        title: "Ideathon",
        date: "Sept 19, 2021 - Oct 01, 2021",
        category: "hackathon",
        badge: "Flagship Hackathon",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
        desc: "The perfect opportunity to share your ideas with the world. If innovation is your forte, Ideathon is what you wish for! Pitch your best tech ideas in front of an exemplary panel of industry judges.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "INR 25,000 Prize Pool + Mentorship",
            format: "Pitching & Prototype Competition",
            overview: "Ideathon invites developers, designers, and visionaries to create real solutions addressing Sustainability, AI for Social Good, FinTech, and EdTech.",
            rules: [
                "Round 1: Abstract & PPT Submission.",
                "Round 2: Prototype Demonstration.",
                "Final Round: Live Pitch to Jury."
            ]
        }
    },
    {
        id: "breakout-1",
        title: "Breakout 1.0",
        date: "Nov 10, 2021",
        category: "gaming",
        badge: "Escape Room",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
        desc: "Synchronicity has taken place. It's your only chance to break free. But remember, only one can make it through. Gear up for this escape room event with a subtle cryptographic twist.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "Exciting Cash Rewards",
            format: "Virtual Escape Room",
            overview: "Breakout 1.0 locks teams inside a virtual environment filled with interactive puzzles, hidden source code clues, and logic locks that require swift teamwork to breach.",
            rules: [
                "Teams of 2 participants.",
                "Time limit: 90 minutes.",
                "Each room unlocked reveals the code for the next tier."
            ]
        }
    },
    {
        id: "eventually-4",
        title: "Eventually 4.0",
        date: "Dec 29, 2021 - Jan 02, 2022",
        category: "gaming",
        badge: "Online Picture Connect",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
        desc: "The 4th edition of EVENTually — an annual online picture-connect event where you decipher hidden word symbols represented by abstract images with subtle hints.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "INR 10,000+ Prize Pool",
            format: "Online Puzzle Hunt",
            overview: "EVENTually 4.0 tests your lateral thinking and word association skills. Connect abstract visual clues to uncover tech jargon, mathematical concepts, and pop culture references.",
            rules: [
                "Continuous 24/7 online portal.",
                "Hints released on official social media channels.",
                "First to clear all levels wins top prize."
            ]
        }
    },
    {
        id: "mergers-alliance",
        title: "Mergers Alliance",
        date: "Jun 16, 2022 - Jun 19, 2022",
        category: "workshop",
        badge: "Case Study & Finance",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
        desc: "The first edition of Mergers Alliance, an online corporate case study event where you become part of an alliance aiming to solve real company loopholes and optimize valuation models.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "Corporate Internship Recommendations + Cash",
            format: "Financial Case Study",
            overview: "Participants analyze financial statements, assess market dynamics, and propose strategic M&A (Mergers & Acquisitions) proposals to maximize market synergy.",
            rules: [
                "Executive Summary submission.",
                "Financial modeling spreadsheet validation.",
                "Live presentation to finance experts."
            ]
        }
    },
    {
        id: "breakout-2",
        title: "Breakout 2.0",
        date: "Jul 25, 2022",
        category: "gaming",
        badge: "Mystic Escape Room",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
        desc: "A mysterious mansion sealed off with magic by a group of riddlers who have kept all participants captive. Escape requires solving mystical questions opening the heavy oak doors.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "INR 8,000 Prize Pool",
            format: "Interactive Story Escape",
            overview: "Expanding on the original Breakout, version 2.0 incorporates lore-rich story puzzles, audio ciphers, and visual matrix riddles.",
            rules: [
                "Team sizes: 2-3 members.",
                "No external hint lookup permitted.",
                "Fastest escape time wins."
            ]
        }
    },
    {
        id: "campusudo",
        title: "Campusudo",
        date: "Oct 16, 2022",
        category: "gaming",
        badge: "Campus Treasure Hunt",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
        desc: "The first ever version of 'Campusudo' — an offline intrepid campus hunting game that engages your brains in mind-boggling assumptions and campus exploration.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "Goodies, Trophies & Cash",
            format: "Offline Campus Hunt at NIT Durgapur",
            overview: "Campusudo turns the entire NIT Durgapur campus into a giant Sudoku-meets-Treasure-Hunt arena. Solve spatial puzzles to discover location coordinates.",
            rules: [
                "Physical presence at NIT Durgapur required.",
                "Checkpoints located across academic and hostel blocks.",
                "Safety guidelines strictly enforced."
            ]
        }
    },
    {
        id: "tech-orbis-3",
        title: "TechOrbis 3.O",
        date: "Dec 16, 2022",
        category: "hackathon",
        badge: "Space Tech Quest",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop",
        desc: "'I am Buzz Lightyear lost in space in a bit of a pickle here!' Put on your thinking space suit and connect the celestial dots to find coordinates leading to the destination.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "INR 12,000 Prize Pool",
            format: "Space-Themed Cryptic Hunt",
            overview: "TechOrbis 3.O blends astronomy, orbital mechanics, web security, and algorithmic puzzles into an unforgettable cosmic adventure.",
            rules: [
                "Global online leaderboard.",
                "Interactive starmap navigation system.",
                "Hints dropped dynamically based on progress."
            ]
        }
    },
    {
        id: "graphic-design-workshop",
        title: "Graphic Design Workshop",
        date: "Jan 22, 2022 - Jan 23, 2022",
        category: "workshop",
        badge: "Design Skill Track",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop",
        desc: "Maths N Tech Club presents a comprehensive two-day workshop on Graphic Design where you explore UI/UX fundamentals, Figma typography, visual harmony, and brand identity.",
        details: {
            organizer: "MNTC Design Wing",
            prizes: "Certified Industry Design Accreditation",
            format: "Hands-on Masterclass",
            overview: "Learn vectors, color psychology, composition grid systems, and Figma auto-layout from senior design leads at MNTC.",
            rules: [
                "Laptop with browser access required.",
                "Submission of live poster design project at completion."
            ]
        }
    },
    {
        id: "session-with-striver",
        title: "A Session With Striver",
        date: "Jan 15, 2023",
        category: "workshop",
        badge: "Keynote Talk",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
        desc: "In the field of coding, most of us have set milestones guided by TakeUforward's Striver (Raj Vikramaditya). An exclusive live interaction, DSA roadmap discussion, and Q&A session!",
        details: {
            organizer: "Maths N Tech Club x TakeUforward",
            prizes: "Striver SDE Sheet Certificate + Swag Kits",
            format: "Exclusive Speaker Session & Fireside Chat",
            overview: "Raj Vikramaditya (Striver) shared invaluable insights on cracking FAANG/MAANG interviews, mastering Data Structures & Algorithms, and building resilient software careers.",
            rules: [
                "Open to all NIT Durgapur students.",
                "Live Q&A round with direct audience questions."
            ]
        }
    },
    {
        id: "stock-market-workshop",
        title: "Stock Market Workshop",
        date: "Jan 29, 2023",
        category: "workshop",
        badge: "FinTech Masterclass",
        image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=800&auto=format&fit=crop",
        desc: "Do you ever imagine yourself as a star investor ruling the stock exchange? Learn technical analysis, candlestick patterns, portfolio diversification, and options trading.",
        details: {
            organizer: "Maths N Tech Club",
            prizes: "Virtual Portfolio Challenge Rewards",
            format: "Finance & Trading Workshop",
            overview: "Demystifying market mechanics, financial ratio analysis, risk management, and quantitative algorithmic trading strategies.",
            rules: [
                "Interactive live trading simulator session.",
                "Virtual paper-trading competition."
            ]
        }
    },
    {
        id: "call-out-sherlock",
        title: "Call Out Sherlock",
        date: "March 10, 2023",
        category: "gaming",
        badge: "Detective Mystery",
        image: "https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?q=80&w=800&auto=format&fit=crop",
        desc: "Unleash the hidden detective inside of you! Aarohan flagship crime investigation event featuring crime scenes, forensic logic puzzles, witness interrogation, and deduction.",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "Cash Prizes + Detective Trophy",
            format: "Offline Interactive Mystery",
            overview: "A high-profile mystery unfolds at NIT Durgapur. Teams analyze crime scene evidence, decode cipher notes, and interrogate suspects to identify the mastermind.",
            rules: [
                "Teams of 3-4 detectives.",
                "Strict time limit for clue collection.",
                "Final verdict submission evaluated on logical consistency."
            ]
        }
    },
    {
        id: "house-of-cups",
        title: "House Of Cups",
        date: "March 10, 2023",
        category: "gaming",
        badge: "Strategy Game",
        image: "https://images.unsplash.com/photo-1511193311914-0346f16efe90?q=80&w=800&auto=format&fit=crop",
        desc: "Team Aavishkar presents an astonishing game of thrill and delight! Form your houses, build intricate structures under pressure, and protect them from demolition.",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "Cash Rewards + Aarohan Shield",
            format: "Physical Architecture & Strategy Battle",
            overview: "Combining structural balance physics with tactical bidding war mechanics. Build your House of Cups while sabotaging rival structures using strategic math modifiers.",
            rules: [
                "Teams of 3 members.",
                "Materials provided on spot.",
                "Stability test under physical and logical challenges."
            ]
        }
    },
    {
        id: "matrix",
        title: "Matrix",
        date: "March 10, 2023",
        category: "math",
        badge: "Old School Logic",
        image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800&auto=format&fit=crop",
        desc: "Relive those adrenaline-packed days of board games with a twist of numbers and logic! MATRIX is the perfect amalgamation of traditional board games and old-school mathematics.",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "INR 10,000 Prize Pool",
            format: "Giant Board Game Arena",
            overview: "A giant life-sized board game where movement, power-ups, and land claims are governed by solving matrix equations, modular arithmetic, and probability challenges.",
            rules: [
                "Giant grid board navigation.",
                "Dice rolls modified by mathematical equation speeds.",
                "Strategy cards awarded for perfect logic proofs."
            ]
        }
    },
    {
        id: "darwinia",
        title: "Darwinia",
        date: "March 11, 2023",
        category: "math",
        badge: "Algo Sports",
        image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop",
        desc: "Ever thought of playing algorithmic soccer online? Team Aavishkar presents DARWINIA — a football match for all soccer enthusiasts with numerous mathematical twists and turns.",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "Aarohan Sports Trophy + Cash",
            format: "Algorithmic Football Strategy",
            overview: "Passes, shots, and defense maneuvers are calculated using vector trajectories and probability matrices. Outsmart your opponents using superior tactical math.",
            rules: [
                "2 vs 2 tactical setup.",
                "Calculated trajectory target zones.",
                "Penalty shootout logic sudden-death."
            ]
        }
    },
    {
        id: "digital-marketing-workshop",
        title: "Digital Marketing Workshop",
        date: "March 11, 2023 - March 12, 2023",
        category: "workshop",
        badge: "Growth & Brand",
        image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=800&auto=format&fit=crop",
        desc: "You can make a great product, but without proper marketing, it is destined for failure. Learn SEO, social media analytics, ad campaign targeting, and growth hacking.",
        details: {
            organizer: "MNTC Marketing Wing",
            prizes: "Marketing Campaign Certification",
            format: "2-Day Intensive Bootcamp",
            overview: "Covers Google Analytics, SEO optimization, viral content strategy, PPC ad bidding, and conversion funnel math.",
            rules: [
                "Live ad budget simulator challenge.",
                "Case study presentation on brand revival."
            ]
        }
    },
    {
        id: "kryptic",
        title: "Kryptic",
        date: "March 11, 2023",
        category: "gaming",
        badge: "Cryptology Quest",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
        desc: "Is an adrenaline rush what you crave whilst cracking bizarre codes? Dive deep into an enigmatic world of Cryptology and sail through a trail of ciphers to reach the pinnacle!",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "INR 12,000 Prize Pool",
            format: "Cryptography Competition",
            overview: "Decipher Caesar ciphers, RSA public key riddles, steganographic images, and blockchain hash trails in this hardcore cryptology showdown.",
            rules: [
                "Progressive difficulty levels.",
                "Automated flag verification portal.",
                "No brute-forcing server infrastructure."
            ]
        }
    },
    {
        id: "tech-charades",
        title: "Tech Charades",
        date: "March 11, 2023",
        category: "gaming",
        badge: "Fun & Speed",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
        desc: "Put all your lockdown skribbl and guessing skills to the test! MNTC presents Tech Charades — acting out and drawing technology terms, algorithms, and tech memes under high speed.",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "Fun Swag Kits & Cash",
            format: "Speed Acting & Drawing Tech Game",
            overview: "Teams act out technical terms (like 'Recursive Backtracking' or 'Quantum Entanglement') without speaking while their team guesses within 60 seconds.",
            rules: [
                "Teams of 2-3 members.",
                "60-second timer per word.",
                "No verbal sounds or spelling gestures."
            ]
        }
    },
    {
        id: "terrorist-takedown",
        title: "Terrorist Takedown",
        date: "March 11, 2023",
        category: "gaming",
        badge: "Mega Treasure Hunt",
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
        desc: "Do you pose a keen desire to explore the unknown? MNTC's annual prolific treasure hunt! Unravel a series of dark mysteries across Essos, Westeros, and cyber frontiers.",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "INR 15,000 Prize Pool",
            format: "Cyberspace Treasure Hunt",
            overview: "An immersive narrative-driven hunt. Inspect browser developer tools, decode hidden metadata in audio files, and track down rogue syndicate coordinates.",
            rules: [
                "Continuous online portal access.",
                "Dynamic hint unlocks over time.",
                "First to capture the final flag wins."
            ]
        }
    },
    {
        id: "clash-of-titans",
        title: "Clash Of Titans",
        date: "March 12, 2023",
        category: "hackathon",
        badge: "Tech Game Show",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop",
        desc: "Remember those family game shows with hilarious, heartwarming games? Clash of Titans combines buzzers, rapid technical trivia, and team physical challenges into one epic finale!",
        details: {
            organizer: "MNTC (Team Aavishkar - Aarohan '23)",
            prizes: "Aarohan Grand Championship Trophy",
            format: "Live On-Stage Game Show",
            overview: "The grand closing spectacle of Aarohan! Teams battle head-to-head in rapid buzzer rounds, coding on a giant projector screen, and wild physical obstacle tasks.",
            rules: [
                "Knockout tournament bracket.",
                "Buzzer speed penalty for false starts.",
                "Audience poll wildcard option."
            ]
        }
    },
    {
        id: "striver-session-2023",
        title: "A Session With Striver",
        date: "Jan 15, 2023",
        category: "workshop",
        badge: "DSA & Career",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop",
        desc: "Exclusive guidance session with Raj Vikramaditya (Striver), founder of TakeUforward. Insights on placement preparation, software engineering mindsets, and interview strategies.",
        details: {
            organizer: "Maths N Tech Club x TakeUforward",
            prizes: "TakeUforward Swag & SDE Certificates",
            format: "Interactive Tech Talk",
            overview: "Striver shared step-by-step roadmaps for mastering Graph algorithms, Dynamic Programming, System Design, and overcoming interview anxiety.",
            rules: [
                "Open registration for all college batches.",
                "Live Q&A interaction."
            ]
        }
    }
];
