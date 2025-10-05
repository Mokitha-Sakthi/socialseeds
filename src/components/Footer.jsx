import React from 'react'; 

import '../App.css'; // Styling (not in list, but used for UI)

/**
 * COMPONENT - Functional component

 */
export default function Footer() { // COMPONENT
  return ( // JSX
    <footer className="app-footer">
      {/* JSX: Embedding JavaScript expression inside HTML-like syntax */}
      <p>&copy; {new Date().getFullYear()} Social Seeds! All rights reserved.</p>
      <p>Made with ❤️ for learning.</p>
    </footer>
  );
}
