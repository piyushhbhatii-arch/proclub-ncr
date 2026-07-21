"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Check, Send } from "lucide-react";
import { site } from "@/lib/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Enter a valid phone number").max(15),
  email: z.string().email("Enter a valid email").optional().or(z.literal("")),
  interest: z.string().min(1, "Select what you're looking for"),
  budget: z.string().optional(),
  message: z.string().min(5, "Tell us a little about what you need"),
});
type Values = z.infer<typeof schema>;

const interests = [
  "Independent House / Villa",
  "Builder Floor",
  "Plot",
  "Commercial",
  "Agricultural Land",
  "Industrial Land",
  "Farmhouse",
  "Investment Advisory",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = (v: Values) => {
    const msg = `Hello Pro Club NCR,%0A%0AName: ${v.name}%0APhone: ${v.phone}${v.email ? `%0AEmail: ${v.email}` : ""}%0ALooking for: ${v.interest}${v.budget ? `%0ABudget: ${v.budget}` : ""}%0A%0A${v.message}`;
    const digits = site.whatsapp.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${digits}?text=${msg}`, "_blank", "noopener");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-md border border-gold/40 bg-gold-tint p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-charcoal">
          <Check className="h-7 w-7" />
        </span>
        <p className="mt-5 font-serif text-2xl text-foreground">Thank you — message on its way</p>
        <p className="mt-2 max-w-sm text-sm text-muted">
          We&rsquo;ve opened WhatsApp with your enquiry. An advisor will be in touch within one business day.
        </p>
      </div>
    );
  }

  const field = "h-12 w-full rounded-sm border border-border bg-surface px-4 text-sm outline-none transition-colors focus:border-gold";
  const err = "mt-1 text-xs text-red-500";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <input {...register("name")} placeholder="Full name" className={field} />
          {errors.name && <p className={err}>{errors.name.message}</p>}
        </div>
        <div>
          <input {...register("phone")} placeholder="Phone number" inputMode="tel" className={field} />
          {errors.phone && <p className={err}>{errors.phone.message}</p>}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <input {...register("email")} placeholder="Email (optional)" className={field} />
        <select {...register("interest")} className={field} defaultValue="">
          <option value="" disabled>
            I&rsquo;m looking for…
          </option>
          {interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>
      {errors.interest && <p className={err}>{errors.interest.message}</p>}
      <input {...register("budget")} placeholder="Budget (optional) — e.g. ₹2–4 Cr" className={field} />
      <div>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Tell us what you're looking for…"
          className="w-full rounded-sm border border-border bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-gold"
        />
        {errors.message && <p className={err}>{errors.message.message}</p>}
      </div>
      <button
        type="submit"
        className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-sm bg-charcoal px-6 py-4 text-sm font-semibold text-[#f7f4ef] transition-colors hover:bg-gold hover:text-charcoal dark:bg-gold dark:text-charcoal"
      >
        <Send className="h-4 w-4" /> Send Enquiry
      </button>
      <p className="text-center text-xs text-muted-2">
        By sending, you agree to be contacted by Pro Club NCR. We never share your details.
      </p>
    </form>
  );
}
