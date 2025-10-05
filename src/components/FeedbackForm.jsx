import React from 'react'; 
import '../App.css'; 
import { AppContext } from '../context/AppContext.jsx'; // CONTEXT usage

//CLASS COMPONENT
class FeedbackForm extends React.Component { 

  static contextType = AppContext; // CONTEXT

  constructor(props) { // CONSTRUCTOR
    super(props); // PROPS (passed to constructor)
    this.state = { // STATE MANAGEMENT
      formData: {
        name: '',
        email: '',
        subject: '',
        message: '',
      },
      submitMessage: '',
    };
    // EVENT MANAGEMENT (Binding methods)
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) { // EVENT MANAGEMENT (onChange handler)
    const { name, value } = e.target;
    this.setState((prevState) => ({ // STATE MANAGEMENT (updating state)
      formData: {
        ...prevState.formData,
        [name]: value,
      },
    }));
  }

  handleSubmit(e) { // EVENT MANAGEMENT (onSubmit handler)
    e.preventDefault();
    console.log('Feedback Form Submitted:', this.state.formData); // Debug log
    this.setState({ // STATE MANAGEMENT
      submitMessage: 'Thank you for your feedback! We appreciate it.',
      formData: { 
        name: '',
        email: '',
        subject: '',
        message: '',
      },
    });
    // Conditional STATE change after delay
    setTimeout(() => {
      this.setState({ submitMessage: '' });
    }, 5000);
  }

  render() { // COMPONENT LIFE CYCLE (render method in class component)
    const { formData, submitMessage } = this.state;

    return ( 
      <div className="form-page-container">
        <div className="form-content-wrapper">
          <h2 className="form-title">Send Us Your Feedback!</h2>

          {/* CONDITIONAL RENDERING */}
          {submitMessage && <p className="form-success-message">{submitMessage}</p>}

          {/* CONTROLLED COMPONENT (form inputs controlled by state) */}
          <form onSubmit={this.handleSubmit} className="app-form">
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name (Optional):</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name} // CONTROLLED COMPONENT
                onChange={this.handleChange} // EVENT MANAGEMENT
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email (Optional):</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email} // CONTROLLED COMPONENT
                onChange={this.handleChange} // EVENT MANAGEMENT
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject:</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject} // CONTROLLED COMPONENT
                onChange={this.handleChange} // EVENT MANAGEMENT
                className="form-select"
                required
              >
              
                <option value="">Select a Subject</option>
                <option value="general">General Feedback</option>
                <option value="suggestion">Suggestion for New Content</option>
                <option value="bug">Report a Bug/Issue</option>
                <option value="question">Question</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">Message:</label>
              <textarea
                id="message"
                name="message"
                value={formData.message} // CONTROLLED COMPONENT
                onChange={this.handleChange} // EVENT MANAGEMENT
                className="form-textarea"
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="form-submit-button">
              Submit Feedback
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default FeedbackForm; 
