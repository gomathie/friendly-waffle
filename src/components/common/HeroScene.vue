<template>
  <!-- Decorative: every business shown here is named in the surrounding copy,
       so the whole scene is hidden from assistive technology. -->
  <div ref="root" class="scene" :class="{ 'scene--paused': paused }" aria-hidden="true">
    <svg class="scene__svg" :viewBox="`0 0 ${W} ${H}`" :width="W" :height="H" role="presentation" focusable="false">
      <defs>
        <linearGradient id="sceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B1328" />
          <stop offset="100%" stop-color="#10203F" />
        </linearGradient>
        <linearGradient id="sceneHub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3B82F6" />
          <stop offset="100%" stop-color="#1D4ED8" />
        </linearGradient>
        <!-- A glow drawn as a gradient, not a blur filter: it costs nothing to
             repaint while the hub breathes. -->
        <radialGradient id="sceneHubGlow" cx="50%" cy="50%" r="50%">
          <stop offset="30%" stop-color="#3B82F6" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#3B82F6" stop-opacity="0" />
        </radialGradient>
        <clipPath id="scenePanel">
          <rect :width="W" :height="H" rx="24" />
        </clipPath>
      </defs>

      <g clip-path="url(#scenePanel)">
        <rect :width="W" :height="H" fill="url(#sceneSky)" />

        <!-- Distant skyline, so the street sits somewhere -->
        <g fill="rgba(148,163,184,0.06)">
          <rect v-for="(b, i) in skyline" :key="`sky-${i}`" :x="b.x" :y="STREET - b.h" :width="b.w" :height="b.h" />
        </g>

        <!-- The parent company, linked to every business on the street -->
        <ellipse :cx="W / 2" cy="54" rx="120" ry="46" fill="url(#sceneHubGlow)" class="scene__glow" />
        <g fill="none" stroke-width="1.4" stroke-dasharray="3 6" stroke-linecap="round">
          <path v-for="b in buildings" :key="`link-${b.id}`" :d="b.link" :stroke="b.tint" stroke-opacity="0.45" />
        </g>
        <g class="scene__pulses">
          <circle
            v-for="(b, i) in buildings" :key="`pulse-${b.id}`"
            r="3.2" :fill="b.tint" class="scene__pulse"
            :style="{ offsetPath: `path('${b.link}')`, animationDelay: `${i * 0.9}s` }"
          />
        </g>
        <rect :x="W / 2 - 82" y="36" width="164" height="36" rx="18" fill="url(#sceneHub)" stroke="rgba(255,255,255,0.35)" />
        <text :x="W / 2" y="59" class="scene__hub">{{ brand.name }}</text>

        <!-- One building per business that works from a premises -->
        <g v-for="b in buildings" :key="b.id" :transform="`translate(${b.x} ${b.y}) scale(${b.scale})`">
          <!-- Shop: a sale being recorded on a phone at the counter -->
          <template v-if="b.scene === 'shop'">
            <rect width="160" height="140" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <path
              v-for="n in 10" :key="`aw-${n}`"
              :d="`M${(n - 1) * 16} 0 h16 v18 a8 8 0 0 1 -16 0 z`"
              :fill="n % 2 ? b.tint : '#E2E8F0'"
            />
            <rect x="12" y="40" width="84" height="60" rx="3" fill="rgba(148,163,184,0.12)" />
            <g fill="rgba(148,163,184,0.35)">
              <rect x="16" y="60" width="76" height="2" />
              <rect x="16" y="82" width="76" height="2" />
            </g>
            <g :fill="b.tint" fill-opacity="0.55">
              <rect x="20" y="49" width="10" height="11" rx="1" />
              <rect x="34" y="52" width="8" height="8" rx="1" />
              <rect x="22" y="71" width="12" height="11" rx="1" />
              <rect x="40" y="74" width="8" height="8" rx="1" />
            </g>
            <rect x="112" y="50" width="34" height="90" rx="2" fill="#0F172A" />
            <circle cx="140" cy="96" r="2" fill="rgba(226,232,240,0.6)" />
            <rect x="66" y="56" width="42" height="74" rx="7" fill="#0B1220" :stroke="b.tint" stroke-width="1.6" />
            <rect x="72" y="64" width="30" height="6" rx="2" :fill="b.tint" />
            <rect
              v-for="(row, r) in [78, 88, 98]" :key="`row-${r}`"
              x="72" :y="row" width="30" height="5" rx="2" fill="rgba(226,232,240,0.75)"
              class="scene__row" :style="{ animationDelay: `${r * 0.6}s` }"
            />
            <g class="scene__pop">
              <circle cx="87" cy="117" r="7" :fill="b.tint" />
              <path d="M83.5 117 l2.5 2.5 l5 -5" fill="none" stroke="#0B1220" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </g>
          </template>

          <!-- Studio: a web page assembling itself on screen -->
          <template v-else-if="b.scene === 'studio'">
            <rect width="160" height="140" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <rect x="10" y="12" width="140" height="96" rx="6" fill="#0B1220" stroke="rgba(255,255,255,0.12)" />
            <rect x="10" y="12" width="140" height="12" rx="6" fill="#172033" />
            <g fill="rgba(226,232,240,0.45)">
              <circle cx="18" cy="18" r="2" /><circle cx="25" cy="18" r="2" /><circle cx="32" cy="18" r="2" />
            </g>
            <rect x="18" y="32" width="124" height="24" rx="3" :fill="b.tint" fill-opacity="0.85" class="scene__grow" style="animation-delay: 0s" />
            <rect x="18" y="62" width="68" height="5" rx="2" fill="rgba(226,232,240,0.7)" class="scene__grow" style="animation-delay: 0.5s" />
            <rect x="18" y="71" width="52" height="5" rx="2" fill="rgba(226,232,240,0.45)" class="scene__grow" style="animation-delay: 0.9s" />
            <rect x="100" y="62" width="42" height="30" rx="3" :fill="b.tint" fill-opacity="0.35" class="scene__grow" style="animation-delay: 1.3s" />
            <rect x="18" y="82" width="34" height="10" rx="5" :fill="b.tint" class="scene__grow" style="animation-delay: 1.7s" />
            <circle cx="35" cy="87" r="7" fill="none" stroke="#F8FAFC" stroke-width="1.4" class="scene__click" />
            <path d="M42 86 l0 12 l3.5 -3 l2.5 5 l2 -1 l-2.5 -5 l4.5 0 z" fill="#F8FAFC" stroke="#0B1220" stroke-width="0.8" class="scene__cursor" />
            <rect x="72" y="108" width="16" height="14" fill="#172033" />
            <rect x="56" y="122" width="48" height="4" rx="2" fill="#172033" />
          </template>

          <!-- Consulting: a roadmap being worked through, results rising -->
          <template v-else-if="b.scene === 'roadmap'">
            <rect width="160" height="140" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <rect x="10" y="12" width="140" height="100" rx="6" fill="rgba(241,245,249,0.05)" stroke="rgba(255,255,255,0.14)" />
            <rect x="24" y="34.5" width="112" height="3" rx="1.5" fill="rgba(255,255,255,0.15)" />
            <rect x="24" y="34.5" width="112" height="3" rx="1.5" :fill="b.tint" class="scene__progress" />
            <g v-for="(mx, m) in [24, 61.3, 98.6, 136]" :key="`ms-${m}`">
              <circle :cx="mx" cy="36" r="6" fill="#0B1220" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" />
              <circle :cx="mx" cy="36" r="3.6" :fill="b.tint" :class="`scene__milestone scene__milestone--${m + 1}`" />
              <rect :x="mx - 10" y="48" width="20" height="3" rx="1.5" fill="rgba(226,232,240,0.3)" />
            </g>
            <rect
              v-for="(bar, k) in bars" :key="`bar-${k}`"
              :x="bar.x" :y="102 - bar.h" width="14" :height="bar.h" rx="2"
              :fill="b.tint" :fill-opacity="0.45 + k * 0.18"
              class="scene__bar" :style="{ animationDelay: `${0.4 + k * 0.35}s` }"
            />
            <rect x="24" y="102" width="112" height="1.5" fill="rgba(255,255,255,0.2)" />
            <rect x="28" y="112" width="4" height="28" fill="#172033" />
            <rect x="128" y="112" width="4" height="28" fill="#172033" />
          </template>

          <!-- Any business without a scene of its own: an office at work -->
          <template v-else>
            <rect width="160" height="140" rx="4" fill="#1E293B" stroke="rgba(255,255,255,0.08)" />
            <g v-for="w in windows" :key="`w-${w.i}`">
              <rect :x="w.x" :y="w.y" width="30" height="22" rx="2" fill="rgba(148,163,184,0.12)" />
              <rect :x="w.x" :y="w.y" width="30" height="22" rx="2" :fill="b.tint" fill-opacity="0.5" class="scene__window" :style="{ animationDelay: `${w.i * 0.45}s` }" />
            </g>
          </template>

          <circle cx="8" :cy="-14" r="4" :fill="b.tint" />
          <text x="18" :y="-9.5" class="scene__label" :style="{ fontSize: `${13 / b.scale}px` }">{{ b.name }}</text>
        </g>

        <!-- The street -->
        <rect x="0" :y="STREET" :width="W" height="8" fill="#334155" />
        <rect x="0" :y="STREET + 8" :width="W" height="64" fill="#0F172A" />
        <g fill="rgba(226,232,240,0.35)">
          <rect v-for="n in 14" :key="`dash-${n}`" :x="(n - 1) * 42 + 6" :y="STREET + 39" width="22" height="2" rx="1" />
        </g>
        <rect x="0" :y="STREET + 72" :width="W" height="2" fill="#334155" />

        <!-- Through traffic in the far lane -->
        <g :transform="`translate(0 ${STREET + 32})`">
          <g class="scene__van">
            <g transform="scale(-0.8 0.8)">
              <rect x="0" y="-30" width="62" height="24" rx="4" fill="#475569" />
              <path d="M62 -6 V-24 H72 L80 -14 V-6 Z" fill="#64748B" />
              <path d="M65 -21 H71 L76 -14 H65 Z" fill="#0B1220" opacity="0.8" />
              <g v-for="wx in [14, 64]" :key="`vw-${wx}`" :transform="`translate(${wx} -5)`">
                <g class="scene__wheel">
                  <circle r="6" fill="#0F172A" stroke="#94A3B8" stroke-width="2" />
                  <line x1="-4" y1="0" x2="4" y2="0" stroke="#94A3B8" stroke-width="1.4" />
                </g>
              </g>
            </g>
          </g>
        </g>

        <!-- A business that works on the road drives the street, tracked as it goes -->
        <g v-if="vehicle" :transform="`translate(0 ${STREET + 66})`">
          <g class="scene__truck">
            <rect x="-2" y="-12" width="106" height="4" fill="#334155" />
            <rect x="0" y="-44" width="74" height="33" rx="3" fill="#E2E8F0" />
            <rect x="0" y="-22" width="74" height="4" :fill="vehicle.tint" />
            <path d="M76 -10 V-36 H92 L103 -24 V-10 Z" :fill="vehicle.tint" />
            <path d="M80 -33 H91 L98.5 -24 H80 Z" fill="#0B1220" opacity="0.8" />
            <g v-for="wx in [14, 30, 88]" :key="`tw-${wx}`" :transform="`translate(${wx} -5)`">
              <g class="scene__wheel">
                <circle r="6.5" fill="#0F172A" stroke="#94A3B8" stroke-width="2" />
                <line x1="-4.5" y1="0" x2="4.5" y2="0" stroke="#94A3B8" stroke-width="1.4" />
              </g>
            </g>
            <!-- The live position marker riding above it -->
            <g transform="translate(48 -64)">
              <circle r="9" fill="none" :stroke="vehicle.tint" stroke-width="1.5" class="scene__ring" />
              <circle r="9" fill="none" :stroke="vehicle.tint" stroke-width="1.5" class="scene__ring scene__ring--late" />
              <g class="scene__pin">
                <path d="M0 8 C-6 1 -8 -2 -8 -6 A8 8 0 1 1 8 -6 C8 -2 6 1 0 8 Z" :fill="vehicle.tint" />
                <circle cy="-6" r="3" fill="#0B1220" />
              </g>
            </g>
          </g>
        </g>

        <g v-if="roadBusinesses.length" :transform="`translate(22 ${H - 16})`">
          <template v-for="(r, i) in roadBusinesses" :key="`rl-${r.id}`">
            <circle :cx="i * 150 + 4" cy="-4.5" r="4" :fill="r.tint" />
            <text :x="i * 150 + 14" y="0" class="scene__label" style="font-size: 13px">{{ r.name }}</text>
          </template>
        </g>
      </g>

      <rect :width="W" :height="H" rx="24" fill="none" stroke="rgba(148,163,184,0.16)" />
    </svg>
  </div>
