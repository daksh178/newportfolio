const SUPABASE_BASE_URL = (import.meta.env.VITE_SUPABASE_BASE_URL || "").replace(/\/+$/, "");
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(SUPABASE_BASE_URL && SUPABASE_ANON_KEY);

/** Submit a contact form inquiry to the Supabase `contact-inquiry` Edge Function. */
export async function submitContactInquiry(payload) {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase environment variables are not configured.");
  }

  const endpoint = `${SUPABASE_BASE_URL}/functions/v1/contact-inquiry`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || data?.ok === false) {
    throw new Error(data?.error || `Request failed with status ${response.status}`);
  }

  return data;
}
