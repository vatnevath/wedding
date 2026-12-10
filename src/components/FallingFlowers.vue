<script setup>
const flowers = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 11) % 100}%`,
  size: `${7 + (index * 7) % 9}px`,
  duration: `${10 + (index * 3) % 9}s`,
  delay: `${-((index * 5) % 18)}s`,
  drift: `${-70 + (index * 29) % 141}px`,
  opacity: 0.22 + ((index * 13) % 35) / 100,
  color: index % 4 === 0 ? "#dba53a" : index % 3 === 0 ? "#ecc060" : "#e6a2a9",
  spin: `${540 + (index * 73) % 540}deg`,
}));
</script>

<template>
  <div class="falling-flowers" aria-hidden="true">
    <span
      v-for="flower in flowers"
      :key="flower.id"
      class="falling-petal"
      :style="{
        '--petal-left': flower.left,
        '--petal-size': flower.size,
        '--petal-duration': flower.duration,
        '--petal-delay': flower.delay,
        '--petal-drift': flower.drift,
        '--petal-opacity': flower.opacity,
        '--petal-color': flower.color,
        '--petal-spin': flower.spin,
      }"
    ></span>
  </div>
</template>
