/**
 * ============================================================
 *  WEDDING INVITATION CONFIGURATION (Edit everything here!)
 *  Change names, dates, venues, Google Maps links, WhatsApp
 *  number, and Hindi translations in one place.
 * ============================================================
 */

window.INVITE_DATA = {
  // Primary WhatsApp number for RSVP (country code + number, no '+' or spaces)
  whatsappNumber: "919876543210",

  // Wedding main date for countdown & "Reveal the Date" plaques
  weddingDateISO: "2027-02-14T19:00:00+05:30",
  revealDate: {
    day: "14",
    month: { en: "FEB", hi: "फरवरी" },
    year: "2027",
  },

  // Couple & Display Details
  couple: {
    brideFirst: { en: "Ananya", hi: "अनन्या" },
    groomFirst: { en: "Devansh", hi: "देवांश" },
    monogram: { en: "A & D", hi: "अ एवं दे" },
    city: { en: "Udaipur, Rajasthan", hi: "उदयपुर, राजस्थान" },
    dateRange: { en: "13 – 15 February 2027", hi: "13 – 15 फरवरी 2027" },
    hashtag: "#AnanyaKiDev",
    songLabel: { en: "Kamal · Ravi Chand (Instrumental)", hi: "कमल · रवि चाँद (वाद्य संगीत)" },
  },

  // Auspicious Opening
  opening: {
    invocation: "॥ श्री गणेशाय नमः ॥",
    shloka: {
      en: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
      hi: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    },
    tagline: {
      en: "Together with our families, we warmly invite you to celebrate the union of",
      hi: "सपरिवार सादर आमंत्रण — आइए हमारे शुभ विवाह के इस पावन उत्सव में सम्मिलित हों",
    },
    tapLabel: { en: "Tap to Open", hi: "आमंत्रण खोलें" },
  },

  // Family Lineage (Minimal editorial print-card style)
  lineage: {
    heading: { en: "With Elders' Blessings", hi: "बड़ों के आशीर्वाद सहित" },
    sub: {
      en: "",
      hi: "",
    },
    groom: {
      honorific: { en: "Chi.", hi: "चि." },
      name: { en: "Devansh Singhania", hi: "देवांश सिंघानिया" },
      parents: {
        en: "S/o Meenakshi & Rajesh Singhania",
        hi: "सुपुत्र मीनाक्षी एवं राजेश सिंघानिया",
      },
      grandparents: {
        en: "Grandson of Late Savitri Devi & Harishankar Singhania",
        hi: "पौत्र स्व. सावित्री देवी एवं हरिशंकर सिंघानिया",
      },
      city: { en: "Jaipur", hi: "जयपुर" },
    },
    bride: {
      honorific: { en: "Kum.", hi: "कु." },
      name: { en: "Ananya Malhotra", hi: "अनन्या मल्होत्रा" },
      parents: {
        en: "D/o Sunita & Arvind Malhotra",
        hi: "सुपुत्री सुनीता एवं अरविंद मल्होत्रा",
      },
      grandparents: {
        en: "Granddaughter of Kamala Devi & Late Mohanlal Malhotra",
        hi: "पौत्री कमला देवी एवं स्व. मोहनलाल मल्होत्रा",
      },
      city: { en: "Udaipur", hi: "उदयपुर" },
    },
  },

  // Our Story Gallery (Minimal copy)
  story: {
    heading: { en: "Our Story", hi: "हमारी कहानी" },
    blurb: {
      en: "Jaipur coffee to Udaipur sunsets.",
      hi: "जयपुर की शाम से उदयपुर के संग।",
    },
    photos: [
      {
        src: "assets/story-1.jpg",
        tag: { en: "#firstwalk", hi: "#पहलीमुलाकात" },
        caption: {
          en: "Where it began",
          hi: "जहाँ से शुरू हुआ",
        },
      },
      {
        src: "assets/story-2.jpg",
        tag: { en: "#together", hi: "#साथसदा" },
        caption: {
          en: "Endless laughter",
          hi: "ढेर सारी हँसी",
        },
      },
      {
        src: "assets/story-3.jpg",
        tag: { en: "#whenweknew", hi: "#जबदिलनेकहा" },
        caption: {
          en: "Two hearts, one path",
          hi: "दो दिल, एक सफ़र",
        },
      },
      {
        src: "assets/story-4.jpg",
        tag: { en: "#foreverbegins", hi: "#हमेशाकेलिए" },
        caption: {
          en: "Forever starts",
          hi: "नया अध्याय",
        },
      },
    ],
    milestones: [
      {
        year: "2023",
        title: { en: "First Hello", hi: "पहली मुलाकात" },
        text: {
          en: "Coffee in Jaipur",
          hi: "जयपुर की पहली शाम",
        },
      },
      {
        year: "2024",
        title: { en: "First Trip", hi: "पहला सफ़र" },
        text: {
          en: "Lake Pichola sunsets",
          hi: "पिछोला के सूर्यास्त",
        },
      },
      {
        year: "2025",
        title: { en: "The Roka", hi: "शुभ रोका" },
        text: {
          en: "Two families united",
          hi: "दो परिवार एक हुए",
        },
      },
      {
        year: "2027",
        title: { en: "Shubh Vivaah", hi: "शुभ विवाह" },
        text: {
          en: "Udaipur · 14 Feb",
          hi: "उदयपुर · 14 फरवरी",
        },
      },
    ],
  },

  // Aashirvaad / Wishes Wall (stored locally in guest's browser; sample blessings included)
  wishes: {
    heading: { en: "Aashirvaad Wall", hi: "आशीर्वाद दीवार" },
    subheading: {
      en: "Leave a blessing or warm wish for the couple",
      hi: "वर-वधू के लिए अपना स्नेह और शुभाशीष लिखें",
    },
    namePlaceholder: { en: "Your Name", hi: "आपका नाम" },
    msgPlaceholder: {
      en: "Write a short blessing...",
      hi: "छोटा-सा आशीर्वाद या शुभकामना लिखें...",
    },
    submitBtn: { en: "Post Blessing", hi: "आशीर्वाद जोड़ें" },
    samples: [
      {
        name: { en: "Nana & Nani", hi: "नाना-नानी" },
        msg: {
          en: "May Lord Ganesha bless your new home with endless joy and peace.",
          hi: "भगवान गणेश आपके नए जीवन को सुख, शांति और समृद्धि से भर दें।",
        },
      },
      {
        name: { en: "Rohan & Priya", hi: "रोहन एवं प्रिया" },
        msg: {
          en: "Cannot wait to celebrate with you both in Udaipur! Wishing you a lifetime of laughter.",
          hi: "उदयपुर में जश्न का बेसब्री से इंतज़ार है! सदा मुस्कुराते रहो।",
        },
      },
    ],
  },

  // Ceremonies & Functions (Displayed in Mughal Jharokha Arch Cards)
  events: [
    {
      id: "haldi",
      title: { en: "Phoolon ki Haldi", hi: "फूलों की हल्दी" },
      date: { en: "Saturday, 13 Feb 2027", hi: "शनिवार, 13 फरवरी 2027" },
      time: { en: "10:30 AM onwards", hi: "प्रातः 10:30 बजे से" },
      venue: { en: "Taj Lake Palace, Udaipur", hi: "ताज लेक पैलेस, उदयपुर" },
      address: "Pichola, Udaipur, Rajasthan",
      mapUrl: "https://maps.google.com/?q=Taj+Lake+Palace+Udaipur",
      startISO: "20270213T103000",
      endISO: "20270213T133000",
      dressCode: {
        label: { en: "Marigold Yellow & Ivory", hi: "पीला और आइवरी" },
        swatches: ["#E9B949", "#F7E7B4", "#FAF4E8"],
      },
      icon: "haldi",
    },
    {
      id: "mehendi",
      title: { en: "Mehfil-e-Mehendi", hi: "महफ़िल-ए-मेहंदी" },
      date: { en: "Saturday, 13 Feb 2027", hi: "शनिवार, 13 फरवरी 2027" },
      time: { en: "4:00 PM onwards", hi: "सायं 4:00 बजे से" },
      venue: { en: "Taj Lake Palace, Udaipur", hi: "ताज लेक पैलेस, उदयपुर" },
      address: "Pichola, Udaipur, Rajasthan",
      mapUrl: "https://maps.google.com/?q=Taj+Lake+Palace+Udaipur",
      startISO: "20270213T160000",
      endISO: "20270213T193000",
      dressCode: {
        label: { en: "Sage, Emerald & Floral", hi: "हरा और फ्लोरल" },
        swatches: ["#4F6F52", "#8FA889", "#D98E73"],
      },
      icon: "mehendi",
    },
    {
      id: "sangeet",
      title: { en: "Royal Sangeet", hi: "शाही संगीत संध्या" },
      date: { en: "Saturday, 13 Feb 2027", hi: "शनिवार, 13 फरवरी 2027" },
      time: { en: "7:30 PM onwards", hi: "रात्रि 7:30 बजे से" },
      venue: { en: "Taj Lake Palace, Udaipur", hi: "ताज लेक पैलेस, उदयपुर" },
      address: "Pichola, Udaipur, Rajasthan",
      mapUrl: "https://maps.google.com/?q=Taj+Lake+Palace+Udaipur",
      startISO: "20270213T193000",
      endISO: "20270213T233000",
      dressCode: {
        label: { en: "Jewel Tones & Antique Gold", hi: "गहरे शाही रंग और गोल्ड" },
        swatches: ["#521022", "#1E3A4C", "#C9A96E"],
      },
      icon: "sangeet",
    },
    {
      id: "vivaah",
      title: { en: "Shubh Vivaah", hi: "शुभ विवाह एवं फेरे" },
      date: { en: "Sunday, 14 Feb 2027", hi: "रविवार, 14 फरवरी 2027" },
      time: { en: "Baraat 4:30 PM · Pheras 7:00 PM", hi: "बारात 4:30 बजे · फेरे 7:00 बजे" },
      venue: { en: "Taj Lake Palace, Udaipur", hi: "ताज लेक पैलेस, उदयपुर" },
      address: "Pichola, Udaipur, Rajasthan",
      mapUrl: "https://maps.google.com/?q=Taj+Lake+Palace+Udaipur",
      startISO: "20270214T163000",
      endISO: "20270214T223000",
      dressCode: {
        label: { en: "Traditional Heritage Attire", hi: "पारंपरिक भारतीय परिधान" },
        swatches: ["#8B1E32", "#C9A96E", "#F5E9D6"],
      },
      icon: "vivaah",
    },
    {
      id: "reception",
      title: { en: "Swagat Samaroh", hi: "स्वागत समारोह" },
      date: { en: "Monday, 15 Feb 2027", hi: "सोमवार, 15 फरवरी 2027" },
      time: { en: "7:30 PM onwards", hi: "रात्रि 7:30 बजे से" },
      venue: { en: "Taj Lake Palace, Udaipur", hi: "ताज लेक पैलेस, उदयपुर" },
      address: "Pichola, Udaipur, Rajasthan",
      mapUrl: "https://maps.google.com/?q=Taj+Lake+Palace+Udaipur",
      startISO: "20270215T193000",
      endISO: "20270215T230000",
      dressCode: {
        label: { en: "Evening Formal / Classic Silk", hi: "क्लासिक सिल्क / फॉर्मल" },
        swatches: ["#2B1A16", "#B08D4F", "#EAE0D0"],
      },
      icon: "reception",
    },
  ],

  // Travel & Stay Hospitality (Minimal)
  hospitality: {
    heading: { en: "Travel & Stay", hi: "यात्रा एवं आवास" },
    travel: {
      title: { en: "Getting There", hi: "कैसे पहुँचें" },
      text: {
        en: "Airport 35 min · Station 15 min. Pickups on request.",
        hi: "एयरपोर्ट 35 मि. · स्टेशन 15 मि.।",
      },
    },
    stay: {
      title: { en: "Where to Stay", hi: "आवास" },
      text: {
        en: "Chunda & Fateh Prakash Palace · 13–15 Feb.",
        hi: "चुण्डा एवं फतेह प्रकाश पैलेस · 13–15 फरवरी।",
      },
    },
  },

  // Gifts / Blessing Envelope (Interactive Wax-Seal Envelope with short note)
  gifts: {
    heading: { en: "Gifts", hi: "स्नेह" },
    subheading: {
      en: "Your presence is our gift",
      hi: "आपकी उपस्थिति ही उपहार है",
    },
    message: {
      en: "",
      hi: "",
    },
    tapPrompt: { en: "Tap the seal", hi: "टैप करें" },
    cardTitle: { en: "With Love", hi: "सप्रेम" },
    cardMessage: {
      en: "Your blessings are the greatest gift.",
      hi: "आपका आशीर्वाद ही सबसे अनमोल उपहार है।",
    },
    cardSign: { en: "— Ananya & Devansh", hi: "— अनन्या एवं देवांश" },
  },

  // Compliments & Personal Note (Minimal)
  compliments: {
    heading: { en: "Best Compliments", hi: "दर्शनाभिलाषी" },
    groups: [
      { en: "Malhotra & Singhania Parivar", hi: "मल्होत्रा एवं सिंघानिया परिवार" },
      { en: "Kabir, Rohan, Tara & Aarav", hi: "कबीर, रोहन, तारा एवं आरव" },
    ],
    noteHeading: { en: "A Note", hi: "संदेश" },
    note: {
      en: "Just bring your warmth, smiles & blessings.",
      hi: "बस अपना स्नेह, मुस्कान और आशीर्वाद साथ लाएँ।",
    },
  },

  // UI Dictionary (English & Hindi)
  ui: {
    revealHeading: { en: "Save the Date", hi: "शुभ तिथि" },
    revealButton: { en: "Reveal", hi: "तिथि देखें" },
    revealedNote: {
      en: "14 February 2027 · Udaipur",
      hi: "14 फरवरी 2027 · उदयपुर",
    },
    scrollHint: { en: "Scroll", hi: "स्क्रॉल करें" },
    ceremoniesHeading: { en: "Celebrations", hi: "कार्यक्रम" },
    ceremoniesSub: {
      en: "13 – 15 February 2027",
      hi: "13 – 15 फरवरी 2027",
    },
    viewMap: { en: "View Map", hi: "मानचित्र देखें" },
    addCal: { en: "Calendar", hi: "कैलेंडर" },
    addAllCal: { en: "Add All Dates (.ics)", hi: "सभी तिथियाँ जोड़ें" },
    rsvpBtn: { en: "RSVP Now", hi: "RSVP करें" },
    locationsBtn: { en: "Venue", hi: "विवाह स्थल" },
    calendarBtn: { en: "Save Dates", hi: "तिथियाँ सहेजें" },
    days: { en: "Days", hi: "दिन" },
    hours: { en: "Hours", hi: "घंटे" },
    mins: { en: "Mins", hi: "मिनट" },
    secs: { en: "Secs", hi: "सेकंड" },
    dressCode: { en: "Attire", hi: "परिधान" },
    close: { en: "Close", hi: "बंद करें" },
    replayGate: { en: "Door", hi: "द्वार" },
    rsvpTitle: { en: "Kindly Respond", hi: "कृपया अपनी उपस्थिति सूचित करें" },
    rsvpSub: {
      en: "We would be honoured to host you in Udaipur",
      hi: "उदयपुर में आपका स्वागत करना हमारे लिए सौभाग्य की बात होगी",
    },
    footerCredit: {
      en: "With warm regards, The Malhotra Family",
      hi: "स्नेह एवं ससम्मान, मल्होत्रा परिवार",
    },
  },
};
