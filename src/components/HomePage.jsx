import React, { useContext } from 'react'; 
import { AppContext } from '../context/AppContext.jsx'; 
import { lessonsData } from '../data/lessons.jsx'; // LISTS AND KEYS (data source)
import '../App.css'; 

// COMPONENT - Functional component
function HomePage() {
  // CONTEXT usage with useContext hook
  const { setCurrentView, setSelectedCategory, setSelectedLessonId } = useContext(AppContext);

  const capitalize = (text) =>
    typeof text === 'string' ? text.charAt(0).toUpperCase() + text.slice(1) : '';

  // EVENT MANAGEMENT (called on category click)
  const handleCategorySelect = (categoryKey) => {
    setSelectedCategory(categoryKey); // STATE MANAGEMENT (through context)

    const firstLesson = lessonsData[categoryKey]?.[0]; // CONDITIONAL LOGIC - get first lesson
    if (firstLesson) {
      setSelectedLessonId(firstLesson.id); // STATE MANAGEMENT (select first lesson)
      setCurrentView('lessonView'); // STATE MANAGEMENT (navigate directly to lesson)
    } else {
      setCurrentView('learning'); 
    }
  };

  const categoryEmojis = {
    social: '🤝',
    road: '🛣️',
    manners: '🍽️',
    environment: '🏫',
    physical: '💪',
    online: '💻',
  };

  const categoryDescriptions = {
    social: 'How to talk with friends',
    road: 'Safety on roads and vehicles',
    manners: 'Being polite and respectful',
    environment: 'Rules for public places',
    physical: 'Keeping your body safe',
    online: 'Being safe on the internet',
  };

  return ( 
    <div className="home-page-content">
      <div className="main-title-section">
        <h1 className="main-app-title">SOCIAL SEEDS!</h1>
        <p className="main-app-subtitle">Learn with pictures and take quizzes!</p>
      </div>

      <div className="category-cards-grid">
        {/* LISTS AND KEYS - mapping over lessonsData keys */}
        {Object.keys(lessonsData).map((categoryKey) => (
          <div
            key={categoryKey} // KEYS (unique identifier for list rendering)
            className="category-card"
            onClick={() => handleCategorySelect(categoryKey)} // EVENT MANAGEMENT
          >
            <span role="img" aria-label={`${categoryKey} icon`} className="category-card-emoji">
              {categoryEmojis[categoryKey]} 
            </span>
            <h3 className="category-card-title">{capitalize(categoryKey)}</h3>
            <p className="category-card-description">{categoryDescriptions[categoryKey]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HomePage;
