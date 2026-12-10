"use client";

import { motion, type HTMLMotionProps, type Variants } from "framer-motion";

interface AnimatedCardProps extends HTMLMotionProps<"div"> {
    /** Urutan card, dipakai untuk jeda (stagger) animasi masuk. */
    index?: number;
    /** Tinggi angkat saat hover (px). Isi 0 untuk mematikan. */
    lift?: number;
}

const variants: Variants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    show: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut", delay: i * 0.12 },
    }),
};

export default function AnimatedCard({
    index = 0,
    lift = 8,
    className = "",
    children,
    ...rest
}: AnimatedCardProps) {
    return (
        <motion.div
            variants={variants}
            custom={index}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{
                y: -lift,
                transition: { type: "spring", stiffness: 300, damping: 20 },
            }}
            className={className}
            {...rest}
        >
            {children}
        </motion.div>
    );
}