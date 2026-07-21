"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CalendarCheck, Check } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappLink } from "@/lib/utils";
import { WhatsApp } from "@/components/ui/BrandIcons";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Enter a valid phone number").max(15),
  date: z.string().min(1, "Pick a preferred date"),
  message: z.string().optional(),
});
type Values = z.infer<typeof schema>;

export default function ScheduleVisitForm({ propertyTitle }: { propertyTitle: string }) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(schema) });

  const buildMessage = (v: Values) =>
    `Hello Pro Club NCR,%0A%0AI'd like to schedule a site visit.%0A%0AProperty: ${propertyTitle}%0AName: ${v.name}%0APhone: ${v.phone}%0APreferred date: ${v.date}${v.message ? `%0ANote: ${v.message}` : ""}`;

  const onSubmit = (v: Values) => {
    // Static-friendly: open a prefilled WhatsApp chat + confirm in UI.
    const digits = site.whatsapp.replace(/[^0-9]/g, "");
    window.open(`https://wa.me/${digits}?text=${buildMessage(v)}`, "_blank", "noopener");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-md border border-gold/40 bg-gold-tint p-6 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold text-charcoal">
          <Check className="h-6 w-6" />
        </span>
        <p className="mt-4 font-serif text-xl text-foreground">Request sent</p>
        <p className="mt-1 text-sm text-muted">
          We&rsquo;ve opened WhatsApp with your details. An advisor will confirm your visit shortly.
        </p>
      </div>
    );
  }

  const field = "h-11 w-full rounded-sm border border-border bg-surface px-3 text-sm outline-none focus:border-gold";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div>
        <input {...register("name")} placeholder="Your name" className={field} />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>
      <div>
        <input {...register("phone")} placeholder="Phone number" inputMode="tel" className={field} />
        {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
      </div>
      <div>
        <input {...register("date")} type="date" className={field} />
        {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date.message}</p>}
      </div>
      <textarea {...register("message")} placeholder="Anything specific? (optional)" rows={3} className="w-full rounded-sm border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-gold" />
      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-charcoal text-sm font-semibold text-[#f7f4ef] transition-colors hover:bg-gold hover:text-charcoal dark:bg-gold dark:text-charcoal"
      >
        <CalendarCheck className="h-4 w-4" /> Schedule Site Visit
      </button>
      <a
        href={whatsappLink(site.whatsapp, `Hello, I'm interested in "${propertyTitle}". Please share more details.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm border border-[#25D366] text-sm font-semibold text-[#25D366] transition-colors hover:bg-[#25D366]/10"
      >
        <WhatsApp className="h-4 w-4" /> Enquire on WhatsApp
      </a>
    </form>
  );
}
