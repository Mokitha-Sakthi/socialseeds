import React from 'react';
import { lessonsData } from '../data/lessons.jsx';
import { AppContext } from '../context/AppContext.jsx';

//FUNCTIONAL COMPONENTS
export default function EcoHabits() {
  const { setSelectedCategory } = React.useContext(AppContext);
  const ecoLessons = lessonsData.eco || [];

  const extraPoints = [
    '🍃 Plant flowers to attract bees and butterflies',
    '🛍️ Use reusable bags instead of plastic',
    '🌞 Dry clothes in the sun to save energy',
    '🚴 Ride a bike instead of using a car',
    '💧 Turn off taps while brushing your teeth',
  ];

  const funFacts = [
    '🔄 Recycling one aluminum can saves enough energy to run a TV for 3 hours!',
    '💡 Switching to LED bulbs can reduce energy use by up to 75%, and they last 25 times longer than traditional bulbs!',
    '💧 Turning off the tap while brushing can save up to 8 gallons of water a day!',
    '♻️ Using a reusable bag just once a week for a year can save about 22 plastic bags from polluting landfills.',
  ];

  return (
    <div
      className="ecohabits-page-container"
      style={{ textAlign: 'center', backgroundColor: '#e8f5e9', padding: '2rem', minHeight: '100vh' }}
    >
      <div className="ecohabits-content-wrapper">
        <h2 className="ecohabits-title" style={{ color: '#2e7d32', fontSize: '2rem', marginBottom: '1rem' }}>
          🌱 Eco Habits: Care for Our Planet! 🌎
        </h2>
        <p className="ecohabits-text" style={{ fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto 1rem' }}>
          All of us should learn to care for our planet. Eco habits help us keep our environment clean and safe.
          Here are some important eco-friendly habits we can practice every day:
        </p>

        {/* Lesson Points */}
        <ul
          className="ecohabits-points-list"
          style={{ display: 'inline-block', textAlign: 'left', margin: '1rem auto', padding: '0 1rem', maxWidth: '600px' }}
        >
          <li>♻️ Recycle and reuse things</li>
          <li>💧 Save water and protect rivers</li>
          <li>💡 Save energy and switch off unused devices</li>
          <li>🚲 Travel safely and eco-friendly</li>
          <li>🌳 Plant trees and care for nature</li>
          {extraPoints.map(function(point, idx) {
            return <li key={idx}>{point}</li>;
          })}
        </ul>

        {/* Eco Lessons Cards */}
        <div
          className="ecohabits-grid"
          style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.5rem', marginTop: '2rem' }}
        >
          {ecoLessons.length > 0 ? (
            ecoLessons.map(function(lesson) {
              return (
                <div
                  key={lesson.id}
                  className="ecohabit-card"
                  style={{
                    backgroundColor: '#c8e6c9',
                    border: '2px solid #a5d6a7',
                    borderRadius: '15px',
                    padding: '1rem',
                    width: '250px',
                    textAlign: 'center',
                    boxShadow: '2px 2px 6px rgba(0,0,0,0.1)',
                  }}
                >
                  <div className="ecohabit-card-header" style={{ marginBottom: '0.5rem' }}>
                    <span className="ecohabit-card-emoji" style={{ fontSize: '1.5rem' }}>
                      {lesson.emoji}
                    </span>
                    <h3 className="ecohabit-card-title" style={{ margin: '0.5rem 0' }}>
                      {lesson.title}
                    </h3>
                  </div>
                  <p className="ecohabit-card-text">{lesson.content}</p>
                  {lesson.tips && lesson.tips.length > 0 && (
                    <div className="ecohabit-tips-wrapper" style={{ marginTop: '0.5rem' }}>
                      {lesson.tips.map(function(tip, index) {
                        return (
                          <div
                            key={index}
                            className="ecohabit-tip-box"
                            style={{
                              backgroundColor: '#aed581',
                              borderRadius: '10px',
                              margin: '0.3rem 0',
                              padding: '0.5rem',
                              fontSize: '0.9rem',
                            }}
                          >
                            🌿 {tip}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="no-lessons-message">Eco Habits build a cleaner and greener future for us. 🌱</p>
          )}
        </div>

        {/* Fun Facts Section */}
        <div className="ecohabits-fun-facts" style={{ marginTop: '3rem' }}>
          <h3 className="ecohabits-subtitle" style={{ color: '#2e7d32', marginBottom: '1rem' }}>
            💡 Fun Eco Facts!
          </h3>
          <div
            className="fun-facts-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1rem',
              justifyItems: 'center',
              textAlign: 'center',
            }}
          >
            {funFacts.map(function(fact, idx) {
              return (
                <div
                  key={idx}
                  className="fun-fact-box"
                  style={{
                    backgroundColor: '#dcedc8',
                    padding: '1rem',
                    borderRadius: '15px',
                    width: '220px',
                    fontSize: '0.85rem',
                    fontWeight: '500',
                    boxShadow: '1px 1px 5px rgba(0,0,0,0.1)',
                  }}
                >
                  {fact}
                </div>
              );
            })}
          </div>
        </div>

        {/* Environment Images Section */}
        <div
          className="ecohabits-footer-images"
          style={{
            marginTop: '3rem',
            display: 'flex',
            justifyContent: 'flex-start',
            gap: '1rem',
            flexWrap: 'wrap',
            overflowX: 'auto',
            flexWrap: 'nowrap',
            padding: '0',
          }}
        >
          <img
            src="https://theroundup.org/wp-content/uploads/2021/06/eco-friendly-eating-habits-infographic.jpg"
            alt="Tree"
            width="260"
            style={{ borderRadius: '12px' }}
          />
          <img
            src="https://www.shutterstock.com/image-vector/eco-friendly-habits-children-kids-260nw-2418759385.jpg"
            alt="Cloth Bag"
            width="260"
            style={{ borderRadius: '12px' }}
          />
          <img
            src="https://img.freepik.com/premium-vector/sustainable-practices-caring-nature-through-ecofriendly-habits_1263357-14741.jpg"
            alt="Recycle"
            width="260"
            style={{ borderRadius: '12px' }}
          />
          <img
            src="https://saathipads.com/cdn/shop/articles/3_Save_earth_Sustainable_Living_eco_friendly_lifestyle_habits_grow_green_save_the_planet.png?v=1642239276"
            alt="Tree"
            width="260"
            style={{ borderRadius: '12px' }}
          />
        </div>
      </div>
    </div>
  );
}
