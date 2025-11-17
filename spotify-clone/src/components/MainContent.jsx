import React from 'react';
import SongCard from './SongCard';
import SearchBar from './SearchBar';

const MainContent = ({ 
  songs, 
  onPlay, 
  currentSong, 
  isPlaying, 
  searchQuery, 
  onSearchChange,
  currentView 
}) => {
  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.album.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getTitle = () => {
    switch (currentView) {
      case 'search':
        return 'Search';
      case 'library':
        return 'Your Library';
      default:
        return 'Featured Songs';
    }
  };

  return (
    <div className="flex-1 bg-gradient-to-b from-gray-900 to-black text-white overflow-y-auto p-8">
      <h2 className="text-3xl font-bold mb-6">{getTitle()}</h2>
      
      {currentView === 'search' && (
        <SearchBar searchQuery={searchQuery} onSearchChange={onSearchChange} />
      )}

      {filteredSongs.length === 0 ? (
        <div className="text-center text-gray-400 mt-20">
          <p className="text-xl">No songs found</p>
          <p className="text-sm mt-2">Try searching for something else</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={onPlay}
              isPlaying={isPlaying && currentSong?.id === song.id}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MainContent;
