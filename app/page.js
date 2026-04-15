import Image from "next/image";
import {
  business,
  heroChips,
  stats,
  serviceOffers,
  modelCollection,
  valuePillars,
  audienceSegments,
  visualShowcase,
  leadBenefits,
  reviewThemes,
  journey,
  faqItems,
} from "@/lib/site-content";
import { HeroScene } from "@/components/HeroScene";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: business.primaryName,
    alternateName: business.secondaryName,
    description: business.description,
    email: business.email,
    telephone: business.primaryPhone,
    sameAs: business.socials.map((item) => item.href),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: business.primaryPhone,
        email: business.email,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  },
];

export default function HomePage() {
  return (
    <main className="pageMain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="shell heroSection">
        <div className="heroCopy">
          <p className="sectionEyebrow">Premium prefab brand presentation for end users</p>
          <h1>{business.heroTitle}</h1>
          <p className="heroLead">
            {business.description} This version is intentionally clearer,
            smaller in message, and more persuasive for real buyers arriving
            from Google Ads, Facebook campaigns, referrals, and direct search.
          </p>

          <div className="heroActions">
            <a className="primaryButton" href={business.whatsappHref}>
              Get Free Consultation
            </a>
            <a className="ghostButton strong" href="#models">
              Explore Home Models
            </a>
          </div>

          <div className="heroChipRow">
            {heroChips.map((chip) => (
              <span key={chip}>{chip}</span>
            ))}
          </div>

          <div className="statsGrid">
            {stats.map((stat) => (
              <article key={stat.value} className="statCard">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </div>

        <HeroScene />
      </section>

      <section className="shell proofStrip">
        <div>
          <span>Primary contact</span>
          <strong>{business.primaryPhone}</strong>
        </div>
        <div>
          <span>Email</span>
          <strong>{business.email}</strong>
        </div>
        <div>
          <span>Business hours</span>
          <strong>{business.workingHours}</strong>
        </div>
        <div>
          <span>Project base</span>
          <strong>Nainital + Noida</strong>
        </div>
      </section>

      <section className="shell splitShowcase" id="why-homecraft">
        <div className="sectionCopy">
          <p className="sectionEyebrow">What Home Craft offers</p>
          <h2>A simpler sales story that tells the buyer exactly what this business does.</h2>
          <p className="sectionLead">
            The public Home Craft web presence gives us the right ingredients:
            prefab homes, energy-efficient solutions, UPVC doors and windows,
            customization, and sustainable alternatives to traditional
            construction. This page turns that into a cleaner, more convincing offer.
          </p>

          <div className="offerGrid">
            {serviceOffers.map((item) => (
              <article key={item.title} className="offerCard">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="imageCard tall">
          <Image
            src="/images/resort-1.jpg"
            alt="Premium modular Home Craft exterior"
            fill
            className="coverImage"
            sizes="(max-width: 900px) 92vw, 42vw"
          />
          <div className="imageOverlay">
            <p>How the buyer reads this</p>
            <h3>Premium, durable, energy-aware, and worth enquiring about.</h3>
          </div>
        </div>
      </section>

      <section className="shell contentSection" id="models">
        <div className="sectionHeader">
          <p className="sectionEyebrow">Model collection</p>
          <h2>Images for every key story the customer wants to imagine.</h2>
          <p>
            Each major section is now supported by real visual material from the
            Home Craft web presence so the website feels grounded, not generic.
          </p>
        </div>

        <div className="galleryGrid">
          {modelCollection.map((item, index) => (
            <article
              key={item.title}
              className={`galleryCard ${index === 0 ? "galleryCardLarge" : ""}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="coverImage"
                sizes={
                  index === 0
                    ? "(max-width: 900px) 92vw, 52vw"
                    : "(max-width: 900px) 92vw, 24vw"
                }
              />
              <div className="imageOverlay">
                <p>{item.tag}</p>
                <h3>{item.title}</h3>
                <span>{item.description}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell contentSection">
        <div className="sectionHeader">
          <p className="sectionEyebrow">More visual proof</p>
          <h2>Extra image-led sections so the brand feels bigger, richer, and more credible.</h2>
          <p>
            These additional project visuals help the site feel more complete on
            both mobile and desktop, especially for paid traffic that needs a
            stronger visual reason to keep scrolling.
          </p>
        </div>

        <div className="visualGrid">
          {visualShowcase.map((item) => (
            <article key={item.title} className="visualCard">
              <div className="visualImageWrap">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="coverImage"
                  sizes="(max-width: 900px) 92vw, 30vw"
                />
              </div>
              <div className="visualCopy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell valueSection">
        <div className="imageCard wide">
          <Image
            src="/images/resort-2.jpg"
            alt="Contemporary prefab cabin from Home Craft"
            fill
            className="coverImage"
            sizes="(max-width: 900px) 92vw, 48vw"
          />
        </div>

        <div className="sectionCopy">
          <p className="sectionEyebrow">Why the end user says yes faster</p>
          <h2>Stronger positioning, clearer offer framing, and less friction before contact.</h2>
          <p className="sectionLead">
            This pass focuses less on decoration and more on the buyer’s mental
            journey: what Home Craft builds, where it fits, why it feels higher
            value, and why reaching out now makes sense.
          </p>
          <div className="featureGrid">
            {valuePillars.map((pillar) => (
              <article key={pillar.title} className="featureCard">
                <span>{pillar.step}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell contentSection">
        <div className="sectionHeader">
          <p className="sectionEyebrow">Who this website speaks to</p>
          <h2>Built to convert homeowners, resort operators, and higher-value project buyers.</h2>
          <p>
            The language is now less internal and more customer-facing, so the
            site feels easier to understand for non-technical visitors and more
            effective in sales conversations.
          </p>
        </div>

        <div className="audienceGrid">
          {audienceSegments.map((segment) => (
            <article key={segment.title} className="audienceCard">
              <div className="audienceThumb">
                <Image
                  src={segment.image}
                  alt={segment.title}
                  fill
                  className="coverImage"
                  sizes="(max-width: 900px) 92vw, 30vw"
                />
              </div>
              <h3>{segment.title}</h3>
              <p>{segment.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="shell conversionSection">
        <div className="sectionHeader alignedLeft">
          <p className="sectionEyebrow">Why this is stronger for ads and deal-making</p>
          <h2>Designed to support better campaigns, better presentations, and faster lead action.</h2>
        </div>

        <div className="benefitBand">
          <div className="benefitLead">
            <p>
              The homepage now prioritizes first-screen clarity, premium visual
              quality, direct customer benefits, and obvious next steps. That
              makes it better for both ad traffic and one-to-one client pitches.
            </p>
          </div>

          <div className="benefitList">
            {leadBenefits.map((item) => (
              <div key={item}>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell reviewSection" id="reviews">
        <div className="sectionHeader">
          <p className="sectionEyebrow">Review and proof section</p>
          <h2>A fuller social-proof wall built from public Home Craft testimonial themes.</h2>
          <p>
            I could not confirm a reliable public Google review feed for this
            brand, so this section uses paraphrased themes from testimonials
            already visible across the public Home Craft web presence.
          </p>
        </div>

        <div className="reviewLayout">
          <div className="imageCard reviewImage">
            <Image
              src="/images/resort-4.jpg"
              alt="Home Craft courtyard modular home"
              fill
              className="coverImage"
              sizes="(max-width: 900px) 92vw, 34vw"
            />
            <div className="imageOverlay">
              <p>Public testimonial signal</p>
              <h3>Comfort, sustainability, customization, and a better finished look.</h3>
            </div>
          </div>

          <div className="reviewGrid">
            {reviewThemes.map((item) => (
              <article key={item.title} className="reviewCard">
                <div className="starRow" aria-hidden="true">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <small>Source theme: public Home Craft web testimonials</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell processFaqSection">
        <div className="journeyPanel">
          <p className="sectionEyebrow">Lead journey</p>
          <h2>Shorter path from interest to message.</h2>
          <div className="journeyList">
            {journey.map((item, index) => (
              <article key={item.title} className="journeyCard">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="faqPanel" id="faq">
          <p className="sectionEyebrow">Buyer questions</p>
          <h2>FAQs that reduce friction before the enquiry.</h2>
          <div className="faqList">
            {faqItems.map((item) => (
              <details key={item.question} className="faqItem">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="shell contactSection" id="contact">
        <div className="contactMainCard">
          <div className="contactIntro">
            <p className="sectionEyebrow">Fast lead capture</p>
            <h2>Make the next action impossible to miss.</h2>
            <p>
              This closing section keeps the most important actions visible:
              WhatsApp, direct calling, email, business hours, and the key
              public addresses already associated with Home Craft online.
            </p>

            <div className="heroActions">
              <a className="primaryButton" href={business.whatsappHref}>
                WhatsApp {business.primaryPhone}
              </a>
              <a className="ghostButton strong" href={business.callHref}>
                Call Home Craft
              </a>
            </div>
          </div>

          <div className="contactGrid">
            <div>
              <span>Primary phone</span>
              <strong>{business.primaryPhone}</strong>
            </div>
            <div>
              <span>More numbers</span>
              <strong>{business.phones.join(" • ")}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{business.email}</strong>
            </div>
            <div>
              <span>Working hours</span>
              <strong>{business.workingHours}</strong>
            </div>
            <div>
              <span>Project address</span>
              <strong>{business.projectAddress}</strong>
            </div>
            <div>
              <span>Office address</span>
              <strong>{business.officeAddress}</strong>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
