class DiscoDosaApp {
  constructor() {
    this.init();
    this.setupEventListeners();
    this.createParticles();
    this.selectedRiceType = 'matta';
    this.isPlaying = false;
    this.loadingSteps = [
      { message: 'Initializing Kerala AI algorithms...', duration: 1000 },
      { message: 'Syncing weevil moves with Kathakali rhythms...', duration: 1200 },
      { message: 'Calibrating Sambar Dance Matrix...', duration: 1000 },
      { message: 'Consulting Disco Dosa\'s Thrissur dance guru...', duration: 1500 },
      { message: 'Checking if weevils prefer matta or basmati beats...', duration: 1000 },
      { message: 'Scanning for Onam pookalam party vibes...', duration: 800 },
      { message: 'Finalizing weevil choreography assessment...', duration: 700 }
    ];
    
    this.danceStyles = [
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
    
    this.partyLevels = [
      'Chill Gathering',
      'House Party',
      'Wedding Reception',
      'Festival Celebration',
      'Epic Rave',
      'Legendary Spectacle'
    ];
    
    this.adviceMessages = [
      'Sprinkle curry leaves around your rice to boost weevil choreography! The aromatic compounds enhance their rhythm.',
      'Your weevils show exceptional talent! Consider enrolling them in the Thrissur School of Performing Arts.',
      'Disco Dosa recommends playing Ilaiyaraaja classics to inspire these talented arthropods.',
      'These weevils have serious moves! They\'re ready for the next Kochi Biennale performance.',
      'Trade your rice for appam - these weevils are too good for storage, they need the stage!',
      'Add a pinch of turmeric for that golden glow during their evening performances.',
      'Your rice storage has become a cultural heritage site! Contact Kerala Tourism immediately.',
      'These weevils are practicing for the next Onam celebration - respect their dedication!',
      'Install tiny disco lights in your rice container for optimal performance conditions.',
      'Consider opening a weevil dance academy - you\'ve discovered natural talent!'
    ];
  }

  init() {
    this.elements = {
      uploadZone: document.getElementById('uploadZone'),
      uploadOverlay: document.getElementById('uploadOverlay'),
      fileInput: document.getElementById('riceImage'),
      filePreview: document.getElementById('filePreview'),
      previewImage: document.getElementById('previewImage'),
      fileName: document.getElementById('fileName'),
      fileSize: document.getElementById('fileSize'),
      removeFile: document.getElementById('removeFile'),
      predictButton: document.getElementById('predictButton'),
      buttonContent: document.querySelector('.button-content'),
      buttonLoader: document.querySelector('.button-loader'),
      loadingSection: document.getElementById('loadingSection'),
      progressFill: document.getElementById('progressFill'),
      progressPercentage: document.getElementById('progressPercentage'),
      loadingTitle: document.getElementById('loadingTitle'),
      loadingMessage: document.getElementById('loadingMessage'),
      resultsSection: document.getElementById('resultsSection'),
      weevilCount: document.getElementById('weevilCount'),
      danceStyle: document.getElementById('danceStyle'),
      partyLevel: document.getElementById('partyLevel'),
      weevilContainer: document.getElementById('weevilContainer'),
      adviceText: document.getElementById('adviceText'),
      playButton: document.getElementById('playButton'),
      danceTrack: document.getElementById('danceTrack'),
      shareButton: document.getElementById('shareButton'),
      analyzeAgainButton: document.getElementById('analyzeAgainButton'),
      toastContainer: document.getElementById('toastContainer'),
      riceOptions: document.querySelectorAll('.rice-option')
    };
  }

  setupEventListeners() {
    // File upload events
    this.elements.uploadZone.addEventListener('click', () => {
      this.elements.fileInput.click();
    });

    this.elements.fileInput.addEventListener('change', (e) => {
      this.handleFileSelect(e.target.files[0]);
    });

    // Drag and drop events
    this.elements.uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.elements.uploadZone.classList.add('drag-over');
    });

    this.elements.uploadZone.addEventListener('dragleave', (e) => {
      e.preventDefault();
      this.elements.uploadZone.classList.remove('drag-over');
    });

