import { motion } from "framer-motion";

export default function LenaJewelleryLogo({ size = "md", align = "left" }) {
  const scale =
    size === "sm"
      ? "scale-[0.82]"
      : size === "lg"
      ? "scale-[1.18]"
      : "scale-100";

  const container = {
    hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.06,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const word = "Jewellery";

  return (
    <div
      className={`flex ${
        align === "center" ? "justify-center" : "justify-start"
      } cursor-pointer`}
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className={`relative inline-flex items-baseline gap-3 p-[10px_14px] select-none ${scale}`}
      >
        <div
          className="absolute -inset-2 rounded-full pointer-events-none opacity-55 blur-lg
          bg-[radial-gradient(60%_80%_at_30%_30%,rgba(255,255,255,0.55)_0%,rgba(255,255,255,0)_60%)]"
        />

        <div className="relative inline-block overflow-visible">
          <motion.div
            className="inline-flex tracking-[0.08em]
            font-[Playfair_Display] font-medium text-[44px] leading-tight
            bg-[linear-gradient(135deg,#E6C36A_0%,#F5E6B8_40%,#C9A24D_70%,#FFF1C1_100%)]
            bg-clip-text text-transparent"
          >
            {word.split("").map((ch, i) => (
              <motion.span key={i} variants={letter}>
                {ch}
              </motion.span>
            ))}
          </motion.div>

          <div
            className="mt-[10px] h-px w-full opacity-55
            bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.7)_18%,rgba(0,0,0,0.7)_82%,rgba(0,0,0,0)_100%)]"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-[Great_Vibes] text-[26px] text-white
          [-webkit-text-stroke:0.8px_#000]"
        >
          by Lena
        </motion.div>
      </motion.div>
    </div>
  );
}
