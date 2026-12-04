<template>
  <div>
    <HeroSection :eyebrow="doc.eyebrow" :title="doc.title" :subtitle="doc.intro" compact />

    <section class="section">
      <div class="container container--narrow legal">
        <p v-if="doc.lastUpdated" class="legal__updated">Last updated: <time>{{ doc.lastUpdated }}</time></p>

        <!-- Content is static, trusted HTML from src/data/legal.js (links only). -->
        <section v-for="block in doc.sections" :key="block.heading" class="legal__block">
          <h2 class="legal__heading">{{ block.heading }}</h2>
          <p v-for="(para, i) in block.body" :key="`b${i}`" class="legal__p" v-html="para"></p>
          <ul v-if="block.list" class="legal__list">
            <li v-for="(item, i) in block.list" :key="i" v-html="item"></li>
          </ul>
          <p v-for="(para, i) in block.after || []" :key="`a${i}`" class="legal__p legal__p--after" v-html="para"></p>
        </section>

        <p class="legal__contact">
          Questions about this page? Email
          <a :href="`mailto:${PRIVACY_EMAIL}`">{{ PRIVACY_EMAIL }}</a>.
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import HeroSection from '../components/common/HeroSection.vue'
import { legalDocuments, PRIVACY_EMAIL } from '../data/legal.js'

const route = useRoute()

const doc = computed(() => legalDocuments[route.meta.document] || legalDocuments.privacy)
</script>

<style scoped>
.legal__updated {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-muted);
  margin-bottom: var(--space-10);
  padding-bottom: var(--space-6);
  border-bottom: 1px solid var(--color-border);
}

.legal__p :deep(a),
.legal__list :deep(a) {
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
  text-decoration: underline;
  text-underline-offset: 2px;
  overflow-wrap: anywhere;
}

.legal__p :deep(strong),
.legal__list :deep(strong) {
  color: var(--color-text);
}

.legal__list :deep(code) {
  font-size: 0.9em;
  padding: 0 4px;
  border-radius: 4px;
  background: var(--color-border);
}

.legal__p--after {
  margin-top: var(--space-4);
}


.legal__block {
  margin-bottom: var(--space-10);
}

.legal__heading {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-4);
}

.legal__p {
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  line-height: var(--line-height-relaxed);
  margin-bottom: var(--space-4);
}

.legal__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding-left: var(--space-5);
}

.legal__list li {
  position: relative;
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  line-height: var(--line-height-relaxed);
}

.legal__list li::before {
  content: "";
  position: absolute;
  left: calc(var(--space-5) * -1);
  top: 11px;
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
}

.legal__contact {
  padding-top: var(--space-8);
  border-top: 1px solid var(--color-border);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.legal__contact a {
  overflow-wrap: anywhere;
  color: var(--color-primary);
  font-weight: var(--font-weight-semibold);
}
</style>
