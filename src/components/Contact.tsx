import React, { useState } from 'react'

export default function Contact(){
  const [sent, setSent] = useState(false)
  return (
    <section id="contact" className="py-12">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <div className="mt-6 max-w-xl">
        {!sent ? (
          <form action="https://formspree.io/f/your-form-id" method="POST" className="space-y-4">
            <div>
              <label className="block text-sm text-slate-300">Nom</label>
              <input name="name" className="w-full mt-1 p-3" placeholder="Votre nom" required />
            </div>
            <div>
              <label className="block text-sm text-slate-300">Email</label>
              <input name="email" type="email" className="w-full mt-1 p-3" placeholder="votre@email.com" required />
            </div>
            <div>
              <label className="block text-sm text-slate-300">Sujet</label>
              <input name="subject" className="w-full mt-1 p-3" placeholder="Sujet du message" />
            </div>
            <div>
              <label className="block text-sm text-slate-300">Message</label>
              <textarea name="message" className="w-full mt-1 p-3" rows={6} placeholder="Votre message" required></textarea>
            </div>
            <button type="submit" className="px-5 py-3 bg-primary text-white rounded-md shadow">Envoyer</button>
          </form>
        ) : (
          <div className="p-4 bg-green-100 rounded">Merci, votre message a été envoyé.</div>
        )}

        <div className="mt-6 text-sm text-slate-600">
          <p>Vous pouvez aussi me contacter via GitHub ou LinkedIn.</p>
        </div>
      </div>
    </section>
  )
}
