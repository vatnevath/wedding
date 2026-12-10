<script setup>
import { assetUrl } from "../data";
</script>

<template>
  <footer class="relative bg-deep px-6 pt-10 pb-8 text-center">
    <span class="pointer-events-none absolute top-0 left-1/2 h-0.5 w-[35%] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-2 to-transparent"></span>
    <p class="mb-2.5 font-caps text-[10px] tracking-[12px] text-gold-2/35">✦ ✦ ✦</p>
    <p class="mb-1.5 font-heading text-[30px] text-gold-3 [text-shadow:0_0_28px_rgba(201,146,42,0.18)]">
      វិជ្ជា
      <img :src="assetUrl('image/arrow.png')" alt="" class="mx-1 inline h-[0.9em] align-middle" />
      ឈិនអៀង
    </p>
    <div class="mx-auto my-2.5 flex w-full max-w-[180px] items-center gap-2.5">
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9922a]/40 to-transparent"></span>
      <span class="size-[5px] rotate-45 bg-gold-2"></span>
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9922a]/40 to-transparent"></span>
    </div>
    <p class="font-body text-[13px] tracking-wide text-gold-3/30">១៩ - ២០ / កុម្ភៈ / ២០២៧</p>
    <p class="mt-2 font-body text-[11.5px] text-gold-3/30">សូម​អរ​គុណ</p>
  </footer>
</template>
