export const ORG = { name: "Lost Property Desk", parent: "University of Buea", initials: "UB" };

export const TINTS = ["#D6DFEA", "#EBDDC9", "#D6E5D9", "#E6DAEE"] as const;

export type ItemStatus = "Unclaimed" | "Claim" | "Overdue" | "Returned";
export type OrgItem = { id: string; title: string; shelf: string; held: number; status: ItemStatus; tint: number; category: string; loggedBy: string };

export const ITEMS: OrgItem[] = [
  { id: "1", title: "Black leather wallet", shelf: "Shelf B2", held: 2, status: "Unclaimed", tint: 0, category: "Wallets", loggedBy: "Joel N." },
  { id: "2", title: "Student ID card", shelf: "Shelf A1", held: 5, status: "Claim", tint: 1, category: "Documents", loggedBy: "Joel N." },
  { id: "3", title: "Grey backpack", shelf: "Shelf C3", held: 9, status: "Unclaimed", tint: 2, category: "Bags", loggedBy: "Esther M." },
  { id: "4", title: "Water bottle, blue", shelf: "Shelf B1", held: 33, status: "Overdue", tint: 3, category: "Other", loggedBy: "Joel N." },
  { id: "5", title: "Calculator", shelf: "Shelf A2", held: 12, status: "Unclaimed", tint: 0, category: "Other", loggedBy: "Esther M." },
];

export type OrgClaim = { id: string; itemId: string; item: string; name: string; initials: string; when: string; answers: string; status: "New" | "Needs info" | "Approved" | "Declined"; tint: number };

export const CLAIMS: OrgClaim[] = [
  { id: "c1", itemId: "2", item: "Student ID card", name: "Daniel T.", initials: "DT", when: "12m ago", answers: "3 answers", status: "New", tint: 1 },
  { id: "c2", itemId: "1", item: "Black leather wallet", name: "Amina M.", initials: "AM", when: "1h ago", answers: "3 answers", status: "New", tint: 0 },
  { id: "c3", itemId: "3", item: "Grey backpack", name: "Paul K.", initials: "PK", when: "Yesterday", answers: "2 answers", status: "Needs info", tint: 2 },
];

export type Thread = { id: string; name: string; initials: string; tint: number; about: string; last: string; time: string; unread: boolean; unassigned?: boolean };

export const THREADS: Thread[] = [
  { id: "c1", name: "Daniel T.", initials: "DT", tint: 0, about: "Claim, Student ID card", last: "My signature and the faculty stamp.", time: "2m", unread: true },
  { id: "c2", name: "Amina M.", initials: "AM", tint: 1, about: "Claim, Black leather wallet", last: "Is it still at the desk?", time: "1h", unread: true },
  { id: "c3", name: "Paul K.", initials: "PK", tint: 3, about: "Question, Grey backpack", last: "Can I collect on Saturday?", time: "3h", unread: false, unassigned: true },
  { id: "c4", name: "Marie N.", initials: "MN", tint: 2, about: "Returned, Calculator", last: "Thank you so much!", time: "Mon", unread: false },
];

export const MEMBERS = [
  { id: "m1", name: "Esther M.", initials: "EM", email: "esther@ub.edu", role: "Admin", tint: 0 },
  { id: "m2", name: "Joel N.", initials: "JN", email: "joel@ub.edu", role: "Staff", tint: 1 },
  { id: "m3", name: "Carine T.", initials: "CT", email: "Invite sent", role: "Pending", tint: 2 },
] as const;

export const WEEK = [4, 6, 3, 8, 5, 7, 4];
export const CATEGORY_COUNTS: [string, number][] = [["Wallets", 12], ["Bags", 9], ["Cards", 8], ["Other", 9]];
export const CATEGORIES = ["Wallets", "Bags", "Cards", "Keys", "Other"];
