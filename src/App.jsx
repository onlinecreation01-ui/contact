import React from 'react';
import './App.css';
import contacts from './contacts.json';

function App() {
  return (
    <div className="app">
      <section className="header">
        <h2>Reach Us</h2>
        <p>Focusing on Workable Technology</p>
        <h3>
          Dixit Infotech is one of India’s leading System Integrator & IT Services Company with 46 years of enriching industry experience.
        </h3>
      </section>

      <div className="offices">
        {contacts.map((contact, index) => (
          <div className="office" key={index}>
            {contact.label && <h4>{contact.label}</h4>}
            <strong>{contact.location}</strong>
            <p>{contact.address}</p>
            {contact.phones.map((phone, i) => (
              <p key={i}><b>Phone:</b> {phone}</p>
            ))}
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
        ))}
      </div>

      <div className="inquiries">
        <div>
          <h4>For sales enquiries</h4>
          <p>Phone: +91 22 6716 2828</p>
          <p>Email: <a href="mailto:sales@dixitindia.com">sales@dixitindia.com</a></p>
        </div>
        <div>
          <h4>For service support</h4>
          <p>Phone: +91 22 6167 2300</p>
          <p>Email: <a href="mailto:service@dixitindia.com">service@dixitindia.com</a></p>
        </div>
      </div>

      <form className="contact-form">
        <h3>Drop us a line</h3>
        <p>Focusing on Workable Technology</p>
        <textarea placeholder="Your message" />
        <input type="text" placeholder="Your name" />
        <input type="text" placeholder="Your contact" />
        <input type="email" placeholder="Your email" />
        <button type="submit">Send Message ➤</button>
      </form>
    </div>
  );
}

export default App;
