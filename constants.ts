
import { Product, SocialLink } from './types';

export interface ExtendedSocialLink extends SocialLink {
  spotify: string;
  appleMusic: string;
  audiomack: string;
  boomplay: string;
}

export const SOCIAL_LINKS: ExtendedSocialLink = {
  instagram: 'https://instagram.com/kimc_ug',
  facebook: 'https://facebook.com/kimcugofficial',
  youtube: 'https://youtube.com/c/kimcug',
  soundcloud: 'https://soundcloud.com/kimcuganda',
  howwe: 'https://www.howwe.ug/KimC',
  mdundo: 'https://mdundo.com/a/201248',
  audiomack: 'https://audiomack.com/kim-c-uganda',
  spotify: 'https://open.spotify.com/artist/4hDk9I5p1Tz0X7t5k2k6f8',
  appleMusic: 'https://music.apple.com/ug/artist/kim-c/1500000000',
  boomplay: 'https://www.boomplay.com/artists/kimc'
};

export const SERVICES = [
  { id: 'vocal-training', name: 'Vocal Training', desc: 'Find your voice with professional coaching sessions.' },
  { id: 'song-writing', name: 'Song Writing', desc: 'Craft hit lyrics and melodies with Kim*C.' },
  { id: 'backing', name: 'Backing Vocals', desc: 'Professional harmonic layers for your recordings.' },
  { id: 'mixing-mastering', name: 'Mixing & Mastering', desc: 'Industry-standard sonic clarity and loudness.' },
  { id: 'production-lessons', name: 'Production Lessons', desc: 'Learn the craft: FL Studio, Pro Tools, and more.' },
  { id: 'audio-production', name: 'Audio Production', desc: 'Full-track arrangement and hit-making beats.' }
];

export const GENRES = ['AFRO', 'DANCEHALL', 'RAGGA', 'SOUL', 'ZOUK', 'HIPHOP'];

export const PRODUCTS: Product[] = [
  {
    id: '2025-1',
    name: 'Mbigatamu nga tebiwera',
    price: 150000,
    category: 'Digital Master 2025',
    image: 'https://images.unsplash.com/photo-1459749411177-042180ceea72?auto=format&fit=crop&q=80&w=800',
    description: 'The definitive 2025 Afro-Dancehall anthem. A high-energy track from Sound Box Records.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: '2025-2',
    name: 'Nkwagala Bisinga',
    price: 150000,
    category: 'Digital Master 2025',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800',
    description: 'A soulful 2025 reggae ballad exploring deep love and connection.',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: '2024-album',
    name: "It's Ok (Full Album)",
    price: 750000,
    category: 'Album Bundle 2024',
    image: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=800',
    description: 'The monumental 2024 album featuring "Tetwelumya" and "Guwooma".',
  }
];
