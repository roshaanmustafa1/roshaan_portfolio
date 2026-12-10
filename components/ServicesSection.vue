<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Check, Clock, ArrowUpRight } from 'lucide-vue-next'
import { services, servicesNote } from '@/utils/services'
import { whatsappLink } from '@/utils/site'
import { currencies, formatPrice } from '@/utils/currency'

const { code: currency, detect, setCurrency } = useCurrency()

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

const enquiry = (title: string) =>
  whatsappLink(`Hi Roshaan, I'm interested in your "${title}" service. Can we discuss my project?`)

onMounted(() => {
  detect()
  setTimeout(() => {
    if (!sectionRef.value) return
    ctx = gsap.context(() => {
      gsap.fromTo(
        '.services-head',
        { y: 50, opacity: 0 },
        { scrollTrigger: { trigger: sectionRef.value, start: 'top 85%' }, y: 0, opacity: 1, duration: 1, ease: 'power4.out' },
      )
      gsap.fromTo(
        '.service-card',
        { y: 60, opacity: 0 },
        { scrollTrigger: { trigger: '.services-grid', start: 'top 88%' }, y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power4.out' },
      )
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
    id="services"
    ref="sectionRef"
    class="py-32 relative bg-neutral-950/80 text-white border-t border-white/5 overflow-hidden"
  >
    <div class="absolute top-1/3 right-0 w-[500px] h-[300px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none"></div>

    <div class="container mx-auto px-6 md:px-12 relative z-10">
      <div class="services-head mb-16 md:mb-20 text-center md:text-left">
        <span class="text-neutral-500 uppercase tracking-[0.2em] text-xs font-bold mb-4 block">03 — Services</span>
        <h2 class="text-4xl md:text-5xl font-black uppercase tracking-tight">What I Offer</h2>
        <p class="mt-4 max-w-xl text-neutral-400 font-light mx-auto md:mx-0">
          Clear scope, clear timeline, clear price. Pick a package or tell me what you need.
        </p>
        <label class="mt-6 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
          Prices in
          <select
            :value="currency"
            class="rounded-full border border-white/15 bg-neutral-900 px-4 py-2 text-xs font-bold tracking-widest text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            @change="setCurrency(($event.target as HTMLSelectElement).value)"
          >
            <option v-for="c in currencies" :key="c.code" :value="c.code">{{ c.code }}</option>
          </select>
        </label>
      </div>

      <div class="services-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
        <article
          v-for="service in services"
          :key="service.title"
          class="service-card relative flex flex-col rounded-3xl border p-6 md:p-7 transition-colors duration-300"
          :class="service.popular
            ? 'border-white/25 bg-white/[0.05] hover:bg-white/[0.07]'
            : 'border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]'"
        >
          <span
            v-if="service.popular"
            class="absolute -top-3 left-6 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black"
          >Most popular</span>

          <h3 class="text-sm uppercase tracking-widest font-bold text-white">{{ service.title }}</h3>
          <p class="mt-3 text-sm font-light leading-relaxed text-neutral-400 min-h-[3.5rem]">{{ service.tagline }}</p>

          <div class="mt-6 flex items-end gap-2">
            <span class="text-xs uppercase tracking-widest text-neutral-500 pb-1.5">From</span>
            <span class="text-4xl font-black tracking-tight">{{ formatPrice(service.priceUsd, currency) }}</span>
          </div>
          <div class="mt-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
            <Clock class="h-3.5 w-3.5" :stroke-width="2" />
            {{ service.timeline }}
          </div>

          <ul class="mt-6 mb-8 flex flex-col gap-2.5">
            <li v-for="feature in service.features" :key="feature" class="flex items-start gap-2.5 text-sm text-neutral-300">
              <Check class="mt-0.5 h-4 w-4 shrink-0 text-green-400" :stroke-width="2.5" />
              <span>{{ feature }}</span>
            </li>
          </ul>

          <a
            :href="enquiry(service.title)"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.15em] transition-colors"
            :class="service.popular
              ? 'bg-white text-black hover:bg-neutral-200'
              : 'border border-white/20 text-white hover:bg-white/5'"
          >
            Get a quote
            <ArrowUpRight class="h-3.5 w-3.5" :stroke-width="2.5" />
          </a>
        </article>
      </div>

      <p class="mt-8 text-center md:text-left text-xs text-neutral-500 font-light">{{ servicesNote }}</p>
    </div>
  </section>
</template>
