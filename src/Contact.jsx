const email = 'sophiyashres123@gmail.com';
export const emailDraftHref = `mailto:${email}`;

export function ContactLinks() {
  return (
    <address className="contact-links">
      <a href={emailDraftHref}>{email} <span aria-hidden="true">↗</span></a>
      <a href="tel:+9779803018017">+977 9803018017 <span aria-hidden="true">↗</span></a>
    </address>
  );
}

export default function Contact() {
  return (
    <section className="contact-page section" aria-labelledby="contact-title">
      <div className="container contact-shell">
        <h1 className="contact-display" id="contact-title">
          <a href={emailDraftHref}>Let’s talk<span>.</span></a>
        </h1>
        <div className="contact-info">
          <ContactLinks />
        </div>
      </div>
    </section>
  );
}
