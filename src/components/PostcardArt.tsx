import type { ArtName } from "@/content/site";
import type { ReactNode } from "react";

/* The picture side of each project's postcard, drawn on a 360 × 220 card. */

const Local = () => (
  <>
    <path fill="#ffd9a0" d="M0 0h360v220H0z" />
    <circle cx="292" cy="46" r="28" fill="#ff6d3a" />
    <path fill="#fff" d="M28 52c0-10 14-12 18-5 5-10 24-7 22 5zM78 34c0-8 11-10 14-4 4-8 19-5 17 4z" />
    {/* A desk, a laptop, and the chip the model lands on. */}
    <path fill="#c96f50" d="M0 176h360v44H0z" />
    <path fill="#a8553c" d="M0 176h360v8H0z" />
    <path fill="#1d2422" d="M46 78h168v86H46z" />
    <path fill="#12372f" d="M54 86h152v62H54z" />
    <path fill="#3fa86b" d="M62 96h18v8H62z" />
    <path fill="#ffd24a" d="M86 96h54v6H86zM86 110h78v6H86zM86 124h40v6H86z" />
    <path fill="#7cc9ec" d="M86 138h96v6H86z" />
    <path fill="#2a3330" d="M38 164h184l10 12H28z" />
    <path fill="#1d2422" d="M108 176h44v6h-44z" />
    {/* GPU card */}
    <g transform="rotate(-8 268 128)">
      <path fill="#12372f" d="M214 78h108v92H214z" />
      <path fill="#23794c" d="M222 86h92v76h-92z" />
      <path fill="#ffd24a" d="M236 100h28v28h-28z" />
      <path fill="#1d2422" d="M242 106h16v16h-16z" />
      <path fill="#7cc9ec" d="M274 102h28v8h-28zM274 116h28v8h-28zM274 130h20v8h-20z" />
      <path fill="#ff6d3a" d="M236 140h66v10h-66z" />
      <path fill="#c5cfd6" d="M214 170h18v14h-18zM240 170h18v14h-18zM266 170h18v14h-18zM292 170h18v14h-18z" />
    </g>
    {/* Tokens leaving the machine, still on this desk. */}
    <path fill="#fff" d="M168 58h22v16h-22zM196 48h18v14h-18zM220 62h16v12h-16z" />
    <path fill="#12372f" d="M174 64h10v3h-10zM201 53h8v3h-8zM224 66h8v3h-8z" />
  </>
);

const Market = () => (
  <>
    <path fill="#ffd9a0" d="M0 0h360v220H0z" />
    <circle cx="272" cy="70" r="40" fill="#ff6d3a" />
    {/* A skyline of candlesticks. */}
    <path
      stroke="#12372f"
      strokeWidth="3"
      d="M34 118v70M74 96v84M114 120v70M154 78v90M194 92v72M234 52v100M274 66v84M314 24v110"
    />
    <path
      fill="#23794c"
      d="M22 138h24v46H22zM62 112h24v54H62zM142 96h24v60h-24zM222 70h24v70h-24zM302 42h24v78h-24z"
    />
    <path fill="#e23c3c" d="M102 136h24v40h-24zM182 106h24v46h-24zM262 82h24v52h-24z" />
    <path fill="#7cc9ec" d="M0 184c40-14 70 10 110 0s70-10 110 0 80 10 140-4v40H0z" />
    <path fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" d="M40 204q10-10 20 0t20 0M170 206q10-10 20 0t20 0M280 202q10-10 20 0t20 0" />
  </>
);

const Forge = () => (
  <>
    <path fill="#3b2c5a" d="M0 0h360v220H0z" />
    <path fill="#ff6d3a" d="M160 74c-14-24 4-34 0-56 18 10 14 26 22 32 2-12 10-16 8-30 20 18 22 36 10 54z" />
    <path fill="#ffd24a" d="M170 76c-6-14 4-20 6-32 10 10 14 20 10 32z" />
    <path fill="#6b4a72" d="M36 220L148 72h64l112 148z" />
    <path fill="#ff6d3a" d="M148 72h64l14 20c-8 14-14 4-20 16-6 14-14 2-20-8-8-8-10 24-20 20-10-6-6-20-16-22-8 0-10-4-14-8z" />
    <path fill="#22183a" d="M0 196h360v24H0z" />
    <path fill="#c5cfd6" d="M104 134h132c0 16-16 24-40 24v16c10 0 18 6 20 22h-84c2-16 10-22 20-22v-16c-26 0-44-6-48-24z" />
    <path fill="#94a2ab" d="M104 134h132c0 4-1 7-3 10H108c-2-3-3-6-4-10z" />
    <g transform="rotate(-24 214 110)">
      <path fill="#a86b3c" d="M208 104h70v10h-70z" />
      <path fill="#e8edf0" d="M190 90h26v38h-26z" />
    </g>
    <path stroke="#ffd24a" strokeWidth="4" strokeLinecap="round" d="M176 122l-10-14M162 126l-16-8M190 120l-2-10" />
    <path fill="#fff" d="M50 40h4v4h-4zM88 74h3v3h-3zM290 36h4v4h-4zM320 90h3v3h-3zM256 60h3v3h-3zM30 110h3v3h-3z" />
  </>
);