    this.elements.uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      this.elements.uploadZone.classList.remove('drag-over');
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        this.handleFileSelect(files[0]);
      }
    });

    // Remove file
    this.elements.removeFile.addEventListener('click', (e) => {
      e.stopPropagation();
      this.clearFilePreview();
    });

    // Rice type selection
    this.elements.riceOptions.forEach(option => {
      option.addEventListener('click', () => {
        this.elements.riceOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        this.selectedRiceType = option.dataset.type;
        this.showToast('Rice type updated!', 'success', 'fas fa-check-circle');
      });
    });

    // Predict button
    this.elements.predictButton.addEventListener('click', () => {
      this.startAnalysis();
    });

    // Audio controls
    this.elements.playButton.addEventListener('click', () => {
      this.toggleAudio();
    });

    this.elements.danceTrack.addEventListener('ended', () => {
      this.isPlaying = false;
      this.elements.playButton.innerHTML = '<i class="fas fa-play"></i>';
    });

    // Action buttons
    this.elements.shareButton.addEventListener('click', () => {
      this.shareResults();
    });

    this.elements.analyzeAgainButton.addEventListener('click', () => {
      this.resetApp();
    });

    // Keyboard accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target === this.elements.uploadZone) {
        this.elements.fileInput.click();
      }
    });
  }

  createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      // Random position
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      
      // Random animation delay
      particle.style.animationDelay = Math.random() * 6 + 's';
      
      // Random color variation
      const colors = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      
      particlesContainer.appendChild(particle);
    }
  }

  handleFileSelect(file) {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      this.showToast('Please select a valid image file!', 'error', 'fas fa-exclamation-triangle');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      this.showToast('File size too large! Please select an image under 10MB.', 'error', 'fas fa-exclamation-triangle');
      return;
    }

    // Show file preview
    const reader = new FileReader();
    reader.onload = (e) => {
      this.elements.previewImage.src = e.target.result;
      this.elements.fileName.textContent = file.name;
      this.elements.fileSize.textContent = this.formatFileSize(file.size);
      this.elements.filePreview.classList.remove('hidden');
      this.showToast('Image uploaded successfully!', 'success', 'fas fa-check-circle');
    };
    reader.readAsDataURL(file);
  }

  clearFilePreview() {
    this.elements.filePreview.classList.add('hidden');
    this.elements.fileInput.value = '';
    this.showToast('Image removed', 'warning', 'fas fa-info-circle');
  }

  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  async startAnalysis() {
    // Hide results and show loading
    this.elements.resultsSection.classList.add('hidden');
    this.elements.loadingSection.classList.remove('hidden');
    
    // Update button state
    this.elements.buttonContent.classList.add('hidden');
    this.elements.buttonLoader.classList.remove('hidden');
    this.elements.predictButton.disabled = true;

    // Reset progress
    this.elements.progressFill.style.width = '0%';
    this.elements.progressPercentage.textContent = '0%';

    // Run loading animation
    await this.runLoadingSequence();

    // Generate results and store them for the results page
    const results = this.generateResults();
    
    // Store results in localStorage for the results page
    localStorage.setItem('discoDosaResults', JSON.stringify(results));

    // Show completion message and redirect
    this.elements.loadingTitle.textContent = 'Analysis Complete!';
    this.elements.loadingMessage.textContent = 'Redirecting to your dance floor...';
    
    // Wait a moment then redirect to results page
    await this.delay(1500);
    window.location.href = 'results.html';
  }

  async runLoadingSequence() {
    let totalProgress = 0;
    const progressIncrement = 100 / this.loadingSteps.length;

    for (let i = 0; i < this.loadingSteps.length; i++) {
      const step = this.loadingSteps[i];
      
      this.elements.loadingTitle.textContent = `Step ${i + 1} of ${this.loadingSteps.length}`;
      this.elements.loadingMessage.textContent = step.message;

      // Animate progress
      totalProgress += progressIncrement;
      this.animateProgress(totalProgress);

      // Wait for step duration
      await this.delay(step.duration);
    }

    // Ensure progress reaches 100%
    this.animateProgress(100);
    await this.delay(500);
  }

  animateProgress(targetPercentage) {
    const currentPercentage = parseFloat(this.elements.progressFill.style.width) || 0;
    const increment = (targetPercentage - currentPercentage) / 20;

    let currentValue = currentPercentage;
    const animateStep = () => {
      currentValue += increment;
      if (currentValue >= targetPercentage) {
        currentValue = targetPercentage;
      }

      this.elements.progressFill.style.width = currentValue + '%';
      this.elements.progressPercentage.textContent = Math.round(currentValue) + '%';

      if (currentValue < targetPercentage) {
        requestAnimationFrame(animateStep);
      }
    };
    
    requestAnimationFrame(animateStep);
  }

  generateResults() {
    // Generate random but realistic data
    const weevilCount = Math.floor(Math.random() * 20) + 2;
    const danceStyle = this.danceStyles[Math.floor(Math.random() * this.danceStyles.length)];
    const partyLevel = this.getPartyLevel(weevilCount);
    const advice = this.adviceMessages[Math.floor(Math.random() * this.adviceMessages.length)];
    
    // Get rice type from selection
    const riceTypes = { 'matta': 'Matta Rice', 'basmati': 'Basmati', 'jasmine': 'Jasmine', 'wild': 'Wild Rice' };
    const riceType = riceTypes[this.selectedRiceType] || 'Matta Rice';

    // Return results object instead of updating UI
    return {
      weevilCount: weevilCount,
      danceStyle: danceStyle,
      partyLevel: partyLevel,
      riceType: riceType,
      advice: advice
    };
  }

  getPartyLevel(count) {
    if (count < 20) return this.partyLevels[0];
    if (count < 50) return this.partyLevels[1];
    if (count < 100) return this.partyLevels[2];
    if (count < 150) return this.partyLevels[3];
    if (count < 200) return this.partyLevels[4];
    return this.partyLevels[5];
  }

  animateCounter(element, targetValue) {
    let currentValue = 0;
    const increment = targetValue / 60; // Animate over ~1 second at 60fps
    const duration = 1500; // 1.5 seconds
    const startTime = Date.now();

    const updateCounter = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      currentValue = Math.floor(targetValue * this.easeOutCubic(progress));
      element.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = targetValue;
      }
    };

    requestAnimationFrame(updateCounter);
  }

  easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  createDancingWeevils(count) {
    this.elements.weevilContainer.innerHTML = '';
    
    // Limit display count for performance
    const displayCount = Math.min(count, 30);
    
    for (let i = 0; i < displayCount; i++) {
      const weevil = document.createElement('span');
      weevil.className = 'dancing-weevil-small';
      weevil.textContent = '🪲';
      
      // Random animation delay for natural movement
      weevil.style.animationDelay = `${Math.random() * 2}s`;
      
      // Random animation duration for variety
      weevil.style.animationDuration = `${0.8 + Math.random() * 0.4}s`;
      
      this.elements.weevilContainer.appendChild(weevil);
      
      // Add with slight delay for staggered appearance
      setTimeout(() => {
        weevil.style.opacity = '1';
      }, i * 20);
    }

    // Add "and more..." indicator if there are more weevils
    if (count > displayCount) {
      const moreIndicator = document.createElement('div');
      moreIndicator.className = 'text-white text-sm mt-2 opacity-75';
      moreIndicator.textContent = `...and ${count - displayCount} more weevils!`;
      this.elements.weevilContainer.appendChild(moreIndicator);
    }
  }

  toggleAudio() {
    if (this.isPlaying) {
      this.elements.danceTrack.pause();
      this.elements.playButton.innerHTML = '<i class="fas fa-play"></i>';
      this.isPlaying = false;
    } else {
      this.elements.danceTrack.play().then(() => {
        this.elements.playButton.innerHTML = '<i class="fas fa-pause"></i>';
        this.isPlaying = true;
      }).catch((error) => {
        console.error('Audio playback failed:', error);
        this.showToast('Audio playback failed. Please check your connection.', 'error', 'fas fa-exclamation-triangle');
      });
    }
  }

  shareResults() {
    const weevilCount = this.elements.weevilCount.textContent;
    const danceStyle = this.elements.danceStyle.textContent;
    const partyLevel = this.elements.partyLevel.textContent;
    
    const shareText = `🪲 Disco Dosa Analysis Results 🕺\n\n` +
                     `Weevils Detected: ${weevilCount}\n` +
                     `Dance Style: ${danceStyle}\n` +
                     `Party Level: ${partyLevel}\n\n` +
                     `Analyzed with Kerala AI Technology!\n` +
                     `#DiscoDosa #WeevilDance #KeralaAI`;

    if (navigator.share) {
      navigator.share({
        title: 'My Rice Weevil Dance Party Results',
        text: shareText,
        url: window.location.href
      }).then(() => {
        this.showToast('Results shared successfully!', 'success', 'fas fa-check-circle');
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
        this.showToast('Results copied to clipboard!', 'success', 'fas fa-copy');
      }).catch(() => {
        this.showToast('Sharing not supported on this device.', 'warning', 'fas fa-info-circle');
      });
    } else {
      this.showToast('Sharing not supported on this device.', 'warning', 'fas fa-info-circle');
    }
  }

  resetApp() {
    // Clear file upload
    this.clearFilePreview();
    
    // Hide sections
    this.elements.loadingSection.classList.add('hidden');
    this.elements.resultsSection.classList.add('hidden');
    
    // Reset audio
    if (this.isPlaying) {
      this.elements.danceTrack.pause();
      this.elements.playButton.innerHTML = '<i class="fas fa-play"></i>';
      this.isPlaying = false;
    }
    
    // Reset rice type to default
    this.elements.riceOptions.forEach(opt => opt.classList.remove('active'));
    this.elements.riceOptions[0].classList.add('active');
    this.selectedRiceType = 'matta';
    
    // Show success toast
    this.showToast('Ready for new analysis!', 'success', 'fas fa-refresh');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  showToast(message, type = 'info', icon = 'fas fa-info-circle') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    toast.innerHTML = `
      <i class="${icon}"></i>
      <span>${message}</span>
    `;
    
    this.elements.toastContainer.appendChild(toast);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 4000);
    
    // Allow manual removal
    toast.addEventListener('click', () => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    });
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new DiscoDosaApp();
});

