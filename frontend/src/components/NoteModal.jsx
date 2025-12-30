import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function NoteModal({ closeModal, addNote, currentNote, updateNote }) {
    const [title, setTitle] = useState("");
    const [note, setNote] = useState("");
    const today = new Date().toISOString().split("T")[0];
    const [date, setDate] = useState(today);
    const navigate = useNavigate();
    const moods = [
        { label: "Happy", emoji: "😊", color: "bg-yellow-200" },
        { label: "Calm", emoji: "😌", color: "bg-green-200" },
        { label: "Sad", emoji: "😔", color: "bg-blue-200" },
        { label: "Angry", emoji: "😡", color: "bg-red-200" },
        { label: "Loved", emoji: "🥰", color: "bg-pink-200" },
        { label: "Achieved", emoji: "🏆", color: "bg-amber-200" },
        { label: "Excited", emoji: "🤩", color: "bg-purple-200" }
 
    ];
    const [mood, setMood] = useState("");

    useEffect(() => {
        if (currentNote) {
            setTitle(currentNote.title);
            setNote(currentNote.note);
            setDate(currentNote.date ? currentNote.date.split("T")[0] : today);
            setMood(currentNote.mood || "");

        }
        else {
            setTitle("");
            setNote("");
            setDate(today);
            setMood("");
        }
    }, [currentNote]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("handleSubmit called")
        if (currentNote) {
            await updateNote(currentNote._id, title, note, date,mood);
        }
        else {
            await addNote(title, note, date,mood);
        }

        setTitle("");
        setNote("");
        setDate(today);
        setMood("");

    };


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
            {/* Modal Card */}
            <div className="w-full max-w-md rounded-2xl bg-white/90 shadow-2xl border border-purple-100 p-6 animate-fadeIn">

                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold text-purple-600">
                        Add Note
                    </h2>
                    <button
                        onClick={closeModal}
                        className="text-purple-400 hover:text-purple-600 text-xl"
                    >
                        ✕
                    </button>
                </div>
                  

                  
                    {/* Date */}
                    <div>
                        <label className="block text-sm font-medium text-purple-500 mb-1">
                            Date
                        </label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full rounded-xl border border-purple-200 px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300"
                        />
                    </div>
                {/* Mood Selector */}
                <div>
                    <label className="block text-sm font-medium text-purple-500 mb-2">
                        Mood
                    </label>

                    <div className="flex gap-3 flex-wrap">
                        {moods.map((m) => (
                            <button
                                key={m.label}
                                type="button"
                                onClick={() => setMood(m.label)}
                                className={`
          flex items-center gap-1 px-3 py-2 rounded-xl text-sm
          transition
          ${mood === m.label
                                        ? `${m.color} ring-2 ring-purple-400`
                                        : "bg-purple-50 hover:bg-purple-100"}
        `}
                            >
                                <span className="text-lg">{m.emoji}</span>
                                <span>{m.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

              

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">


                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-purple-500 mb-1">
                            Title
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter note title"
                            className="w-full rounded-xl border border-purple-200 px-4 py-2 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-300"
                        />
                    </div>

                    {/* Note */}
                    <div>
                        <label className="block text-sm font-medium text-purple-500 mb-1">
                            Note
                        </label>
                        <textarea
                            rows="4"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Write your note here..."
                            className="w-full rounded-xl border border-purple-200 px-4 py-2 text-gray-700 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-purple-300"
                        ></textarea>
                    </div>

                    

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full rounded-xl bg-gradient-to-r from-purple-400 to-purple-500 py-2.5 text-white font-semibold shadow-md hover:from-purple-500 hover:to-purple-600 transition"

                    >
                        Save Note
                    </button>
                </form>
            </div>
        </div>
    );
}


export default NoteModal
