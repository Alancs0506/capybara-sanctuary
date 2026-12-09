"use client";

import { motion, AnimatePresence } from "motion/react";

export interface CapybaraAccessories {
  sunglasses?: boolean;
  strawHat?: boolean;
  onsenTowel?: boolean;
  rubberDuck?: boolean;
}

interface CapybaraIllustrationProps {
  variant?: "sanctuary" | "onsen" | "lounge";
  yuzuStackCount?: number;
  accessories?: CapybaraAccessories;
  waterColor?: string;
  className?: string;
}

export default function CapybaraIllustration({
  variant = "sanctuary",
  yuzuStackCount = 0,
  accessories = {},
  waterColor = "#7BA18A",
  className = "w-full max-w-[340px]",
}: CapybaraIllustrationProps) {
  const clampedStack = Math.min(yuzuStackCount, 10);
  const stackBaseY = accessories.strawHat ? 58 : accessories.onsenTowel ? 70 : 84;

  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 320 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Ilustrasi Capybara Sanctuary"
      >
        <defs>
          <radialGradient id="capyBodyGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#B88E6E" />
            <stop offset="60%" stopColor="#946D52" />
            <stop offset="100%" stopColor="#72513B" />
          </radialGradient>
          <radialGradient id="capySnoutGrad" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#866149" />
            <stop offset="100%" stopColor="#5D402E" />
          </radialGradient>
          <radialGradient id="yuzuGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F5CA69" />
            <stop offset="65%" stopColor="#E1A83B" />
            <stop offset="100%" stopColor="#B87E1E" />
          </radialGradient>
          <linearGradient id="goldDuckGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE28A" />
            <stop offset="55%" stopColor="#D8AD4C" />
            <stop offset="100%" stopColor="#9F7825" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="8"
              stdDeviation="8"
              floodColor="#2C221E"
              floodOpacity="0.16"
            />
          </filter>
        </defs>

        {/* Ground Shadow (sanctuary & lounge) */}
        {variant !== "onsen" && (
          <motion.ellipse
            cx="160"
            cy="242"
            rx="98"
            ry="16"
            fill="#2C221E"
            fillOpacity="0.1"
            animate={{ rx: [96, 102, 96], opacity: [0.09, 0.13, 0.09] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
        )}

        {/* Main Capybara Breathing Group */}
        <motion.g
          animate={{ y: [0, -3.5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Back Ear */}
          <motion.ellipse
            cx="198"
            cy="95"
            rx="11"
            ry="14"
            transform="rotate(14 198 95)"
            fill="#6E4E39"
            animate={{ rotate: [14, 18, 14] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
          <ellipse
            cx="198"
            cy="96"
            rx="6"
            ry="8.5"
            transform="rotate(14 198 96)"
            fill="#4F3626"
          />

          {/* Body */}
          {variant === "onsen" ? (
            <path
              d="M78 212C78 164 116 138 170 138C224 138 250 168 250 212H78Z"
              fill="url(#capyBodyGrad)"
            />
          ) : (
            <g filter="url(#softShadow)">
              <ellipse cx="174" cy="186" rx="84" ry="56" fill="url(#capyBodyGrad)" />
              {/* Front & back paws */}
              <ellipse cx="122" cy="233" rx="18" ry="10" fill="#78563F" />
              <ellipse cx="212" cy="234" rx="20" ry="10" fill="#6D4C37" />
              {/* Soft fur highlight */}
              <path
                d="M128 158C152 146 196 148 224 166"
                stroke="#D4B093"
                strokeOpacity="0.35"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Head */}
          <path
            d="M84 128C84 102 108 86 146 86C184 86 206 104 206 132C206 160 180 176 140 176C100 176 84 156 84 128Z"
            fill="url(#capyBodyGrad)"
          />

          {/* Front Ear */}
          <ellipse
            cx="176"
            cy="94"
            rx="12"
            ry="15"
            transform="rotate(8 176 94)"
            fill="#7A5741"
          />
          <ellipse
            cx="176"
            cy="96"
            rx="6.5"
            ry="9"
            transform="rotate(8 176 96)"
            fill="#513828"
          />

          {/* Muzzle / Snout */}
          <path
            d="M78 134C78 118 92 110 110 112C126 114 134 126 134 142C134 158 120 168 102 168C86 168 78 152 78 134Z"
            fill="url(#capySnoutGrad)"
          />

          {/* Nostrils */}
          <ellipse cx="89" cy="128" rx="3.2" ry="4.4" fill="#2C221E" />
          <ellipse cx="101" cy="129" rx="3.2" ry="4.4" fill="#2C221E" />

          {/* Calm Y-Mouth & Whiskers */}
          <path
            d="M95 135V145M95 145C91 149 86 149 83 147M95 145C99 149 105 149 109 146"
            stroke="#2C221E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M114 141L128 139M114 147L129 148"
            stroke="#2C221E"
            strokeOpacity="0.38"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Serene Closed-Happy Eyes */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.15, 1] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              times: [0, 0.92, 0.96, 1],
            }}
            style={{ originX: "145px", originY: "118px" }}
          >
            <path
              d="M128 119C133 114 142 114 147 119"
              stroke="#2C221E"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M160 119C165 114 173 114 178 119"
              stroke="#2C221E"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Soft Rosy Cheek */}
          <ellipse
            cx="143"
            cy="134"
            rx="10"
            ry="5.5"
            fill="#D88B7B"
            fillOpacity="0.32"
          />

          {/* ACCESSORY 1: Classic Sunglasses */}
          <AnimatePresence>
            {accessories.sunglasses && (
              <motion.g
                initial={{ opacity: 0, y: -14, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
              >
                <rect
                  x="121"
                  y="110"
                  width="29"
                  height="17"
                  rx="6"
                  fill="#1E1714"
                  stroke="#C5A059"
                  strokeWidth="1.8"
                />
                <rect
                  x="156"
                  y="110"
                  width="28"
                  height="17"
                  rx="6"
                  fill="#1E1714"
                  stroke="#C5A059"
                  strokeWidth="1.8"
                />
                <path
                  d="M150 117H156M184 117L198 112"
                  stroke="#C5A059"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M126 114L134 123M161 114L169 123"
                  stroke="#FAF7F2"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* ACCESSORY 2: White Onsen Towel */}
          <AnimatePresence>
            {accessories.onsenTowel && (
              <motion.g
                initial={{ opacity: 0, y: -16, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
              >
                <rect
                  x="122"
                  y="73"
                  width="54"
                  height="16"
                  rx="7"
                  fill="#FFFDF9"
                  stroke="#D8CFC2"
                  strokeWidth="1.6"
                />
                <path
                  d="M127 79H171"
                  stroke="#E8DFD1"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M127 83H169"
                  stroke="#6B8E78"
                  strokeOpacity="0.35"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* ACCESSORY 3: Resort Straw Hat */}
          <AnimatePresence>
            {accessories.strawHat && (
              <motion.g
                initial={{ opacity: 0, y: -22, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: -16, scale: 0.85 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
              >
                {/* Wide brim */}
                <ellipse
                  cx="150"
                  cy="83"
                  rx="58"
                  ry="12"
                  fill="#E8CFA0"
                  stroke="#B89352"
                  strokeWidth="1.6"
                />
                {/* Crown */}
                <path
                  d="M116 81C118 57 128 52 150 52C172 52 182 57 184 81Z"
                  fill="#F1DCAC"
                  stroke="#B89352"
                  strokeWidth="1.5"
                />
                {/* Matcha ribbon */}
                <path
                  d="M117 75C136 79 164 79 183 75L184 81C164 85 136 85 116 81Z"
                  fill="#6B8E78"
                />
              </motion.g>
            )}
          </AnimatePresence>

          {/* ACCESSORY 4: Golden Rubber Duck */}
          <AnimatePresence>
            {accessories.rubberDuck && (
              <motion.g
                initial={{ opacity: 0, scale: 0.4, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
              >
                <g transform="translate(202, 126)">
                  <ellipse
                    cx="20"
                    cy="24"
                    rx="18"
                    ry="13"
                    fill="url(#goldDuckGrad)"
                  />
                  <circle cx="14" cy="11" r="10" fill="url(#goldDuckGrad)" />
                  <path d="M5 11L-2 13L5 16Z" fill="#D97B38" />
                  <circle cx="11" cy="9" r="1.6" fill="#2C221E" />
                  <path
                    d="M16 22C21 20 27 22 31 26"
                    stroke="#FFF4CC"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </g>
              </motion.g>
            )}
          </AnimatePresence>

          {/* DYNAMIC YUZU STACK ON HEAD */}
          <AnimatePresence>
            {Array.from({ length: clampedStack }).map((_, index) => {
              const yPos = stackBaseY - index * 20;
              const scale = Math.max(0.76, 1 - index * 0.025);
              const xOffset = index % 2 === 0 ? -1.5 : 1.5;
              return (
                <motion.g
                  key={`yuzu-${index}`}
                  initial={{ opacity: 0, y: yPos - 28, scale: 0.6 }}
                  animate={{
                    opacity: 1,
                    y: yPos,
                    x: xOffset,
                    scale,
                  }}
                  exit={{ opacity: 0, scale: 0.4, y: yPos - 15 }}
                  transition={{
                    type: "spring",
                    stiffness: 360,
                    damping: 20,
                  }}
                >
                  <circle
                    cx="148"
                    cy="0"
                    r="12.5"
                    fill="url(#yuzuGrad)"
                    stroke="#A6741D"
                    strokeWidth="1.2"
                  />
                  {/* Yuzu highlight */}
                  <circle
                    cx="144"
                    cy="-4"
                    r="3.2"
                    fill="#FFF7D6"
                    fillOpacity="0.6"
                  />
                  {/* Leaf */}
                  <path
                    d="M148 -12C153 -17 160 -15 160 -10C155 -8 151 -9 148 -12Z"
                    fill="#6B8E78"
                  />
                </motion.g>
              );
            })}
          </AnimatePresence>
        </motion.g>

        {/* Onsen Water Layer Overlay (when variant === "onsen") */}
        {variant === "onsen" && (
          <g>
            <motion.path
              d="M36 205C84 196 122 213 166 205C210 197 248 212 284 205V262C284 268 279 272 273 272H47C41 272 36 268 36 262V205Z"
              fill={waterColor}
              fillOpacity="0.72"
              animate={{
                d: [
                  "M36 205C84 196 122 213 166 205C210 197 248 212 284 205V262C284 268 279 272 273 272H47C41 272 36 268 36 262V205Z",
                  "M36 207C84 214 122 197 166 206C210 214 248 198 284 207V262C284 268 279 272 273 272H47C41 272 36 268 36 262V207Z",
                  "M36 205C84 196 122 213 166 205C210 197 248 212 284 205V262C284 268 279 272 273 272H47C41 272 36 268 36 262V205Z",
                ],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Gentle water ripples */}
            <path
              d="M72 226C106 220 144 231 180 226C212 221 238 229 258 225"
              stroke="#FAF7F2"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
