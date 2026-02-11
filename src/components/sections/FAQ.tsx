"use client";

import { AccordionItem } from "@/components/ui/Accordion";

const faqs = [
    { q: "Watching order from where?", a: "You can start with the Release Order (IV, V, VI, I, II, III, VII, VIII, IX) or Chronological Order." },
    { q: "Are all the series available?", a: "Yes, including The Mandalorian, Andor, Ahsoka, and The Clone Wars." },
    { q: "Can I cancel anytime?", a: "Yes, subscription can be cancelled at any moment without valid period penalties." },
    { q: "Is it safe for children?", a: "Star TV offers a tailored Kid's profile with age-appropriate content restrictions." },
    { q: "Are subtitles available for all languages?", a: "We support subtitles in over 30 languages." },
    { q: "How is the streaming quality?", a: "We stream up to 4K UHD with Dolby Atmos support on compatible devices." },
];

export function FAQ() {
    return (
        <section id="faq" className="py-24 bg-black">
            <div className="container mx-auto px-4 max-w-3xl">
                <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
                <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
                    {faqs.map((faq, i) => (
                        <AccordionItem key={i} title={faq.q}>
                            {faq.a}
                        </AccordionItem>
                    ))}
                </div>
            </div>
        </section>
    );
}
