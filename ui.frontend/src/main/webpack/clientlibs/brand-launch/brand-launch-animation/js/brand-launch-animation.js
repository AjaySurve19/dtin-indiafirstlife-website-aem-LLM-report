$(document).ready(function () {
    let text1Shown = false;
    let text2Shown = false;
    let text1FadingOut = false;
    let featherTriggered = false;
    let featherAnimationComplete = false;
    let allAnimationsComplete = false;
    let sectionInView = false;
    let sectionEntered = false;
    let isScrollingLocked = false;
    let scrollLockPosition = 0;
    const transitionDuration = 200;
    const featherAnimationDuration = 4000; // 4 seconds for feather drop
    const pillsFadeOutDuration = 3000; // 3 seconds for all pills to fade
    const unlockDelay = 4000; // Unlock after 3 seconds instead of waiting for full animation

    // Intersection Observer to detect when section is in view
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: [0, 0.2, 0.5, 0.8, 1.0]
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const $section = $('.section[data-section-name="section-1"]');

            if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
                sectionInView = true;

                // Only trigger once when first entering
                if (!sectionEntered) {
                    sectionEntered = true;

                    // Lock the section when user enters (with slight delay to prevent flicker)
                    setTimeout(() => {
                        $section.addClass('locked').removeClass('unlocked');
                    }, 50);

                    // Start pill animations when user enters the section
                    setTimeout(() => {
                        $('.pill').addClass('start-animation');
                    }, 150);

                    // Show first text after a small delay
                    setTimeout(() => {
                        if (!text1Shown) {
                            $('.text-1').addClass('active');
                            text1Shown = true;
                        }
                    }, 350);
                } else if (allAnimationsComplete && entry.isIntersecting) {
                    // If user scrolls back up after completing animations
                    // Reset all states and re-trigger animations
                    allAnimationsComplete = false;
                    featherAnimationComplete = false;
                    featherTriggered = false;
                    text1Shown = false;
                    text2Shown = false;
                    text1FadingOut = false;
                    isScrollingLocked = false;
                    
                    // Re-lock the section for reverse scrolling
                    $section.addClass('locked').removeClass('unlocked');
                    
                    // Reset all elements
                    $('.text-1, .text-2').removeClass('active');
                    $('.pill').removeClass('fade-out start-animation');
                    $('.feather-element').removeClass('falling');
                    
                    // Restart animations
                    setTimeout(() => {
                        $('.pill').addClass('start-animation');
                    }, 150);
                    
                    setTimeout(() => {
                        $('.text-1').addClass('active');
                        text1Shown = true;
                    }, 350);
                }

                // Start tracking animations when section comes into view
                setTimeout(() => {
                    updateTextAnimation();
                }, 50);
            } else {
                sectionInView = false;
            }
        });
    }, observerOptions);

    // Observe the section
    const section = document.querySelector('.section[data-section-name="section-1"]');
    if (section) {
        sectionObserver.observe(section);
    }

    function updateTextAnimation() {
        const $section = $('.section[data-section-name="section-1"]');

        // Only run animations if section has been entered
        if (!sectionEntered || !$section.length) {
            return;
        }

        const scrollTop = $(window).scrollTop();
        const sectionTop = $section.offset().top;
        const sectionHeight = $section.outerHeight();
        const windowHeight = $(window).height();

        const scrollableHeight = sectionHeight - windowHeight;
        let scrollProgress = 0;

        if (scrollableHeight > 0) {
            const scrolledPast = scrollTop - sectionTop;
            scrollProgress = scrolledPast / scrollableHeight;
        }

        const clampedProgress = Math.max(0, Math.min(1, scrollProgress));

        const transitionPoint = 0.35;
        const featherTriggerPoint = 0.55;
        const featherResetPoint = 0.50;

        if (clampedProgress < transitionPoint) {
            if (text2Shown) {
                $('.text-2').removeClass('active');
                text2Shown = false;
                text1FadingOut = false;
            }
            if (!text1Shown && !text1FadingOut) {
                $('.text-1').addClass('active');
                text1Shown = true;
            }
        }
        else if (clampedProgress >= transitionPoint) {
            if (text1Shown && !text1FadingOut) {
                $('.text-1').removeClass('active');
                text1Shown = false;
                text1FadingOut = true;

                setTimeout(() => {
                    if (!text2Shown) {
                        $('.text-2').addClass('active');
                        text2Shown = true;
                    }
                    text1FadingOut = false;
                }, transitionDuration);
            } else if (!text1FadingOut && !text2Shown) {
                $('.text-2').addClass('active');
                text2Shown = true;
            }
        }

        // Reset pills and feather when scrolling back up
        if (clampedProgress < featherResetPoint && featherTriggered) {
            resetFeatherAnimation();
            featherTriggered = false;
            featherAnimationComplete = false;
            allAnimationsComplete = false;
            isScrollingLocked = false;

            // Lock section again when user scrolls back up
            $section.addClass('locked').removeClass('unlocked');

            // Reset text states when scrolling back
            if (clampedProgress < transitionPoint) {
                $('.text-2').removeClass('active');
                text2Shown = false;
                text1FadingOut = false;
                setTimeout(() => {
                    $('.text-1').addClass('active');
                    text1Shown = true;
                }, 100);
            }

            console.log('Animation reset - section locked again');
            
            // Wait for animations to complete again before unlocking
            // This allows the section to remain sticky during reverse scroll
        }

        // If scrolling back to the beginning, keep section locked
        if (clampedProgress < 0.1 && !allAnimationsComplete) {
            $section.addClass('locked').removeClass('unlocked');
        }

        // Trigger feather animation after 2nd scroll (at 55% progress)
        if (clampedProgress >= featherTriggerPoint && !featherTriggered) {
            featherTriggered = true;
            startFeatherAnimation();

            // Unlock section after feather animation completes (4 seconds)
            setTimeout(() => {
                featherAnimationComplete = true;
                allAnimationsComplete = true;
                isScrollingLocked = false;

                // Smoothly unlock the section
                const $section = $('.section[data-section-name="section-1"]');
                const currentScrollTop = $(window).scrollTop();
                
                // Remove locked class
                $section.removeClass('locked');
                
                // Maintain scroll position to prevent jump
                requestAnimationFrame(() => {
                    window.scrollTo(0, currentScrollTop);
                    
                    // Force a smooth transition
                    setTimeout(() => {
                        $section.css('transition', 'min-height 0.3s ease-out');
                        
                        // MOBILE ONLY: Scroll to center the second animation section
                        if (window.innerWidth <= 768) {
                            setTimeout(() => {
                                const $animationSection = $('.animation-section');
                                if ($animationSection.length) {
                                    const sectionTop = $animationSection.offset().top;
                                    const sectionHeight = $animationSection.outerHeight();
                                    const windowHeight = $(window).height();
                                    
                                    // Calculate position to center the section
                                    const scrollToPosition = sectionTop - (windowHeight / 2) + (sectionHeight / 2);
                                    
                                    // Smooth scroll to center
                                    $('html, body').animate({
                                        scrollTop: scrollToPosition
                                    }, 800, 'swing');
                                }
                            }, 800); // Increased delay to prevent glitch (was 300ms)
                        }
                    }, 50);
                });

                console.log('All animations complete - section unlocked, scroll enabled');
            }, unlockDelay); // Unlock after 3 seconds for better UX
        }
    }

    // NEW FUNCTION: Add this after updateTextAnimation() function
    // function unlockSectionSmoothly($section) {
    //     // Save current scroll position
    //     const currentScrollTop = $(window).scrollTop();
        
    //     // Remove locked class and add unlocked class
    //     $section.removeClass('locked').addClass('unlocked');
        
    //     // Force browser to maintain scroll position after height change
    //     requestAnimationFrame(() => {
    //         window.scrollTo(0, currentScrollTop);
    //     });
        
    //     console.log('Section unlocked at scroll position:', currentScrollTop);
    // }


    function startFeatherAnimation() {
        const feather = $('.feather-element');
        const pills = $('.pill');
        const pillCount = pills.length;

        feather.addClass('falling');
        const initialDelay = 200;

        // Calculate timing: 4s total animation / 12 pills = 333.33ms per pill
        const delayPerPill = 200;

        pills.each(function (index) {
            const pill = $(this);
            setTimeout(() => {
                pill.addClass('fade-out');
            }, initialDelay + (index * delayPerPill));
        });
    }

    function resetFeatherAnimation() {
        const feather = $('.feather-element');
        const pills = $('.pill');

        // Remove feather animation
        feather.removeClass('falling');

        // Reset feather position by forcing reflow
        feather.css('animation', 'none');
        setTimeout(() => {
            feather.css('animation', '');
        }, 10);

        // Show pills again with animation
        pills.each(function (index) {
            const pill = $(this);
            pill.removeClass('fade-out');

            // Re-trigger the fall animation by removing and re-adding the class
            pill.removeClass('start-animation');
            // Force reflow to restart animation
            void pill[0].offsetWidth;
        });

        // Restart pill animations after a brief delay
        setTimeout(() => {
            pills.each(function (index) {
                const pill = $(this);
                setTimeout(() => {
                    pill.addClass('start-animation');
                }, index * 20);
            });
        }, 100);
    }

    // Function to lock scroll at section boundary
    function lockScrollAtSection() {
        const $section = $('.section[data-section-name="section-1"]');
        if ($section.length && !allAnimationsComplete) {
            const sectionTop = $section.offset().top;
            const sectionBottom = sectionTop + $section.outerHeight();
            const windowHeight = $(window).height();
            const currentScroll = $(window).scrollTop();
            
            // Lock position at the bottom of the section
            scrollLockPosition = sectionBottom - windowHeight;
            
            // If user tries to scroll past the section, prevent it
            if (currentScroll > scrollLockPosition && !allAnimationsComplete) {
                window.scrollTo(0, scrollLockPosition);
                isScrollingLocked = true;
            }
        }
    }

    // Don't show text-1 initially - wait for intersection observer
    // $('.text-1').addClass('active');
    // text1Shown = true;

    let ticking = false;
    let touchStartY = 0;

    function onScroll(e) {
        // Allow scrolling and animations when scrolling back up
        if (allAnimationsComplete && !sectionInView) {
            return;
        }

        // Prevent scrolling past section until animations complete
        if (sectionEntered && !allAnimationsComplete) {
            const $section = $('.section[data-section-name="section-1"]');
            if ($section.length) {
                const sectionBottom = $section.offset().top + $section.outerHeight();
                const windowHeight = $(window).height();
                const currentScroll = $(window).scrollTop();
                const maxScroll = sectionBottom - windowHeight;
                
                // Lock scroll if user tries to scroll past the section
                if (currentScroll > maxScroll) {
                    window.scrollTo(0, maxScroll);
                    return;
                }
            }
        }

        if (!ticking) {
            window.requestAnimationFrame(function () {
                // Update animations whether scrolling up or down
                if (sectionEntered) {
                    updateTextAnimation();
                }
                ticking = false;
            });
            ticking = true;
        }
    }

    // Enhanced mobile touch handling
    function handleTouchStart(e) {
        touchStartY = e.touches[0].clientY;
    }

    function handleTouchMove(e) {
        // Prevent scrolling past section on mobile
        if (sectionEntered && !allAnimationsComplete) {
            const $section = $('.section[data-section-name="section-1"]');
            if ($section.length) {
                const sectionBottom = $section.offset().top + $section.outerHeight();
                const windowHeight = $(window).height();
                const currentScroll = $(window).scrollTop();
                const maxScroll = sectionBottom - windowHeight;
                
                if (currentScroll >= maxScroll - 10) {
                    // At the boundary, prevent further scroll down
                    const touchY = e.touches[0].clientY;
                    if (touchY < touchStartY) { // Scrolling down
                        e.preventDefault();
                        return false;
                    }
                }
            }
        }
        // Always trigger scroll update for smooth animations
        onScroll();
    }

    function handleTouchEnd(e) {
        // Always trigger scroll update
        setTimeout(onScroll, 50);
    }

    // Wheel event handler with scroll prevention
    function handleWheel(e) {
        if (sectionEntered && !allAnimationsComplete) {
            const $section = $('.section[data-section-name="section-1"]');
            if ($section.length) {
                const sectionBottom = $section.offset().top + $section.outerHeight();
                const windowHeight = $(window).height();
                const currentScroll = $(window).scrollTop();
                const maxScroll = sectionBottom - windowHeight;
                
                // If trying to scroll down past the section, prevent it
                if (currentScroll >= maxScroll - 10 && e.deltaY > 0) {
                    e.preventDefault();
                    window.scrollTo(0, maxScroll);
                    return false;
                }
            }
        }
        // Always trigger scroll update for smooth animations
        onScroll(e);
    }

    // Desktop scroll events
    $(window).on('scroll', onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });

    // Mobile touch events
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    // iOS specific fixes
    // document.body.addEventListener('touchmove', function (e) {
    //     // Allow scrolling
    // }, { passive: true });

    setTimeout(() => {
        updateTextAnimation();
    }, 100);

    $(window).on('resize', function () {
        setTimeout(updateTextAnimation, 100);
    });

    newFeatherAnimation();
    
    function newFeatherAnimation() {
        const elementsToObserve = document.querySelectorAll('.animate-on-scroll');
        let hasTriggered = false; // Track if animation has been triggered

        const options = {
            root: null,
            rootMargin: '0px',
            threshold: [0, 0.1, 0.3, 0.4, 0.5, 0.6, 1.0] // CHANGED: Added 0.5 and more thresholds
        };

        const observerCallback = (entries, observer) => {
            entries.forEach(entry => {
                const ratio = entry.intersectionRatio;
                
                // Trigger animation when scrolling down and reaching 50% visibility
                if (entry.isIntersecting && ratio >= 0.5 && !hasTriggered) {
                    entry.target.classList.add('is-visible');
                    hasTriggered = true;
                    console.log('Animation triggered - ratio:', ratio);
                }

                // Reset animation when scrolling up and element goes below 30% visibility
                if (ratio < 0.3 && hasTriggered) {
                    // Remove the class to reset animation
                    entry.target.classList.remove('is-visible');
                    hasTriggered = false;
                    console.log('Animation reset - ratio:', ratio);
                }
            });
        };

        const newSectionObserver = new IntersectionObserver(observerCallback, options);

        elementsToObserve.forEach(element => {
            newSectionObserver.observe(element);
        });
    }
});