const Jobber = () => (
  <>
    <path fill="#1f4d7a" d="M0 0h360v220H0z" />
    <path fill="#ffe58f" opacity=".85" d="M196 66L360 14v96zM172 66L0 24v78z" />
    <path fill="#143a5e" d="M0 170h360v50H0z" />
    {/* The island is a circuit board. */}
    <path fill="#2d8558" d="M96 160h176l22 34H74z" />
    <path fill="#1f6b45" d="M74 194h220v10H74z" />
    <path fill="none" stroke="#ffd24a" strokeWidth="3" d="M106 184h28l10-14M262 184h-26l-10-14M122 172h12" />
    <path fill="#1d2422" d="M214 164h26v10h-26z" />
    <path fill="#fff" d="M164 172l8-86h24l8 86z" />
    <path fill="#e23c3c" d="M170 108h28l2 22h-32zM166 150h36l2 22h-40z" />
    <path fill="#12372f" d="M164 80h40v7h-40z" />
    <path fill="#ffd24a" d="M173 56h22v24h-22z" />
    <path fill="#e23c3c" d="M168 56l16-18 16 18z" />
    <path fill="none" stroke="#7cc9ec" strokeWidth="4" strokeLinecap="round" d="M24 192q10-10 20 0t20 0M304 186q10-10 20 0t20 0M310 208q10-10 20 0" />
  </>
);

const Herb = () => (
  <>
    <path fill="#ffc3cd" d="M0 0h360v220H0z" />
    <circle cx="70" cy="62" r="30" fill="#fff" />
    <path fill="#e59a7c" d="M0 170L60 110l44 34 56-60 70 70 50-40 80 60v46H0z" />
    <path fill="#a8553c" d="M0 196c50-26 90 4 140-8s90-24 140-6 60 0 80-4v42H0z" />
    <path fill="#c96f50" d="M20 198l18-22 26 8 8 18zM290 194l16-20 28 10 4 14z" />
    {/* Herb, breadboard and battery included. */}
    <g transform="rotate(-5 180 150)">
      <path fill="#d9a562" d="M112 128h142c10 0 14 8 12 16l-4 16H106l-4-16c-2-10 2-16 10-16z" />
      <path fill="#fff" d="M118 108h62v20h-62z" />
      <path stroke="#9fb0aa" strokeWidth="3" strokeDasharray="3 5" d="M124 115h50M124 122h50" />
      <path fill="#2d8558" d="M192 104h48v24h-48z" />
      <path fill="#1d2422" d="M200 110h12v11h-12z" />
      <path fill="#ffd24a" d="M220 110h13v11h-13z" />
      <path fill="none" stroke="#e23c3c" strokeWidth="3.500" d="M150 108c0-24 54-26 54-4" />
      <path fill="none" stroke="#3d6fb6" strokeWidth="3.500" d="M164 108c4-14 38-14 44-4" />
      <path stroke="#1d2422" strokeWidth="4" strokeLinecap="round" d="M248 128V78" />
      <circle cx="248" cy="74" r="7" fill="#e23c3c" />
      <circle cx="136" cy="162" r="25" fill="#1d2422" />
      <circle cx="136" cy="162" r="11" fill="#ffd24a" />
      <circle cx="232" cy="162" r="25" fill="#1d2422" />
      <circle cx="232" cy="162" r="11" fill="#ffd24a" />
    </g>
  </>
);

