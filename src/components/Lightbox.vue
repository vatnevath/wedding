<script setup>
import { onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  images: { type: Array, required: true },
  index: { type: Number, required: true },
});

const emit = defineEmits(["close", "prev", "next"]);

function onKey(event) {
  if (event.key === "Escape") emit("close");
  if (event.key === "ArrowLeft") emit("prev");
  if (event.key === "ArrowRight") emit("next");
}

onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <div class="fixed inset-0 z-[2000] flex items-center justify-center bg-black/90 backdrop-blur-sm" @click.self="emit('close')">
    <button type="button" class="absolute top-5 right-5 text-[26px] text-gold-3/70" @click="emit('close')">✕</button>
    <button type="button" class="absolute top-1/2 left-2 flex h-14 w-10 -translate-y-1/2 items-center justify-center bg-black/40 text-[28px] text-gold-3/60" @click="emit('prev')">‹</button>
    <img :src="images[index]" alt="" class="max-h-[88vh] max-w-[92vw] border border-[#c9922a]/30 object-contain shadow-[0_0_60px_rgba(0,0,0,0.8)]" />
    <button type="button" class="absolute top-1/2 right-2 flex h-14 w-10 -translate-y-1/2 items-center justify-center bg-black/40 text-[28px] text-gold-3/60" @click="emit('next')">›</button>
    <p class="absolute bottom-[18px] left-1/2 -translate-x-1/2 font-caps text-[8.5px] tracking-[3px] text-gold-3/40">
      {{ index + 1 }} / {{ images.length }}
    </p>
  </div>
</template>
