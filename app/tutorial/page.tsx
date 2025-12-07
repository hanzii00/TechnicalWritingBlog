"use client";
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const tutorialSteps = [
  {
    step: 0,
    title: 'Materials',
    description: 'These are the materials you will need to build the starter base in Minecraft',
    images: ['../images/materials.jpg']
  },
  {
    step: 1,
    title: 'Frame Outline',
    description: 'Build a 5×5 frame while skipping all the outer-edge blocks.',
    images: ['../images/step1.jpg']
  },
  {
    step: 2,
    title: 'Build Upwards',
    description: 'Start the build by forming the foundation: stack three oak blocks upward in a single column.',
    images: ['../images/step2.jpg']
  },
  {
    step: 3,
    title: 'Build Up the Walls',
    description: 'Raise each corner column by stacking three oak logs upward, then fill in the sides with oak planks to form a 3-block-high wall around the frame.',
    images: ['../images/step3.jpg']
  },
  {
    step: 4,
    title: 'Glasses & Doors',
    description: 'Install the glass panes into the window openings, then place your door at the front entrance to complete the basic exterior.',
    images: ['../images/step4.1.jpg', '../images/step4.2.jpg']
  },
  {
    step: 5,
    title: 'Add a Roof',
    description: 'Cover the top of the build with a roof using oak slabs. Start from the outer edge and work your way inward until the entire top is fully sealed.',
    images: ['../images/step5.1.jpg', '../images/step5.2.jpg']
  },
  {
    step: 6,
    title: 'Exterior Details',
    description: 'Enhance the outside of your build by adding decorative elements such as trapdoors, buttons, tree leaved and fences to give the walls more depth and shape',
    images: ['../images/step6.1.jpg', '../images/step6.2.jpg']
  },
  {
    step: 7,
    title: 'Flooring',
    description: 'Fill the inside of the 5x5 hollow frame with flooring oak blocks.',
    images: ['../images/step7.jpg',]
  },
  {
    step: 8,
    title: 'Interior Design',
    description: 'Add interior design elements inside the structure, like furniture, decorations, and lighting.',
    images: ['../images/step8.1.jpg', '../images/step8.2.jpg']
  },
  {
    step: 9,
    title: 'FINAL LOOK',
    description: 'This is your Minecraft starter base, complete with a 5x5 hollow frame, flooring, and interior decorations!',
    images: ['../images/step9.1.jpg', '../images/step9.2.jpg', '../images/step9.3.jpg',  '../images/step9.4.jpg']
  }
];

