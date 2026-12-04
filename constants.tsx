import { Sparkles, Home, Building2, Key, Truck, ShieldCheck, Clock, CheckCircle, CalendarCheck, Smile, Star, Droplets, Thermometer, Wind } from "lucide-react";
import { ServiceData, Testimonial, FaqItem, SuburbRegion, ServiceAddOn } from "./types";

export const CONTACT_PHONE = "0406 855 420";
export const CONTACT_PHONE_TEL = "+61406855420";
export const LEGAL_NAME = "Pure Sydney Cleaning Pty Ltd";
export const COMPANY_ACN = "704 718 123";
export const COMPANY_ABN = "33 704 718 123";
export const CONTACT_EMAIL = "hello@puresydneycleaning.com.au";

export const COMMON_ADDONS: ServiceAddOn[] = [
  { title: "Oven Cleaning", description: "Deep degrease and scrub of internal oven racks and glass.", price: "$50" },
  { title: "Interior Windows", description: "Cleaning of internal glass panes and wiping sills.", price: "$10/window" },
  { title: "Fridge Cleaning", description: "Emptying, shelving removal, and sanitisation of interior.", price: "$40" },
  { title: "Balcony / Patio", description: "Sweeping, cobweb removal, and mopping of outdoor areas.", price: "From $30" },
  { title: "Carpet Steam Cleaning", description: "Professional steam extraction (available on request).", price: "Custom Quote" },
];

