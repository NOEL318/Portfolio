import { motion } from "motion/react";
import { ContactTerminal } from "@/components/contact/ContactTerminal";
import { ContactForm } from "@/components/contact/ContactForm";
import { GradientText } from "@/components/common/GradientText";
import { MonoLabel } from "@/components/common/MonoLabel";
import { useT } from "@/i18n/LanguageContext";

export function Contact() {
  const t = useT();
  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative overflow-hidden bg-transparent px-4 py-24 md:py-32">
      <div
        className="absolute left-1/2 top-[30%] h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 blur-[50px]"
        style={{ background: "radial-gradient(ellipse, rgba(196,113,237,0.15), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-5xl">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex rounded-full border border-[var(--text-accent-cyan)]/30 bg-[var(--text-accent-cyan)]/10 px-3.5 py-1.5"
          >
            <MonoLabel>{t.contact.tag}</MonoLabel>
          </motion.div>
          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl font-black leading-[0.9] tracking-[-0.04em] text-[var(--text-primary)] md:text-7xl lg:text-[80px]"
          >
            {t.contact.titleA}
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-1 text-5xl font-black leading-[0.9] tracking-[-0.04em] md:text-7xl lg:text-[80px]"
          >
            <GradientText>{t.contact.titleHighlight}</GradientText>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-5 max-w-lg text-sm text-[var(--text-muted)] md:text-base"
          >
            {t.contact.subtitle}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid gap-6 md:grid-cols-2"
        >
          <ContactTerminal />
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
}
