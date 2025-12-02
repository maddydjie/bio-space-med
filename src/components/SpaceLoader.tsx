import { motion } from "framer-motion";

export default function SpaceLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      <div className="relative w-32 h-32">
        {/* Central core */}
        <motion.div
          className="absolute inset-0 m-auto w-4 h-4 bg-primary rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [1, 0.6, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 m-auto w-8 h-8 bg-primary/30 rounded-full blur-xl"
          animate={{
            scale: [1, 2, 1],
            opacity: [0.5, 0.2, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Orbiting particles */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 3 - i * 0.5,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.3,
            }}
          >
            <motion.div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${
                i === 0 ? "bg-primary" : i === 1 ? "bg-accent" : "bg-secondary"
              }`}
              style={{
                transformOrigin: `center ${64 - i * 16}px`,
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.6, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          </motion.div>
        ))}

        {/* Orbital rings */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`ring-${i}`}
            className="absolute inset-0"
            style={{
              width: `${80 + i * 32}px`,
              height: `${80 + i * 32}px`,
              margin: "auto",
              border: `1px solid ${
                i === 0
                  ? "hsl(var(--primary))"
                  : i === 1
                  ? "hsl(var(--accent))"
                  : "hsl(var(--secondary))"
              }`,
              borderRadius: "50%",
              opacity: 0.2,
            }}
            animate={{
              rotate: i % 2 === 0 ? 360 : -360,
              scale: [1, 1.05, 1],
            }}
            transition={{
              rotate: {
                duration: 8 + i * 2,
                repeat: Infinity,
                ease: "linear",
              },
              scale: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          />
        ))}
      </div>

      {/* Loading text */}
      <motion.div
        className="absolute bottom-1/3 text-sm text-muted-foreground font-medium tracking-wider"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        INITIALIZING
      </motion.div>
    </div>
  );
}
