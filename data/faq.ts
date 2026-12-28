import { deliveryFee, money } from "@/data/menu";

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "Which burger has the most heat?",
    answer:
      "The Crispy Chick pairs hot sauce with a crunchy chicken fillet. If you prefer a milder burger, try the Double Smash.",
  },
  {
    question: "What comes with a meal?",
    answer:
      "Each meal includes your choice of burger, a portion of golden fries and an iced cola. Dinner for Two contains just the two burgers you choose.",
  },
  {
    question: "Can I change my delivery area?",
    answer:
      "Yes. Choose a neighbourhood in the Delivery section or change the area at checkout. Your choice stays on this device.",
  },
  {
    question: "How much is delivery?",
    answer: `${money(deliveryFee)} per bag, regardless of the number of burgers. You can check your total before checkout.`,
  },
  {
    question: "Will my order be delivered?",
    answer:
      "Bunrush is a demo kitchen. Use a sample address to try checkout. No order goes to a restaurant and no payment is taken.",
  },
];
