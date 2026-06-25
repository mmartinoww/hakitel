import { IconPhone } from "./icon-phone";
import { RevealOnScroll } from "./reveal-on-scroll";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const PHONE_DISPLAY = "+359 88 443 0091";
const PHONE_HREF = "tel:+359884430091";

const business = {
  name: "ХакиТел",
  city: "Пловдив",
  street: "ул. Иван Вазов 60",
  addressLine: "ул. Иван Вазов 60, гр. Пловдив",
  phone: PHONE_DISPLAY,
  phoneHref: PHONE_HREF,
  email: "hakitel.2019@gmail.com",
  facebookUrl: "https://www.facebook.com/profile.php?id=100063668617263",
  siteUrl: "https://hakitel.example.com", // заменете с реалния домейн при публикуване
  description:
    "ХакиТел е GSM сервиз в Пловдив за ремонт на телефони и таблети, с голяма гама резервни части, експресни ремонти и гаранция."
};

/** Google Maps „embed via search“ — достатъчно без API ключ */
const mapEmbedSrc =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("ул. Иван Вазов 60, гр. Пловдив, България") +
  "&z=17&hl=bg&output=embed";

const phoneItems = [
  "Ремонт на телефони",
  "Ремонт на таблети",
  "Смяна на дисплей",
  "Смяна на батерия",
  "Резервни части"
];

const services = [
  {
    title: "Ремонт на телефони",
    text: "Диагностика и ремонт на смартфони — счупен екран, батерия, букса, бутони. Бърза оценка и ясна следваща стъпка."
  },
  {
    title: "Ремонт на таблети",
    text: "Сервиз за таблети при проблеми с дисплей, зареждане, батерия или нестабилна работа след падане или намокряне."
  },
  {
    title: "Смяна на дисплей",
    text: "Подмяна на счупени, цепнати или неотзивчиви екрани с подходящи части за модела, с проверка след монтажа."
  },
  {
    title: "Смяна на батерия",
    text: "Решение при бързо разреждане, изключване при 20% или бавно зареждане. Подходяща батерия с гаранция."
  },
  {
    title: "Букса за зареждане",
    text: "Проверка и ремонт при кабел, който не засяда, зарежда бавно или устройството изобщо не се захранва."
  },
  {
    title: "Диагностика и софтуер",
    text: "Диагностика за неизвестни проблеми — забиване, бавна работа, нестандартна консумация, нестабилна работа."
  }
];

const benefits = [
  "Голяма гама резервни части — по-малко чакане за поръчка.",
  "Експресни ремонти при налична подходяща резервна част.",
  "Гаранция за извършения ремонт и вложените части.",
  "Локален сервиз в Пловдив — директна комуникация без посредник."
];

const process = [
  "Обадете се или пишете с модела на устройството и описание на проблема.",
  "Получавате насока за диагностика — наличност на частта, ориентировъчен срок и цена.",
  "Устройството се ремонтира с подходяща резервна част и изпробва преди предаване.",
  "Взимате готовото устройство с гаранционен талон за извършения ремонт."
];

const keywords = [
  "GSM сервиз Пловдив",
  "ремонт на телефони",
  "ремонт на таблети",
  "смяна на дисплей",
  "смяна на батерия"
];

const faqs = [
  {
    question: "Правите ли експресни ремонти на телефони в Пловдив?",
    answer:
      "Да. ХакиТел разполага с голяма гама резервни части, което позволява експресен ремонт при много чести повреди — счупен дисплей, батерия, букса — когато частта е на склад."
  },
  {
    question: "Има ли гаранция след ремонта?",
    answer:
      "Да. Всички ремонти се предлагат с гаранция за извършената услуга и вложените части, съобразена с конкретния модел и вида на повредата."
  },
  {
    question: "Ремонтирате ли таблети освен телефони?",
    answer:
      "Да. ХакиТел предлага сервиз и за таблети — дисплей, батерия, зареждане, бутони и основни хардуерни проблеми."
  },
  {
    question: "Как да разбера дали частта за моя модел е налична?",
    answer:
      "Обадете се или пишете с модела на устройството и описание на проблема. Ще получите насока за наличност, срок и цена без ангажимент."
  },
  {
    question: "Взимате ли устройства от цял Пловдив?",
    answer:
      "Да. Сервизът приема устройства от Пловдив и района. За конкретен адрес и работно време се свържете директно с ХакиТел."
  }
];

function JsonLd() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: business.name,
      description: business.description,
      url: business.siteUrl,
      telephone: business.phone,
      email: business.email,
      sameAs: [business.facebookUrl],
      address: {
        "@type": "PostalAddress",
        streetAddress: business.street,
        addressLocality: business.city,
        addressCountry: "BG"
      },
      areaServed: { "@type": "City", name: business.city }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Ремонт на телефони и таблети в Пловдив",
      serviceType: "GSM сервиз",
      provider: {
        "@type": "LocalBusiness",
        name: business.name,
        telephone: business.phone,
        email: business.email,
        url: business.siteUrl
      },
      areaServed: business.city,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "GSM сервиз услуги",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.text }
        }))
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    }
  ];

  return schemas.map((schema, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  ));
}

