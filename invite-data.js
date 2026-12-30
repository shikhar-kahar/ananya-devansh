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
    songLabel: { en: "Raag Yaman · Instrumental", hi: "राग यमन · वाद्य संगीत" },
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

  // Family Lineage (Unrolled Royal Scroll)
  lineage: {
    heading: { en: "With the Blessings of Our Elders", hi: "बड़ों के आशीर्वाद सहित" },
    sub: {
      en: "Requesting the honour of your gracious presence at the wedding celebrations of",
      hi: "आपके स्नेहपूर्ण सान्निध्य एवं शुभाशीष की कामना के साथ",
    },
    groom: {
      honorific: { en: "Chi.", hi: "चि." },
      name: { en: "Devansh Singhania", hi: "देवांश सिंघानिया" },
      parents: {
        en: "Son of Mrs. Meenakshi & Mr. Rajesh Singhania",
        hi: "सुपुत्र श्रीमती मीनाक्षी एवं श्री राजेश सिंघानिया",
      },
      grandparents: {
        en: "Grandson of Late Smt. Savitri Devi & Shri Harishankar Singhania",
        hi: "पौत्र स्व. श्रीमती सावित्री देवी एवं श्री हरिशंकर सिंघानिया",
      },
      city: { en: "Jaipur, Rajasthan", hi: "जयपुर, राजस्थान" },
    },
    bride: {
      honorific: { en: "Kum.", hi: "कु." },
      name: { en: "Ananya Malhotra", hi: "अनन्या मल्होत्रा" },
      parents: {
        en: "Daughter of Mrs. Sunita & Mr. Arvind Malhotra",
        hi: "सुपुत्री श्रीमती सुनीता एवं श्री अरविंद मल्होत्रा",
      },
      grandparents: {
        en: "Granddaughter of Smt. Kamala Devi & Late Shri Mohanlal Malhotra",
        hi: "पौत्री श्रीमती कमला देवी एवं स्व. श्री मोहनलाल मल्होत्रा",
      },
      city: { en: "Udaipur, Rajasthan", hi: "उदयपुर, राजस्थान" },
    },
  },

  // Our Story Gallery (using cohesive warm-film generated portraits)
  story: {
    heading: { en: "Our Story", hi: "हमारी कहानी" },
    blurb: {
      en: "From a rainy evening conversation over filter coffee in Jaipur to sunlit mornings by Lake Pichola — every little moment gently led us home to each other.",
      hi: "जयपुर की एक बरसाती शाम की चाय से लेकर पिछोला झील की सुनहरी सुबहों तक — हर छोटा लम्हा हमें धीरे-धीरे एक-दूसरे के करीब ले आया।",
    },
    photos: [
      {
        src: "assets/story-1.jpg",
        tag: { en: "#firstwalk", hi: "#पहलीमुलाकात" },
        caption: {
          en: "Every little moment led us here",
          hi: "हर छोटा लम्हा हमें करीब ले आया",
        },
      },
      {
        src: "assets/story-2.jpg",
        tag: { en: "#together", hi: "#साथसदा" },
        caption: {
          en: "Laughter, warmth & endless talks",
          hi: "हँसी, अपनापन और अनगिनत बातें",
        },
      },
      {
        src: "assets/story-3.jpg",
        tag: { en: "#whenweknew", hi: "#जबदिलनेकहा" },
        caption: {
          en: "Two hearts, one journey",
          hi: "दो दिल, एक खूबसूरत सफ़र",
        },
      },
      {
        src: "assets/story-4.jpg",
        tag: { en: "#foreverbegins", hi: "#हमेशाकेलिए" },
        caption: {
          en: "Counting down to forever",
          hi: "शुभ विवाह की ओर एक नया अध्याय",
        },
      },
    ],
    milestones: [
      {
        year: "2023",
        title: { en: "First Hello", hi: "पहली मुलाकात" },
        text: {
          en: "A rainy evening conversation over coffee in Jaipur",
          hi: "जयपुर की बरसाती शाम और पहली लंबी बातचीत",
        },
      },
      {
        year: "2024",
        title: { en: "First Trip Together", hi: "पहला सफ़र" },
        text: {
          en: "Sunsets by Lake Pichola & endless laughter",
          hi: "पिछोला झील के सूर्यास्त और ढेर सारी हँसी",
        },
      },
      {
        year: "2025",
        title: { en: "The Roka", hi: "शुभ रोका" },
        text: {
          en: "Two families united with blessings & sweets",
          hi: "बड़ों के आशीर्वाद से दो परिवार एक हुए",
        },
      },
      {
        year: "2027",
        title: { en: "Shubh Vivaah", hi: "शुभ विवाह" },
        text: {
          en: "Forever begins in Udaipur · 14 February",
          hi: "उदयपुर में सात फेरों का पावन बंधन · 14 फरवरी",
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

  // Travel & Stay Hospitality
  hospitality: {
    heading: { en: "Travel & Stay", hi: "यात्रा एवं आवास" },
    travel: {
      title: { en: "Getting There", hi: "कैसे पहुँचें" },
      text: {
        en: "Maharana Pratap Airport (UDR) is 35 minutes from Lake Pichola. Udaipur City Railway Station is 15 minutes away. Chauffeur pickups will be arranged on request.",
        hi: "महाराणा प्रताप एयरपोर्ट (UDR) से पिछोला झील 35 मिनट और उदयपुर सिटी रेलवे स्टेशन से 15 मिनट की दूरी पर है। अनुरोध पर गाड़ी की व्यवस्था रहेगी।",
      },
    },
    stay: {
      title: { en: "Where to Stay", hi: "ठहरने की व्यवस्था" },
      text: {
        en: "A family room block has been reserved at Chunda Palace and Fateh Prakash Palace for 13–15 February. Kindly confirm your arrival dates via RSVP.",
        hi: "13 से 15 फरवरी के लिए चुण्डा पैलेस एवं फतेह प्रकाश पैलेस में कमरों की व्यवस्था की गई है। कृपया RSVP द्वारा अपने आगमन की तिथि सूचित करें।",
      },
    },
  },

  // Gifts / Blessing Envelope (Interactive Wax-Seal Envelope with heartfelt message)
  gifts: {
    heading: { en: "Gifts", hi: "स्नेह एवं आशीर्वाद" },
    subheading: {
      en: "Your presence is the greatest gift",
      hi: "आपकी उपस्थिति ही सबसे अनमोल उपहार है",
    },
    message: {
      en: "Tap the wax seal below to open a little note from us.",
      hi: "हमारा एक छोटा-सा संदेश पढ़ने के लिए नीचे लगी मुहर पर टैप करें।",
    },
    tapPrompt: { en: "Tap the seal", hi: "मुहर पर टैप करें" },
    cardTitle: { en: "With Love & Gratitude", hi: "सप्रेम एवं आभार" },
    cardMessage: {
      en: "Your blessings and presence are the greatest gift we could ever ask for.",
      hi: "आपका आशीर्वाद और स्नेहपूर्ण उपस्थिति ही हमारे लिए सबसे अनमोल उपहार है।",
    },
    cardSign: { en: "— Ananya & Devansh", hi: "— अनन्या एवं देवांश" },
  },

  // Compliments & Personal Note
  compliments: {
    heading: { en: "With Best Compliments From", hi: "दर्शनाभिलाषी" },
    groups: [
      { en: "Malhotra & Singhania Parivar", hi: "मल्होत्रा एवं सिंघानिया परिवार" },
      { en: "Chacha-Chachi, Tau-Tai, Bua-Fufaji & Mama-Mami", hi: "चाचा-चाची, ताऊ-ताई, बुआ-फूफाजी एवं मामा-मामी" },
      { en: "Awaiting with smiles: Kabir, Rohan, Tara & Aarav", hi: "बाल स्वागतकर्ता: कबीर, रोहन, तारा एवं आरव" },
    ],
    noteHeading: { en: "A Note From Us", hi: "हमारी ओर से" },
    note: {
      en: "Your presence and blessings mean the world to us. No gifts are expected — just bring your warmth, your laughter, and your dancing shoes to Udaipur!",
      hi: "आपकी उपस्थिति और आशीर्वाद ही हमारे लिए सबसे अनमोल उपहार है। बस अपने स्नेह, मुस्कान और उत्साह के साथ उदयपुर पधारें!",
    },
  },

  // UI Dictionary (English & Hindi)
  ui: {
    revealHeading: { en: "Save the Date", hi: "शुभ तिथि" },
    revealButton: { en: "Reveal the Date", hi: "शुभ तिथि देखें" },
    revealedNote: {
      en: "Mark your calendars for our wedding day",
      hi: "हमारे शुभ विवाह का पावन दिन",
    },
    scrollHint: { en: "Scroll to explore", hi: "नीचे स्क्रॉल करें" },
    ceremoniesHeading: { en: "The Celebrations", hi: "वैवाहिक कार्यक्रम" },
    ceremoniesSub: {
      en: "Five joyful gatherings under the Udaipur sky",
      hi: "उदयपुर के पावन आँगन में पाँच मांगलिक उत्सव",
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
      en: "Crafted with love for our personal celebration · Demo Edition",
      hi: "प्रेम एवं परंपरा के साथ निर्मित · डेमो संस्करण",
    },
  },
};
