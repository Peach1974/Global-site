document.addEventListener('DOMContentLoaded', () => {
    // DOM Element Selectors
    const menuToggle = document.querySelector('.menu-toggle');
    const sectionDropdown = document.getElementById('section-dropdown'); 
    const mailingBtn = document.querySelector('.mailing-btn');
    const gmtTimeElement = document.getElementById('gmt-time'); 
    const tickerContainer = document.querySelector('.rolling-ticker-container'); // Select the container
    const tickerContent = document.querySelector('.ticker-content');
    
    // --- 1. Initialize Rolling Ticker Animation ---
    // Duplicates the ticker content for a smooth, repeating animation effect.
    if (tickerContent) {
        tickerContent.innerHTML += tickerContent.innerHTML;
        // console.log("Ticker content successfully duplicated for rolling animation.");
    }

    // --- 2. Hamburger Menu Toggle Functionality ---
    if (menuToggle && sectionDropdown && tickerContainer) {
        menuToggle.addEventListener('click', () => {
            // Check the current state (true if the menu is already expanded)
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
            
            // Toggle the visibility class for the dropdown
            sectionDropdown.classList.toggle('active');
            
            // Toggle the visibility class for the ticker bar 
            // Hides the ticker when the menu is active/expanded (!isExpanded)
            tickerContainer.classList.toggle('hidden', !isExpanded);
            
            // Update ARIA attributes
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            
            // Change the hamburger icon (☰) to a close icon (✕)
            menuToggle.textContent = isExpanded ? '☰' : '✕';
        });
    }

    // --- 3. GMT Time Update Function ---
    function updateGMTTime() {
        if (gmtTimeElement) {
            const now = new Date();
            
            // Formatting the output for the top bar
            const dateString = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'GMT' });
            const timeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'GMT', timeZoneName: 'short', hourCycle: 'h23' });

            gmtTimeElement.textContent = `Current Time: ${dateString}, ${timeString}`;
        }
    }

    // Call it immediately and then set an interval for updates
    updateGMTTime();
    setInterval(updateGMTTime, 60000); // Update every minute

    // --- 4. Mailing List Action (Simulated) ---
    if (mailingBtn) {
        mailingBtn.addEventListener('click', () => {
            alert("Thank you for joining our mailing list! (In a real site, this would open a sign-up modal or form.)");
        });
    }
    
});