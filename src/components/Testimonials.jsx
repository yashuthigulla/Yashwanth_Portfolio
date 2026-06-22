import { useState } from 'react';
import { profile } from '../data/profile.js';
import { testimonials } from '../data/testimonials.js';
import { Icon } from './Icons.jsx';
import { SectionHeader } from './SectionHeader.jsx';

function getReviewEmailHref(form) {
  const name = form.get('name');
  const senderEmail = form.get('email');
  const review = form.get('review');
  const subject = encodeURIComponent(`Portfolio review from ${name || 'client'}`);
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${senderEmail}\n\nReview for approval:\n${review}`,
  );

  return `mailto:${profile.email}?subject=${subject}&body=${body}`;
}

export function Testimonials() {
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);

  const handleReviewSubmit = (event) => {
    event.preventDefault();
    window.location.href = getReviewEmailHref(new FormData(event.currentTarget));
    setIsReviewFormOpen(false);
  };

  return (
    <section id="reviews" className="section-tight reveal-up delay-200">
      <div className="container-shell">
        <SectionHeader
          title="Reviews"
          copy="A few words that reflect how reviewers, collaborators, and mentors describe my work."
          action={
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip shrink-0">{testimonials.length} reviews</span>
              <button className="btn-primary min-h-10 px-4" type="button" onClick={() => setIsReviewFormOpen(true)}>
                <Icon name="mail" className="h-4 w-4" />
                Leave a Review
              </button>
            </div>
          }
        />

        <div className="testimonial-marquee">
          <div className="testimonial-track">
            {[false, true].map((isDuplicate) => (
              <div className="testimonial-group" aria-hidden={isDuplicate ? 'true' : undefined} key={isDuplicate ? 'duplicate' : 'primary'}>
                {testimonials.map((testimonial) => (
                  <article className="testimonial-card spotlight-surface" key={`${isDuplicate ? 'duplicate' : 'primary'}-${testimonial.name}-${testimonial.role}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/75 bg-gradient-to-br from-ink via-plum to-teal text-sm font-black text-white shadow-lift">
                        {testimonial.initials}
                      </div>
                      <span className="rounded-full border border-teal/15 bg-teal/10 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-teal">
                        Review
                      </span>
                    </div>

                    <blockquote className="mt-5">
                      <p className="text-base font-semibold leading-8 text-smoke">"{testimonial.content}"</p>
                    </blockquote>

                    <footer className="mt-auto pt-6">
                      <cite className="not-italic">
                        <span className="block font-display text-2xl font-extrabold text-ink">{testimonial.name}</span>
                        <span className="mt-1 block text-sm font-bold text-copper">{testimonial.role}</span>
                      </cite>
                    </footer>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

        {isReviewFormOpen ? (
          <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 px-4 py-6 backdrop-blur-[2px]" role="dialog" aria-modal="true" aria-labelledby="review-form-title">
            <div className="premium-card w-full max-w-md overflow-hidden p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-teal">Official Review</p>
                  <h3 id="review-form-title" className="mt-1 font-display text-2xl font-extrabold text-ink">
                    Leave a review
                  </h3>
                  <p className="mt-2 text-sm font-semibold leading-5 text-smoke">
                    Your review will be sent by email and shown only after approval.
                  </p>
                </div>
                <button className="icon-button shrink-0" type="button" onClick={() => setIsReviewFormOpen(false)} aria-label="Close review form">
                  <Icon name="close" className="h-4 w-4" />
                </button>
              </div>

              <form className="mt-5 space-y-4" onSubmit={handleReviewSubmit}>
                <label className="block">
                  <span className="mb-2 block text-sm font-extrabold text-ink">Name</span>
                  <input className="form-input" name="name" type="text" placeholder="Your name" required />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-extrabold text-ink">Email</span>
                  <input className="form-input" name="email" type="email" placeholder="you@example.com" required />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-extrabold text-ink">Review</span>
                  <textarea className="form-input min-h-28 resize-y" name="review" placeholder="Write your review..." required />
                </label>

                <button className="btn-primary w-full" type="submit">
                  <Icon name="mail" className="h-4 w-4" />
                  Send Review
                </button>
              </form>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
