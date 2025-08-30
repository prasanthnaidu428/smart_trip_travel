# TravelSmart - AI-Powered Itinerary Generator

TravelSmart is a web application that generates personalized travel itineraries using the power of AI. Users can input their destination, budget, and travel style to receive a custom-made plan, with an optional focus on sustainability.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript (served as a static site by the backend)
- **Backend:** Node.js, Express.js
- **AI:** OpenAI GPT-3.5-turbo API

## Features

- **Personalized Itineraries:** Get a custom travel plan based on your destination, trip duration, and budget.
- **AI Companion:** Choose an AI companion (e.g., a historian, a foodie) to set the tone of your itinerary.
- **Sustainability Mode:** Opt-in to receive recommendations for eco-friendly travel options.
- **Simple & Clean UI:** An easy-to-use interface to input your preferences and view the generated itinerary.

---

## Getting Started

Follow these instructions to set up and run the project on your local machine.

### 1. Prerequisites

- **Node.js:** You must have Node.js installed. You can download it from [nodejs.org](https://nodejs.org/).
- **OpenAI API Key:** You need a valid API key from OpenAI. The application will not work without one.
  - You can get your key from the [OpenAI Platform](https://platform.openai.com/account/api-keys).
  - **Note:** The key you use must have sufficient credits or a valid billing setup.

### 2. Installation

Navigate to the `backend` directory and install the necessary Node.js packages.

```bash
cd path/to/travelsmart/backend
npm install
```

### 3. Configure the API Key

**IMPORTANT:** This project has been configured to read the API key from the `package.json` file to avoid potential issues with `.env` file formatting.

1.  Open the `backend/package.json` file in your code editor.
2.  Find the line with the `"apiKey"` field.
3.  Replace the placeholder text `"YOUR_API_KEY_HERE"` with your actual OpenAI API key.

    ```json
    // Example snippet from backend/package.json
    {
      ...
      "license": "ISC",
      "apiKey": "sk-YourActualOpenAIKeyGoesHere...",
      "dependencies": {
        ...
      }
    }
    ```

---

## Usage

1.  **Start the Server**

    Make sure you are in the `backend` directory, then run the start command in your terminal:

    ```bash
    npm start
    ```

2.  **Access the Application**

    Once the server is running, open your web browser and go to the following address:

    [http://localhost:3000](http://localhost:3000)

3.  **Generate an Itinerary**

    Fill out the form with your travel preferences and click the "Generate Itinerary" button. The AI-generated plan will appear on the page.