export const SERVICES: ServiceData[] = [
  {
    id: "regular",
    slug: "regular-cleaning",
    title: "Regular House Cleaning",
    shortDescription: "Keep your home sparkling with our weekly or fortnightly maintenance cleans.",
    fullDescription: "There’s nothing better than walking into a freshly cleaned home. Our Regular House Cleaning service is designed to give you back your weekends. We focus on maintaining a high standard of hygiene and presentation, so you can relax. Regular cleaning prevents the build-up of dust and allergens, creating a healthier environment for your family.",
    whoIsThisFor: "Perfect for busy professionals, families, and anyone who wants to reclaim their free time from household chores.",
    benefits: [
      "Recover 10+ hours of free time every month",
      "Consistent, hotel-grade cleanliness",
      "Reduced allergens and dust",
      "Same trusted cleaner every visit (where possible)"
    ],
    features: [
      "Dusting all surfaces and skirting boards",
      "Vacuuming and mopping all floors",
      "Thorough kitchen cleaning (benchtop, sink, stovetop)",
      "Complete bathroom sanitation",
      "Emptying bins and general tidying",
      "Bed making (fresh linen upon request)"
    ],
    excludedFeatures: [
      "Deep stain removal from carpets",
      "Mould removal from silicone/grout (requires special treatment)",
      "Heavy lifting of furniture",
      "High windows requiring ladders"
    ],
    idealFor: [
      "Busy families",
      "Professionals working long hours",
      "Elderly residents needing assistance",
      "Homes that have already had a deep clean"
    ],
    schedulingDetails: "We know every home is different, which is why we offer flexible scheduling options. Most of our Sydney clients prefer a Weekly or Fortnightly service to keep things manageable. We can also accommodate Monthly visits if you just need a periodic reset.",
    addOns: COMMON_ADDONS,
    specificFaqs: [
      { question: "Do I have to be home?", answer: "No, many clients provide a key or lockbox code. We are fully insured and police-checked for your peace of mind." },
      { question: "Can I change my frequency?", answer: "Absolutely. You can switch between weekly and fortnightly with just 24 hours' notice." }
    ],
    icon: Home,
    imageSeed: 101,
    priceStart: "$120"
  },
  {
    id: "deep",
    slug: "deep-cleaning",
    title: "Spring / Deep Cleaning",
    shortDescription: "A thorough top-to-bottom clean to refresh your home. Perfect for one-off needs.",
    fullDescription: "Our Deep Clean service is designed for homes that haven't been professionally cleaned in over 6 weeks, or just need a seasonal refresh. We go beyond the surface, tackling built-up dust, grime, and neglected corners to restore your home to a pristine condition.",
    whoIsThisFor: "Ideal for spring cleaning, preparing for a special event, or getting your home back to a baseline of cleanliness before starting regular service.",
    benefits: [
      "Eliminates built-up grime and dust",
      "Sanitises neglected areas like detailed bathroom corners",
      "Refreshes your living space completely"
    ],
    features: [
      "Inside window sills and tracks",
      "Deep scrub of bathrooms (tiles, grout, screens)",
      "Detailed dusting of light fixtures and fans",
      "Kitchen cupboard fronts and splashbacks",
      "Door frames, handles, and switches",
      "Under and behind movable furniture",
      "Skirting boards wet-wiped"
    ],
    excludedFeatures: [
      "Ceiling cleaning",
      "Professional carpet steam cleaning (unless added)",
      "External windows"
    ],
    idealFor: [
      "Spring cleaning",
      "Pre-sale property preparation",
      "Post-renovation dust removal",
      "First-time professional clean"
    ],
    addOns: COMMON_ADDONS,
    specificFaqs: [
      { question: "How long does a deep clean take?", answer: "It varies by size, but typically takes 2-3 times longer than a regular clean. Expect 4-8 hours for an average home." }
    ],
    icon: Sparkles,
    imageSeed: 102,
    priceStart: "$250"
  },
  {
    id: "bond",
    slug: "end-of-lease-cleaning",
    title: "End of Lease Cleaning",
    shortDescription: "Secure your bond back with our 100% satisfaction guarantee cleaning service.",
    fullDescription: "Moving is stressful enough without worrying about the cleaning. Our End of Lease package is tailored to strict real estate agent checklists. We offer a Bond Back Guarantee—if your agent isn't happy within 72 hours, we return to fix it for free.",
    whoIsThisFor: "Renters moving out who need to secure their bond, or landlords preparing a property for new tenants.",
    benefits: [
      "100% Bond Back Guarantee (72 hours)",
      "Adherence to real estate checklists",
      "Invoice provided for agent proof"
    ],
    features: [
      "Oven and rangehood degreasing",
      "Inside all cupboards and drawers",
      "Wall spot cleaning and skirting boards",
      "Windows (internal) and tracks",
      "Exhaust fans and light fittings",
      "Balcony sweeping and cobweb removal",
      "Full bathroom descaling"
    ],
    excludedFeatures: [
      "Full wall washing (spot clean only)",
      "Blinds cleaning (dusting only)",
      "Mould embedded in silicone",
      "Curtains"
    ],
    idealFor: [
      "Tenants vacating a rental",
      "Property managers",
      "Home sellers wanting a handover clean"
    ],
    addOns: [
      { title: "Carpet Steam Cleaning", description: "Often required by agents if you had pets.", price: "Quote" },
      { title: "Garage Sweep & De-web", description: "Cleaning out the garage area.", price: "$40" }
    ],
    specificFaqs: [
      { question: "Do you guarantee I get my bond back?", answer: "We guarantee the cleaning portion of your bond. If the agent faults our cleaning, we return for free. We cannot guarantee bond return for property damage." }
    ],
    icon: Key,
    imageSeed: 103,
    priceStart: "$350"
  },
  {
    id: "office",
    slug: "office-cleaning",
    title: "Office & Commercial",
    shortDescription: "Create a professional, hygienic workspace for your team and clients.",
    fullDescription: "A clean office boosts productivity and makes a great first impression. We provide tailored cleaning schedules for offices, retail spaces, and clinics across Sydney. We work outside your business hours to minimize disruption.",
    whoIsThisFor: "Small to medium businesses, strata managers, and medical clinics requiring reliable hygiene standards.",
    benefits: [
      "After-hours cleaning availability",
      "Customised scope of works",
      "Consumable restocking (toilet paper, soap) management",
      "Professional invoicing"
    ],
    features: [
      "Desk and workstation sanitization",
      "Kitchenette and breakroom cleaning",
      "Bathroom amenities restocking and cleaning",
      "Bin emptying and recycling management",
      "Floor maintenance and vacuuming",
      "Glass partitions and entry doors"
    ],
    excludedFeatures: [
      "High external windows",
      "Industrial machinery cleaning",
      "Bio-hazard waste removal"
    ],
    idealFor: [
      "Corporate offices",
      "Medical centres",
      "Retail showrooms",
      "Strata common areas"
    ],
    schedulingDetails: "We offer daily, twice-weekly, or weekly schedules. Cleaning is typically performed after 5 PM or early morning to avoid disrupting your team.",
    specificFaqs: [
      { question: "Do you bring supplies?", answer: "Yes, we bring all cleaning equipment. We can also supply consumables like toilet paper and hand towel upon request." }
    ],
    icon: Building2,
    imageSeed: 104,
    priceStart: "$60/hr"
  }
];

