<script setup>
import { assetUrl } from "../data";
import SectionHeading from "./SectionHeading.vue";

defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  paragraphs: { type: Array, required: true },
});
</script>

<template>
  <section :id="id" class="invite-bg section-rule flex flex-col items-center px-[18px] py-[52px] text-center md:px-[60px] md:py-20">
    <SectionHeading :title="title" />
    <article v-reveal="200" class="relative w-full max-w-[380px] border border-[#c9922a]/20 bg-black/10 px-6 py-[30px] text-left shadow-[0_12px_48px_rgba(0,0,0,0.35)]">
      <span class="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-gold-2 to-transparent"></span>
      <span class="absolute top-0 left-0 size-3.5 border-t-[1.5px] border-l-[1.5px] border-[#c9922a]/40"></span>
      <span class="absolute top-0 right-0 size-3.5 border-t-[1.5px] border-r-[1.5px] border-[#c9922a]/40"></span>
      <span class="absolute bottom-0 left-0 size-3.5 border-b-[1.5px] border-l-[1.5px] border-[#c9922a]/40"></span>
      <span class="absolute right-0 bottom-0 size-3.5 border-r-[1.5px] border-b-[1.5px] border-[#c9922a]/40"></span>

      <div class="mx-auto mb-4 flex w-full max-w-[180px] items-center gap-2.5">
        <span class="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9922a]/40 to-transparent"></span>
        <span class="size-[5px] rotate-45 bg-gold-2"></span>
        <span class="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9922a]/40 to-transparent"></span>
      </div>

      <p v-for="(paragraph, index) in paragraphs" :key="index" class="mb-2.5 font-body text-[clamp(12.5px,3.2vw,14px)] leading-[2.1] text-cream/60">
        {{ paragraph }}
      </p>

      <p class="mt-3 text-right font-heading text-[clamp(11px,3vw,13px)] text-gold-2">
        វិជ្ជា
        <img :src="assetUrl('image/arrow.png')" alt="" class="mx-1 inline h-[0.8em] align-middle" />
        ឈិនអៀង
      </p>
    </article>
  </section>
</template>
