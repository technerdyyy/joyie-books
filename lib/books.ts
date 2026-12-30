/** A photo for the dedication page. Four couples appear on the covers: "hug", "heart" and "kiss" are one couple, the rest one each. */
export type Photo = "hug" | "heart" | "kiss" | "cafe" | "beach" | "duo";

/** `photo` shows the couple on the cover, in the same pose where there is one. Covers with no photo use any. */
export type Book = { slug: string; title: string; color: string; line: string; photo: Photo };

// Every Valentine cover, by collection. Artwork lives in public/covers/<slug>.webp
export const COLLECTIONS: Record<string, Book[]> = {
  "Just us": [
    { slug: "love-you-more", title: "Love You More", color: "#e0313f", line: "Your photo in a lace heart", photo: "duo" },
    { slug: "my-person", title: "My Person", color: "#fdc5db", line: "One taped-up instant photo", photo: "hug" },
    { slug: "our-story", title: "Our Story", color: "#a6dcf2", line: "Two photo booth strips", photo: "kiss" },
    { slug: "heart-to-heart", title: "Heart to Heart", color: "#ffe4e3", line: "A pair of gold lockets", photo: "kiss" },
    { slug: "forever-us", title: "Forever Us", color: "#7a1230", line: "Your photo as a postage stamp", photo: "beach" },
    { slug: "perfect-match", title: "Perfect Match", color: "#fff8eb", line: "A matchbox with heart matches", photo: "hug" },
    { slug: "love-at-first-sight", title: "Love at First Sight", color: "#ffedb0", line: "Heart-shaped sunglasses", photo: "heart" },
    { slug: "better-together", title: "Better Together", color: "#9fd8cb", line: "Two pieces of one puzzle", photo: "hug" },
  ],
  "Sweet things": [
    { slug: "sweet-on-you", title: "Sweet on You", color: "#bee3da", line: "A photo on top of the cake", photo: "heart" },
    { slug: "my-sweet-treat", title: "My Sweet Treat", color: "#bfe3f5", line: "A pink sprinkle donut", photo: "heart" },
    { slug: "my-honey", title: "My Honey", color: "#fef1b3", line: "A honey jar and two bees", photo: "hug" },
    { slug: "melt-my-heart", title: "Melt My Heart", color: "#ffb3c7", line: "A cone with a cherry on top", photo: "heart" },
    { slug: "perfect-blend", title: "Perfect Blend", color: "#ffcdb8", line: "For the coffee dates", photo: "cafe" },
    { slug: "crazy-for-you", title: "Crazy for You", color: "#aadccb", line: "A gumball machine for two", photo: "heart" },
    { slug: "movie-night", title: "Movie Night", color: "#8dd0e8", line: "Popcorn and a ticket", photo: "hug" },
    { slug: "two-peas-in-a-pod", title: "Two Peas in a Pod", color: "#fdc5db", line: "One photo for each pea", photo: "duo" },
  ],
  "Adventures": [
    { slug: "our-adventure", title: "Our Adventure", color: "#8fd0c5", line: "A well-traveled suitcase", photo: "beach" },
    { slug: "on-cloud-nine", title: "On Cloud Nine", color: "#a6dcf2", line: "The view from your window seat", photo: "beach" },
    { slug: "to-the-moon-and-back", title: "To the Moon & Back", color: "#6c7bd0", line: "A crescent moon and a rocket", photo: "kiss" },
    { slug: "along-for-the-ride", title: "Along for the Ride", color: "#bfe3f2", line: "A packed camper van", photo: "cafe" },
    { slug: "up-and-away", title: "Up & Away", color: "#ffedb0", line: "A heart hot air balloon", photo: "duo" },
    { slug: "out-of-this-world", title: "Out of This World", color: "#1b1f4b", line: "Your own ringed planet", photo: "kiss" },
    { slug: "rain-or-shine", title: "Rain or Shine", color: "#a9bae3", line: "One umbrella, raining hearts", photo: "hug" },
    { slug: "my-whole-world", title: "My Whole World", color: "#14263f", line: "The two of you in a snow globe", photo: "kiss" },
  ],
  "Playful": [
    { slug: "love-mixtape", title: "Love Mixtape", color: "#ffd166", line: "A cassette with your photo label", photo: "cafe" },
    { slug: "my-fave-show", title: "My Fave Show", color: "#7a1230", line: "Now showing: you two", photo: "cafe" },
    { slug: "on-repeat", title: "On Repeat", color: "#d2c5f2", line: "Your photo as the album art", photo: "heart" },
    { slug: "my-player-two", title: "My Player Two", color: "#ffe08a", line: "A pink handheld console", photo: "heart" },
    { slug: "picture-perfect", title: "Picture Perfect", color: "#ffedb0", line: "Fresh out of the camera", photo: "cafe" },
    { slug: "i-pick-you", title: "I Pick You", color: "#f9a9c4", line: "The best prize in the claw machine", photo: "heart" },
    { slug: "love-story", title: "Love Story", color: "#f2586a", line: "A clapperboard for your film", photo: "cafe" },
    { slug: "lucky-in-love", title: "Lucky in Love", color: "#f9a3be", line: "Queen and king of hearts", photo: "hug" },
  ],
  "For always": [
    { slug: "home-is-you", title: "Home Is You", color: "#cfe6c6", line: "A little house with a red door", photo: "hug" },
    { slug: "grow-old-with-me", title: "Grow Old With Me", color: "#bee3f5", line: "A heart-shaped tree", photo: "duo" },
    { slug: "my-sunshine", title: "My Sunshine", color: "#fdc5db", line: "A sunflower with your photo inside", photo: "heart" },
    { slug: "bear-hugs", title: "Bear Hugs", color: "#fbc4d4", line: "A teddy who keeps your photo safe", photo: "hug" },
    { slug: "every-second", title: "Every Second", color: "#f9876b", line: "An alarm clock set to you", photo: "kiss" },
    { slug: "love-in-bloom", title: "Love in Bloom", color: "#bfd8f7", line: "Tulips in a photo vase", photo: "heart" },
    { slug: "my-best-gift", title: "My Best Gift", color: "#e0313f", line: "Your photo in a wrapped box", photo: "kiss" },
    { slug: "love-potion", title: "Love Potion", color: "#4a2b6b", line: "A corked bottle of pink potion", photo: "kiss" },
  ],
  "No photo on the cover": [
    { slug: "love-letters", title: "Love Letters", color: "#ffc3d7", line: "An open envelope", photo: "kiss" },
    { slug: "be-mine", title: "Be Mine", color: "#e5344e", line: "A box of chocolates", photo: "heart" },
    { slug: "you-and-me", title: "You & Me", color: "#fff3df", line: "Two cherries, one bow", photo: "hug" },
    { slug: "date-night", title: "Date Night", color: "#14263f", line: "Candlelight and two glasses", photo: "kiss" },
    { slug: "love-birds", title: "Love Birds", color: "#a9d4f5", line: "A pair of swans", photo: "hug" },
    { slug: "my-valentine", title: "My Valentine", color: "#d2c5f2", line: "A bunch of tulips", photo: "heart" },
  ],
};

export const ALL_BOOKS = Object.values(COLLECTIONS).flat();

export const bySlug = (slug: string): Book => {
  const book = ALL_BOOKS.find((b) => b.slug === slug);
  if (!book) throw new Error(`Unknown book: ${slug}`);
  return book;
};

export const isDark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 < 150;
};
