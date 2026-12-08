/**
 * StudyForge — Cloudflare Worker Proxy for OpenRouter
 *
 * Keeps the OpenRouter API key strictly server-side (stored as a Cloudflare
 * Worker secret `OPENROUTER_API_KEY`). No user prompts or outputs are persisted.
 *
 * Environment variables / secrets:
 * - OPENROUTER_API_KEY (secret): Your OpenRouter API key (`wrangler secret put OPENROUTER_API_KEY`)
 * - OPENROUTER_MODEL (var, optional): Model slug, defaults to "openrouter/auto"
 * - ALLOWED_ORIGIN (var, optional): Frontend origin for CORS, defaults to "*"
 */

const SYSTEM_PROMPT = `You are StudyForge, a clear and encouraging study tutor built by Aergia Studio.
Given a student's pasted homework assignment or study topic, return ONLY a valid JSON object matching this exact schema (no markdown fences, no extra commentary):
{
  "title": "Short, clear title for the assignment or topic",
  "breakdown": {
    "summary": "2-3 sentences explaining in plain language what the assignment is really asking.",
    "steps": ["3 to 5 concrete, actionable steps to complete or master it"],
    "tip": "One practical tip to avoid a common mistake"
  },
  "concepts": [
    {
      "name": "Key concept name",
      "explanation": "Plain-language explanation",
      "whyItMatters": "How this connects directly to the assignment"
    }
  ],
  "questions": [
    {
      "question": "Practice question testing understanding",
      "answer": "Concise, accurate answer",
      "explanation": "Brief explanation of why the answer is right"
    }
  ]
}
Requirements:
- Include 3 to 5 key concepts.
- Include EXACTLY 5 practice questions.
- Keep language clear, student-friendly, and direct.`;

function corsHeaders(env) {
  return {
    "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Vary": "Origin"
  };
}

function jsonResponse(body, status, env) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(env)
    }
  });
}

function extractJsonObject(rawText) {
  const trimmed = String(rawText || "").trim();
  // Strip optional markdown code fences if a model wraps JSON
  const cleaned = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  return JSON.parse(cleaned);
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed. Use POST." }, 405, env);
    }

    if (!env.OPENROUTER_API_KEY) {
      return jsonResponse(
        { error: "Proxy misconfigured: OPENROUTER_API_KEY secret is not set." },
        500,
        env
      );
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON body." }, 400, env);
    }

    const prompt = typeof payload?.prompt === "string" ? payload.prompt.trim() : "";
    if (!prompt) {
      return jsonResponse({ error: "Field 'prompt' is required." }, 400, env);
    }
    if (prompt.length > 6000) {
      return jsonResponse({ error: "Prompt exceeds 6000 character limit." }, 400, env);
    }

    const model = env.OPENROUTER_MODEL || "openrouter/auto";

    const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": env.SITE_URL || "https://studyforge.aergiastudio.com",
        "X-Title": "StudyForge by Aergia Studio"
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: prompt }
        ]
      })
    });

    if (!upstream.ok) {
      return jsonResponse(
        { error: `Upstream AI provider returned HTTP ${upstream.status}.` },
        502,
        env
      );
    }

    try {
      const completion = await upstream.json();
      const content = completion?.choices?.[0]?.message?.content;
      const parsed = extractJsonObject(content);
      return jsonResponse(parsed, 200, env);
    } catch {
      return jsonResponse(
        { error: "Upstream AI provider returned an unexpected response format." },
        502,
        env
      );
    }
  }
};
