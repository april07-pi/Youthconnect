// API client for YouthFlow backend
const API_BASE = "/api";

export async function fetchJobs() {
  const response = await fetch(`${API_BASE}/jobs`);
  if (!response.ok) throw new Error("Failed to fetch jobs");
  return response.json();
}

export async function fetchCourses() {
  const response = await fetch(`${API_BASE}/courses`);
  if (!response.ok) throw new Error("Failed to fetch courses");
  return response.json();
}

export async function fetchUserProgress(userId: string) {
  const response = await fetch(`${API_BASE}/progress/${userId}`);
  if (!response.ok) throw new Error("Failed to fetch user progress");
  return response.json();
}

export async function updateUserProgress(data: {
  userId: string;
  courseId: number;
  progress: number;
  currentModule: number;
}) {
  const response = await fetch(`${API_BASE}/progress`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to update progress");
  return response.json();
}

export async function fetchUser(userId: string) {
  const response = await fetch(`${API_BASE}/user/${userId}`);
  if (!response.ok) throw new Error("Failed to fetch user");
  return response.json();
}

export async function generateBusinessKit(data: {
  businessName: string;
  businessType: string;
  userId?: string;
}) {
  const response = await fetch(`${API_BASE}/ai/generate-kit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to generate business kit");
  return response.json();
}

export async function fetchAIRecommendation(data: {
  userSkillType: string;
  userLevel: number;
  localJobs: Array<{ type: string; count: number }>;
}) {
  const response = await fetch(`${API_BASE}/ai/recommendation`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error("Failed to fetch recommendation");
  return response.json();
}

export async function fetchBusinessKits(userId: string) {
  const response = await fetch(`${API_BASE}/business-kits/${userId}`);
  if (!response.ok) throw new Error("Failed to fetch business kits");
  return response.json();
}

export async function fetchMarketAnalysis() {
  const response = await fetch(`${API_BASE}/ai/market-analysis`);
  if (!response.ok) throw new Error("Failed to fetch market analysis");
  return response.json();
}

export async function createJob(data: {
  title: string;
  description: string;
  location: string;
  price: number;
  priceDisplay: string;
  type: string;
  isUrgent: boolean;
}) {
  const response = await fetch(`${API_BASE}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, status: "open" }),
  });
  if (!response.ok) throw new Error("Failed to create job");
  return response.json();
}

export async function fetchWSStatus() {
  const response = await fetch(`${API_BASE}/ws/status`);
  if (!response.ok) throw new Error("Failed to fetch WS status");
  return response.json();
}
