"use client";

import { motion } from "framer-motion";
import { erasData } from "@/data/eras";

interface EraSelectorProps {
    selectedEra: string;
    onSelect: (id: string) => void;
}

export function EraSelector({ selectedEra, onSelect }: EraSelectorProps) {
    return (
        <section className="py-20 bg-black overflow-hidden">
            <div className="container mx-auto px-4">
                <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 tracking-widest text-white">
                    Choose Your Era
                </h2>

                <div className="flex justify-center flex-wrap gap-8 md:gap-12">
                    {erasData.map((era, index) => {
                        const isSelected = selectedEra === era.id;
                        return (
                            <motion.div
                                key={era.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.1 }}
                                onClick={() => onSelect(era.id)}
                                className="flex flex-col items-center gap-4 cursor-pointer group"
                            >
                                <div className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center transition-all duration-300 ${isSelected ? "opacity-100 scale-110 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" : "opacity-50 hover:opacity-100"}`}>
                                    <img
                                        src={era.image}
                                        alt={era.name}
                                        className="w-full h-full object-contain transition-opacity"
                                    />
                                </div>
                                <span className={`text-xs font-medium text-center max-w-[100px] transition-colors uppercase tracking-wider ${isSelected ? "text-star-yellow" : "text-white"}`}>
                                    {era.name}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
