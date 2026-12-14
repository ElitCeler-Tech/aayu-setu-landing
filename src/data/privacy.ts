/* Privacy policy for the Ayussetu apps (patient and doctor) and website.
   Written 11 Dec 2026 from what the apps and backend actually do, for the
   App Store Privacy Policy URL. Needs the client's review: legal entity
   name and a named grievance officer are not in the code. */

export type PrivacySection = { slug: string; title: string; body: string[] };

export const privacyUpdated = "15 December 2026";

export const privacy: PrivacySection[] = [
  {
    slug: "who-we-are",
    title: "Who we are",
    body: [
      "Ayussetu (\"we\", \"us\") runs the Ayussetu patient app, the Ayussetu Doctor app and www.ayussetu.com. This policy explains what personal data we collect, why, who we share it with, how long we keep it and the choices you have. It follows India's Digital Personal Data Protection Act, 2023.",
      "It applies to the Ayussetu app for patients and families (app ID com.ayussetu.ayussetu) and the Ayussetu Doctor app for registered doctors (app ID com.ayussetu.doctor), both on Android and iOS, and to www.ayussetu.com.",
      "Questions or requests about your data: info@ayussetu.com.",
    ],
  },
  {
    slug: "our-promise",
    title: "Our promise",
    body: [
      "Your health data belongs to you. In short:",
      "We never sell, rent or trade your personal or health data.",
      "We do not share your data with third parties for their own use, for advertising or for marketing.",
      "There are no ads and no advertising or tracking tools in our apps or website.",
      "A doctor or family group sees your records only after you consent, and you can take that consent back at any time.",
      "You can delete your account and data whenever you want.",
    ],
  },
  {
    slug: "what-we-collect",
    title: "What we collect",
    body: [
      "Account details: your name, email address, phone number, date of birth, gender and address. For doctors also registration number, qualifications, clinic details, consultation fees and documents sent for verification.",
      "Health information you add or allow: vitals (blood pressure, sugar, heart rate, sleep, steps, weight), lab reports and the values read from them, prescriptions, medicines and reminders, health conditions and allergies, documents you upload, and consultation notes and prescriptions written by your doctor.",
      "Photos and files you choose to upload, such as report scans and a profile photo.",
      "Audio and video during calls with your doctor. Calls are not recorded. If you use voice typing with Ayu, your speech is turned into text by your phone's own speech service (Apple or Google) and only the text reaches us.",
      "Approximate location, once, when you register, to fill in your address. We do not track your location.",
      "Your messages to Ayu, our AI health companion, and reviews you write about doctors.",
      "Payment records for consultation fees (amount, status, order number). Card and bank details are handled by our payment partner Cashfree and never reach us.",
      "Technical data needed to run the service: a device token for notifications, app version and sign in sessions.",
    ],
  },
  {
    slug: "how-we-use",
    title: "How we use it",
    body: [
      "To run the app for you: keep your records, read your lab reports, show your values against normal ranges, track your vitals, remind you about medicines and send notifications you have allowed.",
      "To connect you with doctors: bookings, video and voice consultations, prescriptions and payments.",
      "To power Ayu and health summaries. When you turn on \"Personalize with medical history\", the relevant parts of your record are sent with your question to the AI service that writes the answer. Ayu explains your own data in plain words; it does not diagnose or prescribe.",
      "To keep the service safe, prevent misuse and meet our legal duties.",
      "We do not sell your data, we do not use it for advertising and we do not track you across other apps or websites.",
    ],
  },
  {
    slug: "sharing",
    title: "Who we share it with",
    body: [
      "Your doctor: a doctor sees your records only after you give consent in the app, and you can take that consent back at any time. Doctors you consult see the details of that appointment.",
      "Your family group: only what you choose to share, for as long as you choose.",
      "Service providers who process data for us under contract and only on our instructions: Amazon Web Services (servers and file storage in Mumbai, India), Supabase (database), Google Firebase (sign in and notifications), Google AI and our own hosted AI models (Ayu, summaries and reading lab reports), Cashfree (payments) and our email and SMS providers (sign in codes and reminders).",
      "Authorities, when the law requires it.",
    ],
  },
  {
    slug: "retention",
    title: "How long we keep it",
    body: [
      "We keep your data while your account is open. When you ask to delete your account, our team confirms the request and deletes your personal and health data within 30 days, except records we must keep by law, such as payment and tax records, which are kept only for the period the law requires.",
    ],
  },
  {
    slug: "your-choices",
    title: "Your choices and rights",
    body: [
      "See and correct your details in the app at any time.",
      "Ask to delete your account in the app (Profile, then Delete account) or by writing to info@ayussetu.com. Your data is then deleted as described above.",
      "Give or withdraw consent for a doctor or a family group in the app, and turn \"Personalize with medical history\" off for Ayu.",
      "Turn off notifications, location, camera or microphone access in your phone settings.",
      "Ask us what we hold about you, ask for a copy, or raise a complaint by writing to info@ayussetu.com. We reply within 30 days.",
    ],
  },
  {
    slug: "security",
    title: "How we protect it",
    body: [
      "Data travels over encrypted connections. Files are stored privately and opened only through short lived signed links. Your record opens only when you are signed in to your own account, and staff access is limited to what is needed to run and support the service.",
    ],
  },
  {
    slug: "children",
    title: "Children",
    body: [
      "Ayussetu accounts are for adults. A parent or guardian may keep records for a child in their family group. We do not knowingly collect data from children without a parent's or guardian's consent.",
    ],
  },
  {
    slug: "changes",
    title: "Changes to this policy",
    body: [
      "If we change this policy we will update the date at the top and, for important changes, tell you in the app before they apply.",
    ],
  },
];
