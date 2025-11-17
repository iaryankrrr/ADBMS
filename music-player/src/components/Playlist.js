import React from 'react';

const Playlist = ({ playlist, currentSong, onSongSelect }) => {
  return (
    <div className="bg-gray-800 text-white p-4 h-full overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Playlist</h2>
      <ul>
        {playlist.map((song, index) => (
          <li
            key={index}
            onClick={() => onSongSelect(song)}
            className={`flex items-center p-2 rounded cursor-pointer hover:bg-gray-700 ${
              currentSong && currentSong.title === song.title ? 'bg-gray-700' : ''
            }`}
          >
            <img src={song.cover} alt={song.title} className="w-10 h-10 mr-3" />
            <div>
              <h3 className="text-sm font-semibold">{song.title}</h3>
              <p className="text-xs text-gray-400">{song.artist}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Playlist;