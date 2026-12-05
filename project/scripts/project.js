
// Discover El Salvador - Project JavaScript

// Visitor topics stored as objects in an array
const topics = [
    {
        id: "food",
        title: "Traditional Food",
        message: "Explore delicious Salvadoran dishes such as pupusas, yuca frita, and tamales."
    },
    {
        id: "traditions",
        title: "Traditions and Celebrations",
        message: "Discover Salvadoran festivals, family traditions, music, and celebrations."
    },
    {
        id: "history",
        title: "History and Culture",
        message: "Learn about the history, heritage, and cultural identity of El Salvador."
    }
];

// Select HTML elements
const visitorForm = document.querySelector("#visitor-form");
const visitorName = document.querySelector("#visitor-name");
const favoriteTopic = document.querySelector("#favorite-topic");
const visitorMessage = document.querySelector("#visitor-message");

// Display a personalized message
function displayVisitorMessage(name, topic) {
    const selectedTopic = topics.find((item) => item.id === topic);

    if (selectedTopic) {
        visitorMessage.textContent =
            `Hello, ${name}! ${selectedTopic.message}`;
    } else {
        visitorMessage.textContent =
            `Please select a topic to discover more about El Salvador.`;
    }
}

// Save visitor information in localStorage
function saveVisitor(name, topic) {
    const visitor = {
        name: name,
        topic: topic
    };

    localStorage.setItem("elSalvadorVisitor", JSON.stringify(visitor));
}

// Load previously saved visitor information
function loadVisitor() {
    const savedVisitor = localStorage.getItem("elSalvadorVisitor");

    if (savedVisitor) {
        const visitor = JSON.parse(savedVisitor);

        visitorName.value = visitor.name;
        favoriteTopic.value = visitor.topic;

        displayVisitorMessage(visitor.name, visitor.topic);
    }
}

// Listen for form submission
if (visitorForm) {
    visitorForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = visitorName.value.trim();
        const topic = favoriteTopic.value;

        if (name === "" || topic === "") {
            visitorMessage.textContent =
                `Please enter your name and select a topic.`;
            return;
        }

        saveVisitor(name, topic);
        displayVisitorMessage(name, topic);
    });

    loadVisitor();
}

// Display the current year in the footer
function displayCurrentYear() {
    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

displayCurrentYear();
