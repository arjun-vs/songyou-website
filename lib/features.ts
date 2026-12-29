/** The features the site shows. Only list what the app really does. */
export type Feature = { title: string; text: string; image: string; alt: string; wide?: boolean };

export const features: Feature[] = [
  {
    title: "Made around you",
    text: "Tell SongYou the languages you listen in and the songs you love. Home fills with your mix, moods and picks that follow what you played last.",
    image: "/screenshots/home.webp",
    alt: "SongYou Home screen with My Mix, Continue listening and songs picked from what you played",
  },
  {
    title: "A player that feels like the song",
    text: "Big artwork, colours taken from the cover, and the controls you expect: shuffle, repeat, up next and sleep timer.",
    image: "/screenshots/player.webp",
    alt: "SongYou full-screen player with the Halo visualizer around the cover",
  },
  {
    title: "See your music move",
    text: "A visualizer that follows the real sound, in the colours of the cover. Five styles, full screen or on your lock screen. Turn it on when you want it.",
    image: "/screenshots/visualizer.webp",
    alt: "SongYou visualizer on the lock screen",
  },
  {
    title: "Lyrics, line by line",
    text: "Follow the words as they are sung. Lines in other scripts can also be shown in Latin letters so you can sing along.",
    image: "/screenshots/lyrics.webp",
    alt: "SongYou synced lyrics screen",
  },
  {
    title: "Start with a mood",
    text: "Energy, Relax, Focus, Feel good and more. One tap and the music matches how you feel.",
    image: "/screenshots/explore.webp",
    alt: "SongYou Explore screen with mood cards",
  },
  {
    title: "Your library, organised",
    text: "Playlists, songs on your phone, downloads for offline listening, and playlists brought in from a link.",
    image: "/screenshots/library.webp",
    alt: "SongYou Library screen",
  },
  {
    title: "Android Auto",
    text: "The same SongYou in your car: your mix, moods, library and queue, with lyrics for passengers.",
    image: "/screenshots/car-home.webp",
    alt: "SongYou on an Android Auto screen",
    wide: true,
  },
];
