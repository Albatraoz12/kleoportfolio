export interface Project {
  id: number;
  slug: string;
  title: string;
  cardImage: string;
  introImg?: string;
  sideTitle?: string;
  Introduction?: string;
  Role?: string;
  Impact?: string;
  Features?: string;
  Images?: { title: string; image: string }[];
}
