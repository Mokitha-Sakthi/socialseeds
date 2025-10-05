import React, { useContext } from 'react'; 
import { AppContext } from '../context/AppContext.jsx'; // CONTEXT API (STATE MANAGEMENT via Context)
import '../App.css';

const SideBar = () => { // COMPONENT (Functional Component)
  const { currentView, setCurrentView } = useContext(AppContext); 
  // STATE MANAGEMENT (via Context)
  // EVENT MANAGEMENT will be seen in the onClick handlers below

  return (
    <div className="sidebar-container">
      <div className="sidebar-logo">
        <span role="img" aria-label="Learning Fun icon">🌟</span> Social Seeds
      </div>

      {/* NAVIGATION */}
      <nav className="sidebar-nav">
        {/* CONTROLLED COMPONENT (Button triggering state change) */}
        <button
          className={`sidebar-nav-button ${currentView === 'home' ? 'active' : ''}`} // CONDITIONAL RENDERING via className
          onClick={() => setCurrentView('home')} // EVENT MANAGEMENT + STATE UPDATE
        >
          <span role="img" aria-label="Home icon">🏠</span> Home
        </button>

        <button
          className={`sidebar-nav-button ${currentView === 'feedbackForm' ? 'active' : ''}`} // CONDITIONAL RENDERING
          onClick={() => setCurrentView('feedbackForm')} // EVENT MANAGEMENT + STATE UPDATE
        >
          <span role="img" aria-label="Feedback icon">📝</span> Feedback
        </button>

        <button
          className={`sidebar-nav-button ${currentView === 'profileSettings' ? 'active' : ''}`} // CONDITIONAL RENDERING
          onClick={() => setCurrentView('profileSettings')} // EVENT MANAGEMENT + STATE UPDATE
        >
          <span role="img" aria-label="Settings icon">⚙️</span> Profile
        </button>

        <button
          className={`sidebar-nav-button ${currentView === 'ecoHabits' ? 'active' : ''}`} // CONDITIONAL RENDERING
          onClick={() => setCurrentView('ecoHabits')} // EVENT MANAGEMENT + STATE UPDATE
        >
          🌿 EcoHabits
        </button>

        <button
          className={`sidebar-nav-button ${currentView === 'info' ? 'active' : ''}`} // CONDITIONAL RENDERING
          onClick={() => setCurrentView('info')} // EVENT MANAGEMENT + STATE UPDATE
        >
          ℹ️ Info
        </button>
      </nav>
    </div>
  );
};

export default SideBar; // EXPORT (Functional Component)
