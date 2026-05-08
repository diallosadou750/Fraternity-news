import React, { useState } from "react";
import Header from "../../components/fraternite/Header";
import Footer from "../../components/fraternite/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    toast.success("Message envoyé ! Nous vous répondrons rapidement.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]" data-testid="contact-page">
      <Header />
      <div className="h-[104px]" />

      <main className="py-8">
        <div className="max-w-5xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white flex items-center gap-3">
              <span className="w-2 h-10 bg-gradient-to-b from-amber-500 to-orange-600 rounded-full" />
              Contact
            </h1>
            <p className="text-white/60 mt-2 text-lg">
              Une question, une suggestion ou un sujet à nous proposer ?
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="bg-white/5 rounded-2xl p-5">
                <Mail className="w-6 h-6 text-amber-500 mb-3" />
                <h3 className="text-white font-bold mb-1">Email</h3>
                <a
                  href="mailto:contact@fraternitemedia.com"
                  className="text-white/60 hover:text-amber-500 text-sm transition-colors"
                >
                  contact@fraternitemedia.com
                </a>
              </div>
              <div className="bg-white/5 rounded-2xl p-5">
                <Phone className="w-6 h-6 text-amber-500 mb-3" />
                <h3 className="text-white font-bold mb-1">Téléphone</h3>
                <a
                  href="tel:+221338001234"
                  className="text-white/60 hover:text-amber-500 text-sm transition-colors"
                >
                  +221 33 800 12 34
                </a>
              </div>
              <div className="bg-white/5 rounded-2xl p-5">
                <MapPin className="w-6 h-6 text-amber-500 mb-3" />
                <h3 className="text-white font-bold mb-1">Adresse</h3>
                <p className="text-white/60 text-sm">
                  Avenue Cheikh Anta Diop
                  <br />
                  Dakar, Sénégal
                </p>
              </div>
            </div>

            <form
              onSubmit={onSubmit}
              className="lg:col-span-2 bg-white/5 rounded-2xl p-8 space-y-4"
              data-testid="contact-form"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  required
                  data-testid="contact-name"
                  placeholder="Nom complet"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-amber-500"
                />
                <input
                  required
                  type="email"
                  data-testid="contact-email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-amber-500"
                />
              </div>
              <input
                required
                data-testid="contact-subject"
                placeholder="Sujet"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-amber-500"
              />
              <textarea
                required
                data-testid="contact-message"
                rows={6}
                placeholder="Votre message..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-amber-500 resize-none"
              />
              <button
                type="submit"
                data-testid="contact-submit"
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors"
              >
                <Send className="w-4 h-4" />
                Envoyer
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