</template>

<script setup>
/**
 * The ecosystem at work: one street where each business is doing its job.
 *
 * Built from `businesses.js`. A business whose `scene` is 'road' drives the
 * street; every other business gets a building on it, and the buildings share
 * the width between them, so adding a business needs no edit here. Unknown
 * scenes fall back to a generic office.
 *
 * All motion is transform, opacity or offset-distance, which the browser can
 * run without repainting the scene. Nothing animates a filter, a path's
 * geometry or a stroke dash.
 */
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { businesses } from '../../data/businesses.js'
import { brand } from '../../data/site.js'

const W = 560
const H = 400
const STREET = 292 // y of the pavement edge; buildings stand on it

/* The accent colours are tuned for white backgrounds. On this dark panel the
   lighter tints read better, so the scene keeps its own. */
const TINTS = { blue: '#60A5FA', violet: '#A78BFA', amber: '#FB923C', teal: '#2DD4BF' }
const tint = (accent) => TINTS[accent] || '#7FB2FF'

const roadBusinesses = businesses
  .filter((b) => b.scene === 'road')
  .map((b) => ({ id: b.id, name: b.name, tint: tint(b.accent) }))

const vehicle = roadBusinesses[0] || null

const premises = businesses.filter((b) => b.scene !== 'road')
const MARGIN = 22
const GAP = 16
const slot = premises.length ? (W - MARGIN * 2 - GAP * (premises.length - 1)) / premises.length : 0
const HUB = { x: W / 2, y: 72 }

