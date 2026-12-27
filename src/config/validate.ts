export function validate(d: Record<string, unknown>) {
  const s = (k: string) => (typeof d[k] === "string" ? (d[k] as string).trim() : "");
  return !!(s("name") && s("phone") && s("area") && s("service") && s("size")) && /^\S+@\S+\.\S+$/.test(s("email"));
}
