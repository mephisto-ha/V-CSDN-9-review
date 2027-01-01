import { Stop } from "./http.js";
// 任何兼容 OpenAI chat/completions 的服务都可以接。地址和模型写在 wrangler.jsonc，密钥用 wrangler secret 保存。
export const ready = (env) => !!(env.AI_BASE && env.AI_KEY && env.AI_MODEL);
export async function complete(env, messages, max = 1200) {
  const t = Date.now(); let r;
  try {
    r = await fetch(env.AI_BASE.replace(/\/+$/, "") + "/chat/completions", { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer " + env.AI_KEY }, signal: AbortSignal.timeout(60_000), body: JSON.stringify({ model: env.AI_MODEL, messages, temperature: 0.2, max_tokens: max }) });
  } catch { throw new Stop(502, "模型服务没有响应"); }
  if (!r.ok) { console.log("model", r.status, (await r.text()).slice(0, 300)); throw new Stop(502, r.status === 401 ? "模型密钥无效" : r.status === 429 ? "模型服务限流，请稍后再试" : "模型服务返回 " + r.status); }
  const d = await r.json(), text = d.choices?.[0]?.message?.content;
  if (!text) throw new Stop(502, "模型没有返回内容");
  return { text: String(text).trim(), usage: d.usage ? { in: d.usage.prompt_tokens, out: d.usage.completion_tokens } : null, ms: Date.now() - t };
}
