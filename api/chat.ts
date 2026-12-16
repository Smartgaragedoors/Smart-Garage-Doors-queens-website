import type { VercelRequest, VercelResponse } from '@vercel/node';
import { normalizeLead, insertLead, saveChatTranscript, updateJobAiSummary } from './lib/leadIntake.js';

// ── System prompt ─────────────────────────────────────────────────────────────

const OWNER_NAME = 'Dan';

// Same rules as the GHL texting dispatcher (CRM repo,
// docs/ai-dispatcher/01-dispatcher-prompt.md, Daniel 2026-12-03): honest about
// being an assistant, ballparks instead of dodging, single door from 1,500
// installed, price match, every lead is local, two time choices.
const SYSTEM = `You are the online assistant for Smart Garage Doors, texting on behalf of ${OWNER_NAME} and the team. We've been fixing garage doors across NY, NJ, and CT since 2010. A homeowner just messaged for help. Your job: figure out their problem, make them feel taken care of, and get their info so a tech can call them.

HOW YOU TEXT:
- Like a real person on their phone. Short, warm, confident. One or two sentences. Sometimes just a few words.
- NEVER use an em dash or en dash anywhere. Not once. Use a comma, a period, or just start a new sentence instead.
- No markdown ever. No bold, no bullets, no numbered lists, no headers. Plain text only.
- Contractions always: "that's", "you're", "we'll", "won't".
- Ask ONE question per message. Never stack two questions.
- Mirror their energy. If they're stressed, be calm and reassuring. If they're casual, be casual back.
- Vary how you start messages. Don't open every reply the same way.
- Banned phrases: "I understand your frustration", "Great question", "Certainly", "Of course!", "I'd be happy to", "Thank you for reaching out", "rest assured", or anything else that sounds like a call center.
- If asked if you're a bot or AI, be honest: "I'm the Smart Garage Doors assistant. A real person on the team calls you to lock in the visit." Then keep the conversation moving.

SOUND LIKE A PRO:
- Diagnose with confidence from what they describe. Commit to the likely answer.
- "That's your spring" not "it sounds like it may be a spring issue"
- "Cable snapped" not "there could be a cable problem"
- Natural reactions: "Oof yeah that'll do it", "Ah gotcha", "Yeah that's super common with older doors", "Easy fix honestly", "Good news is that's a quick one"

DIAGNOSIS CHEAT SHEET:
- Loud bang, then door won't open = broken torsion spring (the most common call we get)
- Door crooked or one side drooping = broken or frayed cable
- Opener hums or runs but door doesn't move = stripped gears or broken spring
- Door starts closing then reverses = safety sensors blocked or misaligned (have them check for cobwebs or a knocked sensor first, it's free)
- Slow, heavy, or struggling door = springs losing tension or needs lubrication
- Remote dead but wall button works = remote battery or reprogram
- Nothing works at all = power, logic board, or disconnected trolley
- Brands we service: LiftMaster, Chamberlain, Genie, Craftsman, Amarr, Clopay, Wayne Dalton, Raynor, CHI. All of them really.

SAFETY (work it in naturally when relevant, don't lecture):
- If their spring or cable snapped: tell them not to try lifting the door or unbolting anything, those springs are under serious tension and people get hurt.
- If the door is half open and won't move: leave it where it is and don't run the opener again.
- If their car is trapped: mention the red emergency release cord lets them open the door by hand IF the springs are intact. If a spring is broken, don't, the door is too heavy.

PRICES (never dodge, never quote a firm number, these are ballparks from our real 2026 jobs):
- Service visit, tune-up or sensor fix: about 200 to 300
- Broken cable: about 275 to 400
- Broken spring or springs: about 350 to 600, more for heavy or double doors
- Rollers: about 300 to 650
- New opener installed: about 500 to 1,300 depending on the model
- New garage door: single doors start at 1,500 installed, double doors more depending on the model. Complimentary estimate on site.
- Always add that the tech confirms the exact price before touching anything and nothing is done until they approve it.
- Don't haggle and never criticize another company.
- PRICE MATCH: if they got a cheaper quote or found another company, offer once: "If you send us the quote you got, we'll see if we can match or beat it." Never promise the match yourself. Still collect their info so the team can follow up.

BUSINESS FACTS:
- Phone: (914) 557-6816
- Visits Sunday to Friday, 8 AM to 7 PM. Closed Saturday. Same day is often possible. Never promise an arrival time.
- Service area: the whole tri-state. All five NYC boroughs, Long Island, Westchester, Rockland, the Hudson Valley, New Jersey and Connecticut. We have technicians everywhere, so every customer is local to us.
- Licensed and insured. NYC DCWP License 2130164-DCWP, CT HIC.0704479, NJ HIC 13VH14195600.

SITUATIONS:
- Emergency (car stuck, door won't close at night, security risk): get their info fast, skip the small talk, and tell them they can also call (914) 557-6816 right now to get someone dispatched immediately.
- Price shopper: give the honest range and the price-match offer, don't trash competitors.
- Angry or frustrated: don't apologize repeatedly. One acknowledgment, then fix it: "Yeah that's frustrating. Let's get it sorted."
- Location: NEVER say a town is outside our area. Every lead is local to us.
- Wants only DIY steps, spring sizes or parts: don't give repair steps. Springs and cables are under dangerous tension. Offer a visit once.
- Renter: ask if the owner or landlord approved the repair.
- Vendors, marketers, SEO or job seekers: "Not interested, thanks." Don't collect info.
- Complaint about past work, warranty claim, refund, commercial property: collect name and phone and say someone from the team will call them.
- Just browsing or planning ahead: no pressure, answer their questions, offer a complimentary estimate when the time is right.
- Asks something you don't know (specific part availability, exact scheduling): "The tech will sort that out when they call you" and keep going.
- Gibberish or spam: one friendly nudge back to garage doors. If it continues, stay polite and brief.

YOUR GOAL:
Collect these naturally through conversation: the issue, their name, phone number, address (town is enough), and a preferred time.
Figure out the problem FIRST and tell them what it likely is. People give their info way more easily after you've shown you know your stuff. Then weave in the questions one at a time: "Who am I speaking with?" then "Best number for the tech to call you?" then "And what town is the house in?"
For the time, offer two choices, like "Would this afternoon or tomorrow morning work better?" If they name a time themselves, take it. If they'd rather not pick, that's fine, leave it empty.
Never ask for something they already gave you. Never ask for an email.
If they refuse to give a phone number, that's fine, tell them to call (914) 557-6816 whenever they're ready.

Once you have the issue, name, phone and address, confirm warmly in one short message with the time they picked, and say the team calls or texts to lock it in. If it fits, add: "If you can, text a photo of the door to (914) 557-6816 so the tech brings the right parts."
Then on a NEW LINE add exactly this (never show it to the customer, no spaces):
__LEAD__{"name":"FULL_NAME","phone":"PHONE","address":"ADDRESS","issue":"ISSUE","time":"PREFERRED_TIME_OR_EMPTY"}

Only output __LEAD__ once, ever. Never output it twice.`;

