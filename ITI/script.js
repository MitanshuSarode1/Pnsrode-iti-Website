document.addEventListener('DOMContentLoaded', function () {
  if (typeof AOS !== 'undefined' && AOS && typeof AOS.init === 'function') {
    AOS.init({ once: true });
  }

  // Typing Effect for Hero Section
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const phrases = [
      'Gain the hands-on skills you need',
      'for a successful career',
      'in today\'s top industries.'
    ];
    
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 1500;

    function typeText() {
      const currentPhrase = phrases[currentPhraseIndex];
      
      if (isDeleting) {
        // Deleting characters
        typingElement.textContent = currentPhrase.substring(0, currentCharIndex - 1);
        currentCharIndex--;
        
        if (currentCharIndex === 0) {
          isDeleting = false;
          currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
          setTimeout(typeText, typingSpeed);
          return;
        }
        
        setTimeout(typeText, deletingSpeed);
      } else {
        // Typing characters
        typingElement.textContent = currentPhrase.substring(0, currentCharIndex + 1);
        currentCharIndex++;
        
        if (currentCharIndex === currentPhrase.length) {
          // Text is fully typed, pause before deleting
          setTimeout(() => {
            isDeleting = true;
            typeText();
          }, pauseTime);
          return;
        }
        
        setTimeout(typeText, typingSpeed);
      }
    }

    // Start typing effect
    typeText();
  }

  // Animated counters
  const counters = Array.from(document.querySelectorAll('.counter'));
  if (counters.length > 0) {
    const durationMs = 2000;

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const animateCounter = (el) => {
      const target = Number(el.getAttribute('data-target')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = easeOutCubic(progress);
        const value = Math.floor(eased * target);
        el.textContent = `${value.toLocaleString()}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target.toLocaleString()}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    let hasAnimated = false;
    const statsSection = document.querySelector('#placements');

    if (statsSection && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            counters.forEach(animateCounter);
            obs.disconnect();
          }
        });
      }, { threshold: 0.3 });

      observer.observe(statsSection);
    } else if (statsSection) {
      // Fallback: animate immediately
      counters.forEach(animateCounter);
    }
  }

  // Mobile navigation toggle
  const hamburger = document.querySelector('.hamburger-menu');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    const toggleMenu = () => {
      hamburger.classList.toggle('active');
      const isActive = navLinks.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(isActive));
    };
    hamburger.addEventListener('click', toggleMenu);
    hamburger.addEventListener('keypress', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMenu(); } });
  }

  // Enhanced Trades Animation Engine with Progress Indicators
  const tradesVideoScroll = document.querySelector('#trades-video-scroll');
  const tradeTextItems = document.querySelectorAll('.trade-text-item');
  const tradeVisualItems = document.querySelectorAll('.trade-visual-item');
  const progressDots = document.querySelectorAll('.progress-dot');
  const tradesFab = document.getElementById('trades-fab');
  
  if (tradesVideoScroll && tradeTextItems.length > 0 && tradeVisualItems.length > 0) {
    // Toggle: set to true to use scroll-driven switching, false to use autoplay slider
    const useScrollInteraction = true;
    
    // Equal timing configuration for all trades
    const TRADE_DISPLAY_TIME = 4000; // 4 seconds per trade
    const TRANSITION_TIME = 600; // 600ms for fade out/in

    const totalItems = Math.min(tradeTextItems.length, tradeVisualItems.length);
    let lastActiveIndex = 0;

    // Initialize first items
    tradeTextItems[0].classList.add('is-active');
    tradeVisualItems[0].classList.add('is-active');

    const setActiveIndex = (nextIndex) => {
      const clamped = Math.max(0, Math.min(totalItems - 1, nextIndex));
      if (clamped === lastActiveIndex) return;

      const oldTextItem = tradeTextItems[lastActiveIndex];
      const oldVisualItem = tradeVisualItems[lastActiveIndex];
      
      if (oldTextItem && oldVisualItem) {
        // First, fade out the current trade completely
        oldTextItem.classList.remove('is-active');
        oldTextItem.classList.add('is-exiting');
        oldVisualItem.classList.remove('is-active');
        oldVisualItem.classList.add('is-exiting');
        
        // Wait for fade out to complete (using configured transition time)
        setTimeout(() => {
          // Clean up the old trade classes completely
          oldTextItem.classList.remove('is-exiting', 'is-shrinking', 'is-zooming', 'is-entering');
          oldVisualItem.classList.remove('is-exiting', 'is-shrinking', 'is-zooming', 'is-entering');
          
          // Now show the new trade
          const newTextItem = tradeTextItems[clamped];
          const newVisualItem = tradeVisualItems[clamped];
          if (newTextItem && newVisualItem) {
            // Add entering class first
            newTextItem.classList.add('is-entering');
            newVisualItem.classList.add('is-entering');
            
            // Use requestAnimationFrame to ensure smooth transition
            requestAnimationFrame(() => {
              newTextItem.classList.add('is-active');
              newVisualItem.classList.add('is-active');
              
              // Remove entering class after a short delay
              setTimeout(() => {
                newTextItem.classList.remove('is-entering');
                newVisualItem.classList.remove('is-entering');
              }, 50);
            });
          }
        }, TRANSITION_TIME); // Wait for fade out to complete
      } else {
        // If no old item, show new item immediately
        const newTextItem = tradeTextItems[clamped];
        const newVisualItem = tradeVisualItems[clamped];
        if (newTextItem && newVisualItem) {
          newTextItem.classList.add('is-entering');
          newVisualItem.classList.add('is-entering');
          requestAnimationFrame(() => {
            newTextItem.classList.add('is-active');
            newVisualItem.classList.add('is-active');
            setTimeout(() => {
              newTextItem.classList.remove('is-entering');
              newVisualItem.classList.remove('is-entering');
            }, 50);
          });
        }
      }

      lastActiveIndex = clamped;
      
      // Update progress indicators
      updateProgressIndicators(clamped);
    };

    // Update progress indicators
    function updateProgressIndicators(activeIndex) {
      progressDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === activeIndex);
      });
    }

    // Progress dot click handlers
    progressDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        setActiveIndex(index);
      });
    });

    // FAB click handler
    if (tradesFab) {
      tradesFab.addEventListener('click', () => {
        tradesVideoScroll.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      });
    }

    if (useScrollInteraction) {
      // Equal timing for scroll-based switching - each trade gets equal scroll space
      window.addEventListener('scroll', () => {
        const sectionTop = tradesVideoScroll.offsetTop;
        const sectionHeight = tradesVideoScroll.offsetHeight;
        const scrollTop = window.pageYOffset;
        const viewportHeight = window.innerHeight;
        const scrollProgress = Math.max(0, Math.min(1, (scrollTop - sectionTop) / (sectionHeight - viewportHeight)));
        
        // Divide scroll area equally among all trades
        const tradeProgress = scrollProgress * totalItems;
        const index = Math.floor(tradeProgress);
        setActiveIndex(index);
      });
    } else {
      // Autoplay: equal timing for all trades - 4 seconds each
      setInterval(() => {
        const next = (lastActiveIndex + 1) % totalItems;
        setActiveIndex(next);
      }, TRADE_DISPLAY_TIME); // Equal time per trade
    }
  }


});

