<template>
  <div>
    <HeroSection
      eyebrow="Our Businesses"
      title="Specialized businesses. One technology company."
      subtitle="Specialized technology businesses designed to solve different challenges across the modern organization. Engage one of them, or several together."
      compact
    />

    <section class="section" aria-labelledby="portfolio-title">
      <div class="container">
        <h2 id="portfolio-title" class="visually-hidden">Business portfolio</h2>
        <div class="biz-grid stagger-children">
          <BusinessCard v-for="business in businesses" :key="business.id" :business="business" :tag-limit="6" />
        </div>
      </div>
    </section>

    <section class="section section--alt" aria-labelledby="structure-title">
      <div class="container">
        <div class="section-header reveal">
          <h2 id="structure-title">How the businesses fit together</h2>
          <p>
            OneGPS Africa, Azaria and HiTrace Digital deliver. HiTrace Consulting sets direction
            and connects the parts — including systems we did not build.
          </p>
        </div>
        <div class="reveal">
          <EcosystemDiagram />
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="choose-title">
      <div class="container">
        <div class="section-header reveal">
          <p class="eyebrow">Where to start</p>
          <h2 id="choose-title">Find the right business for your need</h2>
        </div>

        <ul class="chooser stagger-children">
          <li v-for="row in chooser" :key="row.need" :class="`accent-${row.accent}`" class="chooser__row">
            <p class="chooser__need">{{ row.need }}</p>
            <ArrowRight :size="18" class="chooser__arrow" aria-hidden="true" />
            <router-link :to="row.route" class="chooser__answer">{{ row.business }}</router-link>
          </li>
        </ul>
      </div>
    </section>

    <FinalCta />
  </div>
</template>

<script setup>
import { ArrowRight } from 'lucide-vue-next'
import HeroSection from '../components/common/HeroSection.vue'
import BusinessCard from '../components/common/BusinessCard.vue'
import EcosystemDiagram from '../components/common/EcosystemDiagram.vue'
import FinalCta from '../components/common/FinalCta.vue'
import { businesses } from '../data/businesses.js'

// Derived from the business data, so a new business appears here without a second edit.
const chooser = businesses.map((b) => ({ need: b.need, business: b.name, route: b.route, accent: b.accent }))
</script>

<style scoped>
.biz-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}

.chooser {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-width: 900px;
  margin: 0 auto;
}

.chooser__row {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-5) var(--space-6);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-left: 3px solid var(--accent);
  border-radius: var(--radius-lg);
  transition: transform var(--transition-base), box-shadow var(--transition-base);
}

.chooser__row:hover {
  transform: translateX(4px);
  box-shadow: var(--shadow-card);
}

.chooser__need {
  font-size: var(--font-size-base);
  color: var(--color-text);
}

.chooser__arrow {
  color: var(--color-text-muted);
}

.chooser__answer {
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-bold);
  color: var(--accent);
  white-space: nowrap;
}

/* The row looks like a card and reacts like one on hover, so the whole card
   is the target: the link stretches over it. Only the business name is the
   link's text, so assistive technology still hears one clear link per row. */
.chooser__answer::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.chooser__row:focus-within {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.chooser__answer:focus-visible {
  outline: none;
}

@media (max-width: 900px) {
  .biz-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .chooser__row {
    grid-template-columns: 1fr;
    gap: var(--space-2);
  }

  .chooser__arrow {
    display: none;
  }
}
</style>
