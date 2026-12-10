<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-vue-next'
import { caseStudies } from '@/utils/caseStudies'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  setTimeout(() => {
    if (!sectionRef.value) return
    ctx = gsap.context(() => {
      gsap.fromTo(
        '.cs-head',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: sectionRef.value, start: 'top 85%' }, y: 0, opacity: 1, duration: 1, ease: 'power4.out' },
      )
      gsap.utils.toArray<HTMLElement>('.cs-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          { scrollTrigger: { trigger: card, start: 'top 90%' }, y: 0, opacity: 1, duration: 0.9, ease: 'power4.out' },
        )
      })
    }, sectionRef.value)
    ScrollTrigger.refresh()
  }, 100)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <section
    id="case-studies"
    ref="sectionRef"
    class="py-32 relative bg-black/90 text-white border-t border-white/5 overflow-hidden"
  >
    <div class="absolute bottom-0 left-1/4 w-[500px] h-[300px] bg-violet-900/10 rounded-full blur-[100px] pointer-events-none"></div>

    <div class="container mx-auto px-6 md:px-12 relative z-10">
      <div class="cs-head mb-16 md:mb-20 text-center md:text-left">
        <span class="text-neutral-500 uppercase tracking-[0.2em] text-xs font-bold mb-4 block">06 — Case Studies</span>
        <h2 class="text-4xl md:text-5xl font-black uppercase tracking-tight">Problem → Solution → Result</h2>
        <p class="mt-4 max-w-xl text-neutral-400 font-light mx-auto md:mx-0">
          How I turn a business need into a fast, working website or app.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
        <article
          v-for="(study, index) in caseStudies"
          :key="study.title"
          class="cs-card flex flex-col rounded-3xl border border-white/5 bg-white/[0.02] p-6 md:p-8 hover:border-white/10 hover:bg-white/[0.04] transition-colors duration-300"
        >
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="font-mono text-xs text-neutral-500">{{ String(index + 1).padStart(2, '0') }}</span>
              <h3 class="mt-1 text-2xl md:text-3xl font-black uppercase tracking-tight">{{ study.title }}</h3>
              <p class="mt-1 text-xs uppercase tracking-widest text-neutral-500 font-bold">{{ study.category }}</p>
            </div>
            <a
              :href="study.link"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Visit ${study.title}`"
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-neutral-300 hover:bg-white hover:text-black transition-colors"
            >
              <ArrowUpRight class="h-4 w-4" :stroke-width="2" />
            </a>
          </div>

          <dl class="mt-8 flex flex-col gap-5 text-sm leading-relaxed">
            <div>
              <dt class="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-500 mb-1.5">Problem</dt>
              <dd class="text-neutral-300 font-light">{{ study.problem }}</dd>
            </div>
            <div>
              <dt class="text-[10px] uppercase tracking-[0.25em] font-bold text-neutral-500 mb-1.5">Solution</dt>
              <dd class="text-neutral-300 font-light">{{ study.solution }}</dd>
            </div>
          </dl>

          <div class="mt-8 grid gap-3" :class="study.results.length === 3 ? 'grid-cols-3' : 'grid-cols-2'">
            <div
              v-for="result in study.results"
              :key="result.label"
              class="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
            >
              <div class="text-2xl md:text-3xl font-black tracking-tight text-white">{{ result.value }}</div>
              <div class="mt-1 text-[10px] uppercase tracking-widest text-neutral-500 font-bold">{{ result.label }}</div>
            </div>
          </div>

          <div class="mt-6 flex flex-wrap gap-2">
            <span
              v-for="tech in study.stack"
              :key="tech"
              class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-neutral-300"
            >{{ tech }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
