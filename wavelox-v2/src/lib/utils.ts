export const cn = (...classes: string[]) => classes.filter(Boolean).join(' ');

// Scalable for future backend: e.g., API calls
export const apiFetch = async (endpoint: string) => {
  // Placeholder for fetch with Supabase/Firebase
  return fetch(`/api${endpoint}`);
};
