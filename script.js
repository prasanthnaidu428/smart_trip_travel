const plannerForm = document.getElementById('planner-form');
const generateBtn = document.getElementById('generate-btn');
const loader = document.getElementById('loader');
const itineraryResult = document.getElementById('itinerary-result');
const itineraryTitle = document.getElementById('itinerary-title');
const itineraryContent = document.getElementById('itinerary-content');

plannerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Hide previous results and show loader
    itineraryResult.classList.add('hidden');
    loader.classList.remove('hidden');
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';

    const destination = document.getElementById('destination').value;
    const duration = document.getElementById('duration').value;
    const budget = document.getElementById('budget').value;
    const companion = document.getElementById('companion').value;
    const sustainability = document.getElementById('sustainability').checked;

    try {
        const response = await fetch('http://localhost:3000/generate-itinerary', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ destination, duration, budget, companion, sustainability }),
        });

        if (!response.ok) {
            // Get error message from body if server sent one
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        renderItinerary(data, destination);

    } catch (error) {
        console.error('Failed to generate itinerary:', error);
        itineraryContent.innerHTML = `<p style="color: red;"><strong>Sorry, something went wrong.</strong></p><p><strong>Details:</strong> ${error.message}</p>`;
        itineraryResult.classList.remove('hidden');
    } finally {
        // Hide loader and restore button
        loader.classList.add('hidden');
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate Itinerary';
    }
});

function renderItinerary(data, destination) {
    itineraryTitle.textContent = `Your Personalized Trip to ${destination}`;
    itineraryContent.innerHTML = ''; // Clear previous content

    if (data.itinerary && Array.isArray(data.itinerary)) {
        data.itinerary.forEach(day => {
            const dayCard = document.createElement('div');
            dayCard.className = 'day-card';

            let activitiesHtml = day.activities.replace(/\n/g, '<br>');

            dayCard.innerHTML = `
                <h3>${day.day}</h3>
                <h4>${day.title}</h4>
                <p>${activitiesHtml}</p>
            `;
            itineraryContent.appendChild(dayCard);
        });
    } else {
        itineraryContent.innerHTML = `<p>Could not parse the itinerary. Please check the format of the AI's response.</p>`;
    }

    itineraryResult.classList.remove('hidden');
}
