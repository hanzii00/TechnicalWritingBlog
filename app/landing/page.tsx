"use client";
import React, { useState } from 'react';
import { Home, Book, Menu, X, ArrowRight, Play, Pause } from 'lucide-react';

// Blog post type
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
  const [bgMusic, setBgMusic] = React.useState<HTMLAudioElement | null>(null);
  const [musicStarted, setMusicStarted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [loadingProgress, setLoadingProgress] = React.useState(0);

  // Initialize background music
  React.useEffect(() => {
    const audio = new Audio('/sound/minecraft.mp3');
    audio.loop = true;
    audio.volume = 0;
    audio.muted = true;
    setBgMusic(audio);
    
    // Try to autoplay muted
    audio.play().then(() => {
      // Unmute after successful play
      audio.muted = false;
      audio.volume = 0.7;
      setMusicStarted(true);
    }).catch(err => {
      console.log('Autoplay failed, will start on interaction:', err);
    });
    
    // Store audio element globally so tutorial page can access it
    (window as any).minecraftBgMusic = audio;
    
    // Cleanup only if navigating away completely
    return () => {
      // Don't stop music on unmount, let tutorial page handle it
    };
  }, []);

  // Start music on first interaction
  const startMusicOnInteraction = () => {
    if (bgMusic && !musicStarted) {
      bgMusic.muted = false;
      bgMusic.volume = 0.7;
      bgMusic.play().catch(err => console.log('Music play failed:', err));
      setMusicStarted(true);
    }
  };

  // Play click sound
  const playClickSound = () => {
    startMusicOnInteraction(); // Start background music on first click
    try {
      const audio = new Audio('/sound/click.mp3');
      audio.volume = 0.5;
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
    
    // Simulate loading progress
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
    if (confirm('Are you sure you want to quit?')) {
      window.close();
      setTimeout(() => {
        window.location.href = 'about:blank';
      }, 100);
    }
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
            
            {/* Minecraft-style progress bar */}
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

      {/* Landing Page - Minecraft Start Screen Style */}
      {currentView === 'landing' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center max-w-2xl w-full">
            {/* Minecraft Logo Style */}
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
            {/* Menu Buttons - Minecraft Style */}
            <div className="space-y-3 max-w-md mx-auto">
              <button
                onClick={goToTutorial}
                onMouseEnter={() => setHoveredButton('enter')}
                onMouseLeave={() => setHoveredButton(null)}
                className="w-full px-8 py-4 font-bold text-white text-xl"
                style={minecraftButtonStyle(hoveredButton === 'enter')}
              > Starter Base Tutorial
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
            {/* Bottom Buttons Row */}
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto mt-8">
              <button
                onClick={playClickSound}
                onMouseEnter={() => setHoveredButton('options')}
                onMouseLeave={() => setHoveredButton(null)}
                className="px-6 py-3 font-bold text-white"
                style={minecraftButtonStyle(hoveredButton === 'options', true)}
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
            {/* Bottom Text */}
            <div className="mt-16">
              <p className="text-white text-xl" style={{
                fontFamily: '"VT323", monospace',
                textShadow: '2px 2px 0 #3F3F3F'
              }}>
                Copyright Mojang AB. Do not distribute!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Blog List Page */}
      {currentView === 'home' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            {/* Title */}
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{
                fontFamily: '"VT323", monospace',
                textShadow: '4px 4px 0 #3F3F3F'
              }}>
                Select Tutorial
              </h2>
            </div>
            {/* Blog Posts as Menu Items */}
            <div className="space-y-4 max-w-2xl mx-auto mb-8">
              {blogPosts.map((post) => (
                <button
                  key={post.id}
                  onClick={() => viewPost(post)}
                  onMouseEnter={() => setHoveredPostId(post.id)}
                  onMouseLeave={() => setHoveredPostId(null)}
                  className="w-full px-8 py-4 font-bold text-white text-left"
                  style={minecraftButtonStyle(hoveredPostId === post.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl mb-1" style={{ fontFamily: '"VT323", monospace' }}>{post.title}</div>
                      <div className="text-lg opacity-80" style={{ fontFamily: '"VT323", monospace' }}>{post.date}</div>
                    </div>
                    <ArrowRight size={24} />
                  </div>
                </button>
              ))}
            </div>
            {/* Back Button */}
            <div className="max-w-2xl mx-auto">
              <button
                onClick={goToLanding}
                onMouseEnter={() => setHoveredButton('back')}
                onMouseLeave={() => setHoveredButton(null)}
                className="w-full px-8 py-4 font-bold text-white text-xl"
                style={minecraftButtonStyle(hoveredButton === 'back')}
              >
                Back to Main Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Blog Post Page - Minecraft Menu Style */}
      {currentView === 'post' && selectedPost && (
        <div className="min-h-screen p-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Back Button */}
            <button
              onClick={goHome}
              onMouseEnter={() => setHoveredButton('backPost')}
              onMouseLeave={() => setHoveredButton(null)}
              className="mb-8 px-6 py-3 font-bold text-white"
              style={minecraftButtonStyle(hoveredButton === 'backPost')}
            >
              ← Back
            </button>
            {/* Content Window */}
            <div style={{
              backgroundColor: '#C6C6C6',
              border: '4px solid',
              borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
              boxShadow: '0 0 0 2px #000000'
            }}>
              {/* Title Bar */}
              <div className="px-4 py-3" style={{
                background: 'linear-gradient(180deg, #5A5A5A 0%, #3C3C3C 100%)',
                borderBottom: '2px solid #000000'
              }}>
                <h1 className="text-white font-bold text-2xl" style={{
                  fontFamily: '"VT323", monospace',
                  textShadow: '2px 2px 0 #000000'
                }}>
                  {selectedPost.title}
                </h1>
              </div>
              {/* Content Area */}
              <div className="p-6 max-h-[70vh] overflow-y-auto" style={{ backgroundColor: '#C6C6C6' }}>
                <p className="text-lg mb-6 font-bold" style={{
                  fontFamily: '"VT323", monospace',
                  color: '#3F3F3F'
                }}>
                  {selectedPost.date}
                </p>
                {/* Materials Section */}
                {selectedPost.content.materials && (
                  <div className="mb-6 p-4" style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                  }}>
                    <h2 className="text-2xl font-bold text-white mb-4" style={{
                      fontFamily: '"VT323", monospace',
                      textShadow: '2px 2px 0 #3F3F3F'
                    }}>
                      📦 Materials Needed
                    </h2>
                    <div className="p-2" style={{
                      backgroundColor: '#000000',
                      border: '2px solid #000000'
                    }}>
                      <img
                        src={selectedPost.content.materials.image}
                        alt="Materials needed"
                        className="w-full h-auto"
                        style={{ imageRendering: 'pixelated' }}
                      />
                    </div>
                  </div>
                )}
                {/* Content Sections */}
                {selectedPost.content.sections.map((section, index) => (
                  <div key={index} className="mb-4 p-4" style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#373737 #FFFFFF #FFFFFF #373737'
                  }}>
                    <h2 className="text-2xl font-bold text-white mb-3" style={{
                      fontFamily: '"VT323", monospace',
                      textShadow: '2px 2px 0 #3F3F3F'
                    }}>
                      {section.title}
                    </h2>
                    <p className="text-white leading-relaxed text-xl" style={{
                      fontFamily: '"VT323", monospace',
                    }}>
                      {section.content}
                    </p>
                  </div>
                ))}
                {/* Start Tutorial Button */}
                <div className="mt-8 text-center">
                  <a
                    href="/tutorial"
                    onClick={playClickSound}
                    onMouseEnter={() => setHoveredButton('tutorial')}
                    onMouseLeave={() => setHoveredButton(null)}
                    className="inline-block px-8 py-4 font-bold text-white text-xl"
                    style={minecraftButtonStyle(hoveredButton === 'tutorial')}
                  >
                    Start Building Tutorial →
                  </a>
                </div>
              </div>
            </div>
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
              {/* Title Bar */}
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
              {/* Content */}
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
                {/* Blog Posts List */}
                <div className="mt-6">
                  <h2 className="text-2xl font-bold text-white mb-4 text-center" style={{
                    fontFamily: '"VT323", monospace',
                    textShadow: '2px 2px 0 #3F3F3F'
                  }}>
                    Learn More
                  </h2>
                  <div className="space-y-3">
                    {blogPosts.map((post) => (
                      <button
                        key={post.id}
                        onClick={() => viewPost(post)}
                        onMouseEnter={() => setHoveredPostId(post.id)}
                        onMouseLeave={() => setHoveredPostId(null)}
                        className="w-full px-6 py-3 font-bold text-white text-left"
                        style={minecraftButtonStyle(hoveredPostId === post.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xl mb-1" style={{ fontFamily: '"VT323", monospace' }}>{post.title}</div>
                            <div className="text-lg opacity-80" style={{ fontFamily: '"VT323", monospace' }}>{post.excerpt}</div>
                          </div>
                          <ArrowRight size={20} />
                        </div>
                      </button>
                    ))}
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

      {/* Developer & Teacher Submit Page */}
      {currentView === 'submit' && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-2xl">
            <div style={{
              backgroundColor: '#C6C6C6',
              border: '4px solid',
              borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
              boxShadow: '0 0 0 2px #000000'
            }}>
              {/* Title Bar */}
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
              {/* Form Content */}
              <div className="p-6" style={{ backgroundColor: '#C6C6C6' }}>
                <p className="text-white mb-6 font-bold text-xl" style={{ fontFamily: '"VT323", monospace' }}>
                  Project Credits & Information
                </p>
                
                {/* Credits Section */}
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