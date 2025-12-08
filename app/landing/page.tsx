"use client";
import React, { useState } from 'react';
import { Home, Book, Menu, X, ArrowRight, Play, Pause } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  featuredMedia?: {
    type: 'image' | 'video';
    src: string;
  };
  content: {
    materials?: {
      image: string;
    };
    sections: {
      title: string;
      content: string;
    }[];
  };
}

const blogPosts: BlogPost[] = [];

const MinecraftBlog: React.FC = () => {
  const [currentView, setCurrentView] = useState<'landing' | 'home' | 'post' | 'why' | 'submit'>('landing');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [hoveredPostId, setHoveredPostId] = useState<string | null>(null);
  const [playingVideos, setPlayingVideos] = useState<{ [key: string]: boolean }>({});
  const [submissionForm, setSubmissionForm] = useState({
    teacherName: '',
    email: '',
    school: '',
    message: ''
  });
  const [bgMusic, setBgMusic] = useState<HTMLAudioElement | null>(null);
  const [musicStarted, setMusicStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.7);
  const [sfxVolume, setSfxVolume] = useState(0.5);

  React.useEffect(() => {
    const audio = new Audio('/sound/minecraft.mp3');
    audio.loop = true;
    audio.volume = 0;
    audio.muted = true;
    setBgMusic(audio);
    
    audio.play().then(() => {
      audio.muted = false;
      audio.volume = 0.7;
      setMusicStarted(true);
    }).catch(err => {
      console.log('Autoplay failed, will start on interaction:', err);
    });
    
    (window as any).minecraftBgMusic = audio;
    
    return () => {
    };
  }, []);

  const startMusicOnInteraction = () => {
    if (bgMusic && !musicStarted) {
      bgMusic.muted = false;
      bgMusic.volume = 0.7;
      bgMusic.play().catch(err => console.log('Music play failed:', err));
      setMusicStarted(true);
    }
  };

  const playClickSound = () => {
    startMusicOnInteraction(); 
    try {
      const audio = new Audio('/sound/click.mp3');
      audio.volume = sfxVolume;
      audio.play().catch(err => console.log('Audio play failed:', err));
    } catch (error) {
      console.log('Audio creation failed:', error);
    }
  };

  const viewPost = (post: BlogPost) => {
    playClickSound();
    setSelectedPost(post);
    setCurrentView('post');
  };

  const goHome = () => {
    playClickSound();
    setCurrentView('home');
    setSelectedPost(null);
  };

  const goToLanding = () => {
    playClickSound();
    setCurrentView('landing');
    setSelectedPost(null);
  };

  const goToWhy = () => {
    playClickSound();
    setCurrentView('why');
    setSelectedPost(null);
  };

  const goToTutorial = () => {
    playClickSound();
    setIsLoading(true);
    setLoadingProgress(0);
    
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            window.location.href = '/tutorial';
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
  };

  const goToSubmit = () => {
    playClickSound();
    setCurrentView('submit');
  };

  const enterSite = () => {
    playClickSound();
    setCurrentView('home');
  };

  const quitGame = () => {
    playClickSound();
    setShowQuitConfirm(true);
  };

  const openOptions = () => {
    playClickSound();
    setShowOptions(true);
  };

  const closeOptions = () => {
    playClickSound();
    setShowOptions(false);
  };

  const handleMusicVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const volume = parseFloat(e.target.value);
    setMusicVolume(volume);
    if (bgMusic) {
      bgMusic.volume = volume;
    }
  };

  const handleSfxVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSfxVolume(parseFloat(e.target.value));
  };

  const confirmQuit = () => {
    playClickSound();
    window.close();
    setTimeout(() => {
      window.location.href = 'about:blank';
    }, 100);
  };

  const cancelQuit = () => {
    playClickSound();
    setShowQuitConfirm(false);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSubmissionForm({
      ...submissionForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    alert('Thank you for your submission! We will review it soon.');
    setSubmissionForm({ teacherName: '', email: '', school: '', message: '' });
    goToLanding();
  };

  const toggleVideoPlay = (postId: string, videoElement: HTMLVideoElement) => {
    playClickSound();
    if (playingVideos[postId]) {
      videoElement.pause();
      setPlayingVideos({ ...playingVideos, [postId]: false });
    } else {
      videoElement.play();
      setPlayingVideos({ ...playingVideos, [postId]: true });
    }
  };

  const minecraftButtonStyle = (isHovered: boolean, isDisabled?: boolean) => ({
    backgroundColor: isDisabled ? '#5A5A5A' : '#8B8B8B',
    border: '3px solid',
    borderColor: isDisabled
      ? '#3C3C3C #8B8B8B #8B8B8B #3C3C3C'
      : isHovered
        ? '#C6C6C6 #555555 #555555 #C6C6C6'
        : '#FFFFFF #373737 #373737 #FFFFFF',
    fontFamily: '"VT323", monospace',
    fontSize: '20px',
    textShadow: '2px 2px 0 #3F3F3F',
    cursor: isDisabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.1s'
  });

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: '#2b2b2b',
        backgroundImage: 'url(../images/background1.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');
      `}</style>

      {/* Options Modal */}
      {showOptions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{
          backgroundColor: 'rgba(0, 0, 0, 0.75)'
        }}>
          <div className="w-full max-w-xl">
            <div style={{
              backgroundColor: '#C6C6C6',
              border: '4px solid',
              borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
              boxShadow: '0 0 0 2px #000000'
            }}>
              <div className="px-4 py-3" style={{
                background: 'linear-gradient(180deg, #5A5A5A 0%, #3C3C3C 100%)',
                borderBottom: '2px solid #000000'
              }}>
                <h2 className="text-white font-bold text-2xl" style={{
                  fontFamily: '"VT323", monospace',
                  textShadow: '2px 2px 0 #000000'
                }}>
                  Options
                </h2>
              </div>
              
              <div className="p-6" style={{ backgroundColor: '#C6C6C6' }}>
                {/* Music Volume */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-white font-bold text-xl" style={{
                      fontFamily: '"VT323", monospace',
                      color: '#3F3F3F'
                    }}>
                      Music Volume
                    </label>
                    <span className="text-white font-bold text-xl" style={{
                      fontFamily: '"VT323", monospace',
                      color: '#3F3F3F'
                    }}>
                      {Math.round(musicVolume * 100)}%
                    </span>
                  </div>
                  <div className="relative h-8" style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                  }}>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={musicVolume}
                      onChange={handleMusicVolumeChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="absolute inset-0 flex items-center px-1">
                      <div
                        className="h-5"
                        style={{
                          width: `${musicVolume * 100}%`,
                          backgroundColor: musicVolume > 0 ? '#00FF00' : '#555555',
                          border: '2px solid',
                          borderColor: musicVolume > 0 ? '#00AA00' : '#3C3C3C',
                          transition: 'width 0.1s'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Sound Effects Volume */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-white font-bold text-xl" style={{
                      fontFamily: '"VT323", monospace',
                      color: '#3F3F3F'
                    }}>
                      Sound Effects
                    </label>
                    <span className="text-white font-bold text-xl" style={{
                      fontFamily: '"VT323", monospace',
                      color: '#3F3F3F'
                    }}>
                      {Math.round(sfxVolume * 100)}%
                    </span>
                  </div>
                  <div className="relative h-8" style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                  }}>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={sfxVolume}
                      onChange={handleSfxVolumeChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="absolute inset-0 flex items-center px-1">
                      <div
                        className="h-5"
                        style={{
                          width: `${sfxVolume * 100}%`,
                          backgroundColor: sfxVolume > 0 ? '#00FF00' : '#555555',
                          border: '2px solid',
                          borderColor: sfxVolume > 0 ? '#00AA00' : '#3C3C3C',
                          transition: 'width 0.1s'
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Info Section */}
                <div className="mb-6 p-4" style={{
                  backgroundColor: '#8B8B8B',
                  border: '3px solid',
                  borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                }}>
                  <p className="text-white text-lg" style={{
                    fontFamily: '"VT323", monospace'
                  }}>
                    🎮 Controls: Mouse & Keyboard
                  </p>
                  <p className="text-white text-lg" style={{
                    fontFamily: '"VT323", monospace'
                  }}>
                    🎵 Background Music: Minecraft OST
                  </p>
                  <p className="text-white text-lg" style={{
                    fontFamily: '"VT323", monospace'
                  }}>
                    📱 Mobile Friendly: Yes
                  </p>
                </div>

                {/* Done Button */}
                <button
                  onClick={closeOptions}
                  onMouseEnter={() => setHoveredButton('doneOptions')}
                  onMouseLeave={() => setHoveredButton(null)}
                  className="w-full px-8 py-4 font-bold text-white text-xl"
                  style={minecraftButtonStyle(hoveredButton === 'doneOptions')}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quit Confirmation Modal */}
      {showQuitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{
          backgroundColor: 'rgba(0, 0, 0, 0.75)'
        }}>
          <div className="w-full max-w-md">
            <div style={{
              backgroundColor: '#C6C6C6',
              border: '4px solid',
              borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
              boxShadow: '0 0 0 2px #000000'
            }}>
              <div className="px-4 py-3" style={{
                background: 'linear-gradient(180deg, #5A5A5A 0%, #3C3C3C 100%)',
                borderBottom: '2px solid #000000'
              }}>
                <h2 className="text-white font-bold text-2xl" style={{
                  fontFamily: '"VT323", monospace',
                  textShadow: '2px 2px 0 #000000'
                }}>
                  Quit Game
                </h2>
              </div>
              
              <div className="p-6" style={{ backgroundColor: '#C6C6C6' }}>
                <p className="text-2xl font-bold text-center mb-8" style={{
                  fontFamily: '"VT323", monospace',
                  color: '#3F3F3F'
                }}>
                  Are you sure you want to quit?
                </p>
                
                <div className="space-y-3">
                  <button
                    onClick={confirmQuit}
                    onMouseEnter={() => setHoveredButton('confirmQuit')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="w-full px-8 py-4 font-bold text-white text-xl"
                    style={minecraftButtonStyle(hoveredButton === 'confirmQuit')}
                  >
                    Yes, Quit Game
                  </button>
                  <button
                    onClick={cancelQuit}
                    onMouseEnter={() => setHoveredButton('cancelQuit')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="w-full px-8 py-4 font-bold text-white text-xl"
                    style={minecraftButtonStyle(hoveredButton === 'cancelQuit')}
                  >
                    Back to Game
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(4px)'
        }}>
          <div className="text-center max-w-2xl w-full px-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-8" style={{
              fontFamily: '"VT323", monospace',
              textShadow: '4px 4px 0 #3F3F3F'
            }}>
              Loading world
            </h1>
            
            <div className="max-w-md mx-auto mb-4">
              <div className="h-8 relative" style={{
                backgroundColor: '#222222',
                border: '2px solid #555555'
              }}>
                <div
                  className="absolute inset-y-0 left-0 transition-all duration-100"
                  style={{
                    width: `${loadingProgress}%`,
                    background: 'repeating-linear-gradient(90deg, #00FF00 0px, #00FF00 4px, #00AA00 4px, #00AA00 8px)',
                    boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -2px 0 rgba(0,0,0,0.3)'
                  }}
                ></div>
              </div>
              <p className="text-white mt-2 font-bold text-xl" style={{
                fontFamily: '"VT323", monospace'
              }}>
                {Math.round(loadingProgress)}%
              </p>
            </div>

            <p className="text-white text-lg" style={{
              fontFamily: '"VT323", monospace',
              color: '#AAAAAA'
            }}>
              Building terrain...
            </p>
          </div>
        </div>
      )}

      {/* Landing Page */}
      {currentView === 'landing' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center max-w-2xl w-full">
            <div className="mb-12">
              <h1 className="text-6xl md:text-8xl font-bold text-white mb-2" style={{
                fontFamily: '"VT323", monospace',
                textShadow: '6px 6px 0 #3F3F3F',
                letterSpacing: '4px'
              }}>
                MINECRAFT
              </h1>
              <p className="text-2xl md:text-3xl text-white" style={{
                fontFamily: '"VT323", monospace',
                textShadow: '3px 3px 0 #3F3F3F'
              }}>
                Base Builder
              </p>
            </div>
            
            <div className="space-y-3 max-w-md mx-auto">
              <button
                onClick={goToTutorial}
                onMouseEnter={() => setHoveredButton('enter')}
                onMouseLeave={() => setHoveredButton(null)}
                className="w-full px-8 py-4 font-bold text-white text-xl"
                style={minecraftButtonStyle(hoveredButton === 'enter')}
              >
                Starter Base Tutorial
              </button>
              <button
                onClick={goToWhy}
                onMouseEnter={() => setHoveredButton('multiplayer')}
                onMouseLeave={() => setHoveredButton(null)}
                className="w-full px-8 py-4 font-bold text-white text-xl"
                style={minecraftButtonStyle(hoveredButton === 'multiplayer')}
              >
                Why Build Starter Bases
              </button>
              <button
                onClick={goToSubmit}
                onMouseEnter={() => setHoveredButton('realms')}
                onMouseLeave={() => setHoveredButton(null)}
                className="w-full px-8 py-4 font-bold text-white text-xl"
                style={minecraftButtonStyle(hoveredButton === 'realms')}
              >
                Credits
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mt-8">
              <button
                onClick={openOptions}
                onMouseEnter={() => setHoveredButton('options')}
                onMouseLeave={() => setHoveredButton(null)}
                className="px-6 py-3 font-bold text-white"
                style={minecraftButtonStyle(hoveredButton === 'options')}
              >
                Options...
              </button>
              <button
                onClick={quitGame}
                onMouseEnter={() => setHoveredButton('quit')}
                onMouseLeave={() => setHoveredButton(null)}
                className="px-6 py-3 font-bold text-white"
                style={minecraftButtonStyle(hoveredButton === 'quit')}
              >
                Quit Game
              </button>
            </div>
            
            <div className="mt-16">
              <p className="text-white text-xl" style={{
                fontFamily: '"VT323", monospace',
                textShadow: '2px 2px 0 #3F3F3F'
              }}>
                Made by Hanz Chester Bacus. Blog Project for Technical Writing.
              </p>
              
            </div>
              <p className="text-white text-xl" style={{
                fontFamily: '"VT323", monospace',
                textShadow: '2px 2px 0 #3F3F3F'
              }}>
                December 2025
              </p>
          </div>
        </div>
      )}

      {/* Why Build Starter Bases Page */}
      {currentView === 'why' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            <div style={{
              backgroundColor: '#C6C6C6',
              border: '4px solid',
              borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
              boxShadow: '0 0 0 2px #000000'
            }}>
              <div className="px-4 py-3" style={{
                background: 'linear-gradient(180deg, #5A5A5A 0%, #3C3C3C 100%)',
                borderBottom: '2px solid #000000'
              }}>
                <h1 className="text-white font-bold text-2xl" style={{
                  fontFamily: '"VT323", monospace',
                  textShadow: '2px 2px 0 #000000'
                }}>
                  Why Build Starter Bases?
                </h1>
              </div>
              
              <div className="p-6 max-h-[70vh] overflow-y-auto" style={{ backgroundColor: '#C6C6C6' }}>
                <div className="space-y-4">
                  <div className="p-4" style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                  }}>
                    <h2 className="text-2xl font-bold text-white mb-3" style={{
                      fontFamily: '"VT323", monospace',
                      textShadow: '2px 2px 0 #3F3F3F'
                    }}>
                      🏠 Essential Shelter
                    </h2>
                    <p className="text-white leading-relaxed text-xl" style={{ fontFamily: '"VT323", monospace' }}>
                      A good starter base is essential for your first few nights in Minecraft. It provides shelter from hostile mobs, a safe place to store your items, and a central location for crafting and smelting.
                    </p>
                  </div>
                  <div className="p-4" style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                  }}>
                    <h2 className="text-2xl font-bold text-white mb-3" style={{
                      fontFamily: '"VT323", monospace',
                      textShadow: '2px 2px 0 #3F3F3F'
                    }}>
                      🛡️ Protection from Mobs
                    </h2>
                    <p className="text-white leading-relaxed text-xl" style={{ fontFamily: '"VT323", monospace' }}>
                      Without proper protection during your first nights, survival becomes extremely difficult. Hostile mobs like zombies, skeletons, and creepers spawn in darkness and will attack you on sight.
                    </p>
                  </div>
                  <div className="p-4" style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                  }}>
                    <h2 className="text-2xl font-bold text-white mb-3" style={{
                      fontFamily: '"VT323", monospace',
                      textShadow: '2px 2px 0 #3F3F3F'
                    }}>
                      📍 Location Matters
                    </h2>
                    <p className="text-white leading-relaxed text-xl" style={{ fontFamily: '"VT323", monospace' }}>
                      Choose a flat area near essential resources like trees, water, and caves. Being close to a village is a huge bonus for trading and extra supplies. Good location planning saves time later.
                    </p>
                  </div>
                </div>
                
                <div className="mt-6 text-center">
                  <button
                    onClick={goToLanding}
                    onMouseEnter={() => setHoveredButton('backWhy')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="px-8 py-3 font-bold text-white text-xl"
                    style={minecraftButtonStyle(hoveredButton === 'backWhy')}
                  >
                    Back to Main Menu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credits Page */}
      {currentView === 'submit' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-2xl">
            <div style={{
              backgroundColor: '#C6C6C6',
              border: '4px solid',
              borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
              boxShadow: '0 0 0 2px #000000'
            }}>
              <div className="px-4 py-3" style={{
                background: 'linear-gradient(180deg, #5A5A5A 0%, #3C3C3C 100%)',
                borderBottom: '2px solid #000000'
              }}>
                <h1 className="text-white font-bold text-2xl" style={{
                  fontFamily: '"VT323", monospace',
                  textShadow: '2px 2px 0 #000000'
                }}>
                  Credits
                </h1>
              </div>
              
              <div className="p-6" style={{ backgroundColor: '#C6C6C6' }}>
                <p className="text-white mb-6 font-bold text-xl" style={{ fontFamily: '"VT323", monospace' }}>
                  Project Credits & Information
                </p>
                
                <div className="mb-6 p-4" style={{
                  backgroundColor: '#8B8B8B',
                  border: '3px solid',
                  borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                }}>
                  <h3 className="text-white font-bold text-2xl mb-2" style={{ 
                    fontFamily: '"VT323", monospace',
                    textShadow: '2px 2px 0 #3F3F3F'
                  }}>
                    Credits
                  </h3>
                  <p className="text-white font-bold text-lg" style={{ fontFamily: '"VT323", monospace' }}>
                    Developer: Hanz Chester Bacus
                  </p>
                  <p className="text-white font-bold text-lg" style={{ fontFamily: '"VT323", monospace' }}>
                    Teacher: Mr. Deal B. Demetillo
                  </p>
                </div>

                <div className="text-center">
                  <button
                    onClick={goToLanding}
                    onMouseEnter={() => setHoveredButton('backCredits')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="px-8 py-3 font-bold text-white text-xl"
                    style={minecraftButtonStyle(hoveredButton === 'backCredits')}
                  >
                    Back to Main Menu
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MinecraftBlog;