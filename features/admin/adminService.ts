export interface AdminOverviewUser { role: "tenant" | "landlord" | "superadmin"; status: "active" | "suspended"; }
export interface AdminOverviewListing { status: "approved" | "pending-review" | "rejected" | "draft"; }

export function getAdminOverview(users: AdminOverviewUser[], listings: AdminOverviewListing[]) {
  return {
    totalUsers: users.length,
    landlords: users.filter((user) => user.role === "landlord").length,
    tenants: users.filter((user) => user.role === "tenant").length,
    activeListings: listings.filter((listing) => listing.status === "approved").length,
    pendingListings: listings.filter((listing) => listing.status === "pending-review").length,
    rejectedListings: listings.filter((listing) => listing.status === "rejected").length,
  };
}
