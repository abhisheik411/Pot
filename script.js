 $(document).ready(function(){
    $(window).scroll(function(){
        // sticky navbar on scroll script
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        }else{
            $('.navbar').removeClass("sticky");
        }
        
        // scroll-up button show/hide script
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }
    });

    // slide-up script
    $('.scroll-up-btn').click(function(){
        $('html').animate({scrollTop: 0});
        // removing smooth scroll on slide-up button click
        $('html').css("scrollBehavior", "auto");
    });

    $('.navbar .menu li a').click(function(){
        // applying again smooth scroll on menu items click
        $('html').css("scrollBehavior", "smooth");
    });

    // toggle menu/navbar script
    $('.menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    // typing text animation script
    var typed = new Typed(".typing", {
        strings: ["Innovative","Creative" , "Developer", "Designer", "Interactive web designer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    var typed = new Typed(".typing-2", {
        strings: ["Innovative", "Creative", "Developer", "Designer", "Interactive web designer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // owl carousel script
    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeOut: 2000,
        autoplayHoverPause: true,
        responsive: {
            0:{
                items: 1,
                nav: false
            },
            600:{
                items: 2,
                nav: false
            },
            1000:{
                items: 3,
                nav: false
            }
        }
    });

    // end of jQuery-ready scripts (carousel etc.)
    });

    // Chatbot functionality (moved outside of jQuery dependency)
    function initChatbot() {
        console.log('initChatbot() called');
        const chatbotToggle = document.getElementById('chatbotToggle');
        const chatbotContainer = document.getElementById('chatbotContainer');
        const closeChatbot = document.getElementById('closeChatbot');
        const chatbotInput = document.getElementById('chatbotInput');
        const chatbotSend = document.getElementById('chatbotSend');
        const chatbotMessages = document.getElementById('chatbotMessages');
        
        // Check if chatbot elements exist
        if (!chatbotToggle || !chatbotContainer || !closeChatbot || !chatbotInput || !chatbotSend || !chatbotMessages) {
            console.warn('Chatbot elements not found - skipping chatbot initialization');
            return;
        }

        // Sample responses for the chatbot
        const responses = {
            'hello': 'Hi there! How can I help you today?',
            'hi': 'Hello! What can I do for you?',
            'how are you': 'I\'m doing great, thanks for asking! 😊',
            'skills': 'I have experience with HTML, CSS, JavaScript, Java, Spring Boot, Spring Batch, Kafka, SQL, PostgreSQL, and several AI tools like GitHub Copilot, Cursor IDE, and Claude!',
            'experience': 'I\'m an Associate Software Developer with hands-on experience in developing RESTful APIs, designing Spring Batch jobs, and working with enterprise platforms.',
            'projects': 'I\'ve worked on several projects including USA LMS, Truth or Dare, SOULMATE matrimony site, COLMAR learning platform, DASMOTO painting tools, and a To Do List app.',
            'education': 'I have a B-Tech in Mechanical Engineering, completed my Diploma, and SSC from various institutions in Khammam.',
            'contact': 'You can reach me through the contact form on this page, or connect with me on LinkedIn and GitHub!',
            'ai': 'Yes! I specialize in using AI tools like GitHub Copilot, Cursor IDE, and Claude for intelligent development and code optimization.',
            'thank': 'You\'re welcome! Feel free to ask me anything else! 😊',
            'thanks': 'You\'re welcome! Feel free to ask me anything else! 😊',
            'default': 'That\'s interesting! Feel free to ask me about my skills, projects, experience, education, or AI tools expertise.'
        };

        function getResponse(message) {
            const lowerMessage = message.toLowerCase().trim();
            
            for (const [key, value] of Object.entries(responses)) {
                if (lowerMessage.includes(key)) {
                    return value;
                }
            }
            
            return responses['default'];
        }

        function addMessage(text, isUser = false) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('chatbot-message');
            if (isUser) {
                messageDiv.classList.add('user-message');
            } else {
                messageDiv.classList.add('bot-message');
            }
            
            const contentDiv = document.createElement('div');
            contentDiv.classList.add('message-content');
            contentDiv.innerHTML = text;
            
            messageDiv.appendChild(contentDiv);
            chatbotMessages.appendChild(messageDiv);
            
            // Scroll to bottom
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }

        function sendMessage() {
            const message = chatbotInput.value.trim();
            if (message === '') return;

            // Add user message
            addMessage(message, true);
            chatbotInput.value = '';

            // Simulate typing delay
            setTimeout(() => {
                const response = getResponse(message);
                addMessage(response, false);
            }, 300);
        }

        // Toggle chatbot
        chatbotToggle.addEventListener('click', () => {
            console.log('chatbotToggle clicked');
            chatbotContainer.classList.add('active');
            chatbotToggle.classList.add('active');
            chatbotInput.focus();
        });

        // Close chatbot
        closeChatbot.addEventListener('click', () => {
            chatbotContainer.classList.remove('active');
            chatbotToggle.classList.remove('active');
        });

        // Send message on button click
        chatbotSend.addEventListener('click', sendMessage);

        // Send message on Enter key
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    


// -- Chatbot fallback initialization -------------------------------------------------
// Ensure the chatbot still initializes even if jQuery isn't available or the
// $(document).ready callback didn't run. We also log to the console so the user
// can verify that initialization happened.
function initChatbotWrapper() {
    console.log('Chatbot initialization trigger (wrapper)');
    initChatbot();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbotWrapper);
} else {
    initChatbotWrapper();
}
