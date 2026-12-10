<script setup>
import { gallery } from "../data";
import SectionHeading from "./SectionHeading.vue";

defineEmits(["open"]);
</script>

<template>
  <section id="gallery" class="invite-bg section-rule flex flex-col items-center px-[18px] py-[52px] text-center md:px-[60px] md:py-20">
    <SectionHeading title="រូបថតអនុស្សាវរីយ៍" />
    <div v-reveal="200" class="grid w-full max-w-[420px] grid-cols-2 gap-[7px]">
      <button
        v-for="(photo, index) in gallery"
        :key="photo.src"
        type="button"
        class="relative overflow-hidden border border-[#c9922a]/30 bg-black/30"
        :class="photo.wide ? 'col-span-2 aspect-[2/1.4]' : 'aspect-[1/1.5]'"
        @click="$emit('open', index)"
      >
        <img
          :src="photo.src"
          :alt="'រូបថត ' + (index + 1)"
          class="size-full object-cover brightness-[0.88] sepia-[0.1] transition duration-500 hover:scale-105"
        />
      </button>
    </div>
  </section>
</template>
