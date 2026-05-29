export interface Texture {
  id: string;
  name: string;
  imgUrl: string;
  description: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  price: number;
  size: string;
  imgUrl: string;
  desc: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Collection {
  id: string;
  title: string;
  titleRu: string;
  subtitle: string;
  description: string;
  badge: string;
  priceFrom: number;
  textureCover: string;
  bannerImg: string;
  textures: Texture[];
  items: CollectionItem[];
  specs: Spec[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  imgUrl: string;
  category: "Facade" | "Interior" | "Commercial";
  categoryRu: string;
  tags: string[];
}

export interface QuizAnswer {
  application: string; // 'Facade' | 'Interior'
  texture: string;    // 'Stone' | 'Concrete' | 'Wood'
  phone: string;
}

export interface CalcState {
  materialId: string;
  area: number;
  application: string;
  format: string;
  hasSealant: boolean;
  hasInstallation: boolean;
  hasCustomColor: boolean;
}
