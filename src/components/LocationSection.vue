<script setup>
import { venue } from "../data";
import SectionHeading from "./SectionHeading.vue";
</script>

<template>
  <section id="location" class="invite-bg section-rule flex flex-col items-center px-[18px] py-[52px] text-center md:px-[60px] md:py-20">
    <SectionHeading title="ទីតាំងកម្មវិធី" />
    <div v-reveal="200" class="w-full max-w-[380px]">
      <div class="mb-3.5 overflow-hidden border border-[#c9922a]/20 shadow-[0_10px_36px_rgba(0,0,0,0.38)]">
        <iframe
          :src="venue.mapEmbed"
          title="ទីតាំងកម្មវិធី"
          class="block h-[200px] w-full border-0 [filter:sepia(50%)_hue-rotate(330deg)_brightness(0.78)]"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <div class="relative border border-[#c9922a]/20 bg-black/10 px-5 py-[22px] text-left shadow-[0_10px_36px_rgba(0,0,0,0.28)]">
        <span class="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-gold-2 to-transparent"></span>
        <div class="flex items-start gap-2.5">
          <span class="mt-0.5 text-xs text-gold-3/75">◈</span>
          <p class="font-body text-[clamp(11.5px,3vw,13px)] leading-[1.9] text-cream/50">{{ venue.text }}</p>
        </div>
        <a
          :href="venue.mapLink"
          target="_blank"
          rel="noreferrer"
          class="mt-3.5 block border-[1.5px] border-gold-2 bg-black/10 px-3 py-3 text-center font-body text-xs tracking-widest text-gold-3 uppercase transition hover:bg-[#c9922a]/10"
        >
          បើកនៅក្នុង Google Maps →
        </a>
      </div>
    </div>
  </section>
</template>
