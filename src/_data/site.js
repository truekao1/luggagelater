/**
 * Site-wide config. `url` is the deploy switch (no trailing slash).
 * Affiliate `url` stays empty until a program issues a tracked link;
 * templates then fall back to `publicUrl` as a plain link.
 */
const url = "https://truekao1.github.io/luggagelater";

export default {
  name: "LuggageLater",
  logoMark: "LL",
  url,
  pathPrefix: "/luggagelater/",
  updated: "2026-12-01",
  email: "azb31pt9@mail.grokbot.com",
  tagline: "Where to leave your bags between checkout and your flight or train.",
  eyebrow: "Luggage storage · official station and airport counters",
  homeHeading: "Checked out, flight tonight, bags in hand?",
  description:
    "Staffed luggage storage at train stations and airports, city by city: where the counter is, its hours, and its published price, copied from official pages and dated. Plus the app networks that cover the rest of town.",
  listingNoun: "Luggage storage",
  schemaType: "LocalBusiness",
  listingCaveat:
    "Hours and prices are copied from the operator's or station's own page on the date shown. Prices are labeled as listed on that date. Many airports have no storage at all — we say so when an official page shows none.",
  homeHow: [
    "Hotel checkout is at 11, the flight is at 9 p.m., and there is a full day to fill. Hotels will often hold bags for guests, but that only helps if your day is near the hotel, and some major airports, such as Newark, list no luggage storage at all. The official options that do exist are easy to miss.",
    "For each city we list the staffed counters that publish their location, hours, and price on an official page: Amtrak station baggage rooms, airport baggage-storage concessions, and similar. Beyond those, app-based networks place bags with local shops and hotels by the hour or day, which is often the closest option."
  ],
  about: [
    "LuggageLater is an independent directory. It does not store bags or take bookings.",
    "Listings come from official station, airport, and operator pages and are dated. Where an official source shows no luggage storage, we say that rather than guess."
  ],
  listYourBusiness:
    "Run a staffed luggage-storage counter in one of our cities? We list locations that publish their address, hours, and price on a public page.",
  footerNote:
    "Independent directory, not affiliated with Amtrak, any airport, or any storage operator. Hours and prices change; check the official page before you go. Never leave bags unattended.",
  ctaHeading: "Nearest drop-off, bookable now",
  ctaText:
    "If the station or airport counter is out of the way, app networks let you book a staffed shop or hotel near you, priced per bag per day:",
  disclosure:
    "LuggageLater may earn a commission if you book through an approved affiliate link, at no extra cost to you. Until a program approves us, the links below go to the company's public website and are not affiliate links.",
  affiliates: {
    bounce: {
      name: "Bounce",
      url: "",
      publicUrl: "https://bounce.com/",
      programUrl: "https://bounce.com/ls/affiliates",
      blurb: "luggage storage at shops and hotels in many US cities, booked online.",
    },
    luggageHero: {
      name: "LuggageHero",
      url: "",
      publicUrl: "https://luggagehero.com/",
      programUrl: "https://luggagehero.com/affiliate-program/",
      blurb: "hourly or daily bag storage with partner shops.",
    },
    radicalStorage: {
      name: "Radical Storage",
      url: "",
      publicUrl: "https://radicalstorage.com/",
      programUrl: "https://radicalstorage.com/affiliates",
      blurb: "luggage storage network with locations in thousands of cities.",
    },
  },
  guide: {
    url: "/guides/where-to-leave-luggage-after-hotel-checkout/",
    title: "Where to leave luggage after hotel checkout",
    navLabel: "After-checkout guide",
  },
};
