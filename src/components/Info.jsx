import React from 'react';
import '../App.css'; 

export default function Info() {
  const resources = [
    { title: 'Autism Speaks', url: 'https://www.autismspeaks.org/', description: 'Resources for supporting children with autism.' },
    { title: 'Safe Kids Worldwide', url: 'https://www.safekids.org/', description: 'Tips to keep kids safe at home, school, and outside.' },
    { title: 'Social-Emotional Learning Resources', url: 'https://www.pbis.org/resource/social-emotional-learning', description: 'Guides to improve social and emotional skills in children.' },
  ];

  const youtubeLinks = [
    { title: 'Social Skills for Kids', url: 'https://www.youtube.com/watch?v=vRd6LVFUvwc' },
    { title: 'Basic Safety Rules for Children', url: 'https://www.youtube.com/watch?v=CMStIit__m0&t=84s' },
    { title: 'Eco-Friendly Habits for Kids', url: 'https://www.youtube.com/watch?v=4KGoRePsq1w' },
    { title: 'Internet Safety for Kids', url: 'https://www.youtube.com/watch?v=mFY0m3tATJk' },
    { title: 'Knowing about Autism', url: 'https://www.youtube.com/watch?v=DZXjJVrm1Jw' },
  ];

  return (
    <div className="info-page-container">
      <h2>About Social Seeds</h2>
      <p>
        This platform is designed for young children, especially those with autism, to help them learn social etiquette, safety rules, and eco-friendly habits. Interactive visuals and engaging content make learning fun and safe.
      </p>
      <p>
        Children can build confidence navigating social situations, understanding rules, and adopting positive habits through engaging lessons, tips, and activities.
      </p>

      <h3>Helpful Resources</h3>
      <div className="cards-container">
        {resources.map(function(res, idx) {
          return (
            <a key={idx} href={res.url} target="_blank" rel="noopener noreferrer" className="resource-card">
              <h4>{res.title}</h4>
              <p>{res.description}</p>
            </a>
          );
        })}
      </div>

      <h3>YouTube Learning Links</h3>
      <div className="cards-container">
        {youtubeLinks.map(function(video, idx) {
          return (
            <a key={idx} href={video.url} target="_blank" rel="noopener noreferrer" className="video-card">
              {video.title}
            </a>
          );
        })}
      </div>
    </div>
  );
}
