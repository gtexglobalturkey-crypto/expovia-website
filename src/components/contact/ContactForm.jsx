import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "../../hooks/useTranslation";
import { sectors } from "../../data/sectors";
import { trackLead } from "../../lib/analytics";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdenpjol";

const INITIAL_FORM = {
  company: "",
  contact_person: "",
  corporate_email: "",
  phone: "",
  industry: "",
  message: "",
};

function ContactForm() {
  const { language } = useTranslation();

  // Exhibition pages link here as /contact?fair=<fair name>; the fair name
  // prefills the message so the inquiry reaches VIAFA with its context.
  // Sector pages link here as /contact?industry=<sector>; the sector prefills
  // the industry select.
  const [searchParams] = useSearchParams();
  const fairParam = searchParams.get("fair");
  const industryParam = searchParams.get("industry");

  const getInitialForm = () => {
    let form = INITIAL_FORM;

    if (fairParam) {
      form = {
        ...form,
        message: `${fairParam} — ${
          language === "tr"
            ? "katılım bilgisi talebi"
            : "participation inquiry"
        }`,
      };
    }

    if (industryParam) {
      form = {
        ...form,
        industry: industryParam,
      };
    }

    return form;
  };

  const content = {
    en: {
      label: "Send a Message",
      title: "Tell Us About Your Project",
      description:
        "Complete the form below and our team will contact you as soon as possible.",

      placeholders: {
        company: "Company",
        name: "Contact Person",
        email: "Business Email *",
        phone: "Phone",
        industry: "Industry",
        industryOption: "Select your industry",
        message:
          "Tell us about your products, target markets and the exhibitions you are interested in. *",
      },

      privacy: {
        before: "Read our ",
        link: "Privacy Policy",
        after: " to see how we handle your personal data.",
      },

      button: "Send Message",
      buttonSending: "Sending...",
      success:
        "Your message has been sent successfully. We'll get back to you shortly.",
      error: "Your message could not be sent. Please try again.",
    },

    tr: {
      label: "Mesaj Gönderin",
      title: "Bize Ulaşın",
      description:
        "Aşağıdaki formu doldurun. Ekibimiz en kısa sürede sizinle iletişime geçecektir.",

      placeholders: {
        company: "Şirket",
        name: "İlgili Kişi",
        email: "Kurumsal E-posta *",
        phone: "Telefon",
        industry: "Sektör",
        industryOption: "Sektörünüzü seçin",
        message:
          "Ürünleriniz, hedef pazarlarınız ve ilgilendiğiniz fuarlar hakkında bize bilgi verin. *",
      },

      privacy: {
        before: "Kişisel verilerinizin nasıl işlendiğini ",
        link: "Gizlilik Politikası",
        after: "'nda bulabilirsiniz.",
      },

      button: "Mesaj Gönder",
      buttonSending: "Gönderiliyor...",
      success:
        "Mesajınız başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.",
      error: "Mesaj gönderilemedi. Lütfen tekrar deneyin.",
    },
  };

  const t = content[language];

  const [form, setForm] = useState(getInitialForm);
  const [status, setStatus] = useState("idle");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (status === "submitting") {
      return;
    }

    setStatus("submitting");

    try {
      const formData = new FormData(event.target);
      formData.append("_replyto", form.corporate_email);

      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      if (response.ok) {
        trackLead();
        setForm(getInitialForm());
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const isSubmitting = status === "submitting";

  // Sector options follow the site-wide main sector structure. If a stored
  // value is not among them (e.g. the language was switched after a
  // sector page prefill), it is kept visible as an extra option.
  const sectorOptions = sectors.map((sector) => sector.title[language]);
  const extraOption =
    form.industry && !sectorOptions.includes(form.industry)
      ? [form.industry]
      : [];

  return (
    <section className="contact-workspace-form-panel">
      <div className="contact-workspace-form-header">
        <p className="contact-section-label">
          {t.label}
        </p>

        <h2>{t.title}</h2>

        <p>{t.description}</p>
      </div>

      <form
        className="contact-workspace-form"
        onSubmit={handleSubmit}
      >
        <div className="contact-form-grid">
          <input
            type="text"
            name="company"
            placeholder={t.placeholders.company}
            value={form.company}
            onChange={handleChange}
          />

          <input
            type="text"
            name="contact_person"
            placeholder={t.placeholders.name}
            value={form.contact_person}
            onChange={handleChange}
          />

          <input
            type="email"
            name="corporate_email"
            placeholder={t.placeholders.email}
            value={form.corporate_email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder={t.placeholders.phone}
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <select
          name="industry"
          value={form.industry}
          onChange={handleChange}
          className={
            form.industry ? "" : "contact-form-select--placeholder"
          }
        >
          <option
            value=""
            disabled
          >
            {t.placeholders.industryOption}
          </option>

          {[...extraOption, ...sectorOptions].map((option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          ))}
        </select>

        <textarea
          name="message"
          rows="6"
          placeholder={t.placeholders.message}
          value={form.message}
          onChange={handleChange}
          required
        />

        <div className="contact-form-actions">
          <p className="contact-form-privacy">
            {t.privacy.before}
            <Link to="/privacy-policy">{t.privacy.link}</Link>
            {t.privacy.after}
          </p>

          <button
            type="submit"
            className="primary-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? t.buttonSending : t.button}
          </button>
        </div>

        {status === "success" && (
          <p className="contact-form-status contact-form-status--success">
            {t.success}
          </p>
        )}

        {status === "error" && (
          <p className="contact-form-status contact-form-status--error">
            {t.error}
          </p>
        )}
      </form>
    </section>
  );
}

export default ContactForm;
