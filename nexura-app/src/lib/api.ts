const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  const direct = localStorage.getItem('nexura_token');
  if (direct) return direct;
  try {
    const stored = localStorage.getItem('nexura-storage');
    if (stored) return JSON.parse(stored)?.state?.token ?? null;
  } catch {}
  return null;
}

export async function api<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || data?.detail || 'Request failed');
  return data;
}

export const authApi = {
  register: (body: { full_name: string; email: string; password: string }) =>
    api<{ user_id: string; message: string }>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) =>
    api<{ access_token: string; user: object }>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  verifyOtp: (body: { email: string; otp: string }) =>
    api<{ access_token: string; user: object }>('/auth/verify-otp', { method: 'POST', body: JSON.stringify(body) }),
};

export const analysisApi = {
  trigger: (body: { resume_text: string; jd_text: string }) =>
    api<{ analysis_id: string; status: string }>('/analyses', { method: 'POST', body: JSON.stringify(body) }),
  get: (id: string) => api<object>(`/analyses/${id}`),
};

export const roadmapApi = {
  generate: (body: { analysis_id: string; duration_days: number }) =>
    api<{ roadmap_id: string }>('/roadmaps', { method: 'POST', body: JSON.stringify(body) }),
  get: (id: string) => api<object>(`/roadmaps/${id}`),
  getActive: () => api<object>('/roadmaps/active'),
};

export const debugApi = {
  submit: (body: { language: string; code: string; problem_description?: string }) =>
    api<{ debug_id: string }>('/debug', { method: 'POST', body: JSON.stringify(body) }),
  get: (id: string) => api<object>(`/debug/${id}`),
};

export const scoreApi = {
  current: () => api<{ composite_score: number }>('/score/current'),
  recommendations: () => api<{ recommendations: { action: string; impact: number }[] }>('/score/recommendations'),
};
