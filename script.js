
/* ==========================================
   GAS CYLINDER BOOKING DATE CALCULATOR
   Created by Bidyut Kalita
   bidyutscreations
   ========================================== */

const WAITING_DAYS = 25;

const translations = {
  en: {
    title: "Gas Booking Calculator",
    subtitle: "Your next LPG booking date, made easy.",
    heading: "When can you book your next cylinder?",
    description: "Enter your actual cylinder delivery date to calculate your next eligible booking date.",
    bookingLabel: "Previous booking date (Optional)",
    deliveryLabel: "Actual cylinder delivery date *",
    deliveryHint: "Select the date when you actually received the cylinder.",
    rule: "You can book your next cylinder after 25 days from the actual delivery date.",
    calculate: "Calculate Next Booking Date",
    reset: "Reset",
    resultTitle: "Your Next Booking Date",
    eligibleDate: "You can book from",
    daysRemaining: "Days remaining until next booking",
    deliveryResult: "Delivery date",
    waitingPeriod: "Waiting period",
    periodValue: "After 25 days",
    previousBooking: "Previous booking",
    copy: "Copy Result",
    share: "Share Result",
    howTitle: "How does it work?",
    step1: "Enter your actual cylinder delivery date.",
    step2: "Click Calculate Next Booking Date.",
    step3: "See your next eligible booking date and countdown.",
    disclaimer: "This calculator provides an estimated date based on the selected waiting period. Actual booking eligibility may depend on your LPG distributor's applicable rules.",
    eligible: "You can book your cylinder now!",
    eligibleDesc: "Your waiting period is complete. Today is on or after your eligible booking date.",
    notEligible: "Booking is not available yet.",
    notEligibleDesc: "Please wait until your eligible booking date.",
    remaining: "days remaining",
    today: "Your booking date is today!",
    errorDelivery: "Please enter the actual delivery date.",
    errorFuture: "Delivery date cannot be in the future.",
    errorBooking: "Previous booking date cannot be after delivery date.",
    errorBookingFuture: "Previous booking date cannot be in the future.",
    copied: "Result copied successfully!",
    copyFailed: "Unable to copy. Please try again.",
    shareError: "Sharing is not supported on this device.",
    resultText: "Gas Cylinder Booking Calculator",
    nextBooking: "Next eligible booking date",
    deliveryText: "Actual delivery date",
    periodText: "Waiting period: After 25 days",
    notCalculated: "Please calculate your booking date first."
  },

  hi: {
    title: "गैस बुकिंग कैलकुलेटर",
    subtitle: "अगली LPG बुकिंग की तारीख आसानी से जानें।",
    heading: "अगला सिलेंडर कब बुक कर सकते हैं?",
    description: "अपनी वास्तविक सिलेंडर डिलीवरी की तारीख दर्ज करें।",
    bookingLabel: "पिछली बुकिंग की तारीख (वैकल्पिक)",
    deliveryLabel: "वास्तविक सिलेंडर डिलीवरी की तारीख *",
    deliveryHint: "जिस दिन सिलेंडर वास्तव में मिला, वह तारीख चुनें।",
    rule: "वास्तविक डिलीवरी की तारीख से 25 दिन बाद अगला सिलेंडर बुक कर सकते हैं।",
    calculate: "अगली बुकिंग की तारीख निकालें",
    reset: "रीसेट करें",
    resultTitle: "आपकी अगली बुकिंग की तारीख",
    eligibleDate: "आप बुक कर सकते हैं",
    daysRemaining: "अगली बुकिंग तक बाकी दिन",
    deliveryResult: "डिलीवरी की तारीख",
    waitingPeriod: "प्रतीक्षा अवधि",
    periodValue: "25 दिनों के बाद",
    previousBooking: "पिछली बुकिंग",
    copy: "परिणाम कॉपी करें",
    share: "शेयर करें",
    howTitle: "यह कैसे काम करता है?",
    step1: "सिलेंडर मिलने की वास्तविक तारीख दर्ज करें।",
    step2: "अगली बुकिंग की तारीख निकालें पर क्लिक करें।",
    step3: "अगली बुकिंग की तारीख और बाकी दिन देखें।",
    disclaimer: "यह कैलकुलेटर निर्धारित प्रतीक्षा अवधि के आधार पर अनुमानित तारीख बताता है। वास्तविक पात्रता आपके LPG वितरक के नियमों पर निर्भर हो सकती है।",
    eligible: "अब आप सिलेंडर बुक कर सकते हैं!",
    eligibleDesc: "प्रतीक्षा अवधि पूरी हो चुकी है।",
    notEligible: "अभी बुकिंग की अनुमति नहीं है।",
    notEligibleDesc: "कृपया पात्र तारीख तक प्रतीक्षा करें।",
    remaining: "दिन बाकी",
    today: "आज आपकी बुकिंग की तारीख है!",
    errorDelivery: "कृपया वास्तविक डिलीवरी की तारीख दर्ज करें।",
    errorFuture: "डिलीवरी की तारीख भविष्य की नहीं हो सकती।",
    errorBooking: "पिछली बुकिंग की तारीख डिलीवरी के बाद की नहीं हो सकती।",
    errorBookingFuture: "पिछली बुकिंग की तारीख भविष्य की नहीं हो सकती।",
    copied: "परिणाम कॉपी हो गया!",
    copyFailed: "कॉपी नहीं हो पाया। दोबारा प्रयास करें।",
    shareError: "इस डिवाइस पर शेयर सुविधा उपलब्ध नहीं है।",
    resultText: "गैस सिलेंडर बुकिंग कैलकुलेटर",
    nextBooking: "अगली पात्र बुकिंग की तारीख",
    deliveryText: "वास्तविक डिलीवरी की तारीख",
    periodText: "प्रतीक्षा अवधि: 25 दिनों के बाद",
    notCalculated: "पहले बुकिंग की तारीख की गणना करें।"
  },

  as: {
    title: "গেছ বুকিং কেলকুলেটৰ",
    subtitle: "আপোনাৰ পৰৱৰ্তী LPG বুকিঙৰ তাৰিখ সহজে জানক।",
    heading: "পৰৱৰ্তী চিলিণ্ডাৰ কেতিয়া বুক কৰিব পাৰিব?",
    description: "প্ৰকৃত চিলিণ্ডাৰ ডেলিভাৰীৰ তাৰিখ লিখক।",
    bookingLabel: "পূৰ্বৰ বুকিঙৰ তাৰিখ (ঐচ্ছিক)",
    deliveryLabel: "প্ৰকৃত চিলিণ্ডাৰ ডেলিভাৰীৰ তাৰিখ *",
    deliveryHint: "যিদিনা আপুনি প্ৰকৃততে চিলিণ্ডাৰ লাভ কৰিছিল সেই তাৰিখ বাছনি কৰক।",
    rule: "প্ৰকৃত ডেলিভাৰীৰ তাৰিখৰ পৰা ২৫ দিনৰ পিছত পৰৱৰ্তী চিলিণ্ডাৰ বুক কৰিব পাৰিব।",
    calculate: "পৰৱৰ্তী বুকিঙৰ তাৰিখ গণনা কৰক",
    reset: "ৰিছেট কৰক",
    resultTitle: "আপোনাৰ পৰৱৰ্তী বুকিঙৰ তাৰিখ",
    eligibleDate: "আপুনি বুক কৰিব পাৰিব",
    daysRemaining: "পৰৱৰ্তী বুকিঙলৈ বাকী থকা দিন",
    deliveryResult: "ডেলিভাৰীৰ তাৰিখ",
    waitingPeriod: "অপেক্ষাৰ সময়",
    periodValue: "২৫ দিনৰ পিছত",
    previousBooking: "পূৰ্বৰ বুকিং",
    copy: "ফলাফল কপি কৰক",
    share: "শ্বেয়াৰ কৰক",
    howTitle: "এইটো কেনেকৈ কাম কৰে?",
    step1: "চিলিণ্ডাৰ লাভ কৰা প্ৰকৃত তাৰিখ লিখক।",
    step2: "পৰৱৰ্তী বুকিঙৰ তাৰিখ গণনা কৰক বুটামত ক্লিক কৰক।",
    step3: "পৰৱৰ্তী বুকিঙৰ তাৰিখ আৰু বাকী থকা দিন চাওক।",
    disclaimer: "এই কেলকুলেটৰে নিৰ্ধাৰিত অপেক্ষাৰ সময় অনুসৰি আনুমানিক তাৰিখ প্ৰদান কৰে। প্ৰকৃত বুকিঙৰ যোগ্যতা আপোনাৰ LPG বিতৰকৰ নিয়মৰ ওপৰত নিৰ্ভৰ কৰিব পাৰে।",
    eligible: "আপুনি এতিয়া চিলিণ্ডাৰ বুক কৰিব পাৰিব!",
    eligibleDesc: "অপেক্ষাৰ সময় সম্পূৰ্ণ হৈছে।",
    notEligible: "এতিয়াও বুকিং কৰিব নোৱাৰিব।",
    notEligibleDesc: "অনুগ্ৰহ কৰি যোগ্য তাৰিখলৈ অপেক্ষা কৰক।",
    remaining: "দিন বাকী",
    today: "আজি আপোনাৰ বুকিঙৰ তাৰিখ!",
    errorDelivery: "অনুগ্ৰহ কৰি প্ৰকৃত ডেলিভাৰীৰ তাৰিখ লিখক।",
    errorFuture: "ডেলিভাৰীৰ তাৰিখ ভৱিষ্যতৰ হ'ব নোৱাৰে।",
    errorBooking: "পূৰ্বৰ বুকিঙৰ তাৰিখ ডেলিভাৰীৰ পিছৰ হ'ব নোৱাৰে।",
    errorBookingFuture: "পূৰ্বৰ বুকিঙৰ তাৰিখ ভৱিষ্যতৰ হ'ব নোৱাৰে।",
    copied: "ফলাফল কপি কৰা হ'ল!",
    copyFailed: "কপি কৰিব পৰা নগ'ল। পুনৰ চেষ্টা কৰক।",
    shareError: "এই ডিভাইচত শ্বেয়াৰ সুবিধা উপলব্ধ নহয়।",
    resultText: "গেছ চিলিণ্ডাৰ বুকিং কেলকুলেটৰ",
    nextBooking: "পৰৱৰ্তী যোগ্য বুকিঙৰ তাৰিখ",
    deliveryText: "প্ৰকৃত ডেলিভাৰীৰ তাৰিখ",
    periodText: "অপেক্ষাৰ সময়: ২৫ দিনৰ পিছত",
    notCalculated: "প্ৰথমে বুকিঙৰ তাৰিখ গণনা কৰক।"
  }
};


