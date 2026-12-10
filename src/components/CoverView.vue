<script setup>
import { onMounted, onBeforeUnmount, ref } from "vue";
import { assetUrl, couple, coverDate } from "../data";

defineProps({
  guestName: { type: String, required: true },
  musicOn: { type: Boolean, default: false },
});

const emit = defineEmits(["open", "toggle-music"]);

const canvas = ref(null);
let frame = 0;
let stopResize = () => {};

onMounted(() => {
  const c = canvas.value;
  const ctx = c.getContext("2d");
  const petals = [];

  const resize = () => {
    c.width = window.innerWidth;
    c.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
  stopResize = () => window.removeEventListener("resize", resize);

  const spawn = () => ({
    x: Math.random() * c.width,
    y: -20,
    size: Math.random() * 5 + 2,
    speedY: Math.random() * 0.8 + 0.3,
    speedX: Math.random() * 0.5 - 0.25,
    rot: Math.random() * 360,
    rotSpeed: Math.random() * 1.5 - 0.75,
    opacity: Math.random() * 0.35 + 0.1,
    color: Math.random() > 0.6 ? "rgba(201,146,42," : "rgba(180,30,60,",
  });

  const tick = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    if (petals.length < 22) petals.push(spawn());
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX;
      p.rot += p.rotSpeed;
      if (p.y > c.height + 20) {
        petals.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = `${p.color}${p.opacity})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    frame = requestAnimationFrame(tick);
  };
  tick();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  stopResize();
});
</script>

<template>
  <div class="cover-bg fixed inset-0 z-[800] flex items-center justify-center overflow-hidden">
    <div class="cover-texture pointer-events-none absolute inset-0 opacity-70"></div>
    <div class="pointer-events-none absolute inset-3.5 z-[4] border border-[#c9922a]/55 md:inset-[22px]">
      <div class="absolute inset-[5px] border border-[#c9922a]/20"></div>
    </div>

    <svg
      v-for="corner in ['left-3.5 top-3.5 md:left-[21px] md:top-[21px]', 'right-3.5 top-3.5 -scale-x-100 md:right-[21px] md:top-[21px]', 'bottom-3.5 left-3.5 -scale-y-100 md:bottom-[21px] md:left-[21px]', 'right-3.5 bottom-3.5 -scale-100 md:right-[21px] md:bottom-[21px]']"
      :key="corner"
      class="pointer-events-none absolute z-[5] size-14 md:size-[72px]"
      :class="corner"
      viewBox="0 0 56 56"
    >
      <path d="M2 24 L2 2 L24 2" stroke="rgba(201,146,42,0.7)" stroke-width="1.5" fill="none" />
      <path d="M7 24 L7 7 L24 7" stroke="rgba(201,146,42,0.3)" stroke-width="1" fill="none" />
      <circle cx="2" cy="2" r="2" fill="rgba(201,146,42,0.6)" />
      <circle cx="2" cy="24" r="1.5" fill="rgba(201,146,42,0.4)" />
      <circle cx="24" cy="2" r="1.5" fill="rgba(201,146,42,0.4)" />
    </svg>

    <p
      class="pointer-events-none absolute top-1/2 left-5 z-[5] -translate-y-1/2 font-caps text-[9px] tracking-[6px] text-[#c9922a]/15 [writing-mode:vertical-rl]"
    >
      ❧ សិរីមង្គលអាពាហ៍ពិពាហ៍ ❧
    </p>
    <p
      class="pointer-events-none absolute top-1/2 right-5 z-[5] -translate-y-1/2 -scale-x-100 font-caps text-[9px] tracking-[6px] text-[#c9922a]/15 [writing-mode:vertical-rl]"
    >
      ❧ សិរីមង្គលអាពាហ៍ពិពាហ៍ ❧
    </p>

    <canvas ref="canvas" class="pointer-events-none absolute inset-0 z-[3]"></canvas>

    <div class="relative z-[6] flex w-[min(440px,94vw)] flex-col items-center px-6 pt-8 pb-10 text-center md:w-[min(560px,60vw)] md:px-9 md:pt-11 md:pb-13">
      <button
        type="button"
        class="absolute top-7 left-7 flex size-9 items-center justify-center rounded-full border border-[#c9922a]/40 bg-[#c9922a]/10 text-sm text-gold-3"
        :aria-label="musicOn ? 'Pause music' : 'Play music'"
        @click="emit('toggle-music')"
      >
        {{ musicOn ? "♫" : "♪" }}
      </button>

      <p class="mb-1.5 font-heading text-[clamp(14px,4vw,20px)] leading-relaxed tracking-wide text-gold-3 [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]">
        សិរីមង្គលអាពាហ៍ពិពាហ៍
      </p>

      <div class="relative mx-auto mb-5 w-[min(360px,78vw)] md:w-[min(380px,80vw)]">
        <img :src="assetUrl('image/crest-frame.png')" alt="" class="h-auto w-full drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]" />
        <div
          class="gold-script absolute top-1/2 left-1/2 w-[55%] -translate-x-1/2 -translate-y-1/2 text-center font-heading text-[clamp(22px,6vw,30px)] leading-[1.25]"
        >
          <span class="block">
            {{ couple.monogramLeft }}
            <span class="font-caps align-middle text-[0.5em]">✦</span>
          </span>
          <span class="block">{{ couple.monogramRight }}</span>
        </div>
      </div>

      <svg viewBox="0 0 300 24" class="mb-3.5 h-[22px] w-full max-w-[300px]" aria-hidden="true">
        <defs>
          <linearGradient id="scrollGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="transparent" />
            <stop offset="20%" stop-color="#dba53a" />
            <stop offset="50%" stop-color="#f5d980" />
            <stop offset="80%" stop-color="#dba53a" />
            <stop offset="100%" stop-color="transparent" />
          </linearGradient>
        </defs>
        <line x1="10" y1="12" x2="290" y2="12" stroke="url(#scrollGold)" stroke-width="1" />
        <polygon points="150,7 154,12 150,17 146,12" fill="#ECC060" opacity="0.9" />
        <polygon points="80,9 83,12 80,15 77,12" fill="#DBA53A" opacity="0.6" />
        <polygon points="220,9 223,12 220,15 217,12" fill="#DBA53A" opacity="0.6" />
      </svg>

      <p class="mb-2.5 font-heading text-[clamp(11px,3vw,14px)] tracking-[2px] text-gold-3/65">
        សូមគោរពអញ្ជើញ
      </p>

      <div class="relative w-[min(340px,88vw)]">
        <img :src="assetUrl('image/banner-frame.png')" alt="" class="h-[130px] w-full object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" />
        <span
          class="pointer-events-none absolute top-[69%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-[clamp(12px,3.4vw,15px)] whitespace-nowrap text-gold-3 [text-shadow:0_1px_6px_rgba(0,0,0,0.5)]"
        >
          {{ guestName }}
        </span>
      </div>

      <p class="mb-6 font-body text-[clamp(10px,2.8vw,14px)] leading-[2.1] text-gold-3/70 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
        {{ coverDate }}
      </p>

      <button type="button" class="gold-btn px-11 py-2.5 text-[clamp(13px,3.8vw,17px)] tracking-wide" @click="emit('open')">
        បើកសំបុត្រ
      </button>
    </div>
  </div>
</template>
