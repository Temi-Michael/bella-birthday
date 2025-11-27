import React, { useState, useEffect, useCallback } from "react";
import loveNotesData from "./data/loveNotes";
import NoteJar from "./components/NoteJar";
import NoteDisplay from "./components/NoteDisplay";
import FinalMessage from "./components/FinalMessage";
import "./App.css";

const App = () => {
  const [notesOpened, setNotesOpened] = useState(0);
  const [targetOpens, setTargetOpens] = useState(0);
  const [currentNote, setCurrentNote] = useState(null);
  const [unopenedNoteIds, setUnopenedNoteIds] = useState([]);
  const [showFinalMessage, setShowFinalMessage] = useState(false);

  const generateTarget = useCallback(() => {
    return Math.floor(Math.random() * (20 - 15 + 1)) + 15;
  }, []);

  useEffect(() => {
    setTargetOpens(generateTarget());
    setUnopenedNoteIds(loveNotesData.map((note) => note.id));
  }, [generateTarget]);

  const openNote = useCallback(() => {
    if (unopenedNoteIds.length === 0) {
      // All notes opened, reset for next round if needed or handle gracefully
      setUnopenedNoteIds(loveNotesData.map((note) => note.id));
      setCurrentNote({
        id: -1,
        text: "You've read all the notes! Resetting...",
        style: "standard",
      });
      setNotesOpened(0);
      setTargetOpens(generateTarget());
      return;
    }

    if (notesOpened + 1 === targetOpens) {
      setShowFinalMessage(true);
      setCurrentNote(null); // Clear current note when final message is shown
      setNotesOpened(0); // Reset for next round
      setTargetOpens(generateTarget()); // Generate new target for next round
      setUnopenedNoteIds(loveNotesData.map((note) => note.id)); // Reset notes
      return;
    }

    const randomIndex = Math.floor(Math.random() * unopenedNoteIds.length);
    const noteIdToOpen = unopenedNoteIds[randomIndex];
    const noteToDisplay = loveNotesData.find(
      (note) => note.id === noteIdToOpen
    );

    setCurrentNote(noteToDisplay);
    setNotesOpened((prev) => prev + 1);
    setUnopenedNoteIds((prev) => prev.filter((id) => id !== noteIdToOpen));
  }, [notesOpened, targetOpens, unopenedNoteIds, generateTarget]);

  const handleContinueJar = useCallback(() => {
    setShowFinalMessage(false);
    setCurrentNote(null);
    // State for notesOpened, targetOpens, and unopenedNoteIds are already reset in openNote when final message is triggered
  }, []);

  return (
    <div className="App">
      {showFinalMessage ? (
        <FinalMessage onContinue={handleContinueJar} />
      ) : (
        <>
          <NoteJar openNote={openNote} />
          {currentNote && <NoteDisplay note={currentNote} />}
        </>
      )}
    </div>
  );
};

export default App;
