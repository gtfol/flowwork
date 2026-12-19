// Saves waitlist signups to this site's D1 database.
interface Env {
  DB: D1Database;
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const body = (await request.json().catch(() => ({}))) as { email?: unknown; group?: unknown };
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))
    return Response.json({ error: 'Enter a valid email.' }, { status: 400 });
  const group = typeof body.group === 'string' ? body.group.slice(0, 100) : null;
  const { meta } = await env.DB.prepare(
    "INSERT INTO waitlist(email,group_name,source,created_at) VALUES(?,?,'web',?) ON CONFLICT(email) DO NOTHING",
  )
    .bind(email, group, new Date().toISOString())
    .run();
  return Response.json({ added: meta.changes > 0 });
};
