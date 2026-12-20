
import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
  return (
    <div>
      <h1>Contact Us</h1>

      <p className="subtitle">
        Get in touch with StudentHub.
      </p>

      <div className="content-card contact-card">

        <div>
          <Mail />
          <h3>Email</h3>
          <p>studenthub@example.com</p>
        </div>

        <div>
          <Phone />
          <h3>Phone</h3>
          <p>+92 300 0000000</p>
        </div>

        <div>
          <MapPin />
          <h3>Location</h3>
          <p>Pakistan</p>
        </div>

      </div>
    </div>
  );
}

export default Contact;
