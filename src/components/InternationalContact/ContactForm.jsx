import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import "./ContactForm.css";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    phone: "",
    program: "UG",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.country || !formData.message) {
      alert("Please fill in all required fields (Name, Email, Country, Message).");
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        country: "",
        phone: "",
        program: "UG",
        subject: "",
        message: "",
      });
    }, 5000);
  };

  return (
    <section id="enquiry-form" className="py-0 bg-white border-b border-slate-200/80">
 
    </section>
  );
}
