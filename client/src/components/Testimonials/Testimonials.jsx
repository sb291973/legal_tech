import { useState } from "react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Sarah M.",
    role: "Head of Legal",
    text: "LexFlow reduced our contract review time by 60%."
  },
  {
    name: "David R.",
    role: "COO",
    text: "We stopped missing renewals completely."
  },
  {
    name: "Anita K.",
    role: "Founder",
    text: "Finally a legal tool that feels built for growth companies."
  }
];

function Testimonials() {
  const [index, setIndex] = useState(0);

  return (
    <section className="testimonials section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>

        <div className="testimonial-card">
          <p>"{testimonials[index].text}"</p>
          <h4>{testimonials[index].name}</h4>
          <span>{testimonials[index].role}</span>
        </div>

        <div className="testimonial-controls">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;