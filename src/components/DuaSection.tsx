'use client';

import { motion, useScroll, useTransform, Variants } from 'framer-motion';
import { Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// ✨ Improved Sparkle Animation
const AnimatedSparkle = () => (
  <motion.div
    className="absolute"
    style={{
      top: '-0.6em',
      right: '-0.7em',
      fontSize: '1em',
      transformOrigin: 'center',
    }}
    animate={{
      scale: [1, 1.4, 1],
      opacity: [0.7, 1, 0.7],
      rotateY: [0, 180, 0], // Flip effect
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: [0.42, 0, 0.58, 1],
    }}
  >
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FCD34D"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#FCD34D" />
    </svg>
  </motion.div>
);

// ✨ Floating Stars Background
const StarField = ({ count = 80 }) => {
  const colors = ['#ffffff', '#F3E8FF', '#E0F2FE', '#D1D5DB', '#fff4f4'];

  const [stars, setStars] = useState<
    { id: number; x: number; y: number; size: number; duration: number; delay: number; color: string; round: boolean }[]
  >([]);

  useEffect(() => {
    const generatedStars = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      round: Math.random() > 0.5,
    }));
    setStars(generatedStars);
  }, [count]);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {stars.map(({ id, x, y, size, duration, delay, color, round }) => (
        <div
          key={id}
          className="absolute animate-float-star"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            borderRadius: round ? '50%' : '2px',
            boxShadow: `0 0 ${size * 2.5}px ${color}`,
            opacity: 0.8,
            animationDuration: `${duration}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
};

const DuaSection = () => {
  const ref = useRef(null);

  // Parallax shift effect on scroll
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yShift = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.42, 0, 0.58, 1] },
    },
  };

  const phoneVariants: Variants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        duration: 1.6,
        bounce: 0.3,
        delay: 0.6,
      },
    },
  };

  return (
    <section
      ref={ref}
      className="relative overflow-hidden py-24 text-white"
      style={{
        background: 'radial-gradient(circle at top center, #2A3142, #0F1012)',
      }}
    >
      <StarField count={80} />

      <motion.div
        className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={containerVariants}
        style={{ y: yShift }} // parallax effect
      >
        <div className="space-y-6">
          <motion.h3 variants={itemVariants} className="text-lg text-gray-300 leading-relaxed">
            Your Dhikr journey, now with a gentle companion.
          </motion.h3>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Meet{' '}
            <span className="relative inline-block font-semibold text-[#F3E8FF]">
              Dua
              <AnimatedSparkle />
            </span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-lg text-gray-400 max-w-3xl mx-auto">
            Always ready to listen, inspire, and gently guide you. Whether you need a reminder,
            reflection, or reassurance — Dua is here for you, every step of the way.
          </motion.p>
        </div>

        <motion.div className="max-w-md mx-auto" variants={phoneVariants}>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-3xl shadow-xl">
            <div className="bg-black rounded-2xl aspect-[9/16] flex items-center justify-center shadow-inner">
              <Play className="w-12 h-12 text-gray-600" />
            </div>
          </div>
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes float-star {
  0% {
    transform: translateY(100vh) scale(0.8);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateY(-10vh) scale(1.1);
    opacity: 0;
  }
}


        .animate-float-star {
          animation-name: float-star;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
      `}</style>
    </section>
  );
};

export default DuaSection;
