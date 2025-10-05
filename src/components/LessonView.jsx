import React, { useContext } from 'react'; 
import { AppContext } from '../context/AppContext.jsx'; 
import { lessonsData } from '../data/lessons.jsx'; // LISTS AND KEYS (data source)
import '../App.css'; 

export default function LessonView() { // COMPONENT (functional)
  
  const {
    selectedLessonId,
    selectedCategory,
    setCurrentView,
    setSelectedLessonId,
    setSelectedCategory
  } = useContext(AppContext);

  // LOCAL VARIABLES (derived from context/state)
  let lesson = null;
  let currentLessonIndex = -1;
  const lessonsInCurrentCategory = lessonsData[selectedCategory] || [];

  // CONDITIONAL LOGIC to find the current lesson
  if (selectedCategory && lessonsInCurrentCategory.length > 0) {
    currentLessonIndex = lessonsInCurrentCategory.findIndex((l) => l.id === selectedLessonId);
    if (currentLessonIndex !== -1) {
      lesson = lessonsInCurrentCategory[currentLessonIndex];
    }
  } else {
    
    for (const categoryKey in lessonsData) {
      const found = lessonsData[categoryKey].find((l) => l.id === selectedLessonId);
      if (found) {
        lesson = found;
        setSelectedCategory(categoryKey); // STATE MANAGEMENT (via context)
        currentLessonIndex = lessonsData[categoryKey].findIndex((l) => l.id === selectedLessonId);
        break;
      }
    }
  }

  // CONDITIONAL RENDERING 
  if (!lesson) {
    return (
      <div className="lesson-view-error-container">
        <div className="lesson-view-error-card">
          <p className="lesson-view-error-message">Lesson not found.</p>
        </div>
      </div>
    );
  }

  const isLastLessonInCategory =
    currentLessonIndex !== -1 &&
    currentLessonIndex === lessonsInCurrentCategory.length - 1;

  const nextLessonId = isLastLessonInCategory
    ? null
    : lessonsInCurrentCategory[currentLessonIndex + 1]?.id;

  // EVENT MANAGEMENT - button click for next action
  const handleNextAction = () => {
    if (isLastLessonInCategory) {
      setCurrentView('home'); // STATE MANAGEMENT - go to home page at end of lesson
      setSelectedLessonId(null);
      setSelectedCategory(null);
    } else if (nextLessonId) {
      setSelectedLessonId(nextLessonId); // STATE MANAGEMENT
    }
  };

  // CONDITIONAL VARIABLES - button label, class, and disabled state
  const nextActionButtonText = isLastLessonInCategory
    ? 'End of Lessons'
    : 'Next Lesson';
  const nextActionButtonClass = isLastLessonInCategory
    ? 'lesson-view-quiz-button'
    : 'lesson-view-next-button';
  const nextActionButtonDisabled = !isLastLessonInCategory && !nextLessonId;

  return ( 
    <div className="lesson-view-content">
      <h2 className="lesson-view-title">
        {lesson.emoji} {lesson.title} 
      </h2>

      {/* CONDITIONAL RENDERING for lesson image */}
      {lesson.image && (
        <div className="lesson-view-image-container">
          <span
            className="lesson-view-image"
            role="img"
            aria-label="lesson image"
          >
            {lesson.image}
          </span>
        </div>
      )}

      <div className="lesson-view-text-content">
        <p>{lesson.content}</p>

        {/* CONDITIONAL RENDERING */}
        {lesson.tips && lesson.tips.length > 0 && (
          <div className="lesson-tips-section">
            <h4 className="lesson-tips-title">Tips:</h4>

            {/* LISTS AND KEYS - mapping over tips */}
            <ul className="lesson-tips-list">
              {lesson.tips.map((tip, index) => (
                <li key={index} className="lesson-tip-item">{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* EVENT MANAGEMENT - navigation button */}
      <div className="lesson-view-buttons-wrapper">
        <button
          onClick={handleNextAction} // EVENT MANAGEMENT
          className={nextActionButtonClass}
          disabled={nextActionButtonDisabled}
        >
          {nextActionButtonText}
        </button>
      </div>
    </div>
  );
}
