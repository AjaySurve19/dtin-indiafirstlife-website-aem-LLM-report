$(document).ready(function () {
    let text1Shown = false;
    let text2Shown = false;
    let text1FadingOut = false;
    let featherTriggered = false;
    let featherAnimationComplete = false;
    let allAnimationsComplete = false;
    let sectionInView = false;
    let sectionEntered = false;
    const transitionDuration = 200;
    const featherAnimationDuration = 4000; // 4 seconds for feather drop
    const pillsFadeOutDuration = 3000; // 3 seconds for all pills to fade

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
                    // Re-lock the section for reverse scrolling (with delay to smooth transition)
                    setTimeout(() => {
                        $section.addClass('locked').removeClass('unlocked');
                    }, 100);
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

            // Lock section again when user scrolls back up
            $section.addClass('locked').removeClass('unlocked');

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

            // After all animations complete, unlock the section
            const totalAnimationTime = featherAnimationDuration + pillsFadeOutDuration + 500; // Add 500ms buffer
            setTimeout(() => {
                featherAnimationComplete = true;
                allAnimationsComplete = true;

                // Unlock the section - allow scrolling to next section
                $section.removeClass('locked').addClass('unlocked');

                console.log('All animations complete - section unlocked');
            }, totalAnimationTime);
        }
    }

    function startFeatherAnimation() {
        const feather = $('.feather-element');
        const pills = $('.pill');
        const pillCount = pills.length;

        feather.addClass('falling');
        const initialDelay = 500;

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
            setTimeout(() => {
                pill.addClass('start-animation');
            }, 10 + (index * 20));
        });
    }

    // Don't show text-1 initially - wait for intersection observer
    // $('.text-1').addClass('active');
    // text1Shown = true;

    let ticking = false;
    let touchStartY = 0;

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                // Only update if section has been entered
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
        onScroll();
    }

    function handleTouchEnd(e) {
        setTimeout(onScroll, 50);
    }

    // Desktop scroll events
    $(window).on('scroll', onScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onScroll, { passive: true });

    // Mobile touch events
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    // iOS specific fixes
    document.body.addEventListener('touchmove', function (e) {
        // Allow scrolling
    }, { passive: true });

    setTimeout(() => {
        updateTextAnimation();
    }, 100);

    $(window).on('resize', function () {
        setTimeout(updateTextAnimation, 100);
    });
});