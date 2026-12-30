export default function ChiragSignature({ className = "w-full max-w-[270px]" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 430 165"
      fill="none"
      role="img"
      aria-label="Chirag handwritten autograph signature"
    >
      <g
        transform="translate(14, 8)"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Sweeping capital C */}
        <path
          className="sig-stroke sig-1"
          d="M 118 46 C 92 22, 40 24, 24 62 C 10 96, 36 128, 78 122 C 104 118, 118 104, 134 90"
          stroke="#111111"
          strokeWidth="3.8"
          pathLength="1"
        />
        {/* Connected h */}
        <path
          className="sig-stroke sig-2"
          d="M 134 90 C 150 68, 168 32, 173 21 C 176 15, 169 15, 165 26 C 157 50, 148 76, 145 89 C 153 74, 168 60, 175 63 C 180 65, 175 81, 181 84 C 188 86, 200 68, 206 58"
          stroke="#111111"
          strokeWidth="3.2"
          pathLength="1"
        />
        {/* Fluid i r a g with sweeping tail */}
        <path
          className="sig-stroke sig-3"
          d="M 206 58 C 208 55, 205 74, 212 77 C 220 79, 231 61, 238 51 C 242 46, 249 48, 254 45 C 256 44, 249 65, 257 68 C 265 71, 275 56, 282 47 C 289 39, 300 39, 301 44 C 292 42, 279 53, 278 63 C 277 70, 286 68, 296 56 C 300 51, 302 47, 302 50 C 301 58, 306 61, 315 55 C 322 50, 329 41, 336 35 C 342 30, 351 30, 353 35 C 344 33, 331 43, 329 53 C 327 60, 337 59, 347 48 C 351 43, 355 37, 356 35 C 352 54, 344 82, 333 95 C 326 103, 317 102, 320 91 C 324 76, 350 58, 378 46 C 387 42, 395 40, 400 41"
          stroke="#111111"
          strokeWidth="3.2"
          pathLength="1"
        />
        {/* Dot on i */}
        <path
          className="sig-stroke sig-4"
          d="M 210 42 C 212 39, 214 39, 213 43"
          stroke="#111111"
          strokeWidth="3.6"
          pathLength="1"
        />
        {/* Signature sweeping crimson underline */}
        <path
          className="sig-stroke sig-5"
          d="M 142 115 C 210 100, 302 80, 384 62 C 394 60, 398 58, 392 54"
          stroke="#dc1e26"
          strokeWidth="3.8"
          pathLength="1"
        />
        {/* Two signature pen flick dots */}
        <path
          className="sig-stroke sig-6"
          d="M 215 124 C 211 129, 208 132, 210 136"
          stroke="#111111"
          strokeWidth="3.8"
          pathLength="1"
        />
        <path
          className="sig-stroke sig-7"
          d="M 358 98 C 361 103, 362 106, 360 110"
          stroke="#111111"
          strokeWidth="3.8"
          pathLength="1"
        />
      </g>
    </svg>
  );
}
