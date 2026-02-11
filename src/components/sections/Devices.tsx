"use client";

import { motion } from "framer-motion";
import { Smartphone, Tablet, Monitor, Tv } from "@/components/ui/Icons";

const devices = [
    { name: "Mobile", icon: Smartphone },
    { name: "Tablet", icon: Tablet },
    { name: "Laptop", icon: Monitor },
    { name: "TV", icon: Tv },
];

export function Devices() {
    return (
        <section className="py-24 bg-black text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Watch across the galaxy.</h2>
                <p className="text-white/60 mb-16">Stream on your favorite devices.</p>

                <div className="flex justify-center gap-12 md:gap-24 flex-wrap">
                    {devices.map((device, i) => (
                        <motion.div
                            key={device.name}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="flex flex-col items-center gap-4 group"
                        >
                            <device.icon className="w-16 h-16 md:w-24 md:h-24 text-white/50 group-hover:text-white transition-colors" />
                            <span className="text-sm font-medium text-white/50 group-hover:text-white transition-colors uppercase tracking-widest">
                                {device.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
