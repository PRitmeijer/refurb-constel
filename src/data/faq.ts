export interface FaqItem {
  slug: string;
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    slug: 'is-a-refurbished-laptop-just-as-good-as-new',
    question: 'Is a refurbished laptop just as good as new?',
    answer:
      'Yes, provided you buy it from a reliable seller. At RefurbishedDirect, all laptops are thoroughly inspected, cleaned, and repaired if necessary. They are in excellent technical and cosmetic condition, and you always receive a 2-year warranty and a 30-day return period.',
  },
  {
    slug: 'what-should-you-pay-attention-to-when-choosing-a-model',
    question: 'What should you pay attention to when choosing a model?',
    answer:
      'Check the condition of the device, the specifications (such as processor, RAM, and storage), and whether warranty and return options are offered. At RefurbishedDirect, you always get clear product information and extensive customer service.',
  },
  {
    slug: 'how-long-does-a-refurbished-model-last',
    question: 'How long does a refurbished model last?',
    answer:
      'Just like a new laptop, our refurbished models can last for many years. Thanks to our strict refurbishing process and solid customer support, you\u2019re guaranteed a durable and reliable laptop. If you have questions or encounter technical issues, our customer service team is ready to help.',
  },
  {
    slug: 'what-is-the-best-laptop-for-home-use',
    question: 'What is the best laptop for home use?',
    answer:
      'That depends on what you mainly use it for at home, but a fast processor, enough memory and a clear display are almost always a safe bet.',
  },
  {
    slug: 'what-is-the-best-laptop-for-school',
    question: 'What is the best laptop for school?',
    answer:
      'For school you mainly need a lightweight laptop with reliable performance and enough storage to keep all your documents and projects at hand.',
  },
  {
    slug: 'what-is-the-best-laptop-for-business-use',
    question: 'What is the best laptop for business use?',
    answer:
      'For business use, you\u2019re best off with a laptop that\u2019s reliable, supports fast connectivity, and offers strong battery life so you\u2019re productive even on the go.',
  },
  {
    slug: 'what-is-the-best-laptop-for-graphic-design',
    question: 'What is the best laptop for graphic design?',
    answer:
      'For graphic design you\u2019ll want a laptop with a powerful display, a solid graphics card, and enough memory to design smoothly.',
  },
];

export function getFaqBySlug(slug: string): FaqItem | undefined {
  return faq.find((f) => f.slug === slug);
}
