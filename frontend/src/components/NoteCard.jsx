import React from 'react'
import { HeartIcon as HeartOutline } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolid } from '@heroicons/react/24/solid';

const moodEmojis = {
  Happy: "😊",
  Calm: "😌",
  Sad: "😔",
  Angry: "😡",
  Loved: "🥰",
  Achieved: "🏆",
  Excited: "🤩"
};

function NoteCard({ note, onClick, onFavToggle }) {
  const formattedDate = note.date?.split("T")[0];
  return (
  <div
    onClick={onClick}
    className="relative cursor-pointer
             h-28
             bg-gradient-to-br from-purple-200 via-purple-300 to-purple-400
             rounded-xl
             shadow-md
             px-4 py-4
             flex flex-col justify-between
             transition-all duration-200
             hover:-translate-y-0.5 hover:shadow-lg"
  >
    {/* Favourite Heart */}
    <button
      onClick={(e) => {
        e.stopPropagation(); // stops opening modal
        onFavToggle(note._id); // toggles favourite
      }}
      className="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-200 transition-colors"
    >
      {note.isFavourite ? (
        <HeartSolid className="w-6 h-6 text-pink-500" />
      ) : (
        <HeartOutline className="w-6 h-6 text-gray-400" />
      )}
    </button>

    {/* Header */}
    <div className="flex justify-between items-center mb-2">
      <h3 className="text-lg font-semibold text-purple-700 truncate">
        {note.title}
      </h3>
    </div>

    {/* Divider */}
    <hr className="border-purple-300 mb-2" />

    {/* Footer */}
    <div className="flex justify-between items-center">
      <span className="text-sm text-purple-500">{formattedDate}</span>

      {/* Mood with emoji */}
      {note.mood && (
        <span className="text-sm flex items-center gap-1">
          <span>{moodEmojis[note.mood]}</span>
          <span>{note.mood}</span>
        </span>
      )}
    </div>
  </div>
);


  
}

export default NoteCard;
