
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  audioUrl?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SocialLink {
  instagram: string;
  facebook: string;
  youtube: string;
  soundcloud: string;
  howwe: string;
  mdundo: string;
}
