<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from "vue";
import { API_URL, assetUrl, gallery, sections } from "./data";
import CoverView from "./components/CoverView.vue";
import HomeSection from "./components/HomeSection.vue";
import ScheduleSection from "./components/ScheduleSection.vue";
import GallerySection from "./components/GallerySection.vue";
import LetterSection from "./components/LetterSection.vue";
import LocationSection from "./components/LocationSection.vue";
import RsvpSection from "./components/RsvpSection.vue";
import SiteFooter from "./components/SiteFooter.vue";
import Lightbox from "./components/Lightbox.vue";
import FallingFlowers from "./components/FallingFlowers.vue";

const loading = ref(true);
const loadingGone = ref(false);
const opened = ref(false);
const guestName = ref("សូមគោរពអញ្ជើញ");
const guestToken = ref(null);
const confirmed = ref(false);
const sending = ref(false);
const musicOn = ref(false);
const activeSection = ref(0);
const lightboxIndex = ref(-1);
const audio = ref(null);

let navObserver;

function scrollToSection(index) {
  document.getElementById(sections[index])?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openInvitation() {
  opened.value = true;
  window.scrollTo(0, 0);
}

function toggleMusic() {
  const player = audio.value;
  if (!player) return;
  if (musicOn.value) {
    player.pause();
    musicOn.value = false;
    return;
  }
  player.play().then(() => {
    musicOn.value = true;
  }).catch(() => {
    musicOn.value = false;
  });
}

async function confirmRsvp() {
  sending.value = true;
  try {
    if (guestToken.value) {
      await fetch(`${API_URL}?action=confirmGuest`, {
        method: "POST",
        body: JSON.stringify({ token: guestToken.value }),
      });
    }
  } catch {
    /* The thank-you state still shows if the network call fails. */
  } finally {
    confirmed.value = true;
    sending.value = false;
    if (guestToken.value) localStorage.setItem(`rsvp:${guestToken.value}`, "1");
  }
}

function openPhoto(index) {
  lightboxIndex.value = index;
}

function stepPhoto(direction) {
  const count = gallery.length;
  lightboxIndex.value = (lightboxIndex.value + direction + count) % count;
}

watch(opened, (isOpen) => {
  if (!isOpen) return;
  requestAnimationFrame(() => {
    navObserver?.disconnect();
    navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = sections.indexOf(entry.target.id);
          if (index > -1) activeSection.value = index;
        });
      },
      { threshold: 0.45 },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  });
});

onMounted(async () => {
  const params = new URLSearchParams(window.location.search);
  guestToken.value = params.get("token");
  if (guestToken.value && localStorage.getItem(`rsvp:${guestToken.value}`) === "1") {
    confirmed.value = true;
  }
  if (guestToken.value) {
    try {
      const response = await fetch(`${API_URL}?action=getGuest&token=${guestToken.value}`);
      const data = await response.json();
      if (data.success && data.data) {
        guestName.value = data.data.name_khmer || data.data.name || guestName.value;
        if (data.data.confirmed) confirmed.value = true;
      }
    } catch {
      /* A missing guest record keeps the general invitation greeting. */
    }
  }

  window.setTimeout(() => {
    loading.value = false;
    window.setTimeout(() => {
      loadingGone.value = true;
    }, 900);
  }, 1600);
});

onBeforeUnmount(() => navObserver?.disconnect());
</script>

<template>
  <div>
    <FallingFlowers />

    <div
      v-if="!loadingGone"
      class="fixed inset-0 z-[9999] flex flex-col items-center justify-center gap-4 bg-deep transition-opacity duration-1000"
      :class="loading ? 'opacity-100' : 'opacity-0'"
    >
      <p class="font-heading text-[22px] text-gold-3 [text-shadow:0_0_30px_rgba(201,146,42,0.5)]">សិរីសួស្ដីអាពាហ៍ពិពាហ៍</p>
      <div class="load-bar h-px bg-gradient-to-r from-transparent via-gold-2 to-transparent"></div>
    </div>

    <CoverView
      v-if="!opened"
      :guest-name="guestName"
      :music-on="musicOn"
      @open="openInvitation"
      @toggle-music="toggleMusic"
    />

    <audio ref="audio" loop preload="none" :src="assetUrl('music.mp3')"></audio>

    <template v-if="opened">
      <button
        type="button"
        class="fixed top-4 right-4 z-[999] flex size-[38px] items-center justify-center rounded-full border border-[#c9922a]/40 bg-crimson/85 text-[15px] text-gold-3 shadow-[0_4px_16px_rgba(0,0,0,0.4)] backdrop-blur"
        @click="toggleMusic"
      >
        {{ musicOn ? "♫" : "♪" }}
      </button>

      <nav class="fixed top-1/2 right-4 z-[500] flex -translate-y-1/2 flex-col gap-2" aria-label="ផ្នែក">
        <button
          v-for="(id, index) in sections"
          :key="id"
          type="button"
          class="w-[5px] rounded-full border border-[#c9922a]/40 transition-all duration-300"
          :class="activeSection === index ? 'h-5 bg-gold-2 shadow-[0_0_8px_rgba(201,146,42,0.5)]' : 'h-[5px] bg-[#c9922a]/25'"
          :aria-label="id"
          @click="scrollToSection(index)"
        ></button>
      </nav>

      <HomeSection @next="scrollToSection(1)" />
      <ScheduleSection />
      <GallerySection @open="openPhoto" />
      <LetterSection
        id="thanks"
        title="លិខិតថ្លែងអំណរគុណ"
        :paragraphs="[
          'យើង​ខ្ញុំ​ សូម​ថ្លែង​អំណរ​គុណ​ជ្រាល​ជ្រៅ​ ចំពោះ​ការអញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស ក្នុងពិធីរៀបអាពាហ៍ពិពាហ៍​កូនប្រុស​ កូនស្រីរបស់យើងខ្ញុំ។',
          'យើងខ្ញុំ សូមគោរពជូនពរដល់ភ្ញៀវកិត្តិយសទាំងអស់ សូមប្រកបតែភាពសុខដុមរមនា ចម្រុងចម្រើន និង សុភមង្គលក្នុងក្រុមគ្រួសារជានិច្ចជានិរន្ដន៍។',
        ]"
      />
      <LetterSection
        id="apology"
        title="លិខិត​សូម​អភ័យ​ទោស"
        :paragraphs="[
          'យើងខ្ញុំ សូមការអធ្យាស្រ័យពីភ្ញៀវកិត្តិយសទាំងអស់ដែលយើងខ្ញុំមិនបានអញ្ជើញភ្ញៀវកិត្តិយសដោយផ្ទាល់។',
          'យើង​ខ្ញុំ​ សូម​អភ័យ​ទោស​ជា​មុន​ ប្រ​សិន​បើ​មាន​កំ​ហុស​ណា​មួយ​ក្នុង​ការ​រៀប​ចំ​ពិធី​នេះ។',
        ]"
      />
      <LocationSection />
      <RsvpSection :confirmed="confirmed" :sending="sending" @confirm="confirmRsvp" />
      <SiteFooter />
    </template>

    <Lightbox
      v-if="lightboxIndex >= 0"
      :images="gallery.map((photo) => photo.src)"
      :index="lightboxIndex"
      @close="lightboxIndex = -1"
      @prev="stepPhoto(-1)"
      @next="stepPhoto(1)"
    />
  </div>
</template>
