import React, { useContext } from 'react'; 
import { AppContext } from '../context/AppContext.jsx'; 
import { lessonsData } from '../data/lessons.jsx'; // LISTS AND KEYS (data source)
import '../App.css'; 

export default function Learning() { // COMPONENT (functional)
  // CONTEXT usage to access and update global state
  const { setCurrentView, setSelectedLessonId, setSelectedCategory, selectedCategory } = useContext(AppContext);

  const capitalize = (s) => (typeof s === 'string' ? s.charAt(0).toUpperCase() + s.slice(1) : '');

  // Get lessons for the selected category (STATE MANAGEMENT via context value)
  const lessonsForCategory = lessonsData[selectedCategory] || [];

  // EVENT MANAGEMENT - runs when a lesson is clicked
  const handleLessonClick = (lessonId) => {
    setSelectedLessonId(lessonId); // STATE MANAGEMENT (through context)
    setCurrentView('lessonView');  // STATE MANAGEMENT (through context)
  };

  // EVENT MANAGEMENT - runs when a category is clicked to directly go to first lesson
  const handleCategoryClick = (categoryKey) => {
    const firstLesson = lessonsData[categoryKey]?.[0]; // LISTS AND KEYS (first lesson in category)
    if (firstLesson) {
      setSelectedCategory(categoryKey); // STATE MANAGEMENT (via context)
      setSelectedLessonId(firstLesson.id); // STATE MANAGEMENT (via context)
      setCurrentView('lessonView'); // STATE MANAGEMENT (via context)
    }
  };

  return ( 
    <div className="learning-page-content">
      <h2 className="learning-title">
        {/* CONDITIONAL RENDERING */}
        {selectedCategory ? `${capitalize(selectedCategory)} Lessons` : 'All Lessons'}
      </h2>

      <div className="lesson-grid">
        {/* CONDITIONAL RENDERING */}
        {lessonsForCategory.length > 0 ? (
          // LISTS AND KEYS (map with unique key prop)
          lessonsForCategory.map(({ id, emoji, title, content }) => (
            <div
              key={id} // KEYS
              className="lesson-card"
              onClick={() => handleLessonClick(id)} // EVENT MANAGEMENT
            >
              <h3 className="lesson-card-title">
                {emoji} {title} 
              </h3>
              <p className="lesson-card-description">{content}</p>
              <button className="lesson-card-button">
                Read Lesson
                {/* NESTED JSX element inside button */}
                <svg
                  className="lesson-card-icon"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          ))
        ) : (
          // CONDITIONAL RENDERING (fallback message)
          <p className="no-lessons-message">No lessons found for this category.</p>
        )}
      </div>

      {/* EVENT MANAGEMENT - Back button */}
      <div className="learning-back-button-wrapper">
        <button
          onClick={() => setCurrentView('home')} // STATE MANAGEMENT (via context)
          className="learning-back-button"
        >
          Back to Categories
        </button>
      </div>
    </div>
  );
}
