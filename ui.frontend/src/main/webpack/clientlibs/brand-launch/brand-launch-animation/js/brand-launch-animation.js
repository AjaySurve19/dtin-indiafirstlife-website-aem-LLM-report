$(document).ready(function () {
   gsap.registerPlugin(ScrollTrigger);
  // Prevent multiple initializations
  let animationInitialized = false;
  function initAnimation() {
    if (animationInitialized) {
      console.log('Animation already initialized, skipping...');
      return;
    }
    
    // Kill any existing ScrollTriggers to prevent duplicates
    ScrollTrigger.getAll().forEach(trigger => {
      console.log('Killing existing trigger:', trigger);
      trigger.kill();
    });
    
    animationInitialized = true;
    const section = document.querySelector('.section[data-section-name="section-1"]');
    const text1 = document.querySelector('.text-container.text-1');
    const text2 = document.querySelector('.text-container.text-2');
    const pills = gsap.utils.toArray('.pill');
    const pillContainer = document.querySelector('.pill-container');
    const feather = document.querySelector('.feather-element');
    if (!section || !text1 || !text2 || !pillContainer || !feather || pills.length === 0) {
      console.error('Required elements not found');
      return;
    }
    console.log('Initializing animation with:', {
      pills: pills.length,
      text1: !!text1,
      text2: !!text2,
      pillContainer: !!pillContainer,
      feather: !!feather
    });
    // Set initial states - first text starts from bottom (invisible)
    gsap.set(text1, { 
      opacity: 0, 
      visibility: "hidden", 
      y: 150, // Start from below
      immediateRender: true
    });
    gsap.set(text2, { 
      opacity: 0, 
      visibility: "hidden", 
      y: 350,
      immediateRender: true
    });
    gsap.set(pills, { 
      y: -400, // Start from higher position (section start)
      opacity: 0,
      immediateRender: true
    });
    gsap.set(pillContainer, { 
      y: 0,
      immediateRender: true
    });
    // Feather starts above the container, centered
    gsap.set(feather, { 
      opacity: 0, 
      y: -191, 
      xPercent: -50, 
      rotation: 0, 
      transformOrigin: "center center",
      immediateRender: true
    });
    // Create master timeline with scrub
    // Reduce scroll distance to avoid excessive scrolling
    const scrollDistance = window.innerHeight * 2.5; // 2.5x viewport height
    
    const masterTL = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: `+=${scrollDistance}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        markers: false, // Disable markers for cleaner view
        invalidateOnRefresh: true,
        fastScrollEnd: true,
        preventOverlaps: true,
      }
    });
    
    console.log('ScrollTrigger created with end distance:', scrollDistance);
    // Phase 1: First text animates in from bottom - 0.8 second
    masterTL.to(text1, {
      opacity: 1,
      y: 0,
      autoAlpha: 1, // autoAlpha handles both opacity and visibility smoothly
      duration: 0.8,
      ease: "power2.inOut" // Symmetrical easing for smooth reverse
    });
    // Hold first text for a moment - 0.5 second
    masterTL.to({}, { duration: 0.5 });
    // Phase 2: Text transition - ONLY text1 fades out and goes up
    masterTL.to(text1, {
      opacity: 0,
      y: -150,
      autoAlpha: 0, // autoAlpha handles both opacity and visibility smoothly
      duration: 0.6,
      ease: "power2.inOut" // Symmetrical easing for smooth reverse
    });
    // Fade in second text (happens after text1 fades)
    masterTL.to(text2, {
      opacity: 1,
      y: 0,
      autoAlpha: 1, // autoAlpha handles both opacity and visibility smoothly
      duration: 0.6,
      ease: "power2.inOut", // Symmetrical easing for smooth reverse
    }, "-=0.2"); // Slight overlap
    // Phase 3: Pills fall one by one from LAST to FIRST - 2.5 seconds
    const reversedPills = [...pills].reverse(); // Reverse to start from last pill
    reversedPills.forEach((pill, index) => {
      masterTL.to(pill, {
        y: 0,
        opacity: 1,
        duration: 0.3,
        ease: "back.out(1.7)"
      }, index === 0 ? "+=0.2" : "<0.15"); // First pill has delay, rest overlap
    });
    // Phase 4: Pill container falls - 1.5 seconds
    // masterTL.to(pillContainer, {
    //   y: 200,
    //   duration: 1.5,
    //   ease: "power2.inOut"
    // }, "+=0.3");
    // Phase 5: Feather animation with sequential pill fade out
    // Calculate feather end position
    const calculateFeatherEnd = () => {
      let totalHeight = 0;
      pills.forEach(pill => {
        totalHeight += pill.offsetHeight + parseInt(getComputedStyle(pill).marginBottom || 0);
      });
      return totalHeight;
    };
    
    // Feather appears
    masterTL.to(feather, {
      opacity: 1,
      duration: 0.3,
      ease: "power1.out"
    }, "+=0.3");
    // Calculate individual pill positions for precise fade timing
    // Feather starts at y: -191, so we need to account for that
    const featherStartY = -191;
    let cumulativeHeight = 0;
    const pillPositions = [];
    
    pills.forEach((pill, index) => {
      const pillHeight = pill.offsetHeight + parseInt(getComputedStyle(pill).marginBottom || 0);
      pillPositions.push(cumulativeHeight);
      cumulativeHeight += pillHeight;
    });
    // Feather falls down - this is the main animation
    const featherFallDuration = 3; // Total time for feather to fall
    const featherEndY = calculateFeatherEnd();
    const totalFeatherDistance = featherEndY - featherStartY; // Total distance feather travels
    const featherFallLabel = "featherFall";
    
    // Start feather fall immediately and add label at the start
    masterTL.addLabel(featherFallLabel);
    
    masterTL.to(feather, {
      y: featherEndY,
      rotation: 0,
      xPercent: -50,
      x: 0,
      duration: featherFallDuration,
      ease: "none" // Linear for consistent crossing speed
    }, featherFallLabel);
    // Pills fade out ONE BY ONE as feather crosses them IN PARALLEL with feather fall
    // Each pill fades when feather reaches its position
    pills.forEach((pill, index) => {
      // Calculate when feather reaches this pill
      // Pills are at position 0 to calculateFeatherEnd()
      // Feather travels from -191 to calculateFeatherEnd()
      // So pill at position X is reached when feather has traveled (X - featherStartY) distance
      const pillAbsolutePosition = pillPositions[index]; // Position from top of pill container
      const distanceToReachPill = pillAbsolutePosition - featherStartY;
      const timeToReachPill = (distanceToReachPill / totalFeatherDistance) * featherFallDuration;
      
      // Make sure time is not negative
      const fadeStartTime = Math.max(0, timeToReachPill);
      
      masterTL.to(pill, {
        opacity: 0,
        duration: 0.25,
        ease: "power2.in"
      }, featherFallLabel + "+=" + fadeStartTime);
    });
    // Add subtle rotation to feather during fall (runs in parallel)
    masterTL.to(feather, {
      rotation: -20,
      x: 15,
      duration: 1,
      ease: "sine.inOut",
      yoyo: true,
      repeat: 1
    }, featherFallLabel);
    // Feather fades out at the end
    masterTL.to(feather, {
      opacity: 0,
      duration: 0.5,
      ease: "power2.in"
    }, "-=0.5");
    console.log('Section 1 Timeline duration:', masterTL.duration());
  }
  function initSection2Animation() {
    const section2 = document.querySelector('.section-2');
    const featherNew = document.querySelector('.feather-new');
    const animatedText = document.querySelector('.animated-text');
    if (!section2 || !featherNew || !animatedText) {
      console.error('Section 2 elements not found');
      return;
    }
    console.log('Initializing Section 2 animation');
    // Set initial states
    gsap.set(animatedText, { 
      opacity: 0, 
      y: 100,
      immediateRender: true
    });
    gsap.set(featherNew, { 
      y: -250, // Match CSS starting position
      xPercent: -50,
      immediateRender: true
    });
    // Calculate section height for feather to fall to bottom
    const sectionHeight = section2.offsetHeight;
    const featherHeight = featherNew.offsetHeight || 200; // Get actual feather height
    const featherStartY = -250; // Starting position from top
    const featherEndY = sectionHeight + 300; // Go beyond section bottom for complete fall
    
    console.log('Section 2 - Section height:', sectionHeight, 'Feather will fall to:', featherEndY);
    // Create timeline for section 2 with scrub
    const section2TL = gsap.timeline({
      scrollTrigger: {
        trigger: section2,
        start: "top top",
        end: `+=${window.innerHeight * 2.5}`, // 2.5x viewport height
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        markers: false,
        invalidateOnRefresh: true,
      }
    });
    // Phase 1: Text appears from bottom with fade-in
    section2TL.to(animatedText, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out"
    });
    // Hold text for a moment
    section2TL.to({}, { duration: 0.5 });
    // Phase 2: Feather falls from top to bottom of section
    section2TL.to(featherNew, {
      y: featherEndY,
      rotation: 360, // Complete rotation during fall
      duration: 2.5,
      ease: "none" // Linear for consistent speed
    }, "-=0.3");
    // Add subtle swing animation to feather during fall
    section2TL.to(featherNew, {
      x: 30,
      duration: 0.6,
      ease: "sine.inOut",
      yoyo: true,
      repeat: 3
    }, "<");
    console.log('Section 2 Timeline duration:', section2TL.duration());
  }
  // Refresh ScrollTrigger on resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
  });
  // Clear any residual ScrollTriggers on page load
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
  // Initialize animations when DOM is ready - use a single method
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      console.log('DOMContentLoaded - initializing animations');
      initAnimation();
      initSection2Animation();
    });
  } else {
    // DOM is already loaded
    console.log('DOM already loaded - initializing animations');
    setTimeout(() => {
      initAnimation();
      initSection2Animation();
    }, 100); // Small delay to ensure everything is ready
  }
});