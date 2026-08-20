import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "得体拒绝";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "refusal",
    description: "得体拒绝：按场景返回结构化方法与建议。",
    parameters: {"type":{"type":"string","description":"场景：拒绝加班/拒绝借钱/拒绝领导不合理要求，默认拒绝加班"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "拒绝加班";
  const t = { "拒绝加班": "先表达理解→说明现有安排→给出替代方案（明早处理/推荐同事）", "拒绝借钱": "共情→直接说不行（不说'可能'）→给替代帮助", "拒绝领导不合理要求": "确认需求→说明客观限制→给出可行替代" }[type] || "共情+直接+替代";
  return { output: { type, formula: t, note: "得体拒绝：共情对方需求→明确说'不'（不要含糊）→提供替代方案。拖延比拒绝更伤关系。" } };
})(args),
  }));
}

export { apply, inject, name };