// ==========================================
// ELEMENTS
// ==========================================

const languageSelect = document.getElementById("language");
const bookingInput = document.getElementById("bookingDate");
const deliveryInput = document.getElementById("deliveryDate");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");

const resultSection = document.getElementById("resultSection");
const errorMessage = document.getElementById("errorMessage");

const nextDateElement = document.getElementById("nextDate");
const weekdayElement = document.getElementById("weekday");

const statusBox = document.getElementById("statusBox");
const statusTitle = document.getElementById("statusTitle");
const statusDescription = document.getElementById("statusDescription");

const countdownNumber = document.getElementById("countdownNumber");
const countdownText = document.getElementById("countdownText");

const deliveryOutput = document.getElementById("deliveryOutput");
const bookingOutput = document.getElementById("bookingOutput");
const bookingRow = document.getElementById("bookingRow");

let currentResult = null;


// ==========================================
// DATE HELPERS
// ==========================================

function parseDate(value) {
  if (!value) return null;

  const parts = value.split("-").map(Number);

  if (parts.length !== 3) return null;

  const [year, month, day] = parts;
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  date.setHours(0, 0, 0, 0);
  return date;
}


function todayDate() {
  const now = new Date();

  return new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
}


function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}


function differenceInDays(first, second) {
  const one = Date.UTC(
    first.getFullYear(),
    first.getMonth(),
    first.getDate()
  );

  const two = Date.UTC(
    second.getFullYear(),
    second.getMonth(),
    second.getDate()
  );

  return Math.round((two - one) / 86400000);
}


