function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} width={22} height={22} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.81.37 1.59.71 2.31a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail({ className }: { className?: string }) {
  return (
    <svg className={className} width={22} height={22} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m3 7 9 6 9-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} width={22} height={22} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3v-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type FooterBusiness = {
  name: string;
  city: string;
  addressLine: string;
  phone: string;
  phoneHref: string;
  email: string;
  facebookUrl: string;
};

type SiteFooterProps = {
  business: FooterBusiness;
  mapEmbedSrc: string;
};

export function SiteFooter({ business, mapEmbedSrc }: SiteFooterProps) {
  return (
    <footer className="site-footer" aria-labelledby="footer-heading">
      <div className="site-footer__glow" aria-hidden="true" />
      <div className="site-footer__inner">
        <div className="site-footer__col">
          <p className="eyebrow site-footer__colLabel">Контакт</p>
          <div className="site-footer__panel">
            <h2 id="footer-heading" className="site-footer__title">
              {business.name}
            </h2>

            <div className="site-footer__location">
              <span className="site-footer__pin" aria-hidden="true">
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={12} cy={10} r={3} stroke="currentColor" strokeWidth="2" />
                </svg>
              </span>
              <address className="site-footer__address">{business.addressLine}</address>
            </div>

            <ul className="site-footer__channels">
              <li>
                <a href={business.phoneHref} className="site-footer__channel">
                  <span className="site-footer__iconGlow" aria-hidden="true">
                    <span className="site-footer__icon">
                      <IconPhone />
                    </span>
                  </span>
                  <span className="site-footer__channelBody">
                    <span className="site-footer__channelLabel">Телефон</span>
                    <span className="site-footer__channelValue">{business.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="site-footer__channel">
                  <span className="site-footer__iconGlow" aria-hidden="true">
                    <span className="site-footer__icon">
                      <IconMail />
                    </span>
                  </span>
                  <span className="site-footer__channelBody">
                    <span className="site-footer__channelLabel">Имейл</span>
                    <span className="site-footer__channelValue">{business.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={business.facebookUrl}
                  className="site-footer__channel"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="site-footer__iconGlow" aria-hidden="true">
                    <span className="site-footer__icon">
                      <IconFacebook />
                    </span>
                  </span>
                  <span className="site-footer__channelBody">
                    <span className="site-footer__channelLabel">Facebook</span>
                    <span className="site-footer__channelValue">Следете ни онлайн</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__col">
          <p className="eyebrow site-footer__colLabel">Местоположение</p>
          <div className="site-footer__mapWrap">
            <iframe
              className="site-footer__map"
              title={`Местоположение — ${business.name}, ${business.addressLine}`}
              src={mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      <div className="site-footer__bar">
        <span>
          © {new Date().getFullYear()} {business.name}. GSM сервиз {business.city}.
        </span>
      </div>
    </footer>
  );
}
