const HERO_SLIDES = [{
  id: "slide-1",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrAmQDAYA5F1HM1Is45W39Uu1MnixfDkks_u2yaoFpy7QjyAK4eWPycy4q2fEcyTq8G2sXz15sTN3brXP6NvqNxsnYa1VhEP6yBlHi_A5jGAPuXn2SOKPypzeMpGGTvArEJzBRXsoQX13e0ml7dhR4SH1YJcd4HHB_q1Nh_D5otXvvdfcnqGLEByBlpF8EIiqPgls7mUJB1PDfJoYqzVFuIOqrAQFeuRqlGG6LXW4i3zOi84Zd-l",
  imageAlt: "Live stadium music concert in India with vibrant purple stage lights",
  tag: "Live Across Gujarat & India",
  headline: "Discover Events. Create Memories.",
  subtitle: "Book tickets to sold-out concerts, Garba nights, stand-up specials, and tech summits in your city\u2014all in one place."
}, {
  id: "slide-2",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCU2Z0DROLPZ1Q7rqfWGwJcvLvfNOoaxY7ILZgerTWwW0PwFEiQ2ieh_SOgWU7g5xkvFQFmzil4Ts9FVEoSgjeZbBA8Eieat0OJFCif1IyLw6U1hrC3daZknuUSMxVvEDNkLYvlr1gO7J1m77TFaW1o0RvMosQ89mSQORgLbfvdEBnq_zAovPK5xc57TTAUsGPJWo4LALroPEkdmejfFZuLpoJI_wGMQM4DH5EXa2HTrYXOqZz7Ug",
  imageAlt: "Colourful Navratri Garba cultural festival in Gujarat at night",
  tag: "Heritage & Cultural Nights",
  headline: "Discover Events. Create Memories.",
  subtitle: "Experience vibrant Garba mandlis, heritage palace performances, and traditional cultural celebrations across Gujarat."
}, {
  id: "slide-3",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCxHvva1UWb8oQlmfhJ1zZ-7oeBS0xxyzWfxdPnv1DXmHTKesYsMWF8_2qbfGcsUyMijCdPhRUXEbOjqCEf3U8Mw2x5g4Mdz-oYTYrJ-981HJ3xEl7_cVROqXX4LENbNEJ-Besy51TdmQqGtN6pZ0PzLnXjK_S7EaPCR-RSMWbSylq6aDwIBA_hpzxKJaje0fnPre8IunXwXwW3NgPkrPIT3KB6U-v-E3LUeYfPMTqoK759T1Dgbg",
  imageAlt: "Indian classical cultural stage performance with warm dramatic spotlights",
  tag: "Theatre, Stand-Up & Classical",
  headline: "Discover Events. Create Memories.",
  subtitle: "Reserve front-row seats to intimate comedy specials, acoustic evenings, and classical recitals near you."
}, {
  id: "slide-4",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrD-5XEHZrmBwBrzMylkKSWNrVFr4fsTsMmvrMfBSg9l7x2i-y2rzMXGGIGGa8dxAodfUCtc4g0mv0Rj5R_Gf558Td2ly2Xl2l6SAs4W0vZMZnYErcHaSh1FsHb-C4E_nPjh-BbRCSN5TFeFobNJWXOWusFpIEK52hH3w4ow1jGFPz7pbX0fsuz6AOszmxx7K4jRyXI-HVoKMQD46-3cakfhCom4u_TTxNRPy9xzo3tWhz9oLUMafWjlPw",
  imageAlt: "Modern startup and technology conference keynote in India",
  tag: "Summits, Startups & Networking",
  headline: "Discover Events. Create Memories.",
  subtitle: "Join founders, designers, and engineers at Gujarat\u2019s flagship AI summits, hackathons, and creator conferences."
}];
const INITIAL_EVENTS = [{
  id: "arijit-singh-tour",
  title: "Arijit Singh: Soulful India Tour",
  category: "Music",
  categoryLabel: "Music",
  city: "Ahmedabad",
  venue: "Motera Grounds",
  fullAddress: "Narendra Modi Stadium Outer Grounds, Motera, Ahmedabad 380005",
  dateDisplay: "Sat, 20 Dec \u2022 7:00 PM",
  isoDate: "2026-12-20",
  dateBucket: "weekend",
  timeDisplay: "7:00 PM \u2013 10:30 PM",
  duration: "3 hrs 30 mins",
  startingPrice: 1499,
  priceLabel: "Starting at",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCtwQFm05_LZt_yRUXHXayqyURIwElZlx1DX78ScT12xN0Q_mKIqh0SxMWBo2mKHWnuk_vb_Z9fOZ-XyiMyUBu11rnCb8n2j3BJgr0pfpvviFxrX5dD5bD4onrVtKkA3VP4-VnbSeG0rH6jliKxMeGBgRIYy8z04_NUD92B49wzCLi0VBy_TLXwP45RK9NHYTBkM00ty2fbE4-N1nbb-dl_JkEoE0oSSSlPtgHcftAxrRMqZK5P",
  imageAlt: "Arijit Singh live vocal concert on illuminated stadium stage",
  organizerId: "org-2",
  organizerName: "Amdavad Cultural Guild",
  description: "Experience an unforgettable evening under the stars as Arijit Singh brings his full 28-piece symphony orchestra to Ahmedabad. Featuring classic chartbusters, unplugged acoustic sets, and synchronized stadium lighting.",
  highlights: ["28-piece live acoustic and string ensemble", "Dedicated Fan Pit & Elevated Platinum Lounge zones", "Curated artisanal food court & hydration stations on-site", "Gates open at 5:00 PM with opening indie act at 6:00 PM"],
  ageRestriction: "All ages (under 12 accompanied by adult)",
  language: "Hindi, Gujarati",
  trending: true,
  tiers: [{
    id: "tier-silver",
    name: "Silver Lawn Standing",
    description: "General stadium lawn access with full stage view & LED tower screens.",
    price: 1499,
    available: 240
  }, {
    id: "tier-gold",
    name: "Gold Zone Seated",
    description: "Numbered mid-tier seating with dedicated entry lane.",
    price: 3499,
    available: 85
  }, {
    id: "tier-fanpit",
    name: "Diamond Fan Pit",
    description: "Closest standing enclosure right in front of the main stage.",
    price: 6999,
    available: 24
  }]
}, {
  id: "zakir-khan-tathastu",
  title: "Zakir Khan: Tathastu Live",
  category: "Comedy",
  categoryLabel: "Comedy",
  city: "Surat",
  venue: "Indoor Stadium",
  fullAddress: "Pandit Dindayal Upadhyay Indoor Stadium, Athwa Lines, Surat 395007",
  dateDisplay: "Sun, 21 Dec \u2022 8:00 PM",
  isoDate: "2026-12-21",
  dateBucket: "weekend",
  timeDisplay: "8:00 PM \u2013 9:45 PM",
  duration: "1 hr 45 mins",
  startingPrice: 799,
  priceLabel: "Starting at",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrB_kPXTiyHBD2k23LUpzxL37PK2WGs3N5Vk4pjXzBp-fBMmZoH7N50-NWbH0QRXA5qHAro2RzpBttrjaPDzJhOr1FWd9u9gb7vpLYxs0MztUhuQmotsBiQvRjgabgULCC9mUg-K6345XPTOUV3gSh_UL9rTdsdhfJekMsqrqS1iFruTWVfyaiUYCwsurerolG9du_3UAz4pk-BjqkLQzhTYJ6_YjabZsgQjW6V6vM0agoG_kbt0",
  imageAlt: "Stand-up comedian performing on stage in an intimate club",
  organizerId: "org-1",
  organizerName: "Surat Live Collective",
  description: "Zakir Khan brings his heartfelt storytelling and signature deadpan humour back to Surat with Tathastu Live\u2014an evening of nostalgic family tales, poetry, and brand-new observational sets.",
  highlights: ["90-minute solo headline special by Zakir Khan", "Warm-up set by emerging Gujarat comedy talent", "Acoustically tuned arena seating with clear sightlines"],
  ageRestriction: "16+ years",
  language: "Hindi",
  trending: true,
  tiers: [{
    id: "tier-balcony",
    name: "Upper Tier Classic",
    description: "Reserved balcony seating with unobstructed stage sightlines.",
    price: 799,
    available: 120
  }, {
    id: "tier-prime",
    name: "Lower Arena Prime",
    description: "Center-aisle floor seating close to the stage.",
    price: 1499,
    available: 48
  }, {
    id: "tier-vip",
    name: "Front Row Lounge",
    description: "First three rows + priority check-in and signed poster.",
    price: 2499,
    available: 12
  }]
}, {
  id: "gujarat-tech-ai-summit",
  title: "Gujarat Tech & AI Summit 2026",
  category: "Conferences",
  categoryLabel: "Conference",
  city: "Gandhinagar",
  venue: "Mahatma Mandir",
  fullAddress: "Mahatma Mandir Convention & Exhibition Centre, Sector 13C, Gandhinagar 382016",
  dateDisplay: "Fri, 16 Jan \u2022 9:30 AM",
  isoDate: "2027-01-16",
  dateBucket: "month",
  timeDisplay: "9:30 AM \u2013 6:30 PM",
  duration: "Full Day Summit",
  startingPrice: 999,
  priceLabel: "Pass Price",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrANe2zf3rW8B5LI-SQX1pkyvQmK0sDEtXJEZ7mJuVyM5csS7estfqnKa0JAaM9AWMkLYxpQDCCZEj0BxM_ft6B0ZQ3YH56v2ekJQXUrWc4qEjMNJDBChClr8AKqgrT_Da_PECAd1dWGeTq16ydcWjaK0_jnA51FgrfOHJZzOaGUPLf1_DNlQCDd92FU5W-PCO9I8LmnAOBqjBriDRRjcW8t_ovl_UJEEqmR8Vyvjmh8gGQdfQvRLPCOmGQO",
  imageAlt: "Tech founders and developers networking at an Indian innovation expo",
  organizerId: "org-3",
  organizerName: "Gujarat TechForum",
  description: "Gujarat\u2019s premier gathering for AI engineers, product leaders, startup founders, and investors. Features 25+ keynote talks, live LLM product demos, and curated founder-investor speed networking.",
  highlights: ["25+ speakers across Applied AI, Fintech, and Deeptech", "40-booth Startup Showcase & Live Product Demo Zone", "Complimentary gourmet lunch, coffee bar & digital badge", "Workshop tracks on Agentic Systems and Cloud Scale"],
  ageRestriction: "18+ years",
  language: "English",
  trending: true,
  tiers: [{
    id: "tier-student",
    name: "Builder & Student Pass",
    description: "Full access to main stage keynotes and expo floor.",
    price: 999,
    available: 180
  }, {
    id: "tier-pro",
    name: "Delegate Full Access",
    description: "Keynotes, hands-on workshops, networking lounge & lunch.",
    price: 2499,
    available: 90
  }, {
    id: "tier-founder",
    name: "Founder & Investor VIP",
    description: "Speaker lounge access, private dinner invite & front seating.",
    price: 4999,
    available: 18
  }]
}, {
  id: "surti-food-flea-carnival",
  title: "Surti Food & Flea Carnival",
  category: "Food",
  categoryLabel: "Food & Fest",
  city: "Surat",
  venue: "Dumas Road Grounds",
  fullAddress: "VR Lawn & Festival Grounds, Dumas Road, Surat 395007",
  dateDisplay: "Sat, 27 Dec \u2022 5:00 PM",
  isoDate: "2026-12-27",
  dateBucket: "month",
  timeDisplay: "5:00 PM \u2013 11:30 PM",
  duration: "6 hrs 30 mins",
  startingPrice: 199,
  priceLabel: "Entry Pass",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrAOd6E673tJVD108zuMhOFb4hpgDK_SMQUbj73ILOuOIj4wz1RUTM3KD5WiiOTAp2F_MDoMDtqMYOYtzzplbzjvhYnw7uoxk5vYNNuxeYf0ubgKzj4UXWe_jU54wHafc7_ekwNp1jLJ0LrWH6PMXwTT5QkHBjRDMGWo4HxBP0lW0GAGwkM54u8nAQne7PPr4cMY0DclRpQmyS-4JpYNniUC9CAt28K8s_g8Xw1wUHoyVqm6RB4Pb9kMmw",
  imageAlt: "Evening street food and artisan flea market lit with warm fairy lights",
  organizerId: "org-1",
  organizerName: "Surat Live Collective",
  description: "Celebrate Surat\u2019s iconic culinary spirit under fairy-lit open lawns! Over 65 handpicked gourmet stalls, heritage Surti delicacies, artisan craft booths, and live indie acoustic bands all evening.",
  highlights: ["65+ regional & fusion food pop-ups and specialty coffee carts", "40+ homegrown fashion, ceramics, and studio craft exhibitors", "Live indie bands and sunset acoustic stage from 6:30 PM"],
  ageRestriction: "All ages",
  language: "Gujarati, Hindi, English",
  trending: true,
  tiers: [{
    id: "tier-entry",
    name: "Single Day Entry",
    description: "Full access to food street, flea market, and live music stage.",
    price: 199,
    available: 500
  }, {
    id: "tier-tasting",
    name: "Foodie Tasting Pass",
    description: "Entry + \u20B9500 redeemable food & beverage festival credits.",
    price: 599,
    available: 150
  }, {
    id: "tier-squad",
    name: "Squad Pack (4 Passes)",
    description: "Discounted group entry for 4 friends or family members.",
    price: 699,
    available: 75
  }]
}, {
  id: "rangilo-raas-garba-night",
  title: "Rangilo Raas: Heritage Garba Night",
  category: "Festivals",
  categoryLabel: "Festivals",
  city: "Vadodara",
  venue: "Laxmi Vilas Grounds",
  fullAddress: "LVP Heritage Navratri Arena, Moti Baug, Vadodara 390001",
  dateDisplay: "Fri, 18 Dec \u2022 7:30 PM",
  isoDate: "2026-12-18",
  dateBucket: "today",
  timeDisplay: "7:30 PM \u2013 12:00 AM",
  duration: "4 hrs 30 mins",
  startingPrice: 499,
  priceLabel: "Starting at",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCU2Z0DROLPZ1Q7rqfWGwJcvLvfNOoaxY7ILZgerTWwW0PwFEiQ2ieh_SOgWU7g5xkvFQFmzil4Ts9FVEoSgjeZbBA8Eieat0OJFCif1IyLw6U1hrC3daZknuUSMxVvEDNkLYvlr1gO7J1m77TFaW1o0RvMosQ89mSQORgLbfvdEBnq_zAovPK5xc57TTAUsGPJWo4LALroPEkdmejfFZuLpoJI_wGMQM4DH5EXa2HTrYXOqZz7Ug",
  imageAlt: "Colourful Navratri Garba cultural festival in Gujarat at night",
  organizerId: "org-2",
  organizerName: "Amdavad Cultural Guild",
  description: "Dance in traditional attire at Vadodara\u2019s most iconic open-air heritage courtyard. Live folk vocalists, traditional dhol troupes, and wooden-floored dance rings lit by warm festive lanterns.",
  highlights: ["Traditional acoustic Garba & Dodhiya beats\u2014no harsh EDM remixes", "Best Dressed & Best Group awards every hour", "Complimentary traditional dandiya sticks at entry"],
  ageRestriction: "All ages",
  language: "Gujarati",
  tiers: [{
    id: "tier-player",
    name: "Garba Player Pass",
    description: "Access to main dance ring with complimentary dandiya sticks.",
    price: 499,
    available: 320
  }, {
    id: "tier-gallery",
    name: "Royal Viewer Gallery",
    description: "Seated palace-view gallery + refreshments.",
    price: 899,
    available: 65
  }]
}, {
  id: "sabarmati-indie-unplugged",
  title: "Sabarmati Riverfront Indie Unplugged",
  category: "Music",
  categoryLabel: "Music",
  city: "Ahmedabad",
  venue: "Riverfront Amphitheatre",
  fullAddress: "Sabarmati Riverfront Event Park, Paldi, Ahmedabad 380007",
  dateDisplay: "Sat, 19 Dec \u2022 6:30 PM",
  isoDate: "2026-12-19",
  dateBucket: "weekend",
  timeDisplay: "6:30 PM \u2013 10:00 PM",
  duration: "3 hrs 30 mins",
  startingPrice: 599,
  priceLabel: "Starting at",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrAmQDAYA5F1HM1Is45W39Uu1MnixfDkks_u2yaoFpy7QjyAK4eWPycy4q2fEcyTq8G2sXz15sTN3brXP6NvqNxsnYa1VhEP6yBlHi_A5jGAPuXn2SOKPypzeMpGGTvArEJzBRXsoQX13e0ml7dhR4SH1YJcd4HHB_q1Nh_D5otXvvdfcnqGLEByBlpF8EIiqPgls7mUJB1PDfJoYqzVFuIOqrAQFeuRqlGG6LXW4i3zOi84Zd-l",
  imageAlt: "Live indie concert stage by the riverfront at dusk",
  organizerId: "org-2",
  organizerName: "Amdavad Cultural Guild",
  description: "Three acclaimed Indian indie collectives perform stripped-down acoustic sets along the breezy Sabarmati Riverfront overlooking the illuminated Atal Bridge.",
  highlights: ["Lineup featuring When Chai Met Toast, Anuv Jain tribute & local indie acts", "Open-air amphitheatre picnic mats & lantern seating", "Artisan chai & snack kiosks along the promenade"],
  ageRestriction: "All ages",
  language: "Hindi, English",
  tiers: [{
    id: "tier-lawn",
    name: "Amphitheatre Lawn",
    description: "Open step seating & lawn mat zone.",
    price: 599,
    available: 190
  }, {
    id: "tier-deck",
    name: "Riverside Lounge Deck",
    description: "Cushioned deck seating with complimentary artisanal chai.",
    price: 1199,
    available: 40
  }]
}, {
  id: "rajkot-classical-swar-sandhya",
  title: "Swar Sandhya: Classical Sitar & Tabla",
  category: "Arts",
  categoryLabel: "Arts & Culture",
  city: "Rajkot",
  venue: "Hemu Gadhavi Hall",
  fullAddress: "Pramukh Swami Auditorium & Hemu Gadhavi Hall, Tagore Road, Rajkot 360001",
  dateDisplay: "Sun, 20 Dec \u2022 6:00 PM",
  isoDate: "2026-12-20",
  dateBucket: "weekend",
  timeDisplay: "6:00 PM \u2013 8:30 PM",
  duration: "2 hrs 30 mins",
  startingPrice: 399,
  priceLabel: "Starting at",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrCxHvva1UWb8oQlmfhJ1zZ-7oeBS0xxyzWfxdPnv1DXmHTKesYsMWF8_2qbfGcsUyMijCdPhRUXEbOjqCEf3U8Mw2x5g4Mdz-oYTYrJ-981HJ3xEl7_cVROqXX4LENbNEJ-Besy51TdmQqGtN6pZ0PzLnXjK_S7EaPCR-RSMWbSylq6aDwIBA_hpzxKJaje0fnPre8IunXwXwW3NgPkrPIT3KB6U-v-E3LUeYfPMTqoK759T1Dgbg",
  imageAlt: "Indian classical cultural stage performance with warm dramatic spotlights",
  organizerId: "org-2",
  organizerName: "Amdavad Cultural Guild",
  description: "An intimate evening of Hindustani classical jugalbandi featuring sitar, flute, and tabla maestros in Rajkot\u2019s premier acoustic auditorium.",
  highlights: ["Pure acoustic amplification for authentic classical resonance", "Evening Raag Yaman & Bhairavi repertoire", "Meet-and-greet tea reception after the recital"],
  ageRestriction: "8+ years",
  language: "Instrumental & Gujarati",
  tiers: [{
    id: "tier-classic",
    name: "Auditorium Classic",
    description: "Standard tiered auditorium seating.",
    price: 399,
    available: 140
  }, {
    id: "tier-patron",
    name: "Patron Front Circle",
    description: "Rows A\u2013D with post-concert artist reception.",
    price: 999,
    available: 28
  }]
}, {
  id: "surat-riverfront-half-marathon",
  title: "Tapi Sunrise Half Marathon 2026",
  category: "Sports",
  categoryLabel: "Sports & Runs",
  city: "Surat",
  venue: "Tapi Riverfront Promenade",
  fullAddress: "Gaurav Path & Tapi Riverfront Start Gate, Piplod, Surat 395007",
  dateDisplay: "Sun, 28 Dec \u2022 5:30 AM",
  isoDate: "2026-12-28",
  dateBucket: "month",
  timeDisplay: "5:30 AM \u2013 9:30 AM",
  duration: "4 hrs",
  startingPrice: 450,
  priceLabel: "Registration",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrAUbMl_FBXdi1ZcmCeKiRaQayuchJaP8_50IwjOSEwFaEwhUaJfJDcOJUKSUjCtKItA2poX7E96hStyh1npYAi5gyGOsM4v7fA5rb1hwwHNt3p2Hu2Zkq07piJh0mOTqfFS1m1kiAOTx4ypqlhDVhzdcE7bPoDZiKbTdcmS8tDjp5MSmVsaol-cm-Fk6Kop4HPZ-unnGYmJHUYczcdqNLOCTHZiUrKTI1wwprt7NijaTShVpQ",
  imageAlt: "Surat Tapi riverfront and illuminated cable bridge at dawn",
  organizerId: "org-1",
  organizerName: "Surat Live Collective",
  description: "Run across Surat\u2019s iconic cable-stayed bridge at sunrise! Choose between 5K Fun Run, 10K Timed Challenge, or 21.1K Half Marathon with RFID timing chips, finisher medals, and post-run breakfast.",
  highlights: ["AIMS-certified scenic route across Tapi cable bridge", "Dri-fit race tee, RFID bib, finisher medal & hot Surti breakfast", "Physiotherapy recovery zone & hydration every 2 km"],
  ageRestriction: "12+ years (18+ for 21K)",
  language: "English, Gujarati",
  tiers: [{
    id: "tier-5k",
    name: "5K Community Fun Run",
    description: "Includes race tee, finisher medal & breakfast.",
    price: 450,
    available: 400
  }, {
    id: "tier-10k",
    name: "10K Timed Run",
    description: "RFID timing bib, dri-fit tee, medal & breakfast.",
    price: 750,
    available: 280
  }, {
    id: "tier-21k",
    name: "21.1K Half Marathon",
    description: "Full timing chip, finisher jacket, medal & recovery lounge.",
    price: 1150,
    available: 160
  }]
}, {
  id: "product-ai-design-workshop",
  title: "Zero-to-One AI Product Design Workshop",
  category: "Workshops",
  categoryLabel: "Workshops",
  city: "Ahmedabad",
  venue: "IIM-A Venture Studio",
  fullAddress: "CIIE Innovation Campus, Vastrapur, Ahmedabad 380015",
  dateDisplay: "Fri, 18 Dec \u2022 2:00 PM",
  isoDate: "2026-12-18",
  dateBucket: "today",
  timeDisplay: "2:00 PM \u2013 6:00 PM",
  duration: "4 hrs hands-on",
  startingPrice: 699,
  priceLabel: "Seat Price",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrB5EcGxui28bP4qrLU8gs7nKc-jIkeP31HYPDjGYSAXsBebfpK3Jk_05ncoZqU22wc2x1wB1Gsmm19uXRRPD1cePmWKcPOqitW4T4Q1kWxt-AvTm9vkddk3y0StvNu46osz2N1fU5GtnnTyf4F4xFbvGvgdJu7TWdRd02grWabzkXpS01mBVVGIq_LFb072Fgd18xHc80bQiExyHaM7bFM6QP3eUwhXKgtN0oDtZNUW4lH0WCz74jI",
  imageAlt: "Ahmedabad innovation campus workshop session",
  organizerId: "org-3",
  organizerName: "Gujarat TechForum",
  description: "A practical 4-hour studio workshop for product designers, developers, and founders covering rapid prototyping, UX evaluation for AI workflows, and shipping polished web products.",
  highlights: ["Small cohort capped at 45 participants for 1-on-1 feedback", "Live critique session and reusable Figma + code templates", "Evening espresso & founder mixer included"],
  ageRestriction: "18+ years",
  language: "English",
  tiers: [{
    id: "tier-workshop",
    name: "Workshop Seat",
    description: "4-hour hands-on lab, templates & refreshments.",
    price: 699,
    available: 22
  }, {
    id: "tier-mentor",
    name: "Workshop + 1:1 Portfolio Review",
    description: "Includes a 30-min portfolio or product review with mentors.",
    price: 1299,
    available: 8
  }]
}, {
  id: "vadodara-heritage-theatre",
  title: "Baroda Broadway: Gujarati Theatre Fest",
  category: "Comedy",
  categoryLabel: "Theatre & Comedy",
  city: "Vadodara",
  venue: "Sir Sayajirao Nagargruh",
  fullAddress: "Sir Sayajirao Nagargruh, Akota, Vadodara 390020",
  dateDisplay: "Sat, 26 Dec \u2022 7:30 PM",
  isoDate: "2026-12-26",
  dateBucket: "month",
  timeDisplay: "7:30 PM \u2013 10:00 PM",
  duration: "2 hrs 30 mins",
  startingPrice: 350,
  priceLabel: "Starting at",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDup9KndqpEChBxMz92P_NYLB1I-BWCeack6BTjHoEOUeZvsGGM0LbMczoZG4G7R1gnXVnwbwQ_7FPoR7ynTljZOZjgbJ1nQHFVlila3F6Hmb4ymWhsxEYi_htJesTg_QkM9dxSwmmXsS6hwQmDARO5Pq_MQ64UUOk4oF7Xh_0w6SLx0nMg-AIeuMmvKNaHuo4bmuEtCpz9zi1OUXiSkNMTI_zfzTKpNshYt7JwlKgRDJWuoxTpMw",
  imageAlt: "Laxmi Vilas Palace heritage architecture in Vadodara at sunset",
  organizerId: "org-2",
  organizerName: "Amdavad Cultural Guild",
  description: "A double-bill comedy-drama showcase celebrating contemporary Gujarati stagecraft, witty family satire, and live stage musicians.",
  highlights: ["Award-winning regional theatre ensemble from Vadodara & Mumbai", "Subtitles projected discreetly for non-Gujarati guests", "Intermission refreshments in the heritage foyer"],
  ageRestriction: "All ages",
  language: "Gujarati",
  tiers: [{
    id: "tier-balcony",
    name: "Balcony Seating",
    description: "Elevated centre-view theatre seating.",
    price: 350,
    available: 110
  }, {
    id: "tier-orchestra",
    name: "Orchestra Stalls",
    description: "Main floor seating close to stage acoustics.",
    price: 650,
    available: 54
  }]
}];
const CATEGORIES = [{
  id: "Music",
  name: "Music & Concerts",
  count: 142,
  icon: "music_note",
  tone: "purple",
  description: "Stadium tours, indie riverfront gigs & classical nights"
}, {
  id: "Festivals",
  name: "Festivals & Garba",
  count: 88,
  icon: "celebration",
  tone: "coral",
  description: "Heritage Garba mandlis, Navratri & seasonal fairs"
}, {
  id: "Comedy",
  name: "Comedy & Theatre",
  count: 64,
  icon: "theater_comedy",
  tone: "purple",
  description: "Stand-up specials, open mics & regional stage plays"
}, {
  id: "Conferences",
  name: "Tech & Summits",
  count: 53,
  icon: "laptop_mac",
  tone: "navy",
  description: "AI conferences, startup demo days & developer meets"
}, {
  id: "Food",
  name: "Food & Nightlife",
  count: 95,
  icon: "restaurant",
  tone: "coral",
  description: "Flea carnivals, tasting trails & artisan pop-ups"
}, {
  id: "Arts",
  name: "Arts & Culture",
  count: 47,
  icon: "palette",
  tone: "purple",
  description: "Classical recitals, gallery walks & craft showcases"
}, {
  id: "Sports",
  name: "Sports & Runs",
  count: 39,
  icon: "directions_run",
  tone: "navy",
  description: "City marathons, cycling rallies & stadium matches"
}, {
  id: "Workshops",
  name: "Workshops",
  count: 71,
  icon: "school",
  tone: "coral",
  description: "Hands-on design labs, pottery & creative masterclasses"
}];
const POPULAR_CITIES = [{
  id: "Surat",
  name: "Surat",
  eventCountLabel: "145+ Events",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrAUbMl_FBXdi1ZcmCeKiRaQayuchJaP8_50IwjOSEwFaEwhUaJfJDcOJUKSUjCtKItA2poX7E96hStyh1npYAi5gyGOsM4v7fA5rb1hwwHNt3p2Hu2Zkq07piJh0mOTqfFS1m1kiAOTx4ypqlhDVhzdcE7bPoDZiKbTdcmS8tDjp5MSmVsaol-cm-Fk6Kop4HPZ-unnGYmJHUYczcdqNLOCTHZiUrKTI1wwprt7NijaTShVpQ",
  imageAlt: "Surat Tapi riverfront and illuminated cable bridge at twilight",
  tagline: "Riverfront concerts, food carnivals & comedy nights"
}, {
  id: "Ahmedabad",
  name: "Ahmedabad",
  eventCountLabel: "180+ Events",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrB5EcGxui28bP4qrLU8gs7nKc-jIkeP31HYPDjGYSAXsBebfpK3Jk_05ncoZqU22wc2x1wB1Gsmm19uXRRPD1cePmWKcPOqitW4T4Q1kWxt-AvTm9vkddk3y0StvNu46osz2N1fU5GtnnTyf4F4xFbvGvgdJu7TWdRd02grWabzkXpS01mBVVGIq_LFb072Fgd18xHc80bQiExyHaM7bFM6QP3eUwhXKgtN0oDtZNUW4lH0WCz74jI",
  imageAlt: "Ahmedabad Sabarmati Riverfront and Atal Bridge at golden hour",
  tagline: "Stadium headliners, heritage walks & design workshops"
}, {
  id: "Vadodara",
  name: "Vadodara",
  eventCountLabel: "92+ Events",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrDup9KndqpEChBxMz92P_NYLB1I-BWCeack6BTjHoEOUeZvsGGM0LbMczoZG4G7R1gnXVnwbwQ_7FPoR7ynTljZOZjgbJ1nQHFVlila3F6Hmb4ymWhsxEYi_htJesTg_QkM9dxSwmmXsS6hwQmDARO5Pq_MQ64UUOk4oF7Xh_0w6SLx0nMg-AIeuMmvKNaHuo4bmuEtCpz9zi1OUXiSkNMTI_zfzTKpNshYt7JwlKgRDJWuoxTpMw",
  imageAlt: "Laxmi Vilas Palace in Vadodara bathed in warm sunset light",
  tagline: "Palace Garba nights, classical theatre & fine arts"
}, {
  id: "Rajkot",
  name: "Rajkot",
  eventCountLabel: "68+ Events",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrBj8bJhG0LiRq0hVcZxn3V6LcRAoKYA2FdKcXsNvcKhZARKug_mzgxabPhFthmCe6fLhkRxusbo4ttxvo_tbaOC_BXuANgAZWV8CgE1KOAy_iRminLkprLsM25Na-yh9GKYCz2gMJ6mjdiPWYXYBAbMdWJvq0CkBUKyFU55XRhm1nJKQCkqKKTDSZLPyfnc1AZn1r-YfZmha4Rv4zam8X6I6gcXfykU1Xw2OhyTCbgbJo_mVrU",
  imageAlt: "Heritage square and illuminated cultural landmark in Rajkot at dusk",
  tagline: "Classical recitals, community fairs & weekend expos"
}, {
  id: "Gandhinagar",
  name: "Gandhinagar",
  eventCountLabel: "54+ Events",
  imageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrC9Uwx1X5ua6Ts6ElY3Vgfl5dHnNwf-KsecBaBjAUKEfxXmUj63cBUF5K7Bxc1ZTps2hy4-snVQ0k3G20xxFsZ90m9gRq-Wn0_Jt9eaSEeIw-16TiCDCtle6cBGpKaWrmXYBmEM1Cm4D_5LjfTvusBrKI7nvGrqFZZ-7N_TDN18Uv_-wy1XPpA9lCAuqRYEwyiURSX_GN5ZLtObIO1y0Ob24z-s6ai-a9GRD0wEmXHv8H_ULFZIRNEb9xE",
  imageAlt: "Gandhinagar tree-lined boulevard and sandstone architecture at sunset",
  tagline: "National AI summits, innovation expos & green runs"
}];
const FEATURED_ORGANIZERS = [{
  id: "org-1",
  initials: "SL",
  name: "Surat Live Collective",
  upcomingCount: 42,
  city: "Surat",
  description: "Curating indie music nights, acoustic riverfront sessions, and weekend food & craft carnivals across South Gujarat.",
  followersCount: 18400,
  avatarTone: "purple",
  verified: true
}, {
  id: "org-2",
  initials: "AC",
  name: "Amdavad Cultural Guild",
  upcomingCount: 68,
  city: "Ahmedabad",
  description: "Hosts of heritage walks, classical theatre festivals, and Ahmedabad's largest Navratri Garba arenas.",
  followersCount: 34200,
  avatarTone: "coral",
  verified: true
}, {
  id: "org-3",
  initials: "GT",
  name: "Gujarat TechForum",
  upcomingCount: 29,
  city: "Gandhinagar",
  description: "Connecting founders, engineers, and product builders through AI summits, hackathons, and startup demo days.",
  followersCount: 12900,
  avatarTone: "neutral",
  verified: true
}];
const SAMPLE_INITIAL_BOOKING = {
  id: "bk-seed-1",
  bookingCode: "ES-2026-8492",
  eventId: "zakir-khan-tathastu",
  eventTitle: "Zakir Khan: Tathastu Live",
  eventDateDisplay: "Sun, 21 Dec \u2022 8:00 PM",
  eventVenue: "Indoor Stadium",
  eventCity: "Surat",
  eventImageUrl: "https://lh3.googleusercontent.com/aida/ALJJyrB_kPXTiyHBD2k23LUpzxL37PK2WGs3N5Vk4pjXzBp-fBMmZoH7N50-NWbH0QRXA5qHAro2RzpBttrjaPDzJhOr1FWd9u9gb7vpLYxs0MztUhuQmotsBiQvRjgabgULCC9mUg-K6345XPTOUV3gSh_UL9rTdsdhfJekMsqrqS1iFruTWVfyaiUYCwsurerolG9du_3UAz4pk-BjqkLQzhTYJ6_YjabZsgQjW6V6vM0agoG_kbt0",
  attendeeName: "Aarav Patel",
  attendeeEmail: "aarav.patel@example.com",
  attendeePhone: "+91 98250 44120",
  tiers: [{
    tierId: "tier-prime",
    tierName: "Lower Arena Prime",
    quantity: 2,
    unitPrice: 1499
  }],
  subtotal: 2998,
  convenienceFee: 180,
  discount: 0,
  totalAmount: 3178,
  bookedAt: "14 Dec 2026, 6:15 PM",
  status: "Confirmed"
};
const PROMO_CODES = {
  GUJARAT10: {
    discountPercent: 10,
    label: "10% Gujarat Launch Offer"
  },
  EVENT15: {
    discountPercent: 15,
    label: "15% Early Bird Savings"
  }
};
export { CATEGORIES, FEATURED_ORGANIZERS, HERO_SLIDES, INITIAL_EVENTS, POPULAR_CITIES, PROMO_CODES, SAMPLE_INITIAL_BOOKING };