const Raven = () => (
  <>
    <path fill="#a9d8b8" d="M0 0h360v220H0z" />
    <circle cx="290" cy="56" r="28" fill="#fff" />
    <path fill="#23794c" d="M0 220v-50c40-20 80-6 120 2s90-14 130-8 80 10 110-4v60z" />
    <path fill="#7a4a26" d="M0 150c80 4 170 0 360-26v14C190 160 80 170 0 170z" />
    <path fill="none" stroke="#7a4a26" strokeWidth="8" strokeLinecap="round" d="M284 132c14-14 24-20 40-22" />
    <path fill="#3fa86b" d="M322 112c4-16 18-20 32-14-6 14-18 20-32 14zM300 118c-6-14 0-26 12-30 6 12 2 24-12 30zM30 150c-10-12-6-26 6-32 8 12 6 26-6 32z" />
    {/* Birdhouse */}
    <path fill="#d9b98a" d="M52 82h56v70H52z" />
    <path fill="#e23c3c" d="M40 86l40-38 40 38z" />
    <circle cx="80" cy="108" r="12" fill="#12372f" />
    <path stroke="#7a4a26" strokeWidth="5" strokeLinecap="round" d="M80 130v12" />
    {/* Raven */}
    <path stroke="#12372f" strokeWidth="5" strokeLinecap="round" d="M196 134v14M212 132v14" />
    <path fill="#1f2733" d="M130 150l34-42c4-36 28-60 56-58 24 2 34 18 32 40-2 32-28 50-58 48-14 0-24-2-30-6z" />
    <path fill="#35435a" d="M164 112c16-22 40-22 54-8-6 22-34 32-58 22z" />
    <path fill="#4a5566" d="M246 60c18 0 32 8 40 16-12 6-26 8-38 6z" />
    <circle cx="232" cy="66" r="6" fill="#fff" />
    <circle cx="234" cy="66" r="3.200" fill="#1f2733" />
    {/* A Carleton-red scarf */}
    <path fill="none" stroke="#e23c3c" strokeWidth="11" strokeLinecap="round" d="M204 92c14 10 30 10 44 2" />
    <path fill="#e23c3c" d="M212 94l14 4-4 30-14-4z" />
  </>
);

const Flash = () => (
  <>
    <path fill="#ffd24a" d="M0 0h360v220H0z" />
    <path fill="#fff" d="M30 60c0-12 16-14 20-6 6-12 28-8 26 6zM268 44c0-12 16-14 20-6 6-12 28-8 26 6z" />
    <path fill="#4fb4e0" d="M0 160q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0v60H0z" />
    <path stroke="#8a5a3a" strokeWidth="7" d="M180 30v130" />
    {/* Flashcards for sails */}
    <g transform="rotate(-9 136 92)">
      <path fill="#ff9fb0" d="M88 52h82v86H88z" />
      <path stroke="#12372f" strokeWidth="4" strokeLinecap="round" d="M102 74h54M102 92h54M102 110h32" />
    </g>
    <g transform="rotate(7 230 84)">
      <path fill="#fff" d="M190 36h92v102h-92z" />
      <path fill="none" stroke="#ff6d3a" strokeWidth="10" strokeLinecap="round" d="M222 74c0-20 30-20 30 0 0 14-15 12-15 26" />
      <circle cx="237" cy="118" r="6" fill="#ff6d3a" />
    </g>
    <path fill="#e23c3c" d="M96 150h170c-4 26-20 38-44 38h-82c-24 0-40-12-44-38z" />
    <path fill="#fff" d="M98 158h166l-3 10H101z" />
    <path fill="#3a9fcc" d="M0 186q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0v34H0z" />
  </>
);

const Derm = () => (
  <>
    <path fill="#7cc9ec" d="M0 0h360v220H0z" />
    <g stroke="#ffd24a" strokeWidth="9" strokeLinecap="round">
      <path d="M112 18v-8M54 44l-8-8M170 44l8-8M34 96h-12M202 96h-12M56 146l-8 8M168 146l8 8" transform="translate(0 2)" />
    </g>
    <circle cx="112" cy="94" r="56" fill="#ffd24a" />
    <path fill="#12372f" d="M66 78h92v6c0 16-10 24-22 24s-20-8-22-20h-4c-2 12-10 20-22 20s-22-8-22-24z" />
    <path fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" d="M78 88l8 8M126 88l8 8" />
    <path fill="none" stroke="#12372f" strokeWidth="5" strokeLinecap="round" d="M94 122c10 10 26 10 36 0" />
    <path fill="#fff" d="M0 168c60-14 120 8 180-2s120-12 180 2v52H0z" />
    <path fill="#f6cf7d" d="M0 180c60-14 120 8 180-2s120-12 180 2v40H0z" />
    {/* Sunscreen */}
    <g transform="rotate(8 270 120)">
      <path fill="#fff" d="M254 48h32v18h-32z" />
      <path fill="#ff6d3a" d="M236 66h68c6 0 10 4 10 12v104c0 8-4 12-10 12h-68c-6 0-10-4-10-12V78c0-8 4-12 10-12z" />
      <path fill="#fff" d="M226 100h88v52h-88z" />
      <circle cx="270" cy="126" r="13" fill="#ffd24a" />
    </g>
    <path fill="#ff9fb0" d="M56 206c-14-6-16-22-2-26 6-12 22-10 24 2 14 2 14 20 0 24-6 6-16 6-22 0z" />
  </>
);

const art: Record<ArtName, () => ReactNode> = {
  local: Local,
  market: Market,
  forge: Forge,
  jobber: Jobber,
  herb: Herb,
  raven: Raven,
  flash: Flash,
  derm: Derm,
};

export function PostcardArt({
  name,
  className,
}: {
  name: ArtName;
  className?: string;
}) {
  const Picture = art[name];
  return (
    <svg
      className={className}
      viewBox="0 0 360 220"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <Picture />
    </svg>
  );
}
