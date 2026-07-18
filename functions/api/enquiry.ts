interface Env {
  CONTACT_WEBHOOK_URL?: string
}

type Enquiry = {
  name?: unknown
  email?: unknown
  phone?: unknown
  goal?: unknown
  source?: unknown
}

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })

const text = (value: unknown, maxLength: number) => typeof value === 'string' ? value.trim().slice(0, maxLength) : ''

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.CONTACT_WEBHOOK_URL) {
    return json({ error: 'Enquiries are not configured yet.' }, 503)
  }

  let body: Enquiry
  try {
    body = await request.json() as Enquiry
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }

  const enquiry = {
    name: text(body.name, 120),
    email: text(body.email, 254),
    phone: text(body.phone, 40),
    goal: text(body.goal, 120),
    source: text(body.source, 40) || 'website',
    submittedAt: new Date().toISOString(),
  }

  if (!enquiry.name || !enquiry.phone || !/^\S+@\S+\.\S+$/.test(enquiry.email) || !enquiry.goal) {
    return json({ error: 'Please complete all required fields.' }, 400)
  }

  try {
    const upstream = await fetch(env.CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enquiry),
    })
    if (!upstream.ok) throw new Error('Webhook did not accept request')
  } catch {
    return json({ error: 'Unable to submit enquiry.' }, 502)
  }

  return json({ ok: true })
}
