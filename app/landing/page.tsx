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

// Sample blog post data
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Ultimate Minecraft Starter Base Guide',
    excerpt: 'Learn how to build the perfect starter base with all the essentials you need to survive and thrive in Minecraft.',
    date: 'December 5, 2024',
    featuredMedia: {
      type: 'video',
      src: '../videos/featured.mp4' // You can change this to your video path
    },
    content: {
      materials: {
        image: '../images/materials.jpg'
      },
      sections: [
        {
          title: 'Why You Need a Starter Base',
          content: 'A good starter base is essential for your first few nights in Minecraft. It provides shelter from hostile mobs, a safe place to store your items, and a central location for crafting and smelting.'
        },
        {
          title: 'Location, Location, Location',
          content: 'Choose a flat area near essential resources like trees, water, and caves. Being close to a village is a huge bonus for trading and extra supplies.'
        },
        {
          title: 'Building Your Base',
          content: 'Start by making a 4x4 frame on the ground. This will be the foundation of your starter base. Place blocks in a square pattern, leaving the center empty. This compact size is perfect for beginners and uses minimal resources while still providing adequate shelter.'
        }
      ]
    }
  }
];

const MinecraftBlog: React.FC = () => {
  const [currentView, setCurrentView] = useState<'landing' | 'home' | 'post'>('landing');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredPostId, setHoveredPostId] = useState<string | null>(null);
  const [playingVideos, setPlayingVideos] = useState<{[key: string]: boolean}>({});

  const viewPost = (post: BlogPost) => {
    setSelectedPost(post);
    setCurrentView('post');
    setMenuOpen(false);
  };

  const goHome = () => {
    setCurrentView('home');
    setSelectedPost(null);
    setMenuOpen(false);
  };

  const goToLanding = () => {
    setCurrentView('landing');
    setSelectedPost(null);
    setMenuOpen(false);
  };

  const enterSite = () => {
    setCurrentView('home');
  };

  const toggleVideoPlay = (postId: string, videoElement: HTMLVideoElement) => {
    if (playingVideos[postId]) {
      videoElement.pause();
      setPlayingVideos({...playingVideos, [postId]: false});
    } else {
      videoElement.play();
      setPlayingVideos({...playingVideos, [postId]: true});
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-green-400 to-green-600" style={{
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 16px, rgba(0,0,0,.05) 16px, rgba(0,0,0,.05) 17px), repeating-linear-gradient(90deg, transparent, transparent 16px, rgba(0,0,0,.05) 16px, rgba(0,0,0,.05) 17px)'
    }}>
      {/* Navigation - Only show if not on landing page */}
      {currentView !== 'landing' && (
        <nav className="bg-stone-800" style={{ boxShadow: '0 4px 0 rgba(0,0,0,0.3)' }}>
          <div className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 cursor-pointer" onClick={goToLanding}>
                <div className="w-12 h-12 bg-green-600" style={{ boxShadow: '2px 2px 0 #2d5016' }}>
                  <div className="w-full h-full bg-green-700 flex items-center justify-center">
                    <div className="w-8 h-8 bg-green-900"></div>
                  </div>
                </div>
                <h1 className="text-xl font-bold text-white" style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.6)', fontFamily: 'monospace' }}>Minecraft Base Builder</h1>
              </div>

              {/* Mobile menu button */}
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white bg-stone-700 p-2 hover:bg-stone-600 transition">
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

              {/* Desktop navigation */}
              <div className="hidden md:flex space-x-3">
                <button
                  onClick={goHome}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-bold transition text-sm"
                  style={{ boxShadow: '2px 2px 0 #2d5016', fontFamily: 'monospace' }}
                >
                  <Home size={16} />
                  <span>Home</span>
                </button>
              </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
              <div className="md:hidden mt-4 pb-2">
                <button
                  onClick={goHome}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-bold transition w-full text-sm"
                  style={{ boxShadow: '2px 2px 0 #2d5016', fontFamily: 'monospace' }}
                >
                  <Home size={16} />
                  <span>Home</span>
                </button>
              </div>
            )}
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Landing Page */}
        {currentView === 'landing' && (
          <div className="min-h-screen flex items-center justify-center -mt-8">
            <div className="text-center max-w-5xl">
              {/* Logo/Icon */}
              <div className="flex justify-center mb-12">
                <div className="w-20 h-20 bg-green-700" style={{ boxShadow: '4px 4px 0 #2d5016', imageRendering: 'pixelated' }}>
                  <div className="w-full h-full bg-green-600 flex items-center justify-center">
                    <div className="w-12 h-12 bg-green-800"></div>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4" style={{ textShadow: '4px 4px 0 rgba(0,0,0,0.8)', fontFamily: 'monospace' }}>
                Minecraft Base Builder
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-gray-200 mb-10">
                Learn to build amazing starter bases
              </p>

              {/* Enter Button */}
              <button
                onClick={enterSite}
                className="group px-10 py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-xl transition inline-flex items-center space-x-3"
                style={{ boxShadow: '4px 4px 0 #2d5016', fontFamily: 'monospace' }}
              >
                <span>Enter Site</span>
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Features */}
              <div className="mt-20 grid md:grid-cols-3 gap-8">
                <div className="bg-stone-700 p-6" style={{ boxShadow: '4px 4px 0 rgba(0,0,0,0.4)' }}>
                  <div className="text-4xl mb-4">📦</div>
                  <h3 className="text-lg font-bold text-white mb-2">Materials</h3>
                  <p className="text-gray-300 text-sm">Complete resource lists</p>
                </div>
                <div className="bg-stone-700 p-6" style={{ boxShadow: '4px 4px 0 rgba(0,0,0,0.4)' }}>
                  <div className="text-4xl mb-4">🏠</div>
                  <h3 className="text-lg font-bold text-white mb-2">Tutorials</h3>
                  <p className="text-gray-300 text-sm">Step-by-step guides</p>
                </div>
                <div className="bg-stone-700 p-6" style={{ boxShadow: '4px 4px 0 rgba(0,0,0,0.4)' }}>
                  <div className="text-4xl mb-4">⛏️</div>
                  <h3 className="text-lg font-bold text-white mb-2">Tips</h3>
                  <p className="text-gray-300 text-sm">Expert advice</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog List Page */}
        {currentView === 'home' && (
          <div>
            <div className="text-center mb-12 bg-stone-800 p-8" style={{ boxShadow: '0 4px 0 rgba(0,0,0,0.3)' }}>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.6)', fontFamily: 'monospace' }}>Starter Base Guides</h2>
              <p className="text-lg text-gray-300">Tips and tutorials for Minecraft builders</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-stone-700 overflow-hidden hover:bg-stone-600 cursor-pointer transition-all duration-300 ease-in-out"
                  onClick={() => viewPost(post)}
                  onMouseEnter={() => setHoveredPostId(post.id)}
                  onMouseLeave={() => setHoveredPostId(null)}
                  style={{ 
                    boxShadow: '4px 4px 0 rgba(0,0,0,0.3)',
                    transform: hoveredPostId === post.id ? 'scale(1.05)' : 'scale(1)'
                  }}
                >
                  <div className="h-32 bg-green-600 flex items-center justify-center overflow-hidden relative">
                    {post.featuredMedia ? (
                      post.featuredMedia.type === 'video' ? (
                        <>
                          <video
                            id={`video-${post.id}`}
                            src={post.featuredMedia.src}
                            className="w-full h-full object-cover"
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            style={{ imageRendering: 'pixelated' }}
                          />
                          {hoveredPostId === post.id && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                const video = document.getElementById(`video-${post.id}`) as HTMLVideoElement;
                                if (video) toggleVideoPlay(post.id, video);
                              }}
                              className="absolute inset-0 flex items-center justify-center transition-all"
                            >
                              <div className="bg-green-600 hover:bg-green-500 rounded-full p-3 transition-all" style={{ boxShadow: '0 4px 8px rgba(0,0,0,0.4)' }}>
                                {playingVideos[post.id] ? (
                                  <Pause size={24} className="text-white" fill="white" />
                                ) : (
                                  <Play size={24} className="text-white" fill="white" />
                                )}
                              </div>
                            </button>
                          )}
                        </>
                      ) : (
                        <img
                          src={post.featuredMedia.src}
                          alt="Article preview"
                          className="w-full h-full object-cover"
                          style={{ imageRendering: 'pixelated' }}
                        />
                      )
                    ) : (
                      <div className="w-12 h-12 bg-green-800"></div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
                    <p className="text-gray-300 mb-4 text-sm leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">{post.date}</span>
                      <button className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white font-bold text-sm transition" style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.3)', fontFamily: 'monospace' }}>
                        Read
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blog Post Page */}
        {currentView === 'post' && selectedPost && (
          <article className="bg-stone-800 p-6 md:p-8" style={{ boxShadow: '0 4px 0 rgba(0,0,0,0.3)' }}>
            <button
              onClick={goHome}
              className="mb-6 px-5 py-2 bg-stone-700 hover:bg-stone-600 text-white font-bold transition text-sm"
              style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.3)', fontFamily: 'monospace' }}
            >
              ← Back
            </button>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3" style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.6)' }}>{selectedPost.title}</h1>
            <p className="text-gray-400 mb-8">{selectedPost.date}</p>

            {/* Materials Section */}
            {selectedPost.content.materials && (
              <div className="mb-8 bg-amber-900 p-6" style={{ boxShadow: '4px 4px 0 rgba(0,0,0,0.4)' }}>
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'monospace' }}>
                  <span>📦</span>
                  <span>Materials Needed</span>
                </h2>
                <div className="bg-stone-800 p-8 flex items-center justify-center" style={{ boxShadow: '3px 3px 0 rgba(0,0,0,0.3)' }}>
                  <img
                    src={selectedPost.content.materials.image}
                    alt="Materials needed for starter base"
                    className="w-auto h-auto max-w-full"
                    style={{ imageRendering: 'pixelated', maxHeight: '70vh' }}
                  />
                </div>
              </div>
            )}

            {/* Content Sections */}
            {selectedPost.content.sections.map((section, index) => (
              <div key={index} className="mb-6 bg-stone-700 p-6" style={{ boxShadow: '3px 3px 0 rgba(0,0,0,0.3)' }}>
                <h2 className="text-2xl font-bold text-white mb-3">{section.title}</h2>
                <p className="text-gray-200 leading-relaxed">{section.content}</p>
              </div>
            ))}

            {/* Start Tutorial Button */}
            <div className="mt-8 text-center">
              <a 
                href="/tutorial"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-lg transition"
                style={{ boxShadow: '4px 4px 0 #2d5016', fontFamily: 'monospace' }}
              >
                <span>Start Building Tutorial</span>
                <ArrowRight size={20} />
              </a>
            </div>
          </article>
        )}
      </main>

      {/* Footer - Only show if not on landing page */}
      {currentView !== 'landing' && (
        <footer className="bg-stone-900 mt-16" style={{ boxShadow: '0 -4px 0 rgba(0,0,0,0.3)' }}>
          <div className="max-w-6xl mx-auto px-4 py-6 text-center">
            <p className="text-gray-400 text-sm">© 2024 Minecraft Base Builder • Happy Building! ⛏️</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default MinecraftBlog;