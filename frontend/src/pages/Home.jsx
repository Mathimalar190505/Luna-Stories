import Navbar from "../components/Navbar";
import NoteModal from "../components/NoteModal";
import { useState, useEffect } from "react";
import { useAuth } from "../context/ContextProvider.jsx";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import NoteCard from "../components/NoteCard";
import NoteDetailModal from "../components/NoteDetailModal";
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';

function Home() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [currentNote, setCurrentNote] = useState(null);
  const [showFavourites, setShowFavourites] = useState(false);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [searchTitle, setSearchTitle] = useState("");




  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const closeModal = () => setModalOpen(false);

  const onEdit = (note) => {
    setCurrentNote(note);
    setSelectedNote(null);
    setModalOpen(true);
  };

  // Fetch notes
  useEffect(() => {
    if (!loading && user) {
      const fetchNotes = async () => {
        try {
          const { data } = await axios.get("http://localhost:5000/api/notes", {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          });
          setNotes(data.notes.sort((a, b) => new Date(b.date) - new Date(a.date)));
        } catch (err) {
          console.log(err);
        }
      };
      fetchNotes();
    }
  }, [loading, user]);

  // Filter notes based on favourites and date
  useEffect(() => {
    setFilteredNotes(
      notes.filter((note) => {
        const matchesDate = selectedDate === "" || note.date.split("T")[0] === selectedDate;
        const matchesFavourite = !showFavourites || note.isFavourite;
       const matchesTitle =
        searchTitle === "" || note.title.toLowerCase().includes(searchTitle.toLowerCase());
        return matchesDate && matchesFavourite && matchesTitle;
      })
    );
  }, [notes, selectedDate, showFavourites,searchTitle]);

  const toggleFav = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/notes/favourite/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      if (response.data.success) {
        setNotes((prev) =>
          prev.map((n) => (n._id === id ? response.data.updatedNote : n))
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  const addNote = async (title, note, date, mood) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/notes/add",
        { title, note, date, mood },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      if (response.data.success) {
        setNotes((prev) => [response.data.newNote, ...prev]);
        closeModal();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const updateNote = async (id, title, note, date, mood) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/notes/${id}`,
        { title, note, date, mood },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      if (response.data.success) {
        setNotes((prev) =>
          prev.map((n) => (n._id === id ? response.data.updatedNote : n))
        );
      }
      setCurrentNote(null);
      closeModal();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteNote = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:5000/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (response.data.success) {
        setNotes((prev) => prev.filter((note) => note._id !== id));
        setSelectedNote(null);
      } else {
        console.log("Delete failed:", response.data.message);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200">
      <Navbar setSelectedDate={setSelectedDate} setQuery={setSearchTitle} />
    {/* Notes Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4">
  {filteredNotes.length > 0 ? (
    filteredNotes.map((note) => (
      <NoteCard
        key={note._id}
        note={note}
        onClick={() => setSelectedNote(note)}
        onFavToggle={() => toggleFav(note._id)}
      />
    ))
  ) : (
    <p className="text-gray-500 col-span-full text-center">No notes found</p>
  )}
</div>
    
      {/* Bottom-right fixed buttons */}
<div className="fixed bottom-4 right-4 flex items-center space-x-3">
  {/* Favourites Heart */}
  <button
    onClick={() => setShowFavourites((prev) => !prev)}
    className="p-3 rounded-full bg-pink-400 shadow-lg hover:bg-purple-400 transition-colors"
  >
    {showFavourites ? (
      <HeartSolid className="w-6 h-6 text-red-500 " />
    ) : (
      <HeartOutline className="w-6 h-6 text-gray-500" />
    )}
  </button>

  {/* Add Note Button */}
  <button
    onClick={() => {
      setCurrentNote(null);
      setModalOpen(true);
    }}
     className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-500 text-white shadow-lg text-2xl hover:bg-purple-600 transition-colors"
  >
    +
  </button>
</div>

      


      {/* Modals */}
      {isModalOpen && (
        <NoteModal
          closeModal={closeModal}
          addNote={addNote}
          currentNote={currentNote}
          updateNote={updateNote}
        />
      )}
      {selectedNote && (
        <NoteDetailModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onEdit={onEdit}
          onDelete={deleteNote}
        />
      )}
    </div>
  );
}

export default Home;