// ==========================================
// ASSAMESE DATE FORMATTING
// ==========================================

function toAssameseDigits(value) {
  return String(value).replace(/[0-9]/g, digit =>
    "০১২৩৪৫৬৭৮৯"[Number(digit)]
  );
}


function formatDate(date) {
  const lang = languageSelect.value;

  if (lang === "as") {
    const assameseMonths = [
      "জানুৱাৰী",
      "ফেব্ৰুৱাৰী",
      "মাৰ্চ",
      "এপ্ৰিল",
      "মে",
      "জুন",
      "জুলাই",
      "আগষ্ট",
      "ছেপ্টেম্বৰ",
      "অক্টোবৰ",
      "নৱেম্বৰ",
      "ডিচেম্বৰ"
    ];

    const day = toAssameseDigits(date.getDate());
    const month = assameseMonths[date.getMonth()];
    const year = toAssameseDigits(date.getFullYear());

    return `${day} ${month}, ${year}`;
  }

  const locale = lang === "hi" ? "hi-IN" : "en-IN";

  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}


function formatWeekday(date) {
  if (languageSelect.value === "as") {
    const assameseDays = [
      "দেওবাৰ",
      "সোমবাৰ",
      "মঙলবাৰ",
      "বুধবাৰ",
      "বৃহস্পতিবাৰ",
      "শুকুৰবাৰ",
      "শনিবাৰ"
    ];

    return assameseDays[date.getDay()];
  }

  const locale =
    languageSelect.value === "hi" ? "hi-IN" : "en-IN";

  return new Intl.DateTimeFormat(locale, {
    weekday: "long"
  }).format(date);
}


