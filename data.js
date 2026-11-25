// Fictional sample content for the GoodNeighbor prototype.
const STARTUP = {
  name: "GoodNeighbor",
  tagline: "Your to-do list. Handled locally.",
  pitch: "Book reliable local help for the jobs around your home — right when you need it."
};

const SERVICES = [
  { id: "snow", name: "Snow removal", category: "Seasonal", icon: "❄", color: "blue", description: "Clear your driveway, steps, and walkways after a snowfall.", price: "From $35", featured: true },
  { id: "lawn", name: "Lawn care", category: "Landscaping", icon: "✿", color: "green", description: "Mowing and tidy-ups to keep your yard looking its best.", price: "From $45", featured: true },
  { id: "interlock", name: "Interlock & paving", category: "Outdoor", icon: "▦", color: "sand", description: "Help with patio stones, walkways, and small paving jobs.", price: "Get an estimate", featured: true },
  { id: "sod", name: "Sod installation", category: "Landscaping", icon: "❋", color: "mint", description: "Give your yard a fresh start with new sod installation.", price: "Get an estimate", featured: true },
  { id: "property", name: "Property maintenance", category: "Home care", icon: "⌂", color: "peach", description: "Small outdoor fixes and regular upkeep around your home.", price: "From $40", featured: false },
  { id: "yard", name: "Yard clean-up", category: "Seasonal", icon: "✳", color: "yellow", description: "Leaf removal, garden clean-up, and seasonal yard prep.", price: "From $50", featured: false },
  { id: "gardening", name: "Garden help", category: "Landscaping", icon: "♧", color: "green", description: "Planting, weeding, and a little extra care for your garden.", price: "From $40", featured: false },
  { id: "other", name: "Something else", category: "Other", icon: "＋", color: "lavender", description: "Have a different one-time job in mind? Tell us what you need.", price: "Describe your job", featured: false }
];

const SAMPLE_JOBS = [
  { id: "job-1", serviceId: "snow", title: "Driveway & front steps", category: "Snow removal", pay: "$55", distance: "1.2 mi away", timing: "After snowfall", details: "Single-car driveway and front walkway. Shovel and salt, please.", tag: "POPULAR" },
  { id: "job-2", serviceId: "lawn", title: "Mow a medium-sized lawn", category: "Lawn care", pay: "$65", distance: "2.4 mi away", timing: "This week", details: "Front and back lawn. Homeowner has a gate at the side of the house.", tag: "FLEXIBLE" },
  { id: "job-3", serviceId: "yard", title: "Fall yard clean-up", category: "Yard clean-up", pay: "$90", distance: "3.1 mi away", timing: "Tomorrow afternoon", details: "Rake leaves from front and back yard, bag debris for curb pickup.", tag: "NEW" }
];
