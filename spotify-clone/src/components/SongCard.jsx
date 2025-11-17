import React from 'react';

const SongCard = ({ song, onPlay, isPlaying }) => {
  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 transition-all cursor-pointer group"
      onClick={() => onPlay(song)}
    >
      <div className="relative mb-4">
        <img
          src={song.cover}
          alt={song.title}
          className="w-full aspect-square object-cover rounded-md"
        />
        <button
          className={`absolute bottom-2 right-2 w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            isPlaying
              ? 'bg-green-500 opacity-100'
              : 'bg-green-500 opacity-0 group-hover:opacity-100'
          } shadow-lg`}
        >
          <span className="text-black text-xl">
            {isPlaying ? '⏸' : '▶'}
          </span>
        </button>
      </div>
      
      <h3 className="text-white font-semibold truncate mb-1">{song.title}</h3>
      <p className="text-gray-400 text-sm truncate mb-1">{song.artist}</p>
      <p className="text-gray-500 text-xs">{formatDuration(song.duration)}</p>
    </div>
  );
};

export default SongCard;
