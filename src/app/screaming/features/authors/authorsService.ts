import { Author } from "./types";

export const AUTHORS: Author[] = [
  {
    id: 1,
    name: "Mia Caldwell",
    bio: "Senior frontend engineer. Writes about TypeScript, React, and the architectures that make large apps maintainable.",
    avatar: "MC",
    postCount: 24,
  },
  {
    id: 2,
    name: "Jordan Park",
    bio: "CSS enthusiast and performance nerd. Believes good styling is an engineering discipline, not an afterthought.",
    avatar: "JP",
    postCount: 18,
  },
  {
    id: 3,
    name: "Ravi Sharma",
    bio: "Software architect. Passionate about domain-driven design, clean code, and systems that scale without drama.",
    avatar: "RS",
    postCount: 31,
  },
];

export function getAuthorById(id: number): Author | undefined {
  return AUTHORS.find((a) => a.id === id);
}
