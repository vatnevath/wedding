<script setup>
import SectionHeading from "./SectionHeading.vue";

defineProps({
  confirmed: { type: Boolean, default: false },
  sending: { type: Boolean, default: false },
});

defineEmits(["confirm"]);
</script>

<template>
  <section id="rsvp" class="invite-bg section-rule flex flex-col items-center px-[18px] py-[52px] text-center md:px-[60px] md:py-20">
    <SectionHeading title="បញ្ជាក់​ការ​ចូល​រួម" />
    <div v-reveal="200" class="relative w-full max-w-[360px] border border-[#c9922a]/20 bg-black/10 px-[26px] py-9 shadow-[0_20px_56px_rgba(0,0,0,0.38)]">
      <span class="absolute top-0 left-0 size-[18px] border-t-[1.5px] border-l-[1.5px] border-[#c9922a]/40"></span>
      <span class="absolute right-0 bottom-0 size-[18px] border-r-[1.5px] border-b-[1.5px] border-[#c9922a]/40"></span>

      <div v-if="!confirmed">
        <p class="mb-6 font-body text-[clamp(12px,3vw,13.5px)] leading-[2.1] text-cream/50">
          សូម​បញ្ជាក់​ការ​ចូល​រួម​ ដើម្បី​ឱ្យ​យើង​ខ្ញុំ​ អាច​រៀប​ចំ​ កម្មវិធី​បាន​ល្អ
        </p>
        <button type="button" class="gold-btn px-8 py-3 text-[clamp(12px,3.2vw,14px)]" :disabled="sending" @click="$emit('confirm')">
          {{ sending ? "កំពុងបញ្ជាក់..." : "បញ្ជាក់ការចូលរួម" }}
        </button>
      </div>
      <div v-else>
        <span class="pop-in mb-3 block text-[44px] text-gold-3">✦</span>
        <p class="font-body text-[clamp(12px,3vw,13.5px)] leading-[2.1] text-cream/50">
          អរ​គុណ​ ការ​បញ្ជាក់!<br />យើង​ខ្ញុំ​រង់​ចាំ​ ជួប​លោក​អ្នក ✦
        </p>
      </div>
    </div>
  </section>
</template>
