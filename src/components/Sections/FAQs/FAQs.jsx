import React, { useState } from "react";
import "./FAQs.css";

import faqImage from "../../../assets/diningfaq.jpeg";

function FAQs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const questions = [
    {
      question: "How can I book a restaurant table?",
      answer:
        "Select your preferred state and city, search for available restaurants, choose a restaurant and select your preferred date and time to confirm your reservation.",
    },
    {
      question: "Can I reserve a table online for free?",
      answer:
        "Yes! Our restaurant reservation application allows you to book your table online without any reservation charges.",
    },
    {
      question: "Can I choose my preferred reservation time?",
      answer:
        "Yes. You can select an available time slot when making your restaurant reservation.",
    },
    {
      question: "How can I view my reservations?",
      answer:
        "Visit the My Bookings page from the navigation bar to view all your saved restaurant reservations.",
    },
  ];

  const toggleQuestion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faqs-section">
      <div className="faqs-container">
        <h2 className="faqs-heading">Frequently Asked Questions</h2>

        <div className="faqs-content">
          {/* Left Image */}
          <div className="faqs-image">
            <img src={faqImage} alt="Restaurant dining interior" />
          </div>

          {/* Right Accordion */}
          <div className="faqs-list">
            {questions.map((item, index) => (
              <div
                className={`faq-item ${activeIndex === index ? "active" : ""}`}
                key={index}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={activeIndex === index}
                >
                  <span>{item.question}</span>

                  <span className="faq-icon">
                    {activeIndex === index ? "−" : "+"}
                  </span>
                </button>

                {activeIndex === index && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQs;
