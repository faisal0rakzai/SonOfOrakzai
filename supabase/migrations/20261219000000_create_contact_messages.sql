-- Contact form submissions are written only by the server-side Vercel handler.
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Keep contact submissions private from browser roles; the server's service_role key bypasses RLS.
REVOKE ALL ON TABLE public.contact_messages FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public.contact_messages_id_seq FROM PUBLIC, anon, authenticated;
GRANT INSERT, SELECT ON TABLE public.contact_messages TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.contact_messages_id_seq TO service_role;
