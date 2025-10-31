$(document).ready(function() {
    
    // --- 1. Fade-In Animation on Scroll (jQuery) ---
    // Apply the base animation class to all main content sections
    $('.intro-section, .resume-main section, .contact-main > *').addClass('animate-in');

    function checkAnimation() {
        var windowHeight = $(window).height();
        var scrollPosition = $(window).scrollTop();

        $('.animate-in').each(function() {
            var elementTop = $(this).offset().top;
            // Trigger animation when element is about 80% into the viewport
            if (elementTop < scrollPosition + windowHeight * 0.8) {
                $(this).addClass('visible');
            }
        });
    }

    // Run on page load and on scroll
    checkAnimation();
    $(window).on('scroll', checkAnimation);


    // --- 2. Dynamic Hover Effect (jQuery) ---
    var primaryOriginalText = $('.primary-cta').text();
    var secondaryOriginalText = $('.secondary-cta').text();
    
    // Primary CTA Hover
    $('.primary-cta').hover(function() {
        $(this).text('Get the Details!').css('box-shadow', '0 0 15px rgba(243, 156, 18, 0.7)');
    }, function() {
        $(this).text(primaryOriginalText).css('box-shadow', 'none');
    });

    // Secondary CTA Hover (Home Page: View Core Skills)
    $('.secondary-cta').hover(function() {
        $(this).text('View All Skills!');
    }, function() {
        $(this).text(secondaryOriginalText);
    });

    // --- 3. Enhanced Contact Form Validation (jQuery) ---
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        var subject = $('#subject').val().trim();
        var message = $('#message').val().trim();
        var $validationMsg = $('#validation-message');
        
        $validationMsg.removeClass('success error').addClass('hidden').text('');
        
        // Validation flags
        var isValid = true;
        var errorMessage = '';

        if (name === "") { isValid = false; errorMessage = 'Name is required.'; }
        else if (email === "") { isValid = false; errorMessage = 'Email is required.'; }
        else if (subject === "") { isValid = false; errorMessage = 'Subject is required.'; }
        else if (message === "") { isValid = false; errorMessage = 'Message body is required.'; }
        
        // Email format check 
        if (isValid) {
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }

        if (!isValid) {
            $validationMsg.text('Error: ' + errorMessage).addClass('error').removeClass('hidden');
        } else {
            // Success State - Simulate network delay
            $('#submitBtn').text('Sending...').prop('disabled', true);
            
            setTimeout(function() {
                $validationMsg.text('Success! Your message has been sent. Thank you!').addClass('success').removeClass('hidden');
                $('#contactForm')[0].reset(); 
                $('#submitBtn').text('Send Message').prop('disabled', false);
            }, 1500); 
        }
    });
});