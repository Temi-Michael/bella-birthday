
import React from 'react';

const NoteJar = ({ openNote }) => {
  return (
    <div className="note-jar-container">
      <h1>Love Note Jar</h1>
      <p>Some heartfelt notes to brighten your birthday!</p>
      <button onClick={openNote} className="open-note-btn">
        Open a Note
      </button>
    </div>
  );
};

export default NoteJar;
