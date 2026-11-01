import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { PageIntro, PageShell } from "@/components/PageShell";
import { SocialIcon, iconNameFor } from "@/components/SocialIcon";
import { CLUB_INFO, whatsappLink } from "@/lib/club-info";

export const metadata: Metadata = {
  title: "Contact",
  description: "Écris au bureau du Cyber Tech Squad : adhésion, question ou commande.",
};

const QUESTION_SUBJECT = "Question pour le Cyber Tech Squad";

function gmailLink(email: string, subject: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}`;
}

function socialDisplay(label: string): { text: string; aria?: string } {
  if (label === "WhatsApp") {
    return { text: "Rejoindre la communauté", aria: "Rejoindre la communauté WhatsApp" };
  }
  return { text: label };
}

export default function ContactPage() {
  const emailHref = gmailLink(CLUB_INFO.email, QUESTION_SUBJECT);
  const orderHref = whatsappLink(
    CLUB_INFO.orderPhone,
    "Bonjour, je souhaite commander un article du Cyber Tech Squad.\nArticle : \nQuantité : ",
  );

  return (
    <PageShell>
      <PageIntro
        label="Contact"
        title="Une question ? Envie de nous rejoindre ?"
        lead="Écris-nous, le bureau te répondra dès que possible."
      />

      <div className="contact-grid">
        <section className="form-card" aria-labelledby="actions-title">
          <h2 id="actions-title">Écris-nous directement</h2>
          <p className="contact-intro">
            Choisis ce qui correspond à ta demande. Le bureau te répond dès que possible.
          </p>

          <ul className="action-list">
            <li className="action-item">
              <div>
                <h3>Une question</h3>
                <p>Écris-nous un e-mail, nous te répondons dès que possible.</p>
              </div>
              <a className="cts-btn" href={emailHref} target="_blank" rel="noopener noreferrer">
                Envoyer un e-mail
              </a>
            </li>
            <li className="action-item">
              <div>
                <h3>Commander un article</h3>
                <p>Polo, autocollant ou carte de membre : commande directement sur WhatsApp.</p>
              </div>
              <a className="cts-btn" href={orderHref} target="_blank" rel="noopener noreferrer">
                Commander
              </a>
            </li>
            <li className="action-item">
              <div>
                <h3>Devenir membre</h3>
                <p>Découvre comment adhérer et envoie-nous ta demande.</p>
              </div>
              <Link className="cts-btn" href="/adhesion">
                Adhérer
              </Link>
            </li>
          </ul>
        </section>

        <aside className="contact-side">
          <section className="cts-green side-card" aria-labelledby="find-title">
            <h2 id="find-title">Nous trouver</h2>
            <dl>
              <div>
                <dt>Lieu</dt>
                <dd>
                  {CLUB_INFO.university}
                  {CLUB_INFO.place ? ` ${CLUB_INFO.place}` : ""}
                </dd>
              </div>
              <div>
                <dt>Contact et réseaux</dt>
                <dd>
                  <ul className="social-list">
                    <li className="email-item">
                      <a
                        className="social-link"
                        href={emailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <SocialIcon name="mail" />
                        <span>E-mail</span>
                      </a>
                      <CopyEmail email={CLUB_INFO.email} />
                    </li>
                    {CLUB_INFO.socials.map((social) => {
                      const display = socialDisplay(social.label);
                      return (
                        <li key={social.href}>
                          <a
                            className="social-link"
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={display.aria}
                          >
                            <SocialIcon name={iconNameFor(social.label)} />
                            <span>{display.text}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            </dl>
          </section>
        </aside>
      </div>
    </PageShell>
  );
}