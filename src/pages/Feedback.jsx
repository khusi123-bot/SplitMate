
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Send } from 'lucide-react';
import './Feedback.css';

function Feedback() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('loggedInUser'));

  const [type, setType] = useState('Feedback');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState('5');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim()) {
      alert('Please enter your message.');
      return;
    }

    const feedbackList = JSON.parse(
      localStorage.getItem('feedback')
    ) || [];

    const newFeedback = {
      id: Date.now(),
      name: user.name,
      email: user.email,
      type,
      rating: Number(rating),
      message: message.trim(),
      date: new Date().toLocaleDateString(),
      status: 'Pending'
    };

    feedbackList.push(newFeedback);

    localStorage.setItem(
      'feedback',
      JSON.stringify(feedbackList)
    );

    alert('Your message has been submitted!');

    setMessage('');
    setRating('5');
    setType('Feedback');
  };

  return (
    <div className="feedback-page">
      <div className="feedback-card">

        <button
          className="feedback-back"
          onClick={() => navigate('/dashboard')}
        >
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="feedback-heading">
          <MessageSquare size={30} />
          <h1>Feedback & Reports</h1>
          <p>Help us improve your SplitMate experience.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Submission Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="Feedback">Feedback</option>
            <option value="Bug Report">Bug Report</option>
            <option value="Suggestion">Suggestion</option>
          </select>

          <label>Rate Your Experience</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="5">5 - Excellent</option>
            <option value="4">4 - Very Good</option>
            <option value="3">3 - Good</option>
            <option value="2">2 - Poor</option>
            <option value="1">1 - Very Poor</option>
          </select>

          <label>Your Message</label>
          <textarea
            rows="5"
            placeholder="Write your feedback or report a problem..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="submit" className="feedback-submit">
            <Send size={17} /> Submit
          </button>

        </form>
      </div>
    </div>
  );
}

export default Feedback;
