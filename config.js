const siteConfig = {
    //
    // === LOGIN CREDENTIALS SECTION ===
    //

    // ... rest of the file ...
    // ... inside siteConfig ...

    //
    // === PAGE IMAGES & LOGOS ===
    //
    pageImages: {
        logoBlack: "images/roblox-logo-black.svg",
        loginBackground: "images/login-bg.png",
        finalPageImage: "cat1.jpg" // <-- ADD THIS LINE
    },

// ... rest of the file is unchanged ...
    //
    // === GENERAL & USER SETTINGS ===
    //
    userProfile: {
        username: "Kienzyy",
        avatarImage: "Pap1.jpg",
        robux: 1337
    },

    //
    // === PAGE IMAGES & LOGOS ===
    //
    pageImages: {
        logoBlack: "Logo1.jpg", // <--- ADD THIS for the light theme
        loginBackground: "images/login-bg.png"
    },

    //
    // === GAME DATA ===
    //
    // In config.js

    // ... (keep the top of the file the same)

    gameData: [
        // This is your main, clickable game. (NO CHANGES HERE)
        {
            isClickable: true,
            title: "Random Questions For You",
            description: "Random questions about our relationship, istg if you get anything wrong, it's just proof that you dont love me anymore.",
            thumbnailImage: "dino.jpg",
            heroImage: "background1.jpg",
            playerCount: "2(us)",
            iconImage: "dino2.jpg",
            creator: "Ravael Ganteng",
            activePlayers: "2(us)",
            favorites: "2(us)",
            visits: "2(us)",
            createdDate: "20/05/2025",
            genre: "Mystery"
        },
        // --- Existing Decorative Games (NO CHANGES HERE) ---
        {
            isClickable: false,
            title: "[🔄] Grow a Garden 🌶️",
            thumbnailImage: "pic2.png", // You will need to create this image
            playerCount: "2.9M"
        },
        {
            isClickable: false,
            title: "[WIPE] Fallen Survival🏹",
            thumbnailImage: "pic3.png", // You will need to create this image
            playerCount: "1.6K"
        },
        {
            isClickable: false,
            title: "CLIFF",
            thumbnailImage: "pic4.png", // You will need to create this image
            playerCount: "5.2K"
        },
        {
            isClickable: false,
            title: "Be Fish",
            thumbnailImage: "pic8.png",
            playerCount: "7.4K"
        },

        // --- NEW DECORATIVE GAMES TO ADD ---
        {
            isClickable: false,
            title: "Drive It!",
            thumbnailImage: "pic7.png", // You will need to create this image
            playerCount: "2.6K"
        },
        {
            isClickable: false,
            title: "99 Nights in the Forest 🔦 [ ❄️SNOW BIOME]",
            thumbnailImage: "pic5.png", // You will need to create this image
            playerCount: "1.52M"
        },
        {
            isClickable: false,
            title: "[MISSIONS]🚩Expedition Antarctica",
            thumbnailImage: "pic1.png", // You will need to create this image
            playerCount: "5.4K"
        },
        {
            isClickable: false,
            title: "Theme Park Tycoon 2",
            thumbnailImage: "pic.png", // You will need to create this image
            playerCount: "11.2K"
        },
        {
            isClickable: false,
            title: "Indo Voice",
            thumbnailImage: "pic6.png", // You will need to create this image
            playerCount: "1.52M"
        }
    ],

    // ... (rest of the file remains the same)
    //
    // === FRIENDS LIST ===
    //
    friendsActivity: [
        {
            name: "PlayerOne",
            avatarImage: "images/friend-avatar-1.png",
            status: "Playing 'Tower of Fun'"
        },
        {
            name: "CreativeCat",
            avatarImage: "images/friend-avatar-2.png",
            status: "Online"
        }
    ],

// ... (rest of the file is unchanged)

    //
    // === QUIZ GAME QUESTIONS ===
    // The 'answer' MUST exactly match one of the 'options'.
    //
    quizGame: {
        questions: [
            {
                question: "di tanggal berapa kita beneran mulai pacaran",
                options: ["20/05/2025", "05/20/2025", "20/05/2005", "20/05/2024"],
                answer: "20/05/2025"
            },
            {
                question: "Berapa hari kita mengenal satu sama lain?",
                options: ["118 Hari", "117 Hari", "119 Hari", "120 Hari"],
                answer: "118 Hari"
            },
            {
                question: "Berapa lama kita udah pacaran?",
                options: ["76 Hari", "77 Hari", "87 Hari", "86 Hari"],
                answer: "77 Hari"
            },
            {
                question: "Kamu sayang aku gak?",
                options: ["Sayang Banget", "Sayang", "Biasa Aja", "Gak Sayang"],
                answer: "Sayang Banget"
            },
            {
                question: "Apa yang paling ku suka?",
                options: ["Ayam", "Sushi", "Ramen", "Kamu"],
                answer: "Kamu"
            },
            {
                question: "Apa hewan kesukaan ai",
                options: ["Kucing", "Anjing", "Ayam", "Tralalero Tralala"],
                answer: "Kucing"
            },
                        {
                question: "Warna kesukaan ai",
                options: ["Coklat", "Pink", "Putih", "Hitam"],
                answer: "Hitam"
            },
                        {
                question: "Hobby kesukaan",
                options: ["Tidur", "Kayang", "Main game", "Berenang"],
                answer: "Main game"
            },
                        {
                question: "Am i a good boy",
                options: ["YESSSSSSSSS", "iya", "gak", "jijik"],
                answer: "YESSSSSSSSS"
            },
                                    {
                question: "Would you stay with me forever?",
                options: ["Mauuu", "MAU BANGETT", "gak", "Gatau"],
                answer: "MAU BANGETT"
            },
        ]
    }
    
};