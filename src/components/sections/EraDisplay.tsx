"use client";

import { motion, AnimatePresence } from "framer-motion";
import { EraData } from "@/data/eras";

interface EraDisplayProps {
    era: EraData;
}

export function EraDisplay({ era }: EraDisplayProps) {
    return (
        <section className="py-24 bg-gradient-to-b from-black to-star-dark relative overflow-hidden min-h-[600px]">
            <div className="container mx-auto px-4">
                <AnimatePresence mode="wait">
                    <div key={era.id} className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                            className="md:w-1/3"
                        >
                            <h3 className="text-sm font-semibold text-star-yellow tracking-[0.2em] mb-4">Selected Era</h3>
                            <h2 className="text-4xl md:text-5xl font-bold mb-6">{era.name}</h2>
                            <p className="text-white/60 leading-relaxed mb-8">
                                {era.description}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 50 }}
                            transition={{ duration: 0.5 }}
                            className="md:w-2/3 flex gap-6 overflow-x-auto pb-8 snap-x"
                        >
                            {era.books.map((book, i) => (
                                <div key={i} className="flex-shrink-0 w-48 md:w-64 aspect-[2/3] bg-white/5 rounded-lg border border-white/10 hover:border-star-yellow/50 transition-colors cursor-pointer relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                                        <span className="font-bold text-lg group-hover:text-star-yellow transition-colors">{book.title}</span>
                                    </div>
                                    {/* Placeholder for Book Cover if needed, or just using CSS BG */}
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </AnimatePresence>
            </div>
        </section>
    );
}
