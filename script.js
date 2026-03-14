function closeMobileMenu() {
    $('.navbar').removeClass("active");
    $('.hamburger-btn').removeClass("active");
    $('body').removeClass('menu-open');
}

$(document).ready(function(){

    // Close menu when clicking outside
    $(document).on('click touchstart', function(e) {
        if (!$(e.target).closest('.navbar').length && $('.navbar').hasClass('active')) {
            closeMobileMenu();
        }
    });

    // Sticky navbar + scroll-up button
    $(window).scroll(function(){
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        } else {
            $('.navbar').removeClass("sticky");
        }
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        } else {
            $('.scroll-up-btn').removeClass("show");
        }
    });

    // Scroll to top button
    $('.scroll-up-btn').click(function(){
        $('html').css("scrollBehavior", "auto");
        $('html').animate({scrollTop: 0});
    });

    // ✅ FIXED: Nav link click — close menu first, then scroll
    $('.navbar .menu li a').click(function(e) {
        e.preventDefault();
        const href = $(this).attr('href');

        if (href && href.startsWith('#')) {
            const $target = $(href);
            if ($target.length) {
                // 1. Close menu and unlock body scroll immediately
                closeMobileMenu();

                // 2. Wait for menu to close and overflow:hidden to release
                setTimeout(function() {
                    const navbarHeight = $('.navbar').outerHeight() || 70;
                    const targetOffset = $target.offset().top - navbarHeight - 10;
                    $('html').css('scrollBehavior', 'auto');
                    $('html, body').animate({ scrollTop: targetOffset }, 600, 'swing');
                }, 300);
            }
        } else if (href && !href.startsWith('#')) {
            // External links (e.g. Resume)
            window.open(href, '_blank');
        }
    });

    // ✅ FIXED: Only the hamburger icon triggers menu toggle
    $('.hamburger-btn').on('click touchstart', function(e) {
        e.stopPropagation();
        e.preventDefault();
        $('.navbar').toggleClass("active");
        $(this).toggleClass("active");
        if ($('.navbar').hasClass('active')) {
            $('body').addClass('menu-open');
        } else {
            $('body').removeClass('menu-open');
        }
    });

    // Typing animation
    var typed = new Typed(".typing", {
        strings: ["Innovative","Creative","Developer","Designer","Interactive web designer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    var typed2 = new Typed(".typing-2", {
        strings: ["Innovative","Creative","Developer","Designer","Interactive web designer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // Owl carousel
    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeOut: 2000,
        autoplayHoverPause: true,
        responsive: {
            0:    { items: 1, nav: false },
            600:  { items: 2, nav: false },
            1000: { items: 3, nav: false }
        }
    });

}); // end document.ready


// ===================== CHATBOT =====================
function initChatbot() {
    const chatbotToggle    = document.getElementById('chatbotToggle');
    const chatbotContainer = document.getElementById('chatbotContainer');
    const closeChatbot     = document.getElementById('closeChatbot');
    const chatbotInput     = document.getElementById('chatbotInput');
    const chatbotSend      = document.getElementById('chatbotSend');
    const chatbotMessages  = document.getElementById('chatbotMessages');

    if (!chatbotToggle || !chatbotContainer || !closeChatbot || !chatbotInput || !chatbotSend || !chatbotMessages) {
        console.warn('Chatbot elements not found');
        return;
    }

    const responses = {
        'hello':       'Hi there! How can I help you today?',
        'hi':          'Hello! What can I do for you?',
        'how are you': "I'm doing great, thanks for asking! 😊",
        'skills':      'I have experience with HTML, CSS, JavaScript, Java, Spring Boot, Spring Batch, SQL, PostgreSQL, and AI tools like GitHub Copilot, Cursor IDE, and Claude!',
        'experience':  "I'm an Associate Software Developer with hands-on experience in RESTful APIs, Spring Batch jobs, and enterprise platforms.",
        'projects':    "I've worked on USA LMS, Truth or Dare, SOULMATE matrimony site, COLMAR learning platform, DASMOTO, and a To Do List app.",
        'education':   'I have a B-Tech in Mechanical Engineering, Diploma, and SSC from institutions in Khammam.',
        'contact':     'You can reach me through the contact form, or connect on LinkedIn and GitHub!',
        'ai':          'I specialize in AI tools like GitHub Copilot, Cursor IDE, and Claude for intelligent development.',
        'thank':       "You're welcome! Feel free to ask me anything else! 😊",
        'thanks':      "You're welcome! Feel free to ask me anything else! 😊",
        'default':     "That's interesting! Feel free to ask me about my skills, projects, experience, or education."
    };

    function getResponse(message) {
        const lower = message.toLowerCase().trim();
        for (const [key, value] of Object.entries(responses)) {
            if (lower.includes(key)) return value;
        }
        return responses['default'];
    }

    function addMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chatbot-message', isUser ? 'user-message' : 'bot-message');
        const content = document.createElement('div');
        content.classList.add('message-content');
        content.innerHTML = text;
        msgDiv.appendChild(content);
        chatbotMessages.appendChild(msgDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;
        addMessage(message, true);
        chatbotInput.value = '';
        setTimeout(() => addMessage(getResponse(message), false), 300);
    }

    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.add('active');
        chatbotToggle.classList.add('active');
        chatbotInput.focus();
    });

    closeChatbot.addEventListener('click', () => {
        chatbotContainer.classList.remove('active');
        chatbotToggle.classList.remove('active');
    });

    chatbotSend.addEventListener('click', sendMessage);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
} else {
    initChatbot();
}