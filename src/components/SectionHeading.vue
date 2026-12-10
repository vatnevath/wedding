<script setup>
defineProps({
  title: { type: String, required: true },
});
</script>

<template>
  <div class="mb-1 text-center">
    <h1
      v-reveal="100"
      class="mb-1.5 text-center font-heading text-[clamp(16px,4.8vw,22px)] leading-snug tracking-wide text-gold-3 [text-shadow:0_2px_14px_rgba(0,0,0,0.5)]"
    >
      {{ title }}
    </h1>
    <div v-reveal="200" class="mx-auto mb-5 flex w-full max-w-[180px] items-center gap-2.5">
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9922a]/40 to-transparent"></span>
      <span class="size-[5px] shrink-0 rotate-45 bg-gold-2 shadow-[0_0_6px_rgba(201,146,42,0.5)]"></span>
      <span class="h-px flex-1 bg-gradient-to-r from-transparent via-[#c9922a]/40 to-transparent"></span>
    </div>
  </div>
</template>
