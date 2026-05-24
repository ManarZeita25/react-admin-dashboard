export type AccessRole = "admin" | "manager" | "user";

export type TeamMember = {
  id: number;
  name: string;
  email: string;
  age: number;
  phone: string;
  role: AccessRole;
};
