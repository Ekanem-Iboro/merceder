import { api } from "@/lib/api";

export interface Lead {
  id: string;
  name: string;
  email: string;
  type: string;
  message: string;
  status: "New" | "Contacted" | "Closed";
  date: string;
}

export interface Service {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: string[];
  pricingNote: string;
  ctaLink: string;
  status: "Active" | "Inactive";
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  status: "Draft" | "Published";
  date: string;
  metaTitle: string;
  metaDescription: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Support";
  status: "Active" | "Inactive";
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  instagram: string;
  linkedin: string;
  twitter: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  notificationsEnabled: boolean;
  notifyNewLead: boolean;
  notifyNewInquiry: boolean;
  notifyContactForm: boolean;
  notificationEmail: string;
}

export interface ContentData {
  homepage: {
    heroHeadline: string;
    heroSubtext: string;
    ctaPrimary: string;
    ctaSecondary: string;
    featuredServices: string[];
    showTestimonials: boolean;
    testimonials: { quote: string; name: string; role: string }[];
  };
  about: {
    founderName: string;
    founderTitle: string;
    founderBio: string;
    skills: string[];
    vision: string;
    values: { title: string; description: string }[];
  };
  training: {
    title: string;
    description: string;
    modules: { title: string; description: string }[];
    ctaText: string;
    ctaLink: string;
    learnItems: { icon: string; title: string; description: string }[];
  };
  ecosystem: {
    brands: {
      name: string;
      tagline: string;
      description: string;
      link: string;
    }[];
  };
}

// Leads
export async function getLeads(): Promise<Lead[]> {
  return await api.leads.list();
}

// Services
export async function getServices(): Promise<Service[]> {
  return await api.services.list();
}

// Blog Posts
export async function getBlogPosts(): Promise<BlogPost[]> {
  return await api.blog.list();
}

// Users
export async function getUsers(): Promise<User[]> {
  return await api.users.list();
}

export async function addUser(user: Omit<User, "id">) {
  await api.users.create(user);
}

export async function updateUser(id: string, updates: Partial<User>) {
  await api.users.update(id, updates);
}

export async function deleteUser(id: string) {
  await api.users.delete(id);
}

// Settings
export async function getSettings(): Promise<SiteSettings> {
  return await api.settings.get();
}

export async function saveSettings(settings: SiteSettings) {
  await api.settings.update(settings);
}

// Content
export async function getContent(): Promise<ContentData> {
  return await api.content.get();
}

export async function updateContentSection<K extends keyof ContentData>(
  section: K,
  data: ContentData[K],
) {
  await api.content.updateSection(section, data);
}

// Auth
export function isAuthenticated(): boolean {
  return !!localStorage.getItem("mazeeda_auth_token");
}

export async function login(email: string, password: string): Promise<boolean> {
  try {
    const res = await api.auth.login(email, password);
    localStorage.setItem("mazeeda_auth", "true");
    localStorage.setItem("mazeeda_auth_token", res.token);
    localStorage.setItem("mazeeda_auth_user", JSON.stringify(res.user));
    return true;
  } catch {
    return false;
  }
}

export function logout() {
  localStorage.removeItem("mazeeda_auth");
  localStorage.removeItem("mazeeda_auth_user");
  localStorage.removeItem("mazeeda_auth_token");
}

export function getAuthUser() {
  try {
    return JSON.parse(localStorage.getItem("mazeeda_auth_user") || "{}");
  } catch {
    return null;
  }
}