// Add some fun Easter eggs
document.addEventListener('keydown', (e) => {
  // Konami code for extra weevils
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];
  if (!window.konamiSequence) window.konamiSequence = [];
  
  window.konamiSequence.push(e.code);
  if (window.konamiSequence.length > konamiCode.length) {
    window.konamiSequence = window.konamiSequence.slice(-konamiCode.length);
  }
  
  if (window.konamiSequence.join(',') === konamiCode.join(',')) {
    // Add extra dancing weevils to the page
    for (let i = 0; i < 10; i++) {
      const weevil = document.createElement('div');
      weevil.textContent = '🪲';
      weevil.style.cssText = `
        position: fixed;
        font-size: 2rem;
        pointer-events: none;
        z-index: 9999;
        left: ${Math.random() * window.innerWidth}px;
        top: ${Math.random() * window.innerHeight}px;
        animation: dance-complex 1s ease-in-out infinite;
      `;
      document.body.appendChild(weevil);
      
      setTimeout(() => {
        if (weevil.parentNode) {
          weevil.parentNode.removeChild(weevil);
        }
      }, 5000);
    }
    
    // Show special message
    const app = window.discoDosaApp;
    if (app && app.showToast) {
      app.showToast('🎉 Konami Code activated! Bonus weevils unleashed!', 'success', 'fas fa-star');
    }
    
    window.konamiSequence = [];
  }
});

// Performance monitoring
if ('performance' in window) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perfData = performance.getEntriesByType('navigation')[0];
      console.log(`Disco Dosa loaded in ${Math.round(perfData.loadEventEnd - perfData.fetchStart)}ms`);
    }, 0);
  });
}
