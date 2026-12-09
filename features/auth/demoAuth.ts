import type { AuthResult, User, UserRole } from "./types";

export interface DemoAccount {
  user: User;
  password: string;
}

export const demoAccounts: DemoAccount[] = [
  {
    user: { id: "demo-superadmin", firstName: "Sofia", lastName: "Admin", email: "superadmin@silong.test", mobileNumber: "+639171111111", role: "superadmin" },
    password: "password123",
  },
  {
    user: { id: "demo-landlord", firstName: "Mara", lastName: "Santos", email: "landlord@silong.test", mobileNumber: "+639172222222", role: "landlord" },
    password: "password123",
  },
  {
    user: { id: "demo-tenant", firstName: "Juan", lastName: "Dela Cruz", email: "tenant@silong.test", mobileNumber: "+639173333333", role: "tenant" },
    password: "password123",
  },
];

export function authenticateDemoUser(email: string, password: string): AuthResult {
  const account = demoAccounts.find((candidate) => candidate.user.email === email.trim().toLowerCase() && candidate.password === password);
  if (!account) return { success: false, message: "The email or password is incorrect." };
  return { success: true, message: `Welcome back, ${account.user.firstName}.`, user: account.user };
}

export function getRoleDestination(role: UserRole): string {
  if (role === "superadmin") return "/admin/dashboard";
  if (role === "landlord") return "/landlord/dashboard";
  return "/tenant/dashboard";
}
