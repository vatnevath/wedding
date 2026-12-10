<script setup>
import { couple } from "../data";

defineEmits(["next"]);
</script>

<template>
  <section id="home" class="invite-bg section-rule relative flex flex-col items-center overflow-hidden px-[18px] py-[52px] text-center">
    <svg class="pointer-events-none absolute -top-2.5 -left-2.5 w-[clamp(100px,30vw,170px)] opacity-80" viewBox="0 0 200 200">
      <g transform="translate(20,20)">
        <ellipse cx="0" cy="0" rx="22" ry="38" fill="#DBA53A" opacity=".55" />
        <ellipse cx="0" cy="0" rx="22" ry="38" fill="#C9922A" opacity=".45" transform="rotate(45)" />
        <ellipse cx="0" cy="0" rx="22" ry="38" fill="#DBA53A" opacity=".55" transform="rotate(90)" />
        <ellipse cx="0" cy="0" rx="22" ry="38" fill="#C9922A" opacity=".45" transform="rotate(135)" />
        <circle cx="0" cy="0" r="10" fill="#F5D980" opacity=".7" />
        <circle cx="0" cy="0" r="5" fill="#ECC060" opacity=".6" />
      </g>
      <g transform="translate(70,15) rotate(20)">
        <ellipse cx="0" cy="0" rx="14" ry="24" fill="#ECC060" opacity=".5" />
        <ellipse cx="0" cy="0" rx="14" ry="24" fill="#DBA53A" opacity=".4" transform="rotate(60)" />
        <ellipse cx="0" cy="0" rx="14" ry="24" fill="#ECC060" opacity=".5" transform="rotate(120)" />
        <circle cx="0" cy="0" r="6" fill="#F5D980" opacity=".6" />
      </g>
    </svg>
    <svg class="pointer-events-none absolute -top-2.5 -right-2.5 w-[clamp(100px,30vw,170px)] -scale-x-100 opacity-80" viewBox="0 0 200 200">
      <g transform="translate(20,20)">
        <ellipse cx="0" cy="0" rx="22" ry="38" fill="#DBA53A" opacity=".55" />
        <ellipse cx="0" cy="0" rx="22" ry="38" fill="#C9922A" opacity=".45" transform="rotate(45)" />
        <ellipse cx="0" cy="0" rx="22" ry="38" fill="#DBA53A" opacity=".55" transform="rotate(90)" />
        <circle cx="0" cy="0" r="8" fill="#F5D980" opacity=".6" />
      </g>
    </svg>

    <div class="relative z-[2] w-full max-w-[480px] px-3">
      <h1 v-reveal="0" class="mb-[18px] font-heading text-[clamp(17px,5vw,24px)] leading-relaxed tracking-wide text-gold-3 [text-shadow:0_2px_16px_rgba(0,0,0,0.6)]">
        សិរីសួស្ដីអាពាហ៍ពិពាហ៍
      </h1>

      <div v-reveal="100" class="mx-auto mb-4 grid w-full max-w-[320px] grid-cols-2 gap-x-1.5 gap-y-2 text-left">
        <div class="font-heading text-[clamp(11px,3vw,13px)] leading-[1.9] text-gold-3/70">
          <div v-for="name in couple.groomParents" :key="name">{{ name }}</div>
        </div>
        <div class="text-right font-heading text-[clamp(11px,3vw,13px)] leading-[1.9] text-gold-3/70">
          <div v-for="name in couple.brideParents" :key="name">{{ name }}</div>
        </div>
      </div>

      <div v-reveal="200" class="mx-auto mb-3.5 h-px w-3/5 max-w-[200px] bg-gradient-to-r from-transparent via-[#c9922a]/40 to-transparent"></div>

      <p v-reveal="200" class="mb-2.5 font-heading text-[clamp(11px,3vw,13px)] leading-relaxed text-gold-3">
        ❧ មានកិត្តិយសសូមគោរពអញ្ជើញ ❧
      </p>
      <p v-reveal="320" class="mb-5 px-1.5 font-body text-[clamp(11.5px,3vw,13.5px)] leading-[2.1] text-cream/50">
        ឯកឧត្តម អ្នកឧកញ៉ា លោកឧកញ៉ា លោកជំទាវ លោក លោកស្រី អ្នកនាង កញ្ញា
        និងប្រិយមិត្តចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធិពរជ័យ សិរិសួស្ដី
        ជ័យមង្គល ដល់គូស្វាមីភរិយាថ្មី
      </p>

      <div v-reveal="320" class="relative mx-auto mb-0.5 flex w-full max-w-[300px] items-center justify-between">
        <span class="flex-1 text-center font-body text-[clamp(11px,3.2vw,13.5px)] text-gold-3/70">កូនប្រុសនាម</span>
        <span class="flutter mx-1.5 shrink-0 text-[clamp(17px,4.5vw,22px)]">🦋</span>
        <span class="flex-1 text-center font-body text-[clamp(11px,3.2vw,13.5px)] text-gold-3/70">កូនស្រីនាម</span>
      </div>
      <p v-reveal="440" class="my-1 font-body text-[clamp(11px,3vw,13px)] tracking-wide text-gold-2">ជាគូនឹង</p>
      <div v-reveal="440" class="mx-auto mb-3 flex w-full max-w-[340px] items-baseline justify-center gap-5 text-center">
        <span class="font-heading text-[clamp(15px,4.2vw,22px)] text-gold-4 [text-shadow:0_0_20px_rgba(201,146,42,0.35)]">{{ couple.groom }}</span>
        <span class="relative left-[1.8cm] font-heading text-[clamp(15px,4.2vw,22px)] text-gold-4 [text-shadow:0_0_20px_rgba(201,146,42,0.35)]">{{ couple.bride }}</span>
      </div>

      <div v-reveal="440" class="mx-auto max-w-[340px] text-center font-body text-[clamp(10.5px,2.8vw,12.5px)] leading-[2.1] text-gold-3/60">
        <p class="mb-1 font-heading text-[clamp(11px,3vw,14px)] leading-relaxed text-gold-3">
          ពិសារភោជនាហារដែលប្រព្រឹត្តទៅនៅ<br />
          ថ្ងៃ សៅរ៍ ទី ២០ ខែកុម្ភៈ ឆ្នាំ ២០២៧<br />
          វេលាម៉ោង ៥:០០ ល្ងាច
        </p>
        <p>ត្រូវនឹងថ្ងៃសៅរ៍ ១៤កើត ខែមាឃ ឆ្នាំ មមី អដ្ឋស័ក ព.ស.២៥៧០</p>
        <p>ស្ថិតនៅគេហដ្ឋានខាងស្រី ស្ថិតនៅ ភូមិ ព្រៃធំ ឃុំ ឃ្លាំងមាស ស្រុក បវេល ខេត្ត បាត់ដំបង</p>
      </div>

      <button v-reveal="560" type="button" class="gold-btn mt-[18px] px-9 py-[11px] text-[clamp(11.5px,3vw,13.5px)]" @click="$emit('next')">
        ← ព័ត៌មានកម្មវិធី →
      </button>
    </div>
  </section>
</template>
