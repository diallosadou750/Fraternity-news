import React, { useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { Mail, Phone, MapPin, Send, MessageCircle, Facebook, Youtube } from "lucide-react";
import { toast } from "sonner";
import { api, formatApiError } from "../../lib/api";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/messages", {
        name: form.name,
        email: form.email,
        subject: form.subject,
        content: form.message,
      });
      // Also open WhatsApp for immediate response
      const text = encodeURIComponent(
        `Bonjour Fraternité Médias,\n\nNom: ${form.name}\nEmail: ${form.email}\nSujet: ${form.subject}\n\n${form.message}`
      );
      window.open(`https://wa.me/224629020259?text=${text}`, "_blank");
      toast.success("Message envoyé ! La rédaction vous répondra rapidement.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="contact-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <span className="w-2 h-10 bg-gradient-to-b from-emerald-500 to-amber-600 rounded-full" />
              Contact
            </h1>
            <p className="text-white/60 mt-2 text-lg">
              Une question, un sujet à proposer, un partenariat ? Écrivez-nous.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact info */}
            <div className="space-y-4">
              <a
                href="https://wa.me/224629020259"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-1"
                className="block bg-gradient-to-br from-green-600/20 to-green-800/10 border border-green-500/30 hover:border-green-500 rounded-2xl p-5 transition-colors"
              >
                <MessageCircle className="w-6 h-6 text-green-400 mb-3" />
                <h3 className="text-white font-bold mb-1">WhatsApp direct</h3>
                <p className="text-white/70 text-sm">+224 629 020 259</p>
                <p className="text-green-400 text-xs mt-2">Cliquez pour discuter →</p>
              </a>

              <a
                href="https://wa.me/224610532824"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="whatsapp-2"
                className="block bg-gradient-to-br from-green-600/20 to-green-800/10 border border-green-500/30 hover:border-green-500 rounded-2xl p-5 transition-colors"
              >
                <MessageCircle className="w-6 h-6 text-green-400 mb-3" />
                <h3 className="text-white font-bold mb-1">WhatsApp Rédaction</h3>
                <p className="text-white/70 text-sm">+224 610 532 824</p>
                <p className="text-green-400 text-xs mt-2">Cliquez pour discuter →</p>
              </a>

              <div className="bg-white/5 rounded-2xl p-5">
                <Mail className="w-6 h-6 text-emerald-500 mb-3" />
                <h3 className="text-white font-bold mb-1">Email</h3>
                <a
                  href="mailto:contact@fraternitefm-mamou.com"
                  className="text-white/60 hover:text-emerald-500 text-sm transition-colors break-all"
                >
                  contact@fraternitefm-mamou.com
                </a>
              </div>

              <div className="bg-white/5 rounded-2xl p-5">
                <MapPin className="w-6 h-6 text-emerald-500 mb-3" />
                <h3 className="text-white font-bold mb-1">Studios</h3>
                <p className="text-white/60 text-sm">
                  Mamou, Moyenne-Guinée
                  <br />
                  République de Guinée
                </p>
              </div>

              <div className="flex gap-2">
                <a
                  href="#"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </a>
                <a
                  href="#"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                  YouTube
                </a>
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={onSubmit}
              className="lg:col-span-2 bg-white/5 rounded-2xl p-8 space-y-4"
              data-testid="contact-form"
            >
              <p className="text-white/60 text-sm">
                Votre message sera envoyé directement à notre WhatsApp de
                rédaction. Réponse rapide garantie.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  data-testid="contact-name"
                  placeholder="Nom complet"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
                />
                <input
                  required
                  type="email"
                  data-testid="contact-email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <input
                required
                data-testid="contact-subject"
                placeholder="Sujet"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500"
              />
              <textarea
                required
                data-testid="contact-message"
                rows={6}
                placeholder="Votre message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 resize-none"
              />
              <button
                type="submit"
                data-testid="contact-submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-60"
              >
                <MessageCircle className="w-4 h-4" />
                {loading ? "Envoi..." : "Envoyer le message"}
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