function getLanguage() {
  return translations[languageSelect.value] || translations.en;
}


// ==========================================
// LANGUAGE SYSTEM
// ==========================================

function changeLanguage() {
  const lang = getLanguage();

  document.documentElement.lang = languageSelect.value;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;

    if (lang[key]) {
      element.textContent = lang[key];
    }
  });

  if (currentResult) {
    displayResult(currentResult);
  }
}

languageSelect.addEventListener("change", changeLanguage);


// ==========================================
// CALCULATOR
// ==========================================

function calculateBooking() {
  const lang = getLanguage();

  errorMessage.textContent = "";
  resultSection.hidden = true;

  const deliveryDate = parseDate(deliveryInput.value);
  const bookingDate = parseDate(bookingInput.value);
  const today = todayDate();

  if (!deliveryDate) {
    errorMessage.textContent = lang.errorDelivery;
    return;
  }

  if (deliveryDate > today) {
    errorMessage.textContent = lang.errorFuture;
    return;
  }

  if (bookingInput.value && !bookingDate) {
    errorMessage.textContent = lang.errorBooking;
    return;
  }

  if (bookingDate && bookingDate > today) {
    errorMessage.textContent = lang.errorBookingFuture;
    return;
  }

  if (bookingDate && bookingDate > deliveryDate) {
    errorMessage.textContent = lang.errorBooking;
    return;
  }

  // 25 full days must be completed.
  // The first eligible booking date is the following day.

  const nextBookingDate = addDays(
    deliveryDate,
    WAITING_DAYS + 1
  );

  currentResult = {
    deliveryDate,
    bookingDate,
    nextBookingDate
  };

  displayResult(currentResult);
}


// ==========================================
// DISPLAY RESULTS
// ==========================================

