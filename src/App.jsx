import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setIsSent(true);
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <div className="page-container">
      <h1>Contact Page</h1>
      <p>Please use the form below to send a message.</p>

      <div className="form-card">
        <h2 className="form-title">Send a message</h2>

        {isSent && (
          <p className="success-message">
            Message sent successfully.
          </p>
        )}

        <div className="form-field">
          <label>Name</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setIsSent(false);
            }}
          />
        </div>

        <div className="form-field">
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setIsSent(false);
            }}
          />
        </div>

        <div className="form-field">
          <label>Message</label><br />
          <textarea
            rows="4"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setIsSent(false);
            }}
          ></textarea>
        </div>

        <button onClick={handleSubmit}>Send</button>
      </div>
    </div>
  );
}

export default App;