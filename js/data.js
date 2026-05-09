/* ============================================================
   LUXE SALON - data.js
   All dynamic site data. Edit this file to update the website.
   ============================================================ */

window.SALON_DATA = {

  /* ── SITE CONFIG ── */
  site: {
    name: "Dummy",
    tagline: "Premium Salon & Spa",
    established: "Est. 2014",
    promoText: "✦ Free Consultation with Every Booking · Use Code LUXE10 for 10% Off ✦",
    logo: "Dummy.",
    description: "Premium salon & spa in the heart of the city. Crafting beauty, one client at a time since 2014.",
    address: "MG Road, Belagavi, KA",
    phone: "+91 98765 43210",
    email: "hello@luxesalon.in",
    hours: {
      weekdays: "Mon – Sat: 9:00 AM – 8:00 PM",
      sunday: "Sun: 10:00 AM – 6:00 PM"
    },
    whatsapp: "91-9876543210",
    social: {
      facebook: "#",
      instagram: "#",
      youtube: "#"
    }
  },

  /* ── HERO STATS ── */
  heroStats: [
    { num: "8K+",  label: "Happy Clients" },
    { num: "12",   label: "Expert Stylists" },
    { num: "10+",  label: "Years of Excellence" }
  ],

  /* ── ABOUT ── */
  about: {
    badgeNum: "10+",
    badgeText: "Years\nExpert",
    heading: "We Understand Your Style",
    paragraphs: [
      "At Luxe, we believe beauty is not just about appearance — it's about how you feel. Our team of 12 master stylists and therapists are dedicated to crafting personalised experiences that leave you radiant, refreshed, and renewed.",
      "Located in the heart of Belagavi, our salon blends contemporary design with a serene atmosphere, making every visit feel like a retreat."
    ],
    stats: [
      { num: "8,000+", label: "Happy Clients" },
      { num: "12",     label: "Expert Stylists" },
      { num: "4.9★",   label: "Avg Rating" },
      { num: "100%",   label: "Organic Products" }
    ]
  },

  /* ── SERVICES
     gender: "women" | "men" | "unisex"
     timeSection: defines which time-block is recommended
       "morning"   → 9:00 AM – 12:00 PM
       "midday"    → 12:00 PM – 3:00 PM
       "afternoon" → 3:00 PM – 6:00 PM
       "evening"   → 6:00 PM – 8:00 PM
     duration: in minutes (used to filter compatible slots)
  ── */
  services: [
    {
      id: "hair-styling",
      name: "Hair Styling",
      shortDesc: "Cut, color, balayage & blowout by master stylists.",
      fullDesc: "From precision cuts to vibrant balayage, our master stylists bring your hair vision to life using only premium salon-grade products. Every session includes a consultation, wash, treatment, cut/color, and blowout.",
      price: 799,
      duration: 90,
      gender: "women",
      timeSection: "morning",
      badge: null,
      category: "hair",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-woman-getting-her-hair-done-at-the-hair-salon-19487-large.mp4"
    },
    {
      id: "mens-haircut",
      name: "Men's Haircut & Grooming",
      shortDesc: "Classic cuts, fades, and beard styling for men.",
      fullDesc: "Precision cuts, modern fades, and expert beard styling tailored for the discerning man. Includes hot towel, scalp massage, and styling finish.",
      price: 499,
      duration: 45,
      gender: "men",
      timeSection: "morning",
      badge: null,
      category: "hair",
      image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",
      video: null
    },
    {
      id: "luxury-facial",
      name: "Luxury Facial",
      shortDesc: "Deep cleansing, hydration & rejuvenation with organic botanicals.",
      fullDesc: "Our signature facial uses organic botanicals and advanced techniques to deeply cleanse, hydrate, and rejuvenate your skin. Includes double cleanse, exfoliation, steam, extraction, mask & moisturising ritual.",
      price: 1299,
      duration: 75,
      gender: "women",
      timeSection: "midday",
      badge: "Popular",
      category: "facial",
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-woman-getting-a-facial-treatment-4788-large.mp4"
    },
    {
      id: "mens-facial",
      name: "Men's Skin Therapy",
      shortDesc: "Targeted facial treatment for men's skin concerns.",
      fullDesc: "Formulated specifically for men's skin — deep pore cleansing, exfoliation, and a refreshing mask targeting oiliness, acne, and dullness. Includes a relaxing shoulder massage.",
      price: 999,
      duration: 60,
      gender: "men",
      timeSection: "midday",
      badge: null,
      category: "facial",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
      video: null
    },
    {
      id: "body-spa",
      name: "Body Spa",
      shortDesc: "Full-body relaxation massage with essential oils and hot stone therapy.",
      fullDesc: "Escape into pure relaxation. Our full-body spa combines Swedish and deep-tissue techniques with warm essential oils and volcanic hot stones to melt away tension and restore balance.",
      price: 2499,
      duration: 120,
      gender: "unisex",
      timeSection: "afternoon",
      badge: null,
      category: "spa",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-hands-massaging-a-womans-back-4792-large.mp4"
    },
    {
      id: "nail-art",
      name: "Nail Art & Manicure",
      shortDesc: "Gel, acrylic, nail art designs — your nails, your canvas.",
      fullDesc: "Express yourself with our premium nail services — gel, acrylic, dip powder, or intricate nail art. Our certified technicians ensure every detail is perfection.",
      price: 599,
      duration: 60,
      gender: "women",
      timeSection: "afternoon",
      badge: null,
      category: "nails",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-woman-getting-a-manicure-4794-large.mp4"
    },
    {
      id: "bridal-makeup",
      name: "Bridal Makeup",
      shortDesc: "Flawless HD makeup for your special day. Trial included.",
      fullDesc: "Your wedding day deserves perfection. Our HD bridal makeup package includes a trial session, skin prep, flawless foundation work, and long-lasting setting techniques — crafted just for you.",
      price: 4999,
      duration: 150,
      gender: "women",
      timeSection: "morning",
      badge: "Bridal",
      category: "makeup",
      image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-makeup-in-a-mirror-4797-large.mp4"
    },
    {
      id: "keratin",
      name: "Keratin Treatment",
      shortDesc: "Frizz-free, silky smooth hair lasting up to 6 months.",
      fullDesc: "Achieve salon-smooth, frizz-free hair that lasts up to 6 months. Our Brazilian Keratin formula deeply conditions and restructures hair from within.",
      price: 3299,
      duration: 180,
      gender: "unisex",
      timeSection: "morning",
      badge: null,
      category: "hair",
      image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",
      video: "https://assets.mixkit.co/videos/preview/mixkit-hairdresser-styling-clients-hair-in-a-salon-4795-large.mp4"
    },
    {
      id: "mens-massage",
      name: "Men's Deep Tissue Massage",
      shortDesc: "Targeted muscle relief and stress release for men.",
      fullDesc: "Intense, focused deep tissue massage targeting knots, tension, and chronic pain. Perfect post-gym or after long work hours. Includes hot towel and cooling gel treatment.",
      price: 1799,
      duration: 90,
      gender: "men",
      timeSection: "evening",
      badge: null,
      category: "spa",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
      video: null
    },
    {
      id: "pedicure",
      name: "Pedicure & Foot Spa",
      shortDesc: "Luxurious foot soak, scrub, mask & polish treatment.",
      fullDesc: "Pamper your feet with our signature pedicure — warm soak, scrub, mask, cuticle care, massage, and your choice of polish. A complete foot revival.",
      price: 699,
      duration: 60,
      gender: "women",
      timeSection: "afternoon",
      badge: null,
      category: "nails",
      image: "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=600&q=80",
      video: null
    }
  ],

  /* ── TIME SECTIONS
     Each service gender + type has its own dedicated time window.
     This drives which slots are shown in the booking section.
  ── */
  timeSections: {
    morning:   { label: "Morning",   range: "9:00 AM – 12:00 PM",  start: 9,  end: 12  },
    midday:    { label: "Midday",    range: "12:00 PM – 3:00 PM",  start: 12, end: 15  },
    afternoon: { label: "Afternoon", range: "3:00 PM – 6:00 PM",   start: 15, end: 18  },
    evening:   { label: "Evening",   range: "6:00 PM – 8:00 PM",   start: 18, end: 20  }
  },

  /* ── ALL SLOTS (generated dynamically, but defined here for demo)
     slot_time in 24h float (e.g. 9.0 = 9:00 AM, 13.5 = 1:30 PM)
  ── */
  allSlots: [
    { id: 1,  hour: 9.0,  label: "9:00 AM"  },
    { id: 2,  hour: 9.5,  label: "9:30 AM"  },
    { id: 3,  hour: 10.0, label: "10:00 AM" },
    { id: 4,  hour: 10.5, label: "10:30 AM" },
    { id: 5,  hour: 11.0, label: "11:00 AM" },
    { id: 6,  hour: 11.5, label: "11:30 AM" },
    { id: 7,  hour: 12.0, label: "12:00 PM" },
    { id: 8,  hour: 12.5, label: "12:30 PM" },
    { id: 9,  hour: 13.0, label: "1:00 PM"  },
    { id: 10, hour: 13.5, label: "1:30 PM"  },
    { id: 11, hour: 14.0, label: "2:00 PM"  },
    { id: 12, hour: 14.5, label: "2:30 PM"  },
    { id: 13, hour: 15.0, label: "3:00 PM"  },
    { id: 14, hour: 15.5, label: "3:30 PM"  },
    { id: 15, hour: 16.0, label: "4:00 PM"  },
    { id: 16, hour: 16.5, label: "4:30 PM"  },
    { id: 17, hour: 17.0, label: "5:00 PM"  },
    { id: 18, hour: 17.5, label: "5:30 PM"  },
    { id: 19, hour: 18.0, label: "6:00 PM"  },
    { id: 20, hour: 18.5, label: "6:30 PM"  },
    { id: 21, hour: 19.0, label: "7:00 PM"  },
    { id: 22, hour: 19.5, label: "7:30 PM"  }
  ],

  /* ── TEAM ── */
  team: [
    {
      name: "Ananya Reddy",
      role: "Senior Hair Stylist",
      gender: "women",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&q=80",
      speciality: "Balayage & Color"
    },
    {
      name: "Rohan Sharma",
      role: "Men's Grooming Expert",
      gender: "men",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      speciality: "Fades & Beard Art"
    },
    {
      name: "Meera Patel",
      role: "Spa Therapist",
      gender: "unisex",
      image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80",
      speciality: "Aromatherapy & Hot Stone"
    },
    {
      name: "Kavya Nair",
      role: "Makeup Artist",
      gender: "women",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      speciality: "Bridal & Editorial"
    },
    {
      name: "Priya Sharma",
      role: "Nail Technician",
      gender: "women",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
      speciality: "Gel & Nail Art"
    },
    {
      name: "Arjun Verma",
      role: "Skin Therapist",
      gender: "men",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      speciality: "Men's Skincare"
    }
  ],

  /* ── TESTIMONIALS ── */
  testimonials: [
    {
      name: "Roopa Iyer",
      initial: "R",
      service: "Hair Styling",
      text: "Absolutely incredible experience. The balayage came out exactly as I dreamed — rich, natural, and luminous. Ananya is a magician!",
      stars: 5
    },
    {
      name: "Sneha Kapoor",
      initial: "S",
      service: "Bridal Package",
      text: "The bridal package was beyond my expectations. My skin glowed all day. Everyone kept asking who did my makeup — Luxe, always Luxe.",
      stars: 5
    },
    {
      name: "Karthik Nair",
      initial: "K",
      service: "Men's Grooming",
      text: "The best men's salon experience in Belagavi. Rohan nailed the fade perfectly and the hot towel finish was absolutely relaxing.",
      stars: 5
    },
    {
      name: "Divya Menon",
      initial: "D",
      service: "Body Spa",
      text: "The spa treatment was pure bliss. The hot stone massage released tension I didn't even know I was carrying. Already booked my next visit.",
      stars: 5
    },
    {
      name: "Nisha Rao",
      initial: "N",
      service: "Keratin Treatment",
      text: "Online booking was seamless and the team was perfectly on time. The keratin treatment left my hair incredibly smooth. Worth every rupee!",
      stars: 5
    },
    {
      name: "Arjita Singh",
      initial: "A",
      service: "Nail Art",
      text: "My nail art is always a conversation starter. The intricate designs they create are art — detailed, durable, and absolutely stunning.",
      stars: 5
    }
  ],

  /* ── PORTFOLIO ── */
  portfolio: [
    { title: "Balayage Masterpiece",    category: "hair",   image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",   full: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=90" },
    { title: "Glow Facial",             category: "facial", image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",   full: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=90" },
    { title: "Stone Massage",           category: "spa",    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80",   full: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&q=90" },
    { title: "Color Transformation",    category: "hair",   image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80",   full: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1200&q=90" },
    { title: "Nail Art Design",         category: "nails",  image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80",   full: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200&q=90" },
    { title: "Bridal Makeup",           category: "makeup", image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&q=80",   full: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=1200&q=90" },
    { title: "Men's Fade",              category: "hair",   image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&q=80",   full: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=90" },
    { title: "Deep Cleanse Facial",     category: "facial", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",   full: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=90" },
    { title: "Aromatherapy Spa",        category: "spa",    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",   full: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=90" }
  ],

  /* ── FOOTER LINKS ── */
  footerLinks: {
    services: ["Hair Styling", "Luxury Facial", "Body Spa", "Nail Art", "Bridal Makeup", "Keratin"],
    quickLinks: [
      { label: "Home",        href: "#home" },
      { label: "About Us",    href: "#about" },
      { label: "Gallery",     href: "#portfolio" },
      { label: "Reviews",     href: "#testimonials" },
      { label: "Admin Panel", href: "admin/index.php" }
    ]
  }

};
