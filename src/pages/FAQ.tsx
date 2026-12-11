import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const faqs = [
  {
    question: "Aeeron Academy क्या है?",
    answer: "Aeeron Academy Jaipur, Rajasthan से Full Stack Web Development की live online training देती है। Classes Hindi और English में होती हैं।",
  },
  {
    question: "इस course में क्या-क्या सिखाया जाता है?",
    answer: "Published course information में HTML, CSS, JavaScript, responsive web design, React, API integration, Node.js, Express.js, databases, Git/GitHub, deployment और cloud technologies शामिल हैं। Plan के अनुसार topics अलग-अलग हैं।",
  },
  {
    question: "Course का format क्या है? क्या recordings मिलती हैं?",
    answer: "Course online है और live classes शामिल हैं। Academy की FAQ के अनुसार live sessions रिकॉर्ड होते हैं और course अवधि में देखे जा सकते हैं। FAQ flexible learning और doubt support का भी उल्लेख करती है; current schedule और access की जानकारी admission से पहले confirm करें।",
  },
  {
    question: "Course plans, fees और अवधि क्या है?",
    answer: "Basic Plan ₹29,999 में 3 महीने, Pro Plan ₹49,999 में 6 महीने, और Elite Plan ₹79,999 में 12 महीने का access देता है। Fees और batches बदल सकते हैं; current details Academy से confirm करें।",
  },
  {
    question: "तीनों plans में क्या अंतर है?",
    answer: "Basic में HTML, CSS, JavaScript, responsive sites, guided projects, completion certificate और community doubt support हैं। Pro में advanced React, hooks, API integration, portfolio projects, interview guide, placement assistance और career support जुड़ते हैं। Elite में backend, databases, Node.js, Express.js, deployment, one-to-one mentorship, internship opportunities और placement assistance शामिल हैं।",
  },
  {
    question: "क्या course beginners के लिए है?",
    answer: "हाँ। Website Basic Plan को coding journey शुरू करने वाले beginners के लिए बताती है। React या backend सीखने के लिए Pro और Elite आगे के options हैं।",
  },
  {
    question: "क्या practical projects होंगे?",
    answer: "हाँ। Academy की FAQ प्रत्येक course में 15+ real-world projects बताती है। Homepage पर Academy 500+ projects completed का आँकड़ा भी प्रकाशित करती है।",
  },
  {
    question: "क्या certificate मिलेगा?",
    answer: "Basic Plan में course सफलतापूर्वक पूरा करने पर certificate दिया जाता है। Academy की FAQ इसे digital और industry-recognized certificate बताती है।",
  },
  {
    question: "क्या job placement support या नौकरी की guarantee है?",
    answer: "Academy की FAQ resume building, interview practice और job referrals सहित placement support बताती है। Plan descriptions में Pro और Elite के लिए placement assistance साफ तौर पर listed है। किसी नौकरी या निश्चित salary की guarantee प्रकाशित नहीं है; अपने चुने हुए plan में मिलने वाली सहायता Academy से confirm करें।",
  },
  {
    question: "क्या EMI या installment में payment कर सकते हैं?",
    answer: "Academy की FAQ EMI/monthly installments की सुविधा बताती है। Eligibility और payment schedule enrollment से पहले confirm करें।",
  },
  {
    question: "Refund policy क्या है?",
    answer: "Academy की FAQ के अनुसार पहले 7 दिनों में 100% refund और उसके बाद refund नहीं है। Payment से पहले current written refund terms Academy से confirm करें।",
  },
  {
    question: "क्या free demo class मिलती है?",
    answer: "Academy की FAQ free demo class उपलब्ध होने की बात कहती है। अगली demo class की timing जानने के लिए Academy से संपर्क करें।",
  },
  {
    question: "Instructors के बारे में क्या जानकारी है?",
    answer: "Website पर Piyush Chaturvedi को Founder और Lead Instructor बताया गया है। Academy की FAQ instructors के लिए 15+ years experience का दावा करती है।",
  },
  {
    question: "क्या course पूरा करने से नौकरी पक्की हो जाती है?",
    answer: "नहीं। Course skills, projects और career/placement support देता है; नौकरी या salary की guarantee नहीं दी गई है। परिणाम learner की practice, portfolio, interview और hiring market पर भी निर्भर करते हैं।",
  },
  {
    question: "Aeeron Academy से कैसे संपर्क करें?",
    answer: "Phone/WhatsApp: +91 7976-161649, email: hello@aeeron.in. Location: Jaipur, Rajasthan. Current course और batch जानकारी के लिए सीधे संपर्क करें।",
  },
];

const FAQ = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.href;
    const description = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = "Full Stack Web Development Course FAQs | Aeeron Academy";
    if (description) description.content = "Answers about Aeeron Academy's online Full Stack Web Development course, languages, technologies, plans, fees, projects, support, and refund policy.";
    if (canonical) canonical.href = "https://www.aeeron.in/faq";

    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
      if (canonical && previousCanonical) canonical.href = previousCanonical;
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-24">
        <img className="mx-auto mb-2 h-32 w-32" src="/images/faq.gif" alt="" />
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-light">Full Stack Web Development Course: अक्सर पूछे जाने वाले प्रश्न</h1>
          <p className="mx-auto mt-4 max-w-3xl text-light/80">Course format, technologies, plans, fees, projects और career support की जानकारी।</p>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="rounded-lg border-primary/20 bg-dark/20 px-4 backdrop-blur-md"
              >
                <AccordionTrigger className="text-left text-lg font-semibold text-light hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-light/80">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button onClick={() => navigate("/courses/full-stack-web-development")} className="bg-primary hover:bg-secondary">
            Course plans देखें
          </Button>
          <Button onClick={() => navigate("/")} variant="outline">
            Home पर लौटें
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
