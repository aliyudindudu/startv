"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-transparent bg-transparent"
        >
            <div className="flex items-center gap-12 ml-8">
                <Link href="/" className="relative w-56 h-20 md:w-80 md:h-32">
                    <img src="/startvlogo.png" alt="StarTV" className="w-full h-full object-contain" />
                </Link>

            </div>

        </motion.nav>
    );
}
