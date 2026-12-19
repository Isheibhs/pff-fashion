export type LegalRoute = 'privacy' | 'terms' | 'cookies' | 'refunds';

const pages: Record<LegalRoute, { title: string; intro: string; sections: { title: string; text: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'PFF Fashion is a demonstration storefront. It does not accept orders or payments.',
    sections: [
      { title: 'Information used in your browser', text: 'Your shopping bag selections are saved in your browser’s local storage so they remain available after a reload. You can clear them using the bag controls or your browser’s site-data settings.' },
      { title: 'Newsletter preview', text: 'The preview form checks the email format in your browser. It does not send or save your email or subscribe you to a mailing list.' },
      { title: 'Hosting', text: 'The hosting provider may process connection information, such as IP addresses and request logs, to deliver the site. Provider practices and retention depend on the hosting service and its settings.' },
      { title: 'Your choices', text: 'You can clear the site’s local storage in your browser. Business contact information and jurisdiction-specific privacy rights must be added before collecting personal data in a live service.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro: 'These terms describe the use of this demonstration storefront.',
    sections: [
      { title: 'Demonstration only', text: 'Products, prices, descriptions and availability are illustrative. The shopping bag is a preview and does not create an order or a sales agreement.' },
      { title: 'Content', text: 'Images and branding are presented as part of the PFF Fashion concept. Rights to third-party material remain with their respective owners.' },
      { title: 'Availability', text: 'The demonstration may change or be unavailable from time to time. No payment or fulfillment services are offered through this site.' },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    intro: 'This page explains the storage used by the storefront demonstration.',
    sections: [
      { title: 'Shopping bag storage', text: 'The storefront uses local storage to remember shopping bag selections on this device. Local storage is separate from cookies. You can remove it through the bag controls or browser settings.' },
      { title: 'Optional tracking', text: 'The storefront code does not include advertising trackers or analytics integrations. Hosting configuration may introduce additional storage or measurement tools. Review those settings before adding optional tracking.' },
      { title: 'Consent', text: 'If optional tracking is introduced, obtain any consent required in the relevant jurisdiction before enabling it and provide a way to change the choice.' },
    ],
  },
  refunds: {
    title: 'Refund Policy',
    intro: 'This demonstration does not accept payments or place orders.',
    sections: [
      { title: 'No purchases', text: 'Because checkout is not active, there are no purchases to return or refund through this website.' },
      { title: 'Future sales', text: 'Before enabling sales, publish the applicable return and refund terms, including contact details, time limits, costs and any statutory rights for the markets served.' },
    ],
  },
};

export function LegalPage({ route }: { route: LegalRoute }) {
  const page = pages[route];
  return (
    <div className="legal-page">
      <article className="legal-sheet">
        <a href="#home">Back to home</a>
        <h1 className="mt-5">{page.title}</h1>
        <p className="mt-4">{page.intro}</p>
        {page.sections.map(section => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
