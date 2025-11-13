import React from 'react';
import { useMusicContext } from '../context/AppContext';
import { PlayIcon, PauseIcon } from '../components/Icons';

const MusicScreen: React.FC = () => {
  const { currentTrack, currentAlbum, isPlaying, playTrack, togglePlayPause, logUserAction } = useMusicContext();

  // Mock music data
  const albums = [
    {
      title: 'Ocean Waves',
      artist: 'Nature Sounds',
      coverArt: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=200&h=200&fit=crop',
      tracks: [
        { title: 'Gentle Waves', artist: 'Ocean Sounds', audioSrc: '/audio/ocean1.mp3', videoSrc: '/video/ocean1.mp4' },
        { title: 'Calm Waters', artist: 'Ocean Sounds', audioSrc: '/audio/ocean2.mp3', videoSrc: '/video/ocean2.mp4' },
        { title: 'Deep Blue', artist: 'Ocean Sounds', audioSrc: '/audio/ocean3.mp3', videoSrc: '/video/ocean3.mp4' }
      ]
    },
    {
      title: 'Forest Ambience',
      artist: 'Nature Sounds',
      coverArt: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=200&fit=crop',
      tracks: [
        { title: 'Morning Birds', artist: 'Forest Sounds', audioSrc: '/audio/forest1.mp3', videoSrc: '/video/forest1.mp4' },
        { title: 'Rustling Leaves', artist: 'Forest Sounds', audioSrc: '/audio/forest2.mp3', videoSrc: '/video/forest2.mp4' },
        { title: 'Peaceful Stream', artist: 'Forest Sounds', audioSrc: '/audio/forest3.mp3', videoSrc: '/video/forest3.mp4' }
      ]
    },
    {
      title: 'Meditation Music',
      artist: 'Wellness Sounds',
      coverArt: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
      tracks: [
        { title: 'Mindful Moments', artist: 'Meditation Music', audioSrc: '/audio/med1.mp3', videoSrc: '/video/med1.mp4' },
        { title: 'Deep Focus', artist: 'Meditation Music', audioSrc: '/audio/med2.mp3', videoSrc: '/video/med2.mp4' },
        { title: 'Inner Peace', artist: 'Meditation Music', audioSrc: '/audio/med3.mp3', videoSrc: '/video/med3.mp4' }
      ]
    }
  ];

  const handlePlayTrack = async (album: any, track: any) => {
    await playTrack(album, track);
    logUserAction('music_track_played', { track: track.title, album: album.title });
  };

  return (
    <div className="h-full w-full flex flex-col" style={{ paddingTop: `calc(2.5rem + env(safe-area-inset-top, 0px))` }}>
      <header className="text-center z-10 p-6 pb-4 flex-shrink-0">
        <h2 className="font-light text-sm tracking-widest uppercase opacity-80 text-[--text-secondary]">The Starlight Realm</h2>
        <h1 className="font-sans text-3xl font-bold opacity-90 text-[--text-header]">Music & Sounds</h1>
      </header>

      <main className="z-10 flex-grow w-full max-w-md mx-auto px-6 pb-6" style={{ paddingBottom: `calc(7rem + env(safe-area-inset-bottom, 0px))` }}>
        
        {/* Current Playing */}
        {currentTrack && currentAlbum && (
          <div className="glassmorphism p-4 rounded-3xl shadow-lg mb-6">
            <div className="flex items-center space-x-4">
              <img 
                src={currentAlbum.coverArt} 
                alt={currentAlbum.title}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              <div className="flex-grow">
                <h3 className="font-semibold text-[--text-primary]">{currentTrack.title}</h3>
                <p className="text-sm text-[--text-secondary]">{currentAlbum.artist}</p>
              </div>
              <button
                onClick={togglePlayPause}
                className="p-3 rounded-full transition-all hover:scale-105"
                style={{ backgroundColor: 'var(--accent-color)', color: 'var(--accent-color-text)' }}
              >
                {isPlaying ? <PauseIcon className="w-6 h-6" /> : <PlayIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        )}

        {/* Albums */}
        <div className="space-y-6">
          {albums.map((album) => (
            <div key={album.title} className="glassmorphism p-4 rounded-3xl shadow-lg">
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src={album.coverArt} 
                  alt={album.title}
                  className="w-16 h-16 rounded-2xl object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-[--text-header]">{album.title}</h3>
                  <p className="text-sm text-[--text-secondary]">{album.artist}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                {album.tracks.map((track) => (
                  <div key={track.title} className="flex items-center justify-between p-2 rounded-xl hover:bg-white/5 transition-colors">
                    <div className="flex-grow">
                      <p className="text-sm text-[--text-primary]">{track.title}</p>
                    </div>
                    <button
                      onClick={() => handlePlayTrack(album, track)}
                      className="p-2 rounded-full transition-all hover:scale-105"
                      style={{ 
                        backgroundColor: currentTrack?.title === track.title ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)',
                        color: currentTrack?.title === track.title ? 'var(--accent-color-text)' : 'var(--text-primary)'
                      }}
                    >
                      <PlayIcon className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note about audio files */}
        <div className="mt-6 p-4 glassmorphism rounded-2xl">
          <p className="text-xs text-[--text-secondary] text-center">
            Note: Add your audio and video files to the public directory to enable music playback
          </p>
        </div>

      </main>
    </div>
  );
};

export default MusicScreen;