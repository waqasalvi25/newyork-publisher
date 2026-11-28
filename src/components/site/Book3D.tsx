import { motion } from "framer-motion";

type Props = {
  title: string;
  author?: string;
  hue: string;
  className?: string;
  rotate?: number;
  delay?: number;
};

export function Book3D({ title, author = "NYBP Press", hue, className = "", rotate = -28, delay = 0 }: Props) {
  return (
    <motion.div
      className={`[perspective:1400px] ${className}`}
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <motion.div
        className="book3d h-full w-full"
        initial={{ rotateY: rotate - 40, opacity: 0 }}
        animate={{ rotateY: rotate, opacity: 1 }}
        whileHover={{ rotateY: rotate + 20, scale: 1.04 }}
        transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="face flex flex-col justify-between rounded-r-sm p-5 shadow-2xl"
          style={{ background: `linear-gradient(135deg, ${hue}, color-mix(in oklab, ${hue} 45%, black))` }}
        >
          <div className="h-px w-10 bg-primary" />
          <div>
            <p className="font-display text-2xl leading-none text-secondary md:text-3xl">{title}</p>
            <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-primary">{author}</p>
          </div>
          <div className="absolute inset-y-0 left-2 w-px bg-black/30" />
          <div className="absolute inset-0 rounded-r-sm bg-linear-to-r from-white/10 via-transparent to-black/20" />
        </div>
        <div className="spine" style={{ background: `color-mix(in oklab, ${hue} 60%, black)` }} />
        <div className="pages" />
      </motion.div>
    </motion.div>
  );
}
