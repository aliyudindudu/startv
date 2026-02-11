"use client";

import { motion } from "framer-motion";

const features = [
    { title: "All Star Wars in one place", desc: "Every movie, series, and documentary." },
    { title: "Timeline & chronological order", desc: "Watch the saga as it happened." },
    { title: "Lore & behind the scenes", desc: "Deep dive into the galaxy far, far away." },
    { title: "Remastered quality", desc: "4K UHD and HDR support." },
    { title: "No Ads", desc: "Uninterrupted viewing experience." },
];

export function Features() {
    return (
        <section className="py-24 bg-black relative">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-16">Why Join the Galaxy?</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {features.map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group ${i === 3 || i === 4 ? "md:col-span-1 lg:col-span-1" : ""}`} // Simplified layout logic
                        >
                            <h3 className="text-xl font-bold text-star-yellow mb-2 group-hover:text-white transition-colors">{feature.title}</h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
