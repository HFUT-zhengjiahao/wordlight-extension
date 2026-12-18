/* Wordlight AI HTTP client v2 */
async function {{SSE_FN}}(res, onPartial) {
  if (!res.headers.get("content-type")?.includes("text/event-stream")) {
    return (await res.json())?.choices?.[0]?.message?.content || "";
  }
  const reader = res.body?.getReader();
  if (!reader) throw new {{ERR_CLS}}("模型没有返回响应内容");
  const decoder = new TextDecoder();
  let buf = "";
  let out = "";
  let scanned = 0;
  const consume = (line) => {
    if (!line.startsWith("data:")) return;
    const data = line.slice(5).trim();
    if (!data || data === "[DONE]") return;
    try {
      const delta = JSON.parse(data)?.choices?.[0]?.delta?.content;
      if (typeof delta === "string") out += delta;
    } catch {}
  };
  try {
    for (;;) {
      const { value, done } = await reader.read();
      buf += decoder.decode(value, { stream: !done });
      const lines = buf.split(/\r?\n/);
      buf = lines.pop() || "";
      for (const line of lines) consume(line);
      if (onPartial && out.length > scanned && out.indexOf('"', scanned) >= 0) {
        scanned = out.length;
        await onPartial(out);
      }
      if (out.length > 2e6) throw new {{ERR_CLS}}("模型返回的内容过长");
      if (done) {
        consume(buf);
        break;
      }
    }
  } finally {
    reader.releaseLock();
  }
  return out;
}

async function {{CALL_FN}}(settings, sysPrompt, userPrompt, maxTokens = 1800, allowSalvage = false, onPartial) {
  const endpoint = {{URL_FN}}(settings.baseUrl);
  if (!settings.model.trim()) throw new {{ERR_CLS}}("请先填写模型名称");
  if (!settings.apiKey.trim() && !["localhost", "127.0.0.1"].includes(new URL(endpoint).hostname)) {
    throw new {{ERR_CLS}}("请先在设置中填写 API Key");
  }
  const controller = new AbortController();
  const effort = settings.reasoningEffort || "none";
  const isReasoning = effort !== "none";
  // 40-cue rolling translation batches can take 20-45s on busy endpoints; give 60s (120s for reasoning)
  const timeoutMs = isReasoning ? 120000 : 60000;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  // Keep MV3 service worker awake during long non-streaming and streaming LLM responses
  const keepAliveId =
    typeof chrome !== "undefined" && chrome.runtime?.getPlatformInfo
      ? setInterval(() => {
          chrome.runtime.getPlatformInfo().catch(() => {});
        }, 20000)
      : undefined;
  try {
    const body = {
      model: settings.model,
      messages: [
        { role: "system", content: sysPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: settings.temperature,
      max_tokens: isReasoning
        ? Math.min(32768, maxTokens + ({ low: 4000, high: 12000, max: 24000 }[effort] || 0))
        : maxTokens,
      stream: isReasoning || !!onPartial,
    };
    if (settings.jsonMode) body.response_format = { type: "json_object" };
    if (settings.provider === "deepseek") {
      body.thinking = { type: effort === "none" ? "disabled" : "enabled" };
      body.reasoning_effort = effort;
    } else if (isReasoning) {
      body.reasoning_effort = effort;
    }
    const send = () => fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(settings.apiKey ? { Authorization: `Bearer ${settings.apiKey.trim()}` } : {}),
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    let res = await send();
    // Older compatible servers may explicitly reject streaming before generating any text.
    if (onPartial && !isReasoning && [400, 422].includes(res.status)
        && /stream/i.test(await res.text().catch(() => ""))) {
      body.stream = false;
      res = await send();
    }
    if (!res.ok) {
      const statusMessages = {
        400: "请求参数不被模型支持，请检查模型名或关闭 JSON 模式",
        401: "API Key 无效或已过期",
        402: "模型账户余额不足",
        403: "模型服务拒绝了请求，请检查权限",
        404: "找不到模型接口，请检查 Base URL 和模型名称",
        429: "请求过于频繁，请稍后重试",
      };
      throw new {{ERR_CLS}}(
        statusMessages[res.status] || `模型服务暂时不可用（${res.status}）`,
        res.status === 429 || res.status >= 500,
      );
    }
    const content = await {{SSE_FN}}(res, onPartial);
    if (typeof content !== "string" || !content.trim()) {
      throw new {{ERR_CLS}}("模型返回了空内容，请尝试关闭思考模式或更换模型");
    }
    try {
      return {{PARSE_FN}}(content);
    } catch (parseErr) {
      const salvaged = allowSalvage ? {{SALVAGE_FN}}(content) : [];
      if (salvaged.length) return { translations: salvaged };
      if (allowSalvage) throw new {{ERR_CLS}}("模型返回格式不完整，请继续补译", true);
      throw parseErr;
    }
  } catch (err) {
    if (err instanceof {{ERR_CLS}}) throw err;
    if (err?.name === "AbortError") {
      throw new {{ERR_CLS}}(
        `模型响应超过 ${timeoutMs / 1000} 秒，已保存的译文会保留，请稍后继续`,
        true,
      );
    }
    throw new {{ERR_CLS}}("连接模型失败，请检查网络和该模型域名的访问授权", true);
  } finally {
    clearTimeout(timeoutId);
    clearInterval(keepAliveId);
  }
}
/* Wordlight AI HTTP client v2 end */
