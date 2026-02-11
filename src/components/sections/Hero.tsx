"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-100 brightness-150 contrast-110"
            >
                <source src="/herosectionvideo.mp4" type="video/mp4" />
            </video>

            {/* Overlay causing the red tint/gradient integration if needed, or rely on video color */}
            {/* Overlay causing the red tint/gradient integration if needed, or rely on video color */}
            <div className="absolute inset-0 bg-transparent z-0 pointer-events-none" />


            {/* Red Light Beam Effect Removed */}


            <div className="relative z-5 container mx-auto px-4 flex flex-col items-end mb-40">
                <div className="flex flex-col items-center w-full max-w-[600px] gap-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <img
                            src="/star-wars-logo.svg"
                            alt="STAR WARS"
                            className="w-full drop-shadow-2xl"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="flex flex-row w-full max-w-lg gap-4"
                    >
                        <Input
                            placeholder="Enter your email"
                            className="bg-white/20 border border-white/30 text-white placeholder:text-white/70 rounded-none h-12 w-full text-lg px-4"
                        />
                        <Button className="bg-black hover:bg-black/80 text-white border-none rounded-none h-12 px-6 uppercase tracking-wider font-medium text-sm whitespace-nowrap shrink-0">
                            Get Started
                        </Button>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="text-2xl md:text-2xl text-star-white font-allison tracking-wide"
                    >
                        #jointhegalaxy #maytheforcebewithyou
                    </motion.p>
                </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 z-[5] pointer-events-none" />
        </section>
    );
}

