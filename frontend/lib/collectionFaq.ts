// Questions shown at the bottom of /explore-collections/<slug> until the "7 · FAQ" tab of that
// collection has its own questions in Sanity (any question added there replaces these).
// Only facts already stated on the site are used: solid teakwood, custom sizes, Puthantheru.

export type DefaultFaq = { _key: string; question: string; answer: string };

export const defaultCollectionFaqs = (collectionTitle: string): DefaultFaq[] => {
  const name = collectionTitle.trim() || "this collection";
  return [
    {
      _key: "faq-wood",
      question: `What wood is used for ${name}?`,
      answer:
        "We work with 100% solid, seasoned teakwood chosen for strength, stability and rich natural grain.",
    },
    {
      _key: "faq-custom",
      question: "Can I get a piece made to my own size and design?",
      answer:
        "Yes. Every piece is made to order, so dimensions, proportions and detailing can be tailored to your space and taste.",
    },
    {
      _key: "faq-visit",
      question: "Where are you located, and can I discuss my requirements in person?",
      answer:
        "Our workshop is in Puthantheru, Malappuram, Kerala. Contact us to plan a visit or talk through your requirements with our team.",
    },
    {
      _key: "faq-quote",
      question: "How do I get a quote?",
      answer:
        "Send us your requirements through the Contact page. Our team will get back to you to plan the right piece for your space, budget and style.",
    },
  ];
};