export const REVIEWS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    location: "Surry Hills",
    text: "Pure Sydney Cleaning saved my bond! The team was on time, polite, and did an incredible job on the oven and bathrooms. Real estate agent was happy immediately.",
    rating: 5,
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Chatswood",
    text: "We've been using them for weekly cleaning for 6 months now. It's so nice coming home to a spotless apartment. Reliable and trustworthy.",
    rating: 5,
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Emma Thompson",
    location: "Balmain",
    text: "Fantastic service. I booked a deep clean before my parents visited. The attention to detail on the skirting boards and window tracks was impressive.",
    rating: 5,
    date: "3 months ago"
  },
  {
    id: 4,
    name: "David Ross",
    location: "Parramatta",
    text: "Great value for the office clean. They come in on Tuesday and Thursday nights and the place looks great for client meetings.",
    rating: 5,
    date: "2 months ago"
  }
];

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: "Do you bring your own equipment and supplies?",
    answer: "Yes, we bring everything needed to clean your home, including vacuum cleaners, mops, and premium eco-friendly cleaning products. You don't need to lift a finger."
  },
  {
    question: "Are your cleaners insured and vetted?",
    answer: "Absolutely. Every cleaner at Pure Sydney Cleaning is police-checked, fully insured for liability, and rigorously trained to meet our high standards."
  },
  {
    question: "What happens if I'm not happy with the clean?",
    answer: "We offer a Satisfaction Guarantee. If you notice anything missed, let us know within 24 hours and we will return to rectify the issue at no extra cost."
  },
  {
    question: "Do I need to be home during the clean?",
    answer: "Not necessarily. Many clients provide us with a spare key or lockbox code. However, you're welcome to stay if you prefer. We just need unobstructed access to the areas requiring cleaning."
  },
  {
    question: "How do I pay?",
    answer: "We accept credit card payments. An invoice is sent upon completion of the job, payable online. For regular clients, we can set up automated billing."
  },
  {
    question: "Do you clean on weekends?",
    answer: "Yes, we have teams available on Saturdays and Sundays, though a small surcharge may apply depending on availability."
  }
];

export const SERVICE_AREAS: SuburbRegion[] = [
  { name: "Inner West", suburbs: ["Newtown", "Balmain", "Marrickville", "Leichhardt", "Ashfield", "Burwood"] },
  { name: "Eastern Suburbs", suburbs: ["Bondi", "Coogee", "Double Bay", "Randwick", "Rose Bay", "Maroubra"] },
  { name: "North Shore", suburbs: ["Mosman", "Chatswood", "Neutral Bay", "Manly", "Lane Cove", "North Sydney"] },
  { name: "Sydney City", suburbs: ["CBD", "Surry Hills", "Pyrmont", "Darlinghurst", "Redfern", "Ultimo"] },
  { name: "The Hills District", suburbs: ["Castle Hill", "Baulkham Hills", "Kellyville", "Rouse Hill"] },
  { name: "Western Sydney", suburbs: ["Parramatta", "Blacktown", "Penrith", "Olympic Park"] }
];

export const HOW_IT_WORKS_STEPS = [
  {
    title: "1. Instant Quote",
    desc: "Jump online, pick your service, and select a time that suits you. It takes less than 60 seconds.",
    icon: CalendarCheck
  },
  {
    title: "2. The Magic Happens",
    desc: "Our police-checked, fully insured team arrives with all the gear to make your place shine.",
    icon: Sparkles
  },
  {
    title: "3. Enjoy Your Time",
    desc: "Walk in to that fresh-clean feeling. Put your feet up, you've earned it.",
    icon: Smile
  }
];