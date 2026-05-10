import React from "react";
import "../styles/Contact.css";

function Contact() {
  return (
    <section id="contact" className="section">
      <h1>Contact</h1>

      <form className="contact-form">
        <input type="text" placeholder="Enter Name" />
        <input type="email" placeholder="Enter Email" />
        <textarea placeholder="Enter Message"></textarea>

        <button type="submit">Send</button>
      </form>
    </section>
  );
}

export default Contact;