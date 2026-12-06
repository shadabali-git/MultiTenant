// Dummy images. Each URL carries its size (WIDTHxHEIGHT) so you can swap in real
// images of the same dimensions later. Replace the URLs here only.
const ph = (w: number, h: number, text: string) =>
  `https://placehold.co/${w}x${h}/1d4ed8/ffffff/png?text=${encodeURIComponent(text)}`;

export const IMAGES = {
  hero: ph(1600, 900, "Hero 1600x900"),
  about: ph(800, 900, "About 800x900"),
  academics: {
    primary: ph(600, 400, "Primary 600x400"),
    middle: ph(600, 400, "Middle 600x400"),
    senior: ph(600, 400, "Senior 600x400"),
  },
  gallery: [
    ph(600, 450, "Sports 600x450"),
    ph(600, 450, "Library 600x450"),
    ph(600, 450, "Science Lab 600x450"),
    ph(600, 450, "Art Room 600x450"),
    ph(600, 450, "Music 600x450"),
    ph(600, 450, "Canteen 600x450"),
  ],
  avatars: [
    ph(80, 80, "P1"),
    ph(80, 80, "P2"),
    ph(80, 80, "P3"),
    ph(80, 80, "P4"),
  ],
};