const buildings = premises.map((b, i) => {
  const scale = Math.min(1, slot / 160)
  const x = MARGIN + i * (slot + GAP) + (slot - 160 * scale) / 2
  const y = STREET - 140 * scale
  const cx = x + 80 * scale
  const top = y - 30 * scale
  return {
    id: b.id,
    name: b.name,
    scene: b.scene,
    tint: tint(b.accent),
    x: +x.toFixed(1),
    y: +y.toFixed(1),
    scale: +scale.toFixed(3),
    link: `M${HUB.x} ${HUB.y} C${HUB.x} ${HUB.y + 26} ${cx.toFixed(1)} ${(top - 26).toFixed(1)} ${cx.toFixed(1)} ${top.toFixed(1)}`
  }
})

const bars = [18, 28, 38, 52].map((h, k) => ({ h, x: 30 + k * 22 }))

const windows = Array.from({ length: 9 }, (_, i) => ({ i, x: 18 + (i % 3) * 46, y: 16 + Math.floor(i / 3) * 38 }))

const skyline = [
  { x: 0, w: 46, h: 150 }, { x: 52, w: 30, h: 196 }, { x: 88, w: 58, h: 128 },
  { x: 160, w: 36, h: 210 }, { x: 204, w: 52, h: 160 }, { x: 266, w: 30, h: 230 },
  { x: 304, w: 60, h: 140 }, { x: 372, w: 34, h: 188 }, { x: 414, w: 50, h: 150 },
  { x: 474, w: 36, h: 214 }, { x: 516, w: 44, h: 136 }
]

