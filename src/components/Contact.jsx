import { profile } from '../data/profile.js';
import { Icon } from './Icons.jsx';

const contactSkills = ['React', 'React Native', 'Python + DSA', 'FastAPI', 'REST APIs', 'MySQL'];

function getWhatsAppHref() {
  const phoneNumber = profile.whatsappNumber?.replace(/\D/g, '');

  if (!phoneNumber || phoneNumber.length < 8) {
    return '';
  }

  const message = encodeURIComponent(
    `Hi Yashwanth, I visited your portfolio and would like to talk about your work.`,
  );

  return `https://wa.me/${phoneNumber}?text=${message}`;
}

export function Contact() {
  const whatsappHref = getWhatsAppHref();

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get('name');
    const senderEmail = form.get('email');
    const projectType = form.get('projectType');
    const message = form.get('message');
    const subject = encodeURIComponent(`Portfolio contact from ${name || 'visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\nProject type: ${projectType}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-tight reveal-up delay-300 pb-12">
      <div className="container-shell">
        <div className="premium-card relative overflow-hidden p-6 md:p-9">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-ink via-teal to-copper" />
          <div className="relative grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div>
              <p className="eyebrow text-teal">Contact</p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[0.98] text-ink md:text-5xl">
                Open to SDE roles and product-focused builds.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-smoke">
                Use the form for hiring conversations, freelance UI builds, React Native screens, Python and DSA discussions, FastAPI backend work, REST APIs, and MySQL integration.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {contactSkills.map((skill) => (
                  <span className="chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
              {whatsappHref ? (
                <div className="mt-7 ">
                  <a className="btn-secondary" href={whatsappHref} target="_blank" rel="noreferrer">
                    <Icon name="chat" className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              ) : null}
            </div>
            <form className="rounded-[10px] border border-white/70 bg-white/70 p-5 shadow-lift backdrop-blur" onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-xs font-black uppercase tracking-[0.14em] text-teal">Name</span>
                  <input className="form-input" name="name" type="text" placeholder="Your name" required />
                </label>
                <label className="block">
                  <span className="mb-2 block text-xs font-black uppercase tracking-[0.14em] text-teal">Email</span>
                  <input className="form-input" name="email" type="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-xs font-black uppercase tracking-[0.14em] text-teal">Project Type</span>
                <select className="form-input" name="projectType" defaultValue="SDE / Hiring">
                  <option>SDE / Hiring</option>
                  <option>Freelance Website</option>
                  <option>React Native App</option>
                  <option>FastAPI Backend</option>
                  <option>Python / DSA</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="mt-4 block">
                <span className="mb-2 block text-xs font-black uppercase tracking-[0.14em] text-teal">Message</span>
                <textarea className="form-input min-h-36 resize-y" name="message" placeholder="Tell me about the role, project, timeline, or requirement..." required />
              </label>
              <button className="btn-primary mt-5 w-full" type="submit">
                <Icon name="mail" className="h-4 w-4" />
                Send Message
              </button>
              <p className="mt-3 text-xs font-semibold leading-5 text-smoke">
                This opens your email app with the message filled in.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
