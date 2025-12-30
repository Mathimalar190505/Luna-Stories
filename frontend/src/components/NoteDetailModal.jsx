import React from 'react';

function NoteDetailModal({ note, onClose, onEdit, onDelete }) {
    return (
        <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center px-4">
            {/* Modal Container */}
            <div
                className="relative w-full max-w-2xl bg-pink-50/95 rounded-3xl shadow-2xl border border-pink-200 flex flex-col animate-fadeIn overflow-hidden"
                style={{ maxHeight: '90vh' }}
            >
                {/* Header */}
                <div className="flex justify-between items-start p-6 border-b border-pink-100">
                    <div>
                        <p className="text-sm text-pink-400">{new Date(note.date).toLocaleDateString()}</p>
                        <h2 className="text-2xl font-semibold text-purple-800">{note.title}</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-pink-300 hover:text-pink-600 text-2xl font-bold transition"
                    >
                        ✕
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <p
                        className="text-purple-500 leading-relaxed whitespace-pre-wrap text-lg"
                        style={{ fontFamily: 'Georgia, serif' }}
                    >
                        {note.note}
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4 border-t border-pink-100 p-6">
                    <button
                        onClick={() => onEdit(note)}
                        className="flex items-center gap-2 px-5 py-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 font-medium transition"
                    >
                        <i className="fa fa-pencil"></i>
                        
                    </button>
                    <button
                        onClick={() => onDelete(note._id)}
                        className="flex items-center gap-2 px-5 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 font-medium transition"
                    >
                        <i className="fa fa-trash"></i>
                        
                    </button>
                </div>
            </div>
        </div>
    );
}

export default NoteDetailModal;
