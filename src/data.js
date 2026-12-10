export const API_URL =
  "https://script.google.com/macros/s/AKfycbzDWpn1tvbQfTU4AFjQlRTfnKOa-C7IDc1W-wXUOAA1_kRB4J6k5nGUr9eVQOobsIXu/exec";

export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

export const couple = {
  groom: "វ៉ាត វិជ្ជា",
  bride: "ឈឿន ឈិនអៀង",
  monogramLeft: "វិជ្ជា",
  monogramRight: "ឈិនអៀង",
  groomParents: ["លោក វ៉ាត​​ កុសល", "អ្នកស្រី អ៉ី សំណាង"],
  brideParents: ["លោក ប៉ា ឈិនអៀង", "អ្នកស្រី ម៉ាក់ ឈិនអៀង"],
};

export const coverDate =
  "ថ្ងៃ សៅរ៍ ទី ២០ ខែកុម្ភៈ ឆ្នាំ ២០២៧ វេលាម៉ោង ៥:០០ ល្ងាច";

export const schedule = [
  {
    label: "ថ្ងៃទី ១៩ កុម្ភៈ",
    events: [
      { time: "៨:០០", period: "ព្រឹក", title: "ពិធីហែរជំនួន" },
      { time: "១១:០០", period: "ព្រឹក", title: "អញ្ជើញភ្ញៀវកិតិ្តយសទទួលទានអាហារ" },
      { time: "១:០០", period: "រសៀល", title: "ពិធីកាត់សក់បង្កក់សេរី" },
      { time: "៣:០០", period: "ល្ងាច", title: "ពិធីសូត្រមន្ដ" },
      { time: "៤:០០", period: "ល្ងាច", title: "ពិធីកាត់ខាន់ស្លា" },
      { time: "៥:៣០", period: "ល្ងាច", title: "អញ្ជើញភ្ញៀវកិតិ្តយសទទួលទានអាហារ" },
    ],
  },
  {
    label: "ថ្ងៃទី ២០ កុម្ភៈ",
    events: [
      {
        time: "៨:០០",
        period: "ព្រឹក",
        title:
          "ពិធីសំពះផ្ទឹម សែនចងដៃ បង្វិលពពិល\nបាចផ្កាស្លា និង ព្រះថោងតោងស្បៃនាងនាគ",
      },
      { time: "១១:០០", period: "ព្រឹក", title: "អញ្ជើញភ្ញៀវកិតិ្តយសទទួលទានអាហារ" },
      {
        time: "៥:០០",
        period: "ល្ងាច",
        title:
          "ទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស\nទាំងអស់ពិសារភោជនាហារ នៅគេហដ្ឋានខាងស្រី",
      },
    ],
  },
];

export const gallery = [
  { src: assetUrl("image/image1.jpg"), wide: true },
  { src: assetUrl("image/image2.jpg"), wide: false },
  { src: assetUrl("image/image3.jpg"), wide: false },
  { src: assetUrl("image/image4.jpg"), wide: false },
  { src: assetUrl("image/image5.jpg"), wide: false },
  { src: assetUrl("image/image6.jpg"), wide: true },
];

export const sections = [
  "home",
  "schedule",
  "gallery",
  "thanks",
  "apology",
  "location",
  "rsvp",
];

export const venue = {
  text: "ស្ថិតនៅ ភូមិ ព្រៃធំ ឃុំ ឃ្លាំងមាស ស្រុក បវេល ខេត្ត បាត់ដំបង (ខាងក្រោយសាលាបឋមសិក្សាព្រៃធំ ប្រហែល ៣០០ម៉ែត្រ) ដោយមេត្រីភាព។",

  // Satellite View
  mapEmbed:
    "https://maps.google.com/maps?q=13.0398410,102.7972540&t=k&z=18&output=embed",

  // New Google Maps link
  mapLink:
    "https://maps.app.goo.gl/q8huGD6tLUX4x5cj8",
};
