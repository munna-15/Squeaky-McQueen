"use client";
import { useState, type FormEvent } from "react";
import { site } from "@/config/site.config";
import { validate } from "@/config/validate";
import { Button } from "./ui";

const field = "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink transition focus:border-primary";
const label = "block text-sm font-semibold";
export function QuoteForm() {
  const q = site.quote, l = q.labels;
  const [state, setState] = useState<"idle" | "sending" | "success" | "error" | "invalid">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = Object.fromEntries(new FormData(form));
    if (!validate(data)) return setState("invalid");
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      form.reset(); setState("success");
    } catch { setState("error"); }
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className={label}>{l.name}<input name="name" autoComplete="name" required className={field} /></label>
      <label className={label}>{l.phone}<input name="phone" type="tel" autoComplete="tel" required className={field} /></label>
      <label className={label}>{l.email}<input name="email" type="email" autoComplete="email" required className={field} /></label>
      <label className={label}>{l.town}<input name="town" autoComplete="address-level2" required className={field} /></label>
      <label className={label}>{l.service}<select name="service" required defaultValue="" className={field}><option value="" disabled>Select a service</option>{q.services.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label className={label}>{l.size}<select name="size" required defaultValue="" className={field}><option value="" disabled>Select size</option>{q.sizes.map((s) => <option key={s}>{s}</option>)}</select></label>
      <label className={`${label} sm:col-span-2`}>{l.notes}<textarea name="notes" rows={4} className={field} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" disabled={state === "sending"} className="sm:col-span-2">{state === "sending" ? q.sending : q.submit}</Button>
      <p role="status" className={`text-sm font-semibold sm:col-span-2 ${state === "success" ? "text-green-800" : "text-red-800"}`}>{state === "success" ? q.success : state === "error" ? q.error : state === "invalid" ? q.invalid : ""}</p>
    </form>
  );
}