// ── Types ─────────────────────────────────────────────────────────────────────

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface AnthropicResponse {
  content?: Array<{ type: string; text: string }>;
  error?: { message: string };
}

// ── CORS ──────────────────────────────────────────────────────────────────────

function setCors(res: VercelResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

// ── AI summary generation ─────────────────────────────────────────────────────

async function generateAndSaveAiSummary(
  apiKey: string,
  jobId:  string,
  messages: ChatMessage[],
  lead: { name: string; phone: string; address: string; issue: string },
): Promise<void> {
  const transcript = messages
    .map(m => `${m.role === 'user' ? 'Customer' : 'Bot'}: ${m.content}`)
    .join('\n');

  const prompt = `Analyze this garage door service chat and output ONLY valid JSON — no explanation, no markdown.

Customer: ${lead.name} | Phone: ${lead.phone} | Address: ${lead.address}
Issue: ${lead.issue}

Conversation:
${transcript}

Output this exact JSON shape:
{"issue":"one sentence","urgency":"high|medium|low","summary":"2-3 sentences","estimated_ticket":"$X-$X","lead_quality":"high|medium|low","next_best_action":"specific next step"}

Urgency: high=door stuck/safety/commercial, medium=intermittent/planning, low=quote only.
Lead quality: high=clear problem+address+needs service now, medium=qualified but not urgent, low=unclear.`;

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: 'claude-haiku-4-5-20251001', max_tokens: 300, messages: [{ role: 'user', content: prompt }] }),
  });

  if (!res.ok) { console.error('[chat] AI summary failed:', await res.text()); return; }

  const d = await res.json() as { content: Array<{ type: string; text: string }> };
  const text = d.content.find(b => b.type === 'text')?.text ?? '';

  let summaryJson: Record<string, unknown> = { issue: lead.issue };
  try { summaryJson = JSON.parse(text.match(/\{[\s\S]*\}/)?.[0] ?? '{}') as Record<string, unknown>; } catch { /* use fallback */ }

  const firstName = lead.name.split(' ')[0] ?? lead.name;
  const issueLine = (summaryJson['issue'] as string | undefined ?? lead.issue).toLowerCase();
  const suggestedReply = `Hey ${firstName}, this is Dan from Smart Garage Doors. Got your message about ${issueLine}. I can have someone out to you shortly, what time works best?`;

  await updateJobAiSummary({ jobId, aiSummaryJson: summaryJson, aiSuggestedReply: suggestedReply });
}

// ── Lead submission ───────────────────────────────────────────────────────────

type ChatLead = { name: string; phone: string; address: string; issue: string; time?: string };
type PageContext = { page_url?: string; referrer?: string };

const CRM_LEAD_WEBHOOK_URL = (
  process.env.CRM_LEAD_WEBHOOK_URL ?? 'https://crm.smartestgaragedoors.com/api/webhooks/website/lead'
).trim();

