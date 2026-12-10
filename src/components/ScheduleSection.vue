<script setup>
import { ref } from "vue";
import { schedule } from "../data";
import SectionHeading from "./SectionHeading.vue";

const day = ref(0);
</script>

<template>
  <section id="schedule" class="invite-bg section-rule flex flex-col items-center px-[18px] py-[52px] text-center md:px-[60px] md:py-20">
    <SectionHeading title="កម្មវិធីមង្គលអាពាហ៍ពិពាហ៍" />

    <div v-reveal="200" class="mx-auto mb-[22px] flex w-full max-w-[300px] overflow-hidden border border-[#c9922a]/30">
      <button
        v-for="(panel, index) in schedule"
        :key="panel.label"
        type="button"
        class="relative flex-1 px-1.5 py-[11px] font-heading text-[clamp(9.5px,2.6vw,12px)] leading-relaxed transition"
        :class="
          day === index
            ? 'bg-[#c9922a]/15 text-gold-3 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-gradient-to-r after:from-transparent after:via-gold-2 after:to-transparent'
            : 'text-gold-3/50'
        "
        @click="day = index"
      >
        {{ panel.label }}
      </button>
    </div>

    <div class="w-full max-w-[300px]">
      <div
        v-for="(event, index) in schedule[day].events"
        :key="event.time + event.title"
        v-reveal="index * 60"
        class="mb-[18px] grid grid-cols-[52px_16px_1fr] items-stretch gap-x-2.5"
      >
        <div class="text-right">
          <div class="font-body text-[15px] text-gold-3">{{ event.time }}</div>
          <div class="font-body text-[13px] tracking-wide text-gold-3/40">{{ event.period }}</div>
        </div>
        <div class="flex h-full flex-col items-center">
          <span class="mt-1 size-2 shrink-0 rounded-full bg-gold-2 shadow-[0_0_0_3px_rgba(201,146,42,0.13)]"></span>
          <span
            v-if="index < schedule[day].events.length - 1"
            class="mt-1 w-px flex-1 bg-gradient-to-b from-[#c9922a]/30 to-transparent"
          ></span>
        </div>
        <p class="mt-0.5 text-left font-body text-[clamp(11.5px,3vw,13px)] leading-[1.85] whitespace-pre-line text-cream/60">
          {{ event.title }}
        </p>
      </div>
    </div>
  </section>
</template>
