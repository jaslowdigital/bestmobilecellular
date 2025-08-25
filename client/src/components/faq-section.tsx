import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "What's the difference between MVNOs and major carriers?",
      answer: "MVNOs (Mobile Virtual Network Operators) lease network access from major carriers like Verizon, T-Mobile, and AT&T. They offer the same coverage but at lower prices because they have lower overhead costs. The main trade-offs are potentially slower data speeds during network congestion and limited customer service options."
    },
    {
      question: "How much can I really save by switching to a cheap plan?",
      answer: "The average American pays $141/month for cell service. By switching to budget carriers like TextNow ($0), US Mobile ($10), or Mint Mobile ($15), you can save $1,000-1,500 annually. Even upgrading to unlimited plans like Visible ($25) saves $1,400+ compared to major carrier pricing."
    },
    {
      question: "Will I lose network quality with cheaper plans?",
      answer: "You'll use the same cell towers as major carriers, so coverage area is identical. However, during peak congestion, your data may be deprioritized (slowed down) compared to direct carrier customers. For most users, this difference is minimal and worth the significant cost savings."
    },
    {
      question: "Can I keep my phone number when switching?",
      answer: "Yes! All carriers support number porting (keeping your existing number). The process typically takes 24-48 hours and is handled automatically when you sign up for a new service. Make sure to not cancel your old service until the port is complete."
    },
    {
      question: "What about 5G access on budget carriers?",
      answer: "Most modern MVNOs offer 5G access on their host networks. T-Mobile MVNOs (Mint, Tello, US Mobile) get excellent 5G, Verizon MVNOs (Visible, Spectrum) access Verizon's 5G network, and AT&T MVNOs (Cricket, Consumer Cellular) use AT&T's 5G infrastructure."
    },
    {
      question: "Are there any hidden fees with these cheap plans?",
      answer: "Most budget carriers are transparent about pricing. Visible includes all taxes/fees, Mint requires annual payment, and some carriers charge activation fees ($0-35). Always read the fine print, but generally these carriers have fewer surprise fees than major carriers."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-300">Get answers to common questions about cheap wireless plans and MVNOs.</p>
        </div>

        <div className="space-y-6">
          {faqData.map((faq, index) => (
            <div key={index} className="bg-slate-800 rounded-lg border border-slate-700">
              <button 
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none hover:bg-slate-700/50 transition-colors"
                onClick={() => toggleFAQ(index)}
                data-testid={`button-faq-${index}`}
              >
                <span className="font-medium text-white">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-slate-400" size={20} />
                ) : (
                  <ChevronDown className="text-slate-400" size={20} />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-slate-300 text-sm leading-relaxed" data-testid={`text-faq-answer-${index}`}>
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
