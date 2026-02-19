export interface Doctor {
  id: number;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  expertise: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  imageUrl: string;
}