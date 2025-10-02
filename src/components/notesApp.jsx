"use client";

import { useState, useEffect } from "react";
import NoteItem from "./notesItem";


export default function NotesApp() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");

  // Load notes
  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(savedNotes);
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (input.trim() === "") return;
    setNotes([...notes, input]);
    setInput("");
  };

  const deleteNote = (index) => {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-purple-700 mb-4">My Notes</h1>

      <div className="flex space-x-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 p-2 border rounded-lg"
          placeholder="Write a note..."
        />
        <button
          onClick={addNote}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {notes.map((note, index) => (
          <NoteItem
            key={index}
            note={note}
            onDelete={() => deleteNote(index)}
          />
        ))}
      </ul>
    </div>
  );
}
