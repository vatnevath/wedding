<script setup>
const petals = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 43 + 9) % 100}%`,
  size: `${7 + (index * 5) % 10}px`,
  duration: `${11 + (index * 3) % 8}s`,
  delay: `${-((index * 7) % 19)}s`,
  drift: `${-85 + (index * 31) % 171}px`,
  opacity: 0.28 + ((index * 9) % 38) / 100,
  color: index % 5 === 0 ? "#d4af37" : index % 3 === 0 ? "#f5d77a" : "#f8c8dc",
  spin: `${540 + (index * 67) % 540}deg`,
}));

const stars = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  left: `${(index * 47 + 4) % 100}%`,
  size: `${5 + (index * 3) % 9}px`,
  duration: `${13 + (index * 2) % 9}s`,
  delay: `${-((index * 5) % 18)}s`,
  drift: `${-55 + (index * 41) % 111}px`,
  opacity: 0.42 + ((index * 7) % 38) / 100,
  spin: `${540 + (index * 83) % 540}deg`,
}));

const glitters = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  left: `${(index * 61 + 3) % 100}%`,
  top: `${(index * 29 + 7) % 100}%`,
  size: `${2 + (index * 2) % 4}px`,
  delay: `${-((index * 3) % 14)}s`,
  duration: `${3.2 + (index % 6) * 0.7}s`,
}));

const butterflies = Array.from({ length: 5 }, (_, index) => ({
  id: index,
  left: `${8 + (index * 19) % 82}%`,
  size: `${14 + (index * 3) % 9}px`,
  delay: `${-((index * 4) % 15)}s`,
  duration: `${18 + (index * 3) % 8}s`,
}));

const hearts = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  left: `${(index * 41 + 12) % 100}%`,
  size: `${7 + (index * 2) % 7}px`,
  delay: `${-((index * 5) % 20)}s`,
  duration: `${16 + (index * 2) % 8}s`,
}));

const diamonds = Array.from({ length: 7 }, (_, index) => ({
  id: index,
  left: `${(index * 67 + 6) % 100}%`,
  top: `${14 + (index * 17) % 78}%`,
  size: `${5 + (index * 2) % 5}px`,
  delay: `${-((index * 4) % 12)}s`,
}));

const flowers = Array.from({ length: 6 }, (_, index) => ({
  id: index,
  left: `${(index * 53 + 17) % 100}%`,
  size: `${12 + (index * 3) % 8}px`,
  delay: `${-((index * 6) % 22)}s`,
  duration: `${20 + (index * 3) % 9}s`,
}));
</script>

<template>
  <div class="luxury-decorations" aria-hidden="true">
    <span
      v-for="petal in petals"
      :key="`petal-${petal.id}`"
      class="falling-petal"
      :style="{
        '--petal-left': petal.left,
        '--petal-size': petal.size,
        '--petal-duration': petal.duration,
        '--petal-delay': petal.delay,
        '--petal-drift': petal.drift,
        '--petal-opacity': petal.opacity,
        '--petal-color': petal.color,
        '--petal-spin': petal.spin,
      }"
    ></span>

    <span
      v-for="star in stars"
      :key="`star-${star.id}`"
      class="falling-golden-star"
      :style="{
        '--star-left': star.left,
        '--star-size': star.size,
        '--star-duration': star.duration,
        '--star-delay': star.delay,
        '--star-drift': star.drift,
        '--star-opacity': star.opacity,
        '--star-spin': star.spin,
      }"
    ></span>

    <span
      v-for="glitter in glitters"
      :key="`glitter-${glitter.id}`"
      class="gold-glitter"
      :style="{
        '--glitter-left': glitter.left,
        '--glitter-top': glitter.top,
        '--glitter-size': glitter.size,
        '--glitter-delay': glitter.delay,
        '--glitter-duration': glitter.duration,
      }"
    ></span>

    <span
      v-for="butterfly in butterflies"
      :key="`butterfly-${butterfly.id}`"
      class="gold-butterfly"
      :style="{
        '--decor-left': butterfly.left,
        '--decor-size': butterfly.size,
        '--decor-delay': butterfly.delay,
        '--decor-duration': butterfly.duration,
      }"
    >❦</span>

    <span
      v-for="heart in hearts"
      :key="`heart-${heart.id}`"
      class="floating-heart"
      :style="{
        '--heart-left': heart.left,
        '--heart-size': heart.size,
        '--heart-delay': heart.delay,
        '--heart-duration': heart.duration,
      }"
    ></span>

    <span
      v-for="diamond in diamonds"
      :key="`diamond-${diamond.id}`"
      class="glowing-diamond"
      :style="{
        '--diamond-left': diamond.left,
        '--diamond-top': diamond.top,
        '--diamond-size': diamond.size,
        '--diamond-delay': diamond.delay,
      }"
    ></span>

    <span
      v-for="flower in flowers"
      :key="`flower-${flower.id}`"
      class="floating-golden-flower"
      :style="{
        '--flower-left': flower.left,
        '--flower-size': flower.size,
        '--flower-delay': flower.delay,
        '--flower-duration': flower.duration,
      }"
    ></span>

    <span class="invitation-glow glow-top"></span>
    <span class="invitation-glow glow-bottom"></span>
  </div>
</template>
