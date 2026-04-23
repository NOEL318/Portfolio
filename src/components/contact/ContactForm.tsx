import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { MonoLabel } from "@/components/common/MonoLabel";
import { useT } from "@/i18n/LanguageContext";

export function ContactForm() {
  const t = useT();
  const [loading, setLoading] = useState(false);

  const schema = z.object({
    name: z.string().min(2, t.contact.validation.nameShort).max(80),
    email: z.string().email(t.contact.validation.emailInvalid),
    message: z.string().min(10, t.contact.validation.messageShort).max(1000),
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error ?? t.contact.form.errorGeneric);
      toast.success(t.contact.form.successToast);
      form.reset();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t.contact.form.errorGeneric);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border p-5 backdrop-blur md:p-6"
      style={{
        borderColor: "var(--border-default)",
        background: "linear-gradient(135deg, rgba(255,94,168,0.06), rgba(110,231,255,0.03))",
      }}
    >
      <MonoLabel color="pink">{t.contact.form.heading}</MonoLabel>

      <Field label={t.contact.form.name} name="name" placeholder={t.contact.form.namePh} />
      <Field label={t.contact.form.email} name="email" type="email" placeholder={t.contact.form.emailPh} />
      <Field label={t.contact.form.message} name="message" as="textarea" placeholder={t.contact.form.messagePh} />

      <button
        type="submit"
        disabled={loading}
        className="mt-4 w-full rounded-xl bg-gradient-to-br from-[#ff5ea8] to-[#c471ed] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_25px_rgba(196,113,237,0.35)] disabled:opacity-60"
      >
        {loading ? t.contact.form.submitting : t.contact.form.submit}
      </button>
    </form>
  );
}

function Field(props: {
  label: string; name: string; type?: string; placeholder?: string; as?: "input" | "textarea";
}) {
  const baseCls =
    "mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--color-accent-cyan)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-cyan)]/20";
  const style = { borderColor: "var(--border-default)", background: "var(--surface)" };
  return (
    <label className="mt-3 block">
      <div className="font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)]">{props.label}</div>
      {props.as === "textarea" ? (
        <textarea name={props.name} placeholder={props.placeholder} rows={4} className={baseCls} style={style} />
      ) : (
        <input name={props.name} type={props.type ?? "text"} placeholder={props.placeholder} className={baseCls} style={style} />
      )}
    </label>
  );
}
