import React, { useEffect, useState } from "react";

const NoteDisplay = ({ note }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // When a new note comes in, set isVisible to false first to trigger fade out (if any)
    // then after a short delay, set it to true to trigger fade in.
    setIsVisible(false);
    if (note) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 50); // Small delay to allow CSS transition to reset
      return () => clearTimeout(timer);
    }
  }, [note]);

  if (!note) return null;

  return (
    <div
      key={note.id}
      className={`note-display ${note.style}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.3s ease-in-out",
      }}
    >
      <p>{note.text}</p>
    </div>
  );
};

export default NoteDisplay;
