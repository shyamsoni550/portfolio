"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "your_service_id";
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "your_template_id";
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "your_public_key";
      if (serviceId === "your_service_id" || templateId === "your_template_id" || publicKey === "your_public_key") throw new Error("EmailJS credentials not configured. Please check your environment variables.");
      await emailjs.send(serviceId, templateId, { from_name: formData.name, from_email: formData.email, email: formData.email, subject: formData.subject, message: formData.message, to_name: "Vaya Shyam" }, publicKey);
      setNotification({ type: "success", message: "Message sent. I’ll get back to you soon." });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error: unknown) {
      const detail = error instanceof Error ? error.message : typeof error === "object" && error !== null && "text" in error ? (error as { text: string }).text : "Please try again or contact me directly.";
      setNotification({ type: "error", message: `Message not sent. ${detail}` });
    } finally {
      setIsLoading(false);
      setTimeout(() => setNotification(null), 5000);
    }
  };

  const fieldClass = "w-full rounded-md border border-white/15 bg-[#101719] px-4 py-3 text-[#f3f1e9] placeholder:text-[#71807b] focus:border-[#7bc8b4] focus:outline-none focus:ring-1 focus:ring-[#7bc8b4]";
  const labelClass = "mb-2 block text-sm text-[#b8c5c2]";

  return (
    <section id="contact" className="section-pad scroll-mt-20 bg-[#101719] pb-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div><p className="section-kicker">Contact</p><h2 className="section-title">Have a useful problem to solve?</h2><p className="mt-4 max-w-md leading-7 text-[#b8c5c2]">I’m open to full-stack roles, SaaS product work, and production web projects.</p><div className="mt-7 space-y-3 text-sm"><a href="mailto:vayashyam550@gmail.com" className="block text-[#b9e2d5] hover:text-white">vayashyam550@gmail.com ↗</a><a href="tel:+917016445196" className="block text-[#b8c5c2] hover:text-white">+91 7016445196</a></div></div>
        <form onSubmit={handleSubmit} className="space-y-5 border border-white/10 bg-[#151e1c] p-5 sm:p-7">
          {notification && <p role="status" className={`border px-4 py-3 text-sm ${notification.type === "success" ? "border-[#7bc8b4]/30 text-[#b9e2d5]" : "border-red-300/30 text-red-200"}`}>{notification.message}</p>}
          <div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor="name" className={labelClass}>Name</label><input id="name" name="name" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={fieldClass} placeholder="Your name" /></div><div><label htmlFor="email" className={labelClass}>Email</label><input id="email" name="email" type="email" required autoComplete="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={fieldClass} placeholder="you@example.com" /></div></div>
          <div><label htmlFor="subject" className={labelClass}>Subject</label><input id="subject" name="subject" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className={fieldClass} placeholder="What would you like to discuss?" /></div>
          <div><label htmlFor="message" className={labelClass}>Message</label><textarea id="message" name="message" required rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className={`${fieldClass} resize-y`} placeholder="A few details about the opportunity or project" /></div>
          <button type="submit" disabled={isLoading} className="min-h-12 rounded-md bg-[#b9e2d5] px-5 font-medium text-[#15221f] transition-colors hover:bg-[#d1eee4] disabled:cursor-wait disabled:opacity-60">{isLoading ? "Sending…" : "Send message"}</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