/* The loops only run while the scene is on screen. */
const root = ref(null)
const paused = ref(false)
let visibility = null

onMounted(() => {
  if (!('IntersectionObserver' in window) || !root.value) return
  visibility = new IntersectionObserver(([entry]) => { paused.value = !entry.isIntersecting })
  visibility.observe(root.value)
})

onBeforeUnmount(() => visibility?.disconnect())
</script>

<style scoped>
.scene {
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
}

.scene__svg {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 24px 48px rgba(2, 6, 23, 0.45));
}

.scene__hub,
.scene__label {
  font-family: var(--font-family);
}

.scene__hub {
  text-anchor: middle;
  font-size: 13.5px;
  font-weight: 700;
  fill: #FFFFFF;
  letter-spacing: 0.01em;
}

.scene__label {
  font-weight: 600;
  fill: #E2E8F0;
  letter-spacing: 0.01em;
}

/* ===== Ambient loops ===== */

.scene__glow {
  animation: sceneBreathe 6s ease-in-out infinite;
}

/* Vehicles: the base transform is where they rest when motion is off */
.scene__truck {
  transform: translateX(250px);
  animation: sceneDrive 12s linear -4.5s infinite;
}

.scene__van {
  transform: translateX(150px);
  animation: sceneDriveBack 16s linear -9s infinite;
}

