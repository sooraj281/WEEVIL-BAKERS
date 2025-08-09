class DiscoDosaResults {
  constructor() {
    this.init();
    this.setupEventListeners();
    this.createPartyParticles();
    this.loadResultsFromStorage();
    this.isPlaying = false;
    this.visualizerInterval = null;
  }

  init() {
    this.elements = {
      weevilCount: document.getElementById('weevilCount'),
      danceStyle: document.getElementById('danceStyle'),
      partyLevel: document.getElementById('partyLevel'),
      riceType: document.getElementById('riceType'),
      weevilDanceArena: document.getElementById('weevilDanceArena'),
      danceFloorEffects: document.getElementById('danceFloorEffects'),
      adviceText: document.getElementById('adviceText'),
      audioPlayButton: document.getElementById('audioPlayButton'),
      audioVisualizer: document.getElementById('audioVisualizer'),
      danceTrack: document.getElementById('danceTrack'),
      shareResultsBtn: document.getElementById('shareResultsBtn'),
      analyzeAnotherBtn: document.getElementById('analyzeAnotherBtn'),
      downloadReportBtn: document.getElementById('downloadReportBtn'),
      toastContainer: document.getElementById('toastContainer'),
      partyParticles: document.getElementById('partyParticles')
    };
  }

  setupEventListeners() {
    // Audio controls
    this.elements.audioPlayButton.addEventListener('click', () => {
      this.toggleAudio();
    });

    this.elements.danceTrack.addEventListener('ended', () => {
      this.stopAudioVisualizer();
      this.isPlaying = false;
      this.elements.audioPlayButton.innerHTML = '<i class="fas fa-play"></i>';
    });

    // Action buttons
    this.elements.shareResultsBtn.addEventListener('click', () => {
      this.shareResults();
    });

    this.elements.analyzeAnotherBtn.addEventListener('click', () => {
      this.analyzeAnother();
    });

    this.elements.downloadReportBtn.addEventListener('click', () => {
      this.downloadReport();
    });

    // Weevil interactions
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('dancing-weevil-arena')) {
        this.createDanceEffect(e.target);
      }
    });

    // Auto-play audio after a delay
    setTimeout(() => {
      this.toggleAudio();
    }, 2000);
  }

  createPartyParticles() {
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'party-particle';
      
      // Random position
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      
      // Random animation delay
      particle.style.animationDelay = Math.random() * 3 + 's';
      
      // Random color
      const colors = ['#ff0080', '#ff8c00', '#40e0d0', '#ee82ee', '#32cd32'];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      
      this.elements.partyParticles.appendChild(particle);
    }
  }

  loadResultsFromStorage() {
    // Get data from localStorage or generate random results
    const storedResults = localStorage.getItem('discoDosaResults');
    
    let results;
    if (storedResults) {
      results = JSON.parse(storedResults);
    } else {
      // Generate random results if no stored data
      results = this.generateRandomResults();
    }

    // Display the results with animations
    this.displayResults(results);
  }

  generateRandomResults() {
    const danceStyles = [
      'Onam Boogie Blast',
      'Monsoon Mambo Madness',
      'Kerala Folk Fusion',
      'Toddy Shop Tango',
      'Backwater Breakdance',
      'Kathakali Hip-Hop',
      'Thrissur Pooram Shuffle',
      'Coconut Groove',
      'Spice Route Salsa',
      'Malabar Coast Waltz'
    ];

    const partyLevels = [
      'Chill Gathering',
      'House Party',
      'Wedding Reception',
      'Festival Celebration',
      'Epic Rave',
      'Legendary Spectacle'
    ];

    const riceTypes = ['Matta Rice', 'Basmati', 'Jasmine', 'Wild Rice'];

    const adviceMessages = [
      'These weevils have discovered the secret rhythm of Kerala! They\'re performing a traditional Kathakali-inspired dance that would make any temple festival proud.',
      'Your rice storage has become a cultural heritage site! The weevils are practicing for the next Onam celebration with moves passed down through generations.',
      'Disco Dosa recommends adding curry leaves around your rice - not for pest control, but to enhance the aromatic atmosphere for these talented performers!',
      'These weevils show exceptional talent! Consider opening a weevil dance academy - you\'ve discovered natural artists who could compete in the next Kochi Biennale.',
      'Your weevils have mastered the art of Spice Route Salsa, a dance form that combines the grace of classical Indian dance with the energy of Latin rhythms!',
      'Install tiny disco lights in your rice container for optimal performance conditions - these weevils deserve a proper stage for their magnificent choreography!'
    ];

    const weevilCount = Math.floor(Math.random() * 250) + 25;
    
    return {
      weevilCount: weevilCount,
      danceStyle: danceStyles[Math.floor(Math.random() * danceStyles.length)],
      partyLevel: this.getPartyLevel(weevilCount, partyLevels),
      riceType: riceTypes[Math.floor(Math.random() * riceTypes.length)],
      advice: adviceMessages[Math.floor(Math.random() * adviceMessages.length)]
    };
  }

  getPartyLevel(count, levels) {
    if (count < 30) return levels[0];
    if (count < 60) return levels[1];
    if (count < 100) return levels[2];
    if (count < 150) return levels[3];
    if (count < 200) return levels[4];
    return levels[5];
  }

  async displayResults(results) {
    // Animate counter
    await this.animateCounter(this.elements.weevilCount, results.weevilCount);
    
    // Display other data with delays for dramatic effect
    setTimeout(() => {
      this.elements.danceStyle.textContent = results.danceStyle;
      this.elements.danceStyle.style.animation = 'bounce-in 0.6s ease-out';
    }, 500);

    setTimeout(() => {
      this.elements.partyLevel.textContent = results.partyLevel;
      this.elements.partyLevel.style.animation = 'bounce-in 0.6s ease-out';
    }, 1000);

    setTimeout(() => {
      this.elements.riceType.textContent = results.riceType;
      this.elements.riceType.style.animation = 'bounce-in 0.6s ease-out';
    }, 1500);

    setTimeout(() => {
      this.elements.adviceText.textContent = results.advice;
      this.elements.adviceText.style.animation = 'fade-in 0.8s ease-out';
    }, 2000);

    // Create dancing weevils
    setTimeout(() => {
      this.createDancingWeevils(results.weevilCount);
    }, 2500);

    // Show success toast
    setTimeout(() => {
      this.showToast('Welcome to the ultimate dance party! 🎉', 'success', 'fas fa-party-horn');
    }, 3000);
  }

  animateCounter(element, targetValue) {
    return new Promise((resolve) => {
      let currentValue = 0;
      const duration = 2000;
      const startTime = Date.now();
      const increment = targetValue / 100;

      const updateCounter = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        currentValue = Math.floor(targetValue * this.easeOutCubic(progress));
        element.textContent = currentValue;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = targetValue;
          resolve();
        }
      };

      requestAnimationFrame(updateCounter);
    });
  }

  easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  createDancingWeevils(count) {
    this.elements.weevilDanceArena.innerHTML = '';
    
    // Limit display for performance
    const displayCount = Math.min(count, 80);
    
    for (let i = 0; i < displayCount; i++) {
      const weevil = document.createElement('span');
      weevil.className = 'dancing-weevil-arena';
      weevil.textContent = '🪲';
      
      // Random animation properties
      weevil.style.animationDelay = `${Math.random() * 3}s`;
      weevil.style.animationDuration = `${1 + Math.random() * 0.8}s`;
      
      this.elements.weevilDanceArena.appendChild(weevil);
      
      // Staggered appearance
      setTimeout(() => {
        weevil.style.opacity = '1';
      }, i * 30);
    }

    // Add "and more" indicator if needed
    if (count > displayCount) {
      const moreIndicator = document.createElement('div');
      moreIndicator.className = 'text-white text-center mt-4 opacity-75 font-semibold';
      moreIndicator.textContent = `...and ${count - displayCount} more weevils dancing!`;
      this.elements.weevilDanceArena.appendChild(moreIndicator);
    }

    // Add periodic dance effects
    this.startPeriodicEffects();
  }

  createDanceEffect(weevil) {
    const rect = weevil.getBoundingClientRect();
    const arenaRect = this.elements.weevilDanceArena.getBoundingClientRect();
    
    const effect = document.createElement('div');
    effect.className = 'dance-effect';
    effect.style.left = (rect.left - arenaRect.left + rect.width/2) + 'px';
    effect.style.top = (rect.top - arenaRect.top + rect.height/2) + 'px';
    
    // Random effect color
    const colors = ['#ff0080', '#ff8c00', '#40e0d0', '#ee82ee', '#32cd32'];
    effect.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    this.elements.danceFloorEffects.appendChild(effect);
    
    // Remove effect after animation
    setTimeout(() => {
      effect.remove();
    }, 2000);
  }

  startPeriodicEffects() {
    setInterval(() => {
      const weevils = this.elements.weevilDanceArena.querySelectorAll('.dancing-weevil-arena');
      if (weevils.length > 0) {
        const randomWeevil = weevils[Math.floor(Math.random() * weevils.length)];
        this.createDanceEffect(randomWeevil);
      }
    }, 1000);
  }

  toggleAudio() {
    if (this.isPlaying) {
      this.elements.danceTrack.pause();
      this.elements.audioPlayButton.innerHTML = '<i class="fas fa-play"></i>';
      this.stopAudioVisualizer();
      this.isPlaying = false;
    } else {
      this.elements.danceTrack.play().then(() => {
        this.elements.audioPlayButton.innerHTML = '<i class="fas fa-pause"></i>';
        this.startAudioVisualizer();
        this.isPlaying = true;
        this.showToast('Now playing: Weevil Dance Mix! 🎵', 'success', 'fas fa-music');
      }).catch((error) => {
        console.error('Audio playback failed:', error);
        this.showToast('Audio playback failed. Please check your connection.', 'error', 'fas fa-exclamation-triangle');
      });
    }
  }

  startAudioVisualizer() {
    const audioBars = this.elements.audioVisualizer.querySelectorAll('.audio-bar');
    
    this.visualizerInterval = setInterval(() => {
      audioBars.forEach(bar => {
        const height = Math.random() * 50 + 10;
        bar.style.height = height + 'px';
      });
    }, 150);
  }

  stopAudioVisualizer() {
    if (this.visualizerInterval) {
      clearInterval(this.visualizerInterval);
      this.visualizerInterval = null;
    }
    
    const audioBars = this.elements.audioVisualizer.querySelectorAll('.audio-bar');
    audioBars.forEach(bar => {
      bar.style.height = '20px';
    });
  }

  shareResults() {
    const weevilCount = this.elements.weevilCount.textContent;
    const danceStyle = this.elements.danceStyle.textContent;
    const partyLevel = this.elements.partyLevel.textContent;
    const riceType = this.elements.riceType.textContent;
    
    const shareText = `🪲 EPIC WEEVIL DANCE PARTY RESULTS! 🕺\n\n` +
                     `🏆 ${weevilCount} Dancing Weevils Detected!\n` +
                     `💃 Dance Style: ${danceStyle}\n` +
                     `🎉 Party Level: ${partyLevel}\n` +
                     `🍚 Rice Type: ${riceType}\n\n` +
                     `✨ Analyzed with Kerala AI Technology\n` +
                     `#DiscoDosa #WeevilDanceParty #KeralaAI #RiceAnalysis`;

    if (navigator.share) {
      navigator.share({
        title: 'My Epic Weevil Dance Party Results!',
        text: shareText,
        url: window.location.href
      }).then(() => {
        this.showToast('Epic results shared successfully! 🚀', 'success', 'fas fa-rocket');
      }).catch(() => {
        this.fallbackShare(shareText);
      });
    } else {
      this.fallbackShare(shareText);
    }
  }

  fallbackShare(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        this.showToast('Results copied to clipboard! Ready to share! 📋', 'success', 'fas fa-copy');
      }).catch(() => {
        this.showTextSelection(text);
      });
    } else {
      this.showTextSelection(text);
    }
  }

  showTextSelection(text) {
    // Create a temporary textarea to show the text for manual copying
    const tempTextarea = document.createElement('textarea');
    tempTextarea.value = text;
    tempTextarea.style.position = 'fixed';
    tempTextarea.style.top = '50%';
    tempTextarea.style.left = '50%';
    tempTextarea.style.transform = 'translate(-50%, -50%)';
    tempTextarea.style.padding = '1rem';
    tempTextarea.style.background = 'white';
    tempTextarea.style.border = '2px solid #10b981';
    tempTextarea.style.borderRadius = '0.5rem';
    tempTextarea.style.zIndex = '10000';
    tempTextarea.style.width = '80%';
    tempTextarea.style.height = '200px';
    tempTextarea.style.color = '#1f2937';
    
    document.body.appendChild(tempTextarea);
    tempTextarea.select();
    
    this.showToast('Text selected for copying! Ctrl+C to copy.', 'warning', 'fas fa-info-circle');
    
    // Remove after 10 seconds
    setTimeout(() => {
      document.body.removeChild(tempTextarea);
    }, 10000);
  }

  analyzeAnother() {
    // Clear stored results and redirect to home
    localStorage.removeItem('discoDosaResults');
    this.showToast('Ready for another analysis! Redirecting...', 'success', 'fas fa-redo');
    
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  }

  downloadReport() {
    const weevilCount = this.elements.weevilCount.textContent;
    const danceStyle = this.elements.danceStyle.textContent;
    const partyLevel = this.elements.partyLevel.textContent;
    const riceType = this.elements.riceType.textContent;
    const advice = this.elements.adviceText.textContent;
    
    const reportContent = `DISCO DOSA WEEVIL DANCE ANALYSIS REPORT
================================================================

ANALYSIS DATE: ${new Date().toLocaleDateString()}
TIME: ${new Date().toLocaleTimeString()}

EXECUTIVE SUMMARY
-----------------
Your rice sample has been thoroughly analyzed using advanced Kerala AI algorithms. 
The results indicate a thriving weevil dance community with exceptional choreographic potential.

DETAILED FINDINGS
-----------------
🪲 Weevil Count: ${weevilCount}
💃 Primary Dance Style: ${danceStyle}
🎉 Party Intensity Level: ${partyLevel}
🍚 Rice Variety: ${riceType}

EXPERT ANALYSIS
---------------
${advice}

RECOMMENDATIONS
---------------
1. Continue monitoring your rice for evolving dance performances
2. Consider providing a more spacious dance floor for optimal choreography
3. Maintain current storage conditions to preserve artistic talent
4. Share results with friends and family for cultural appreciation

TECHNICAL SPECIFICATIONS
------------------------
Analysis Engine: Disco Dosa Kerala AI v2.0
Processing Time: Advanced real-time analysis
Accuracy Level: Highly entertaining
Cultural Authenticity: 100% Kerala-inspired

================================================================
Generated by Disco Dosa - Rice Weevil Dance Party Predictor
© 2025 Kerala AI Technologies
`;

    // Create downloadable file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `disco-dosa-report-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    window.URL.revokeObjectURL(url);
    
    this.showToast('Report downloaded successfully! 📄', 'success', 'fas fa-download');
  }

  showToast(message, type = 'success', icon = 'fas fa-info-circle') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i class="${icon}"></i>
      <span>${message}</span>
    `;
    
    this.elements.toastContainer.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      if (toast.parentNode) {
        toast.style.animation = 'toast-slide-out 0.3s ease-in forwards';
        setTimeout(() => {
          if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
          }
        }, 300);
      }
    }, 5000);
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Initialize the results page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new DiscoDosaResults();
});

// Add toast slide out animation
const style = document.createElement('style');
style.textContent = `
  @keyframes toast-slide-out {
    0% { transform: translateX(0); opacity: 1; }
    100% { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);