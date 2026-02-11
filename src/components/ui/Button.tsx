"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "ghost" | "outline";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", children, ...props }, ref) => {
        const baseStyles =
            "px-6 py-3 font-semibold transition-all duration-300 rounded uppercase tracking-wider text-sm flex items-center justify-center gap-2";

        const variants = {
            primary:
                "bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-star-yellow hover:text-star-yellow hover:shadow-[0_0_15px_rgba(255,232,31,0.3)] backdrop-blur-sm",
            ghost: "text-white/70 hover:text-white hover:bg-white/5",
            outline: "border border-white/30 text-white hover:bg-white/10",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(baseStyles, variants[variant], className)}
                {...props}
            >
                {children}
            </motion.button>
        );
    }
);

Button.displayName = "Button";

export { Button };
