import React, { useState } from 'react';
import './App.css';
import { AppContext } from './context/AppContext.jsx';

// COMPONENTS
import HomePage from './components/HomePage.jsx';
import Learning from './components/Learning.jsx';
import LessonView from './components/LessonView.jsx';
import SideBar from './components/SideBar.jsx';
import Footer from './components/Footer.jsx';
import FeedbackForm from './components/FeedbackForm.jsx';
import ProfileSettingsForm from './components/ProfileSettingsForm.jsx';
import EcoHabits from './components/EcoHabits.jsx';
import Info from './components/Info.jsx';

// View mapping
const views = { home: HomePage, learning: Learning, lessonView: LessonView,
  feedbackForm: FeedbackForm, profileSettings: ProfileSettingsForm, ecoHabits: EcoHabits, info: Info };

const App = () => {
  // STATE MANAGEMENT
  const [currentView, setCurrentView] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [selectedQuizId, setSelectedQuizId] = useState(null);

  const Current = views[currentView] || HomePage; // Determine component to render

  return (
    <AppContext.Provider value={{ currentView, setCurrentView, selectedCategory, setSelectedCategory,
      selectedLessonId, setSelectedLessonId, selectedQuizId, setSelectedQuizId }}>
      <div className="app-layout-container">
        <SideBar />
        <div className="main-content-area-wrapper">
          <div className="main-content-scrollable">
            <Current /> {/* Render selected component */}
          </div>
          <Footer />
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default App;
