"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { portfolioData } from "@/data/portfolio";
import { useLanguage } from "@/components/LanguageProvider";

const TOPICS = [
  {
    id: "internship",
    vi: "Cơ hội Thực tập / Fresher",
    en: "Internship / Fresher Role",
  },
  {
    id: "project",
    vi: "Trao đổi Dự án",
    en: "Project Collaboration",
  },
  {
    id: "other",
    vi: "Liên hệ khác",
    en: "General Inquiry",
  },
] as const;

export function ContactSection() {
  const { locale, t } = useLanguage();
  const { personal } = portfolioData;
  const isVi = locale === "vi";

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topicId, setTopicId] = useState<(typeof TOPICS)[number]["id"]>("internship");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [deliveryMode, setDeliveryMode] = useState<"email" | "logged" | null>(null);

  const selectedTopic = TOPICS.find((item) => item.id === topicId) ?? TOPICS[0];

  const buildGmailComposeUrl = () => {
    const subject = encodeURIComponent(
      `[Portfolio] ${isVi ? selectedTopic.vi : selectedTopic.en}${name ? ` — ${name}` : ""}`
    );
    const body = encodeURIComponent(
      `${message}${email ? `\n\n---\n${name} (${email})` : ""}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}&su=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg(
        isVi
          ? "Vui lòng nhập tên hoặc công ty của bạn."
          : "Please enter your name or company."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        isVi
          ? "Vui lòng nhập địa chỉ email hợp lệ để mình có thể phản hồi."
          : "Please enter a valid email address so I can reply."
      );
      return;
    }

    if (message.trim().length < 10) {
      setErrorMsg(
        isVi
          ? "Nội dung lời nhắn cần ít nhất 10 ký tự."
          : "Please write at least 10 characters."
      );
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic: isVi ? selectedTopic.vi : selectedTopic.en,
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "email" | "logged";
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(
          data.error ||
            (isVi
              ? "Không thể gửi lời nhắn lúc này. Bạn có thể gửi trực tiếp qua Gmail bên dưới."
              : "Could not send message right now. You can send directly via Gmail below.")
        );
        return;
      }

      setDeliveryMode(data.mode ?? "email");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg(
        isVi
          ? "Lỗi kết nối mạng. Bạn có thể gửi trực tiếp qua Gmail bên dưới."
          : "Network error. You can send directly via Gmail below."
      );
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setStatus("idle");
    setErrorMsg(null);
    setDeliveryMode(null);
  };

  return (
    <section
      id="lien-he"
      className="scroll-mt-24 border-t border-zinc-200/80 py-20 dark:border-zinc-800/80"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Left Info */}
        <div className="lg:col-span-5">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {isVi ? "05 / Liên hệ" : "05 / Contact"}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-50">
            {isVi ? "Kết nối cho cơ hội mới" : "Let's connect"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {isVi
              ? "Mình luôn sẵn sàng trao đổi về các cơ hội Thực tập sinh / Fresher CNTT & Backend. Hãy để lại lời nhắn hoặc liên hệ trực tiếp — mình sẽ phản hồi trong vòng 24 giờ."
              : "I'm actively looking for IT & Backend Intern / Fresher opportunities. Leave a message or reach out directly — I'll respond within 24 hours."}
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="flex items-center gap-3 overflow-hidden">
                <Mail className="h-4 w-4 shrink-0 text-zinc-500" />
                <span className="truncate font-mono text-xs text-zinc-800 dark:text-zinc-200">
                  {personal.email}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    {isVi ? "Đã chép" : "Copied"}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {isVi ? "Sao chép" : "Copy"}
                  </>
                )}
              </button>
            </div>

            <a
              href={`tel:${personal.phone}`}
              className="flex items-center gap-3 px-1 text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <Phone className="h-4 w-4 text-zinc-400" />
              <span>{personal.phone}</span>
            </a>

            <div className="flex items-center gap-3 px-1 text-zinc-600 dark:text-zinc-400">
              <MapPin className="h-4 w-4 text-zinc-400" />
              <span>{t(personal.location)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            {personal.linkedin && (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
              </a>
            )}
          </div>
        </div>

        {/* Right Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/50">
            {status === "success" ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  {isVi ? "Cảm ơn bạn đã liên hệ!" : "Thank you for reaching out!"}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {deliveryMode === "email"
                    ? isVi
                      ? `Lời nhắn của bạn đã được gửi thành công tới ${personal.email}. Mình sẽ phản hồi qua ${email} sớm nhất có thể.`
                      : `Your message has been sent to ${personal.email}. I'll reply to ${email} as soon as possible.`
                    : isVi
                      ? `Lời nhắn đã được ghi nhận trên hệ thống. Bạn cũng có thể bấm mở Gmail bên dưới nếu muốn gửi kèm tệp JD.`
                      : `Your message has been recorded. You can also open Gmail below if you'd like to attach a JD file.`}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                  >
                    {isVi ? "Gửi lời nhắn khác" : "Send another message"}
                  </button>
                  <a
                    href={buildGmailComposeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {isVi ? "Mở Gmail Web" : "Open Gmail Web"}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {isVi ? "Gửi lời nhắn trực tiếp" : "Send a direct message"}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {isVi
                        ? "Điền thông tin bên dưới — lời nhắn sẽ được gửi thẳng tới hộp thư của mình."
                        : "Fill out the form below — your message will be delivered straight to my inbox."}
                    </p>
                  </div>
                </div>

                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Topic Chips */}
                <div className="mt-5">
                  <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                    {isVi ? "Chủ đề liên hệ" : "Topic"}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TOPICS.map((item) => {
                      const active = topicId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTopicId(item.id)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            active
                              ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                              : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700"
                          }`}
                        >
                          {isVi ? item.vi : item.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {isVi ? "Tên / Công ty *" : "Name / Company *"}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {isVi ? "Email để nhận phản hồi *" : "Your Email *"}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-600"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                    >
                      {isVi ? "Nội dung lời nhắn *" : "Message *"}
                    </label>
                    <span className="font-mono text-[11px] text-zinc-400">
                      {message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-600 dark:focus:border-zinc-600"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {isVi ? "Đang gửi..." : "Sending..."}
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        {isVi ? "Gửi lời nhắn" : "Send Message"}
                      </>
                    )}
                  </button>

                  <a
                    href={buildGmailComposeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {isVi ? "Hoặc mở Gmail trực tiếp" : "Or open Gmail directly"}
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
