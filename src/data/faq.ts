export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  number: string;
  title: string;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "booking-and-reservations",
    number: "01",
    title: "Booking and Reservations",
    items: [
      {
        id: "how-to-book",
        question: "How do I book a photography session?",
        answer:
          "You can request a booking directly through our Booking page by sharing your event type, preferred date, location, and session details. Submitting the form opens WhatsApp with your full brief ready to send to our studio, or you may reach us directly on WhatsApp (0268350870) or by phone (0530674739).",
      },
      {
        id: "how-far-in-advance",
        question: "How far in advance should I book?",
        answer:
          "We recommend reaching out as soon as you have your preferred date in mind—especially for weddings, multi-day celebrations, and destination coverage—as dates are reserved on a first-confirmed basis. For portraits and events, earlier enquiries give you the widest choice of dates and session times.",
      },
      {
        id: "deposit-required",
        question: "Is a deposit required to secure my booking?",
        answer:
          "Booking terms and reservation requirements vary depending on the type of session or event. Please contact our studio directly via WhatsApp (0268350870) or through our Booking page so we can confirm availability and share the current reservation details for your date.",
      },
      {
        id: "reschedule-session",
        question: "Can I reschedule my photography session?",
        answer:
          "We understand that plans can sometimes change. If you need to adjust your date or session time, please contact the studio as early as possible on WhatsApp (0268350870) or phone (0530674739) so we can review availability and discuss rescheduling options with you.",
      },
      {
        id: "confirm-booking",
        question: "How do I confirm my booking?",
        answer:
          "Submitting an enquiry through our website initiates your booking request on WhatsApp. Your date is formally reserved once our team confirms availability for your event or session and completes the booking confirmation steps directly with you.",
      },
    ],
  },
  {
    id: "photography-services",
    number: "02",
    title: "Photography Services",
    items: [
      {
        id: "services-offered",
        question: "What photography services do you offer?",
        answer:
          "SNAT Photography specialises in Wedding Photography (including traditional engagements, white weddings, pre-wedding, and destination celebrations), Portrait Photography (studio, outdoor, couple shoots, family, and personal brand or executive portraits), and Event Photography (corporate summits, galas, and private milestone celebrations).",
      },
      {
        id: "weddings-outside-accra",
        question: "Do you photograph weddings outside Accra?",
        answer:
          "Yes. While SNAT Photography is based in Accra, Ghana, we regularly travel across Ghana to document weddings, engagements, portraits, and special events in other cities and regions.",
      },
      {
        id: "destination-weddings",
        question: "Do you cover destination weddings?",
        answer:
          "Yes. We are available for destination weddings and international assignments across West Africa—including Nigeria—and beyond. Share your wedding destination and dates with our studio so we can plan coverage tailored to your celebration.",
      },
      {
        id: "studio-and-outdoor",
        question: "Do you offer studio and outdoor photography?",
        answer:
          "Yes. We offer both controlled studio sessions at SNAT Studio in Accra and natural-light outdoor or on-location photography, depending on the mood, styling, and story you want for your photographs.",
      },
      {
        id: "customised-photography-package",
        question: "Can I request a customised photography package?",
        answer:
          "Yes. If your celebration spans multiple days, involves destination travel, or has specific coverage requirements, we are happy to discuss a bespoke photography package. Reach out via our Booking page or WhatsApp (0268350870) with your plans.",
      },
    ],
  },
  {
    id: "payments-and-packages",
    number: "03",
    title: "Payments and Packages",
    items: [
      {
        id: "find-packages",
        question: "How can I find your photography packages?",
        answer:
          "You can view our official rates and packages on the Rate Card page of this website. If you would like guidance choosing the right option or need assistance with your booking, contact us on WhatsApp at 0268350870.",
      },
      {
        id: "request-custom-package",
        question: "Can I request a customised package?",
        answer:
          "Yes. Every wedding, portrait session, and event is unique. If none of the standard package sheets match your exact schedule or deliverables, please contact our studio with your event details and we will prepare a tailored quote for you.",
      },
      {
        id: "payment-methods",
        question: "What payment methods do you accept?",
        answer:
          "Accepted payment methods and payment schedules are shared directly when confirming your booking. Please reach out to our studio via WhatsApp (0268350870) or phone (0530674739) for current payment details.",
      },
      {
        id: "travel-expenses",
        question: "Are travel expenses included in photography packages?",
        answer:
          "Travel and logistics arrangements depend on your event location—whether within Accra, elsewhere in Ghana, or internationally. Please share your venue and travel destination when enquiring so our studio can provide clear, accurate information for your booking.",
      },
    ],
  },
  {
    id: "photographs-and-delivery",
    number: "04",
    title: "Photographs and Delivery",
    items: [
      {
        id: "delivery-time",
        question: "How long does it take to receive my photographs?",
        answer:
          "Delivery timelines depend on the type of session, coverage size, and seasonal workload, as every gallery is carefully curated and edited to our studio standard. Our team will confirm the expected turnaround time for your specific booking before your shoot.",
      },
      {
        id: "professionally-edited",
        question: "Are photographs professionally edited?",
        answer:
          "Yes. Every delivered photograph is thoughtfully curated and professionally edited by SNAT Photography—guided by natural light, clean colour, and timeless editorial finishing that preserves genuine emotion.",
      },
      {
        id: "how-to-receive-photos",
        question: "How will I receive my photographs?",
        answer:
          "Delivery format and gallery access options depend on the photography package selected. Our studio will confirm how your finished photographs will be delivered when you book your session or event.",
      },
      {
        id: "additional-photographs",
        question: "Can I request additional photographs?",
        answer:
          "If you would like to request extra edited photographs or additional deliverables beyond your selected package, please contact our studio directly on WhatsApp (0268350870) and we will advise on availability and options.",
      },
      {
        id: "share-social-media",
        question: "Can I share my photographs on social media?",
        answer:
          "Yes, we love seeing our clients celebrate and share their finished photographs with family and friends online. We always appreciate a tag or credit to @snatstudios when sharing.",
      },
    ],
  },
  {
    id: "locations-and-availability",
    number: "05",
    title: "Locations and Availability",
    items: [
      {
        id: "where-based",
        question: "Where is SNAT Photography based?",
        answer:
          "SNAT Photography is based in Accra, Ghana, founded by Shadrack Nii Armah Tagoe with over 10 years of experience in wedding, portrait, and event photography.",
      },
      {
        id: "travel-outside-accra",
        question: "Do you travel outside Accra?",
        answer:
          "Yes. We are available to travel across Ghana for weddings, engagements, portrait commissions, and private or corporate events.",
      },
      {
        id: "other-countries",
        question: "Do you cover weddings in other countries?",
        answer:
          "Yes. SNAT Photography is available for international bookings and destination weddings—including celebrations across West Africa such as Nigeria and other international destinations.",
      },
      {
        id: "check-availability",
        question: "How can I check availability for my event date?",
        answer:
          "To check availability for your date, submit your details on our Booking page or message us directly on WhatsApp at 0268350870 (or call 0530674739) with your event date, location, and photography service.",
      },
    ],
  },
];
