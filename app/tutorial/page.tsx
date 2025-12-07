"use client";
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Tutorial steps data
const tutorialSteps = [
  {
    step: 1,
    title: 'Gather Materials',
    description: 'Collect wood, cobblestone, and torches. You\'ll need at least 64 blocks for your base.',
    images: ['../images/step1.jpg']
  },
  {
    step: 2,
    title: 'Find a Location',
    description: 'Look for a flat area near trees and water. Make sure it\'s well-lit to prevent mob spawns.',
    images: ['../images/step2.jpg']
  },
  {
    step: 3,
    title: 'Create the 4x4 Frame',
    description: 'Place blocks in a 4x4 square on the ground. This will be your base foundation.',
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

  const goToNextStep = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };
  const goToPreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const openImageModal = (imageSrc: string, index: number) => {
    setSelectedImage(imageSrc);
    setSelectedImageIndex(index);
  };

  const goToNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (selectedImageIndex + 1) % tutorialSteps[currentStep].images.length;
    setSelectedImageIndex(nextIndex);
    setSelectedImage(tutorialSteps[currentStep].images[nextIndex]);
  };

  const goToPreviousImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = selectedImageIndex === 0 ? tutorialSteps[currentStep].images.length - 1 : selectedImageIndex - 1;
    setSelectedImageIndex(prevIndex);
    setSelectedImage(tutorialSteps[currentStep].images[prevIndex]);
  };

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-b from-blue-400 via-green-400 to-green-600" style={{
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 16px, rgba(0,0,0,.05) 16px, rgba(0,0,0,.05) 17px), repeating-linear-gradient(90deg, transparent, transparent 16px, rgba(0,0,0,.05) 16px, rgba(0,0,0,.05) 17px)'
    }}>
      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-full max-h-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 bg-red-600 hover:bg-red-500 text-white font-bold px-4 py-2 text-lg z-10"
              style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.5)', fontFamily: 'monospace' }}
            >
              ✕ Close
            </button>
            
            {tutorialSteps[currentStep].images.length > 1 && (
              <>
                <button
                  onClick={goToPreviousImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-stone-700 hover:bg-stone-600 text-white font-bold px-4 py-2 text-lg z-10"
                  style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.5)', fontFamily: 'monospace' }}
                >
                  ← Prev
                </button>
                <button
                  onClick={goToNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-stone-700 hover:bg-stone-600 text-white font-bold px-4 py-2 text-lg z-10"
                  style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.5)', fontFamily: 'monospace' }}
                >
                  Next →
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

      {/* Navigation */}
      <nav className="bg-stone-800" style={{ boxShadow: '0 4px 0 rgba(0,0,0,0.3)' }}>
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-600" style={{ boxShadow: '2px 2px 0 #2d5016' }}>
                <div className="w-full h-full bg-green-700 flex items-center justify-center">
                  <div className="w-6 h-6 bg-green-900"></div>
                </div>
              </div>
              <h1 className="text-lg font-bold text-white" style={{ textShadow: '2px 2px 0 rgba(0,0,0,0.6)', fontFamily: 'monospace' }}>Minecraft Base Builder</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="h-[calc(100vh-64px)] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-4 h-full flex flex-col">
          <div className="bg-stone-800 p-4 flex-1 flex flex-col overflow-hidden" style={{ boxShadow: '0 4px 0 rgba(0,0,0,0.3)' }}>
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center" style={{ textShadow: '3px 3px 0 rgba(0,0,0,0.6)', fontFamily: 'monospace' }}>
              Step-by-Step Building Tutorial
            </h1>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-300 font-bold text-sm">Progress</span>
                <span className="text-gray-300 font-bold text-sm">{currentStep + 1} / {tutorialSteps.length}</span>
              </div>
              <div className="w-full h-3 bg-stone-700" style={{ boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)' }}>
                <div 
                  className="h-full bg-green-600 transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / tutorialSteps.length) * 100}%`, boxShadow: '2px 0 0 #2d5016' }}
                ></div>
              </div>
            </div>

            {/* Current Step */}
            <div className="bg-stone-700 p-4 mb-4 flex-1 flex flex-col overflow-hidden" style={{ boxShadow: '4px 4px 0 rgba(0,0,0,0.3)' }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-green-600 text-white font-bold px-3 py-1 text-lg" style={{ boxShadow: '2px 2px 0 #2d5016', fontFamily: 'monospace' }}>
                  Step {tutorialSteps[currentStep].step}
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-white">{tutorialSteps[currentStep].title}</h2>
              </div>
              
              <div className={`bg-stone-900 p-3 mb-3 ${currentStep === 8 ? 'overflow-y-auto' : ''}`} style={{ boxShadow: '3px 3px 0 rgba(0,0,0,0.3)', maxHeight: '50vh' }}>
                <div className={`grid gap-2 h-full ${
                  tutorialSteps[currentStep].images.length === 1 ? 'grid-cols-1' :
                  tutorialSteps[currentStep].images.length === 2 ? 'md:grid-cols-2 grid-cols-1' :
                  tutorialSteps[currentStep].images.length === 3 ? 'md:grid-cols-3 grid-cols-1' :
                  'md:grid-cols-2 grid-cols-1'
                }`}>
                  {tutorialSteps[currentStep].images.map((imageSrc, index) => (
                    <div 
                      key={index} 
                      className="flex items-center justify-center bg-stone-800 p-2 cursor-pointer hover:bg-stone-700 transition relative"
                      style={{ maxHeight: '45vh' }}
                      onMouseEnter={() => setHoveredImageIndex(index)}
                      onMouseLeave={() => setHoveredImageIndex(null)}
                    >
                      <img
                        src={imageSrc}
                        alt={`Step ${tutorialSteps[currentStep].step} - Image ${index + 1}`}
                        className="w-full h-full object-contain"
                        style={{ imageRendering: 'pixelated', maxHeight: '40vh' }}
                        onClick={() => openImageModal(imageSrc, index)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-gray-200 text-base leading-relaxed">{tutorialSteps[currentStep].description}</p>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={goToPreviousStep}
                disabled={currentStep === 0}
                className={`px-5 py-2 font-bold transition text-sm ${
                  currentStep === 0 
                    ? 'bg-stone-600 text-gray-400 cursor-not-allowed' 
                    : 'bg-stone-700 hover:bg-stone-600 text-white'
                }`}
                style={{ boxShadow: '2px 2px 0 rgba(0,0,0,0.3)', fontFamily: 'monospace' }}
              >
                ← Previous
              </button>

              {currentStep < tutorialSteps.length - 1 ? (
                <button
                  onClick={goToNextStep}
                  className="px-5 py-2 bg-green-600 hover:bg-green-500 text-white font-bold transition text-sm"
                  style={{ boxShadow: '2px 2px 0 #2d5016', fontFamily: 'monospace' }}
                >
                  Next →
                </button>
              ) : (
                <div className="px-5 py-2 bg-green-600 text-white font-bold text-sm inline-flex items-center gap-2"
                  style={{ boxShadow: '2px 2px 0 #2d5016', fontFamily: 'monospace' }}>
                  <span>Complete! 🎉</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MinecraftTutorial;