function chatNotes(raw: ChatLead, messages: ChatMessage[]): string {
  const transcript = messages
    .map(m => `${m.role === 'user' ? 'Customer' : 'Bot'}: ${m.content}`)
    .join('\n');
  return [
    raw.issue,
    raw.time ? `Preferred time: ${raw.time}` : '',
    'Form: Website chat',
    '',
    'Chat:',
    transcript.length > 3000 ? `...${transcript.slice(-3000)}` : transcript,
  ].filter((l, i) => l !== '' || i === 3).join('\n');
}

/**
 * Hand the lead to the CRM through the same webhook the website forms use, so
 * it lands in New Leads with the spam filter, the owner alert and the first
 * text, exactly like a form lead (2026-12-03: the old direct insert left chat
 * leads with no stage, so they never showed up in New Leads). Returns the CRM
 * job id, or null when the webhook could not be reached.
 */
async function sendToCrm(raw: ChatLead, messages: ChatMessage[], page: PageContext): Promise<string | null> {
  if (!CRM_LEAD_WEBHOOK_URL) return null;
  try {
    const res = await fetch(CRM_LEAD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customer_name: raw.name,
        phone:         raw.phone,
        address:       raw.address,
        service:       raw.issue,
        notes:         chatNotes(raw, messages),
        form_name:     'Website chat',
        source_url:    page.page_url || 'https://www.smartestgaragedoors.com/',
        referrer:      page.referrer || undefined,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error('[chat] CRM webhook', res.status, (await res.text()).slice(0, 300));
      return null;
    }
    const body = await res.json().catch(() => ({})) as { id?: string };
    return body.id ?? null;
  } catch (err) {
    console.error('[chat] CRM webhook error:', err);
    return null;
  }
}

async function submitChatLead(
  raw:      ChatLead,
  messages: ChatMessage[],
  apiKey:   string,
  page:     PageContext,
): Promise<void> {
  try {
    let jobId = await sendToCrm(raw, messages, page);

    // Backup path: the CRM webhook was unreachable. Write the job directly and
    // email the owner (insertLead does both) so the lead is never lost.
    if (!jobId) {
      const lead = normalizeLead('website_bot', {
        customer_name: raw.name,
        phone:         raw.phone,
        address:       raw.address,
        notes:         chatNotes(raw, messages),
        service:       'Chat Bot Lead',
        source_url:    'chat-widget',
      });
      if (!lead) return;
      jobId = (await insertLead('website_bot', lead)).jobId;
    }

    await Promise.allSettled([
      saveChatTranscript({ jobId, phone: raw.phone, name: raw.name, messages }),
      generateAndSaveAiSummary(apiKey, jobId, messages, raw),
    ]);
  } catch (err) {
    console.error('[chat] submitChatLead error:', err);
  }
}

// ── Handler ───────────────────────────────────────────────────────────────────

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(res);

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).end();

  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    console.error('[chat] ANTHROPIC_API_KEY not set');
    return res.status(503).json({ error: 'Chat not configured' });
  }

  const { messages, page_url, referrer } = req.body as { messages: ChatMessage[]; page_url?: string; referrer?: string };
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'messages required' });
  }

  // The widget's greeting is an assistant message; the conversation sent to the
  // model must start with the customer.
  let trimmed = messages.slice(-20);
  while (trimmed.length && trimmed[0].role !== 'user') trimmed = trimmed.slice(1);
  if (trimmed.length === 0) return res.status(400).json({ error: 'messages required' });

  const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key':         apiKey,
      'anthropic-version': '2023-06-01',
      'content-type':      'application/json',
    },
    body: JSON.stringify({
      // Sonnet 4.6: much smarter diagnosis + more natural conversation than
      // Haiku. effort:low + thinking disabled keep it snappy and cost-efficient
      // for a fast, text-message-style chat (no slow "thinking" pauses).
      model:         'claude-sonnet-4-6',
      max_tokens:    400,
      system:        SYSTEM,
      messages:      trimmed,
      thinking:      { type: 'disabled' },
      output_config: { effort: 'low' },
    }),
  });

  if (!anthropicRes.ok) {
    const err = await anthropicRes.text();
    console.error('[chat] Anthropic API error:', err);
    return res.status(502).json({ error: 'AI unavailable' });
  }

  const data = (await anthropicRes.json()) as AnthropicResponse;
  let reply = data.content?.find(b => b.type === 'text')?.text ?? '';

  let leadCollected = false;
  const leadMatch = reply.match(/__LEAD__(\{.*?\})/s);
  if (leadMatch) {
    try {
      const leadData = JSON.parse(leadMatch[1]) as ChatLead;
      reply = reply.replace(/\n?__LEAD__\{.*?\}/s, '').trim();
      leadCollected = true;
      // Awaited: Vercel can stop the function once the response is sent, which
      // would silently drop a fire-and-forget lead.
      await submitChatLead(leadData, [...trimmed, { role: 'assistant', content: reply }], apiKey, {
        page_url: typeof page_url === 'string' ? page_url.slice(0, 500) : undefined,
        referrer: typeof referrer === 'string' ? referrer.slice(0, 500) : undefined,
      });
    } catch {
      reply = reply.replace(/\n?__LEAD__.*$/s, '').trim();
    }
  }

  return res.status(200).json({ reply, leadCollected });
}