.scene__wheel {
  transform-box: fill-box;
  transform-origin: center;
  animation: sceneSpin 0.8s linear infinite;
}

.scene__pin {
  animation: sceneBob 2.4s ease-in-out infinite;
}

.scene__ring {
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: sceneRing 2.4s ease-out infinite;
}

.scene__ring--late {
  animation-delay: 1.2s;
}

/* Shop: a sale written row by row, then confirmed */
.scene__row {
  animation: sceneRow 6s var(--ease-out) infinite both;
}

.scene__pop {
  transform-box: fill-box;
  transform-origin: center;
  animation: scenePop 6s var(--ease-out) infinite both;
}

/* Studio: blocks laid in from the left, then the cursor clicks the button */
.scene__grow {
  transform-box: fill-box;
  transform-origin: 0 50%;
  animation: sceneGrow 7s var(--ease-out) infinite both;
}

.scene__cursor {
  animation: sceneCursor 7s var(--ease-out) infinite both;
}

.scene__click {
  transform-box: fill-box;
  transform-origin: center;
  opacity: 0;
  animation: sceneClick 7s ease-out infinite both;
}

/* Consulting: progress along the roadmap, each milestone reached in turn */
.scene__progress {
  transform-box: fill-box;
  transform-origin: 0 50%;
  animation: sceneProgress 8s linear infinite both;
}

.scene__milestone {
  transform-box: fill-box;
  transform-origin: center;
  animation: 8s var(--ease-out) infinite both;
}

.scene__milestone--1 { animation-name: sceneMilestone1; }
.scene__milestone--2 { animation-name: sceneMilestone2; }
.scene__milestone--3 { animation-name: sceneMilestone3; }
.scene__milestone--4 { animation-name: sceneMilestone4; }

.scene__bar {
  transform-box: fill-box;
  transform-origin: 50% 100%;
  animation: sceneRise 8s var(--ease-out) infinite both;
}

.scene__window {
  animation: sceneLight 5s ease-in-out infinite both;
}

/* Without motion-path support the pulses would sit at the SVG origin */
.scene__pulses {
  display: none;
}

@supports (offset-path: path('M0 0 L1 1')) {
  .scene__pulses {
    display: block;
  }
}

.scene__pulse {
  offset-rotate: 0deg;
  animation: sceneTravel 3.6s ease-in-out infinite both;
}