export default function Home() {
  return (
    <>
      <div className="hero-intro">
        <SiteHeader brandName={business.name} phoneHref={business.phoneHref} phoneLabel={business.phone} />

        {/* ── Hero ── colorful bg, phone mockup on right */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero__particles" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, index) => (
              <span className="hero__particle" key={index} />
            ))}
          </div>
          <div className="hero__container">

            {/* Left: content + CTA */}
            <div className="hero__content">
            <p className="eyebrow">GSM сервиз · Пловдив</p>
            <h1 id="hero-heading">
              Ремонт на телефони и таблети в Пловдив
            </h1>
            <p className="hero__text">
              ХакиТел помага, когато устройството ви не може да чака. Голяма гама
              резервни части, експресни ремонти и гаранция за всеки ремонт.
            </p>
            <div className="cta-row" aria-label="Основно действие">
              <a
                className="button button--primary"
                href={business.phoneHref}
                aria-label={`Обадете се на ${business.phone}`}
              >
                <IconPhone />
                Обадете се
              </a>
              <a className="button button--ghost" href="#services">
                Вижте услугите
                <span className="button__levitate" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </div>
            <dl className="trust-grid" aria-label="Предимства на ХакиТел">
              <div className="trust-item">
                <dt><span className="trust-dt">Експресно</span></dt>
                <dd><span className="trust-dd">при налична част</span></dd>
              </div>
              <div className="trust-item">
                <dt><span className="trust-dt">Гаранция</span></dt>
                <dd><span className="trust-dd">за всеки ремонт</span></dd>
              </div>
              <div className="trust-item">
                <dt><span className="trust-dt">Пловдив</span></dt>
                <dd><span className="trust-dd">локален GSM сервиз</span></dd>
              </div>
            </dl>
            </div>

            {/* Right: CSS phone mockup with services inside screen */}
            <div className="hero__visual hero__visual--mockup" aria-hidden="true">
            <div className="phone">
              <div className="phone__island" />
              <div className="phone__screen">
                <div className="phone__screen-glow" />

                <div className="phone__status">
                  <span className="phone__time">9:41</span>
                  <div className="phone__bars" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                </div>

                <div className="phone__app-header">
                  <div className="phone__logo">HT</div>
                  <div>
                    <span className="phone__app-name">ХакиТел</span>
                    <span className="phone__app-city">GSM сервиз · Пловдив</span>
                  </div>
                </div>

                <ul className="phone__items">
                  {phoneItems.map((item) => (
                    <li className="phone__item" key={item}>
                      <span className="phone__item-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="phone__badge">
                  <span>Гаранция за всеки ремонт ✓</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      </div>

      <main id="main-content">

        {/* ── Services — first below fold, dark band, accent-topped cards */}
        <section className="band band--after-hero band--services-intro" id="services" aria-labelledby="services-heading">
          <div className="band__inner">
            <div className="section-heading">
              <p className="eyebrow">Услуги</p>
              <h2 id="services-heading">GSM сервиз за всякакви повреди</h2>
              <p>
                От ремонт на телефони и таблети в Пловдив до смяна на дисплей, батерия и букса
                — услугите покриват най-честите повреди при всички модели.
              </p>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Benefits — elevated band, clean checklist rows */}
        <section className="band band--elevated" aria-labelledby="why-heading">
          <div className="band__inner">
            <div className="split-layout">
              <div>
                <p className="eyebrow">Защо ХакиТел</p>
                <h2 id="why-heading">Сервиз, съобразен с времето ви</h2>
              </div>
              <ul className="benefit-rows">
                {benefits.map((benefit) => (
                  <li className="benefit-row" key={benefit}>
                    <span className="benefit-check" aria-hidden="true" />
                    <p>{benefit}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Process — dark band, numbered timeline */}
        <section className="band band--dark" aria-labelledby="process-heading">
          <div className="band__inner">
            <div className="split-layout">
              <div>
                <p className="eyebrow">Процес</p>
                <h2 id="process-heading">Как протича ремонтът</h2>
              </div>
              <ol className="timeline" aria-label="Стъпки на ремонта">
                {process.map((step, i) => (
                  <li className="timeline-step" key={step}>
                    <span className="timeline-num" aria-hidden="true">{i + 1}</span>
                    <div className="timeline-body">
                      <p>{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Service area — accent band, centered + keyword pills */}
        <section className="band band--area" aria-labelledby="area-heading">
          <div className="band__inner">
            <div className="area-content">
              <p className="eyebrow">Зона на обслужване</p>
              <h2 id="area-heading">GSM сервиз в Пловдив и района</h2>
              <p>
                ХакиТел обслужва клиенти от Пловдив и близките квартали. Намерете
                сервиза при търсене по следните ключови думи:
              </p>
              <div className="keyword-pills" aria-label="Свързани търсения">
                {keywords.map((k) => (
                  <span className="keyword-pill" key={k}>{k}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ — elevated band, left-accent cards */}
        <section className="band band--elevated" aria-labelledby="faq-heading">
          <div className="band__inner">
            <div className="section-heading">
              <p className="eyebrow">Въпроси</p>
              <h2 id="faq-heading">Преди да оставите устройство</h2>
            </div>
            <div className="faq-grid">
              {faqs.map((faq) => (
                <article className="faq-item" key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA — dark band, centered glow panel + phone + facebook */}
        <section className="band band--dark" aria-labelledby="cta-heading">
          <div className="band__inner">
            <div className="cta-panel">
              <p className="eyebrow">Готови?</p>
              <h2 id="cta-heading">Обадете се на ХакиТел</h2>
              <p>
                Опишете проблема, модела и изпратете снимка, ако помага. Ще получите
                бърза насока за наличност, срок и цена - без ангажимент.
              </p>
              <div className="cta-row">
                <a
                  className="button button--primary"
                  href={business.phoneHref}
                  aria-label={`Обадете се на ${business.phone}`}
                >
                  Обадете се
                </a>
                <a
                  className="button button--ghost"
                  href={business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook страница
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <SiteFooter business={business} mapEmbedSrc={mapEmbedSrc} />

      <JsonLd />
      <RevealOnScroll />
    </>
  );
}
