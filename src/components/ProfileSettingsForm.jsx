import React from 'react'; 
import '../App.css'; 
import { AppContext } from '../context/AppContext.jsx'; 

//CLASS COMPONENT
class ProfileSettingsForm extends React.Component {
  // STATE MANAGEMENT + CONSTRUCTOR
  static contextType = AppContext; // CONTEXT in CLASS COMPONENT

  constructor(props) { // CONSTRUCTOR
    super(props);
    this.state = { // STATE MANAGEMENT
      profileData: {
        username: 'LearnerFun',
        email: 'learner@example.com',
        learningStyle: 'visual',
        receiveNotifications: true,
        favoriteCategory: 'social',
      },
      submitMessage: '',
    };
    // EVENT MANAGEMENT: Binding handlers
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  // EVENT MANAGEMENT: Handles form input change (CONTROLLED COMPONENT)
  handleChange(e) {
    const { name, value, type, checked } = e.target;
    this.setState((prevState) => ({
      profileData: {
        ...prevState.profileData,
        [name]: type === 'checkbox' ? checked : value,
      },
    }));
  }

  // EVENT MANAGEMENT: Handles form submission
  handleSubmit(e) {
    e.preventDefault();
    console.log('Profile Settings Saved:', this.state.profileData);
    this.setState({
      submitMessage: 'Profile settings saved successfully!',
    });
    setTimeout(() => {
      this.setState({ submitMessage: '' });
    }, 5000);
  }

  render() { // COMPONENT LIFE CYCLE: render()
    const { profileData, submitMessage } = this.state;

    return (
      <div className="form-page-container">
        <div className="form-content-wrapper">
          <h2 className="form-title">Your Profile Settings</h2>

          {/* CONDITIONAL RENDERING */}
          {submitMessage && <p className="form-success-message">{submitMessage}</p>}

          {/* CONTROLLED COMPONENT: form elements controlled by state */}
          <form onSubmit={this.handleSubmit} className="app-form">
            <div className="form-group">
              <label htmlFor="username" className="form-label">Username:</label>
              <input
                type="text"
                id="username"
                name="username"
                value={profileData.username}
                onChange={this.handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                value={profileData.email}
                onChange={this.handleChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Learning Style:</label>
              <div className="form-radio-group">
                <label>
                  <input
                    type="radio"
                    name="learningStyle"
                    value="visual"
                    checked={profileData.learningStyle === 'visual'}
                    onChange={this.handleChange}
                  /> Visual
                </label>
                <label>
                  <input
                    type="radio"
                    name="learningStyle"
                    value="auditory"
                    checked={profileData.learningStyle === 'auditory'}
                    onChange={this.handleChange}
                  /> Auditory
                </label>
                <label>
                  <input
                    type="radio"
                    name="learningStyle"
                    value="kinesthetic"
                    checked={profileData.learningStyle === 'kinesthetic'}
                    onChange={this.handleChange}
                  /> Kinesthetic
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-checkbox-group">
                <input
                  type="checkbox"
                  name="receiveNotifications"
                  checked={profileData.receiveNotifications}
                  onChange={this.handleChange}
                /> Receive Email Notifications
              </label>
            </div>

            <div className="form-group">
              <label htmlFor="favoriteCategory" className="form-label">Favorite Category:</label>
              <select
                id="favoriteCategory"
                name="favoriteCategory"
                value={profileData.favoriteCategory}
                onChange={this.handleChange}
                className="form-select"
              >
                {/* LISTS AND KEYS (if this was generated dynamically) */}
                <option value="social">Social Skills</option>
                <option value="road">Road Safety</option>
                <option value="manners">Manners</option>
                <option value="environment">Environment</option>
                <option value="physical">Physical Safety</option>
                <option value="online">Online Safety</option>
              </select>
            </div>

            <button type="submit" className="form-submit-button">
              Save Profile
            </button>
          </form>
        </div>
      </div>
    );
  }
}

export default ProfileSettingsForm;
