// ── MODEL ──────────────────────────────────
// Pure data + async fetch. Zero UI knowledge.

export interface UserModel {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar: string;
  stats: { posts: number; followers: number; following: number };
}

export const USERS: UserModel[] = [
  {
    id: 1,
    name: "Alex Rivera",
    email: "alex.rivera@example.com",
    role: "Senior Engineer",
    avatar: "AR",
    stats: { posts: 142, followers: 3840, following: 211 },
  },
  {
    id: 2,
    name: "Jordan Kim",
    email: "jordan.kim@example.com",
    role: "Product Designer",
    avatar: "JK",
    stats: { posts: 87, followers: 1290, following: 430 },
  },
  {
    id: 3,
    name: "Morgan Chen",
    email: "morgan.chen@example.com",
    role: "Engineering Manager",
    avatar: "MC",
    stats: { posts: 63, followers: 5120, following: 89 },
  },
];

export async function fetchUser(id: number): Promise<UserModel> {
  // Simulate network latency
  await new Promise((res) => setTimeout(res, 800));
  const user = USERS.find((u) => u.id === id);
  if (!user) throw new Error(`User ${id} not found`);
  return user;
}
