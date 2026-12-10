import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !serviceRoleKey) {
    return json({ ok: false, error: "Server configuration missing" }, 500);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON payload" }, 400);
  }

  // Silent success for honeypot-filled bot submissions
  const honeypot = typeof payload.website === "string" ? payload.website.trim() : "";
  if (honeypot.length > 0) {
    return json({ ok: true, message: "Inquiry received" }, 201);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return json({ ok: false, error: "Name must be between 2 and 120 characters." }, 400);
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return json({ ok: false, error: "Please provide a valid email address." }, 400);
  }
  if (subject.length < 3 || subject.length > 200) {
    return json({ ok: false, error: "Subject must be between 3 and 200 characters." }, 400);
  }
  if (message.length < 20 || message.length > 5000) {
    return json({ ok: false, error: "Message must be between 20 and 5000 characters." }, 400);
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false },
  });

  const userAgent = req.headers.get("user-agent")?.slice(0, 300) ?? null;

  const { data, error } = await supabase
    .from("contact_inquiries")
    .insert({
      name,
      email,
      subject,
      message,
      status: "new",
      source: "portfolio-contact",
      user_agent: userAgent,
    })
    .select("id, created_at")
    .single();

  if (error) {
    console.error("Failed to store contact inquiry:", error.message);
    return json({ ok: false, error: "Unable to save inquiry right now." }, 500);
  }

  return json(
    {
      ok: true,
      id: data.id,
      createdAt: data.created_at,
      message: "Inquiry saved successfully.",
    },
    201
  );
});
