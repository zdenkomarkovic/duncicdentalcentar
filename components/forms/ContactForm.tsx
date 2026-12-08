"use client";

import { useState } from "react";
import { contactFormSchema } from "@/lib/validations";

type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "mt-1 w-full rounded-xl border border-copper/20 bg-white px-4 py-3 outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20";
const labelCls = "text-xs font-medium uppercase tracking-[0.2em] text-copper";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const phone = String(fd.get("phone") ?? "").trim();
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: phone || undefined,
      message: String(fd.get("message") ?? "").trim(),
      website: String(fd.get("website") ?? ""),
    };

    const parsed = contactFormSchema.safeParse(payload);
    if (!parsed.success) {
      const fe = parsed.error.flatten().fieldErrors;
      setErrors(Object.fromEntries(Object.entries(fe).map(([k, v]) => [k, v?.[0] ?? ""])));
      return;
    }
    setErrors({});
    setServerError("");
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.error ?? "Slanje nije uspelo. Pokušajte ponovo.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setServerError("Slanje nije uspelo. Proverite konekciju i pokušajte ponovo.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-copper/15 bg-white/80 p-8 text-center">
        <h2 className="font-serif text-3xl">Hvala na poruci!</h2>
        <p className="mt-3 text-muted">Javićemo vam se u najkraćem mogućem roku.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-copper underline hover:text-copper-dark"
        >
          Pošalji novu poruku
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-copper/15 bg-white/80 p-8"
    >
      <h2 className="font-serif text-3xl">Pošaljite poruku</h2>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="name" className={labelCls}>Ime i prezime</label>
          <input id="name" name="name" type="text" autoComplete="name" className={inputCls} />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className={labelCls}>E-mail</label>
            <input id="email" name="email" type="email" autoComplete="email" className={inputCls} />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="phone" className={labelCls}>Telefon (opciono)</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputCls} />
            {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="message" className={labelCls}>Poruka</label>
          <textarea id="message" name="message" rows={5} className={inputCls} />
          {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
        </div>

        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
      </div>

      {status === "error" && <p className="mt-4 text-sm text-red-600">{serverError}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex items-center justify-center btn-gold rounded-full px-6 py-3 font-medium disabled:opacity-60"
      >
        {status === "sending" ? "Šaljem..." : "Pošalji poruku"}
      </button>
    </form>
  );
}