const MinecraftTutorial: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [hoveredImageIndex, setHoveredImageIndex] = useState<number | null>(null);
  const [bgMusic, setBgMusic] = React.useState<HTMLAudioElement | null>(null);
  const [musicStarted, setMusicStarted] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [loadingProgress, setLoadingProgress] = React.useState(0);

  React.useEffect(() => {
    const existingMusic = (window as any).minecraftBgMusic;
    
    if (existingMusic) {
      setBgMusic(existingMusic);
      setMusicStarted(true);
    } else {
      const audio = new Audio('/sound/minecraft.mp3');
      audio.loop = true;
      audio.volume = 0;
      audio.muted = true;
      setBgMusic(audio);
      (window as any).minecraftBgMusic = audio;
      
      audio.play().then(() => {
        audio.muted = false;
        audio.volume = 0.7;
        setMusicStarted(true);
      }).catch(err => {
        console.log('Autoplay failed, will start on interaction:', err);
      });
    }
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
      audio.volume = 0.5;
      audio.play().catch(err => console.log('Audio play failed:', err));
    } catch (error) {
      console.log('Audio creation failed:', error);
    }
  };

  const goToNextStep = () => {
    playClickSound();
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPreviousStep = () => {
    playClickSound();
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const openImageModal = (imageSrc: string, index: number) => {
    playClickSound();
    setSelectedImage(imageSrc);
    setSelectedImageIndex(index);
  };

  const closeImageModal = () => {
    playClickSound();
    setSelectedImage(null);
  };

  const goToNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClickSound();
    const nextIndex = (selectedImageIndex + 1) % tutorialSteps[currentStep].images.length;
    setSelectedImageIndex(nextIndex);
    setSelectedImage(tutorialSteps[currentStep].images[nextIndex]);
  };

  const goToPreviousImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    playClickSound();
    const prevIndex = selectedImageIndex === 0 ? tutorialSteps[currentStep].images.length - 1 : selectedImageIndex - 1;
    setSelectedImageIndex(prevIndex);
    setSelectedImage(tutorialSteps[currentStep].images[prevIndex]);
  };

  const handleCloseTutorial = () => {
    playClickSound();
    setIsLoading(true);
    setLoadingProgress(0);
    
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            window.location.href = '/';
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
  };

  const progressPercentage = ((currentStep + 1) / tutorialSteps.length) * 100;

  const getStepNumber = () => {
    if (currentStep === 0) return 'Materials';
    return `Step ${currentStep}`;
  };

  const getTotalSteps = () => {
    return tutorialSteps.length - 1;
  };

  return (
    <div
      className="h-screen overflow-hidden"
      style={{
        backgroundImage: 'url(../images/background1.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(4px)'
        }}>
          <div className="text-center max-w-2xl w-full px-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-8" style={{
              fontFamily: 'monospace',
              textShadow: '4px 4px 0 #3F3F3F'
            }}>
              Saving world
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
                fontFamily: 'monospace'
              }}>
                {Math.round(loadingProgress)}%
              </p>
            </div>

            <p className="text-white text-lg" style={{
              fontFamily: 'monospace',
              color: '#AAAAAA'
            }}>
              Returning to main menu...
            </p>
          </div>
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.95)' }}
          onClick={closeImageModal}
        >
          <div className="relative max-w-full max-h-full">
            <button
              onClick={closeImageModal}
              className="absolute top-4 right-4 text-white font-bold px-6 py-3 text-lg z-10"
              style={{
                backgroundColor: '#8B8B8B',
                border: '3px solid',
                borderColor: '#373737 #FFFFFF #FFFFFF #373737',
                fontFamily: 'monospace',
                imageRendering: 'pixelated'
              }}
            >
              X
            </button>

            {tutorialSteps[currentStep].images.length > 1 && (
              <>
                <button
                  onClick={goToPreviousImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white font-bold px-6 py-3 text-lg z-10"
                  style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
                    fontFamily: 'monospace'
                  }}
                >
                  &lt;
                </button>
                <button
                  onClick={goToNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white font-bold px-6 py-3 text-lg z-10"
                  style={{
                    backgroundColor: '#8B8B8B',
                    border: '3px solid',
                    borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
                    fontFamily: 'monospace'
                  }}
                >
                  &gt;
                </button>
              </>
            )}

            <img
              src={selectedImage}
              alt="Full view"
              className="max-w-full max-h-screen object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="h-full overflow-hidden flex items-center justify-center p-4">
        <div className="w-full max-w-4xl" style={{ height: 'calc(100vh - 2rem)' }}>
          {/* Minecraft-style window */}
          <div className="h-full flex flex-col" style={{
            backgroundColor: '#C6C6C6',
            border: '4px solid',
            borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
            boxShadow: '0 0 0 2px #000000'
          }}>
            {/* Title Bar */}
            <div className="flex items-center justify-between px-3 py-2" style={{
              background: 'linear-gradient(180deg, #5A5A5A 0%, #3C3C3C 100%)',
              borderBottom: '2px solid #000000'
            }}>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-600" style={{
                  border: '2px solid',
                  borderColor: '#00AA00 #005500 #005500 #00AA00',
                  imageRendering: 'pixelated'
                }}></div>
                <h1 className="text-white font-bold" style={{
                  fontFamily: 'monospace',
                  fontSize: '16px',
                  textShadow: '2px 2px 0 #000000'
                }}>
                  Building Tutorial - {getStepNumber()}/{getTotalSteps()}
                </h1>
              </div>

              {/* Close Button */}
              <button
                onClick={handleCloseTutorial}
                className="w-8 h-8 flex items-center justify-center font-bold text-white hover:bg-red-600 transition"
                style={{
                  backgroundColor: '#8B8B8B',
                  border: '2px solid',
                  borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
                  fontFamily: 'monospace',
                  fontSize: '16px'
                }}
                title="Close Tutorial"
              >
                ✕
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-hidden p-4 flex flex-col" style={{ backgroundColor: '#C6C6C6', minHeight: 0 }}>
              {/* Minecraft Loading Bar */}
              <div className="mb-6" style={{ flexShrink: 0 }}>
                <div className="text-center mb-3">
                  <p className="font-bold text-lg" style={{
                    fontFamily: 'monospace',
                    color: '#FFFFFF',
                    textShadow: '3px 3px 0 #3F3F3F'
                  }}>
                    {tutorialSteps[currentStep].title}
                  </p>
                </div>

                {/* Minecraft-style progress bar */}
                <div className="mx-auto max-w-md">
                  <div className="h-8 relative" style={{
                    backgroundColor: '#000000',
                    border: '2px solid #000000'
                  }}>
                    {/* Background (empty part) */}
                    <div className="absolute inset-0" style={{
                      background: 'repeating-linear-gradient(90deg, #222222 0px, #222222 4px, #1a1a1a 4px, #1a1a1a 8px)'
                    }}></div>

                    {/* Progress (filled part) */}
                    <div
                      className="absolute inset-y-0 left-0 transition-all duration-500"
                      style={{
                        width: `${progressPercentage}%`,
                        background: 'repeating-linear-gradient(90deg, #00FF00 0px, #00FF00 4px, #00AA00 4px, #00AA00 8px)',
                        boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -2px 0 rgba(0,0,0,0.3)'
                      }}
                    ></div>
                  </div>
                  <p className="text-center mt-2 font-bold" style={{
                    fontFamily: 'monospace',
                    color: '#3F3F3F',
                    fontSize: '14px'
                  }}>
                    {Math.round(progressPercentage)}%
                  </p>
                </div>
              </div>

              {/* Step Content */}
              <div className="p-4" style={{
                backgroundColor: '#8B8B8B',
                border: '3px solid',
                borderColor: '#373737 #FFFFFF #FFFFFF #373737',
                flex: '1',
                display: 'flex',
                flexDirection: 'column',
                minHeight: 0
              }}>
                {/* Images */}
                <div className="mb-4 p-2 overflow-y-auto" style={{
                  backgroundColor: '#000000',
                  flex: '1',
                  minHeight: 0
                }}>
                  <div className={`grid gap-2 h-full ${
                    tutorialSteps[currentStep].images.length === 1 ? 'grid-cols-1' :
                    tutorialSteps[currentStep].images.length === 2 ? 'grid-cols-1 md:grid-cols-2' :
                    tutorialSteps[currentStep].images.length === 3 ? 'grid-cols-1 md:grid-cols-3' :
                    tutorialSteps[currentStep].images.length === 4 ? 'grid-cols-2' :
                    'grid-cols-1 md:grid-cols-2'
                  }`}>
                    {tutorialSteps[currentStep].images.map((imageSrc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-center cursor-pointer"
                        style={{
                          backgroundColor: '#3C3C3C',
                          padding: '4px',
                          border: hoveredImageIndex === index ? '2px solid #FFFFFF' : '2px solid #000000',
                          minHeight: '150px'
                        }}
                        onMouseEnter={() => setHoveredImageIndex(index)}
                        onMouseLeave={() => setHoveredImageIndex(null)}
                        onClick={() => openImageModal(imageSrc, index)}
                      >
                        <img
                          src={imageSrc}
                          alt={`Step ${tutorialSteps[currentStep].step} - Image ${index + 1}`}
                          className="w-full h-full object-contain"
                          style={{ imageRendering: 'pixelated' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Description */}
                {tutorialSteps[currentStep].description && (
                  <p className="text-white font-bold leading-relaxed" style={{
                    fontFamily: 'monospace',
                    textShadow: '2px 2px 0 #3F3F3F',
                    fontSize: '14px'
                  }}>
                    {tutorialSteps[currentStep].description}
                  </p>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={goToPreviousStep}
                  disabled={currentStep === 0}
                  className="px-6 py-3 font-bold text-white flex-1"
                  style={{
                    backgroundColor: currentStep === 0 ? '#5A5A5A' : '#8B8B8B',
                    border: '3px solid',
                    borderColor: currentStep === 0
                      ? '#3C3C3C #8B8B8B #8B8B8B #3C3C3C'
                      : '#FFFFFF #373737 #373737 #FFFFFF',
                    fontFamily: 'monospace',
                    textShadow: '2px 2px 0 #3F3F3F',
                    cursor: currentStep === 0 ? 'not-allowed' : 'pointer'
                  }}
                >
                  &lt; Previous
                </button>
                {currentStep < tutorialSteps.length - 1 ? (
                  <button
                    onClick={goToNextStep}
                    className="px-6 py-3 font-bold text-white flex-1"
                    style={{
                      backgroundColor: '#8B8B8B',
                      border: '3px solid',
                      borderColor: '#FFFFFF #373737 #373737 #FFFFFF',
                      fontFamily: 'monospace',
                      textShadow: '2px 2px 0 #3F3F3F'
                    }}
                  >
                    Next &gt;
                  </button>
                ) : (
                  <div
                    className="px-6 py-3 font-bold text-white flex-1 text-center"
                    style={{
                      backgroundColor: '#00AA00',
                      border: '3px solid',
                      borderColor: '#00FF00 #005500 #005500 #00FF00',
                      fontFamily: 'monospace',
                      textShadow: '2px 2px 0 #3F3F3F'
                    }}
                  >
                    ✓ Complete!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MinecraftTutorial;