function displayResult(result) {
  const lang = getLanguage();
  const today = todayDate();

  const daysLeft = differenceInDays(
    today,
    result.nextBookingDate
  );

  const eligible = daysLeft <= 0;

  nextDateElement.textContent = formatDate(
    result.nextBookingDate
  );

  weekdayElement.textContent = formatWeekday(
    result.nextBookingDate
  );

  deliveryOutput.textContent = formatDate(
    result.deliveryDate
  );

  if (result.bookingDate) {
    bookingOutput.textContent = formatDate(
      result.bookingDate
    );

    bookingRow.hidden = false;
  } else {
    bookingRow.hidden = true;
  }

  statusBox.className = "status-box";

  if (eligible) {
    statusBox.classList.add("eligible");

    statusTitle.textContent =
      daysLeft === 0 ? lang.today : lang.eligible;

    statusDescription.textContent = lang.eligibleDesc;

    countdownNumber.textContent = "0";
    countdownText.textContent = lang.daysRemaining;

  } else {
    statusTitle.textContent = lang.notEligible;
    statusDescription.textContent = lang.notEligibleDesc;

    countdownNumber.textContent = Math.abs(daysLeft);
    countdownText.textContent = lang.remaining;
  }

  resultSection.hidden = false;
}


// ==========================================
// RESET
// ==========================================

function resetCalculator() {
  bookingInput.value = "";
  deliveryInput.value = "";

  errorMessage.textContent = "";
  resultSection.hidden = true;

  currentResult = null;
}


// ==========================================
// COPY RESULT
// ==========================================

function getResultText() {
  const lang = getLanguage();

  if (!currentResult) {
    return lang.notCalculated;
  }

  const today = todayDate();

  const daysLeft = differenceInDays(
    today,
    currentResult.nextBookingDate
  );

  const eligible = daysLeft <= 0;

  return [
    lang.resultText,
    "",
    `${lang.deliveryText}: ${formatDate(currentResult.deliveryDate)}`,
    `${lang.periodText}`,
    `${lang.nextBooking}: ${formatDate(currentResult.nextBookingDate)}`,
    "",
    eligible
      ? lang.eligible
      : `${Math.abs(daysLeft)} ${lang.remaining}`,
    "",
    "Created by Bidyut Kalita",
    "bidyutscreations"
  ].join("\n");
}


async function copyResult() {
  const lang = getLanguage();

  if (!currentResult) {
    errorMessage.textContent = lang.notCalculated;
    return;
  }

  try {
    await navigator.clipboard.writeText(getResultText());

    copyBtn.textContent = lang.copied;

    setTimeout(() => {
      copyBtn.textContent = lang.copy;
    }, 2000);

  } catch (error) {
    errorMessage.textContent = lang.copyFailed;
  }
}


// ==========================================
// SHARE RESULT
// ==========================================

async function shareResult() {
  const lang = getLanguage();

  if (!currentResult) {
    errorMessage.textContent = lang.notCalculated;
    return;
  }

  const shareData = {
    title: lang.resultText,
    text: getResultText()
  };

  if (
    navigator.share &&
    navigator.canShare &&
    navigator.canShare(shareData)
  ) {
    try {
      await navigator.share(shareData);

    } catch (error) {
      if (error.name !== "AbortError") {
        errorMessage.textContent = lang.shareError;
      }
    }

  } else {
    try {
      await navigator.clipboard.writeText(getResultText());

      copyBtn.textContent = lang.copied;

      setTimeout(() => {
        copyBtn.textContent = lang.copy;
      }, 2000);

    } catch (error) {
      errorMessage.textContent = lang.shareError;
    }
  }
}


// ==========================================
// EVENT LISTENERS
// ==========================================

calculateBtn.addEventListener("click", calculateBooking);
resetBtn.addEventListener("click", resetCalculator);
copyBtn.addEventListener("click", copyResult);
shareBtn.addEventListener("click", shareResult);


// ==========================================
// ENTER KEY SUPPORT
// ==========================================

deliveryInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    calculateBooking();
  }
});

bookingInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    calculateBooking();
  }
});


// ==========================================
// INITIAL LANGUAGE
// ==========================================

changeLanguage();
