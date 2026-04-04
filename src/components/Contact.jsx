import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";

const EJS_PUBLIC_KEY = import.meta.env.VITE_EJS_PUBLIC_KEY;
const EJS_SERVICE_ID = import.meta.env.VITE_EJS_SERVICE_ID;
const EJS_TEMPLATE_ID = import.meta.env.VITE_EJS_TEMPLATE_ID;

console.log(EJS_PUBLIC_KEY, EJS_SERVICE_ID, EJS_TEMPLATE_ID);

const socials = [
    {
        label: "GitHub",
        href: "https://github.com/mahtab89",
        color: "#6366f1",
        icon: "⌘",
        sub: "github.com/mahtab89",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/mahtab-yasin-b462a5300/",
        color: "#22d3ee",
        icon: "in",
        sub: "Connect with me",
    },
    {
        label: "Twitter",
        href: "https://x.com/mahtabyasin_89",
        color: "#8b5cf6",
        icon: "𝕏",
        sub: "@mahtab_dev",
    },
    {
        label: "Email",
        href: "mailto:mdmahtabyasin@gmail.com",
        color: "#ec4899",
        icon: "@",
        sub: "mahtab@example.com",
    },
];

export default function Contact() {
    const secRef = useRef();
    const formRef = useRef();
    const inView = useInView(secRef, { once: true, margin: "-100px" });
    const [sent, setSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [form, setForm] = useState({ name: "", email: "", message: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await emailjs.sendForm(
                EJS_SERVICE_ID,
                EJS_TEMPLATE_ID,
                formRef.current,
                EJS_PUBLIC_KEY,
            );
            setSent(true);
            setForm({ name: "", email: "", message: "" });
            setTimeout(() => setSent(false), 5000);
        } catch (err) {
            console.error("EmailJS error:", err);
            setError("Oops! Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="contact"
            ref={secRef}
            className="relative py-32 px-6 md:px-14 overflow-hidden"
        >
            <div
                className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-64 blur-[100px] opacity-10 pointer-events-none rounded-full"
                style={{
                    background: "linear-gradient(135deg, #6366f1, #22d3ee)",
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    className="text-center mb-20"
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7 }}
                >
                    <p className="section-tag mb-3">Get In Touch</p>
                    <h2 className="text-5xl md:text-6xl font-bold">
                        Let's <span className="gradient-text">Connect</span>
                    </h2>
                    <p className="text-gray-500 text-sm mt-4 max-w-sm mx-auto">
                        Open to collaborations, projects, or just a good tech
                        conversation. Don't be shy!
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* LEFT */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <p className="text-gray-400 leading-relaxed mb-10 text-base">
                            I'm a first-year student always excited to meet new
                            people, collaborate on interesting projects, or
                            learn from experienced developers. Whether you have
                            an idea, a question, or just want to say hi — my DMs
                            are always open!
                        </p>
                        <div className="space-y-3">
                            {socials.map((s, i) => (
                                <motion.a
                                    key={s.label}
                                    href={s.href}
                                    target={
                                        s.href.startsWith("http")
                                            ? "_blank"
                                            : undefined
                                    }
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-4 p-4 rounded-xl border glass-card group"
                                    style={{
                                        borderColor: "rgba(255,255,255,0.06)",
                                    }}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={inView ? { opacity: 1, x: 0 } : {}}
                                    transition={{
                                        delay: 0.2 + i * 0.08,
                                        duration: 0.5,
                                    }}
                                    whileHover={{
                                        x: 6,
                                        borderColor: `${s.color}40`,
                                        backgroundColor: `${s.color}08`,
                                    }}
                                >
                                    <div
                                        className="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-sm font-bold flex-shrink-0"
                                        style={{
                                            background: `${s.color}20`,
                                            color: s.color,
                                        }}
                                    >
                                        {s.icon}
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-300 group-hover:text-white transition-colors">
                                            {s.label}
                                        </div>
                                        <div className="text-xs text-gray-600 font-mono mt-0.5">
                                            {s.sub}
                                        </div>
                                    </div>
                                    <span className="ml-auto text-gray-600 group-hover:text-gray-400 text-xs transition-colors">
                                        ↗
                                    </span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* RIGHT — form */}
                    <motion.div
                        className="glass-card rounded-2xl p-8"
                        initial={{ opacity: 0, x: 60 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            delay: 0.15,
                        }}
                    >
                        {sent ? (
                            <motion.div
                                className="h-full flex flex-col items-center justify-center text-center py-12 gap-4"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                            >
                                <motion.div
                                    className="text-5xl"
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ delay: 0.3, duration: 0.5 }}
                                >
                                    ✅
                                </motion.div>
                                <h3 className="text-xl font-semibold">
                                    Message Sent!
                                </h3>
                                <p className="text-gray-500 text-sm">
                                    Thanks for reaching out! I'll get back to
                                    you soon 🙌
                                </p>
                            </motion.div>
                        ) : (
                            <form
                                ref={formRef}
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >
                                <div>
                                    <label className="block text-xs text-gray-500 mb-2 font-mono">
                                        YOUR NAME
                                    </label>
                                    <input
                                        type="text"
                                        name="from_name"
                                        required
                                        placeholder="John Doe"
                                        className="form-input"
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                name: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-2 font-mono">
                                        EMAIL ADDRESS
                                    </label>
                                    <input
                                        type="email"
                                        name="reply_to"
                                        required
                                        placeholder="john@example.com"
                                        className="form-input"
                                        value={form.email}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                email: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-2 font-mono">
                                        YOUR MESSAGE
                                    </label>
                                    <textarea
                                        rows={5}
                                        name="message"
                                        required
                                        placeholder="Hey Mahtab, I'd love to..."
                                        className="form-input resize-none"
                                        value={form.message}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                message: e.target.value,
                                            })
                                        }
                                    />
                                </div>
                                {error && (
                                    <p className="text-red-400 text-xs font-mono">
                                        {error}
                                    </p>
                                )}
                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3.5 rounded-xl font-semibold text-sm text-white disabled:opacity-60 disabled:cursor-not-allowed"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                    }}
                                    whileHover={
                                        loading
                                            ? {}
                                            : {
                                                  scale: 1.02,
                                                  boxShadow:
                                                      "0 8px 30px rgba(99,102,241,0.4)",
                                              }
                                    }
                                    whileTap={loading ? {} : { scale: 0.98 }}
                                >
                                    {loading ? "Sending…" : "Send Message ✦"}
                                </motion.button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
