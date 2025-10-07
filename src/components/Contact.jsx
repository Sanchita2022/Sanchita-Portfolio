export default function Contact() {
  return (
    <section id="contact" className="py-16">
      <div className="container mx-auto px-6 max-w-lg">
        <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your name"
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="email"
            placeholder="Your email"
            className="w-full border rounded px-3 py-2"
          />
          <textarea
            rows="4"
            placeholder="Your message"
            className="w-full border rounded px-3 py-2"
          />
          <button type="submit" className="btn bg-brand-blue text-white">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