@keyframes sceneBreathe {
  0%, 100% { opacity: 0.7; }
  50% { opacity: 1; }
}

@keyframes sceneDrive {
  from { transform: translateX(-130px); }
  to { transform: translateX(690px); }
}

@keyframes sceneDriveBack {
  from { transform: translateX(660px); }
  to { transform: translateX(-120px); }
}

@keyframes sceneSpin {
  to { transform: rotate(360deg); }
}

@keyframes sceneBob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes sceneRing {
  0% { opacity: 0.8; transform: scale(1); }
  100% { opacity: 0; transform: scale(2.8); }
}

@keyframes sceneRow {
  0% { opacity: 0; transform: translateY(4px); }
  10%, 78% { opacity: 1; transform: translateY(0); }
  90%, 100% { opacity: 0; transform: translateY(0); }
}

@keyframes scenePop {
  0%, 40% { opacity: 0; transform: scale(0.4); }
  50% { opacity: 1; transform: scale(1.18); }
  56%, 80% { opacity: 1; transform: scale(1); }
  90%, 100% { opacity: 0; transform: scale(1); }
}

@keyframes sceneGrow {
  0% { opacity: 0; transform: scaleX(0); }
  10%, 82% { opacity: 1; transform: scaleX(1); }
  94%, 100% { opacity: 0; transform: scaleX(1); }
}

@keyframes sceneCursor {
  0% { opacity: 0; transform: translate(56px, -50px); }
  14% { opacity: 1; transform: translate(56px, -50px); }
  45%, 82% { opacity: 1; transform: translate(0, 0); }
  94%, 100% { opacity: 0; transform: translate(0, 0); }
}

@keyframes sceneClick {
  0%, 46% { opacity: 0; transform: scale(0.3); }
  50% { opacity: 0.9; transform: scale(0.8); }
  64%, 100% { opacity: 0; transform: scale(1.9); }
}

@keyframes sceneProgress {
  0% { opacity: 1; transform: scaleX(0); }
  70%, 88% { opacity: 1; transform: scaleX(1); }
  96%, 100% { opacity: 0; transform: scaleX(1); }
}

@keyframes sceneMilestone1 {
  0% { opacity: 0; transform: scale(0.3); }
  4%, 88% { opacity: 1; transform: scale(1); }
  96%, 100% { opacity: 0; transform: scale(1); }
}

@keyframes sceneMilestone2 {
  0%, 23% { opacity: 0; transform: scale(0.3); }
  27%, 88% { opacity: 1; transform: scale(1); }
  96%, 100% { opacity: 0; transform: scale(1); }
}

@keyframes sceneMilestone3 {
  0%, 47% { opacity: 0; transform: scale(0.3); }
  51%, 88% { opacity: 1; transform: scale(1); }
  96%, 100% { opacity: 0; transform: scale(1); }
}

@keyframes sceneMilestone4 {
  0%, 70% { opacity: 0; transform: scale(0.3); }
  74%, 88% { opacity: 1; transform: scale(1); }
  96%, 100% { opacity: 0; transform: scale(1); }
}

@keyframes sceneRise {
  0% { transform: scaleY(0); }
  14%, 84% { transform: scaleY(1); }
  96%, 100% { transform: scaleY(0); }
}

@keyframes sceneLight {
  0%, 100% { opacity: 0.25; }
  50% { opacity: 1; }
}

@keyframes sceneTravel {
  0% { offset-distance: 0%; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { offset-distance: 100%; opacity: 0; }
}

.scene--paused * {
  animation-play-state: paused !important;
}

/* Motion off: the scene rests in its finished state - truck mid-street,
   sale confirmed, page built, roadmap complete. */
@media (prefers-reduced-motion: reduce) {
  .scene * {
    animation: none !important;
  }

  .scene__ring,
  .scene__click,
  .scene__pulses {
    display: none;
  }
}

@media (max-width: 640px) {
  .scene {
    max-width: 440px;
  }
}
</style>
