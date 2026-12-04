
// ==============================
// SELECT ELEMENTS
// ==============================

const container = document.getElementById("users-container");

const message = document.getElementById("message");

const loadButton = document.getElementById("loadUsers");


// ==============================
// GET USERS FROM API
// ==============================

async function getUsers() {

    try {

        // Loading message
        message.textContent = "Loading users...";

        loadButton.disabled = true;

        // Fetch API
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        // Check response
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        // Convert JSON to JavaScript
        const users = await response.json();

        // Clear previous users
        container.innerHTML = "";

        // Display users
        users.forEach((user) => {

            // Create card
            const card = document.createElement("div");

            card.classList.add("user-card");

            // Add user information
            card.innerHTML = `
                <div class="user-avatar">
                    ${user.name.charAt(0).toUpperCase()}
                </div>

                <h2>${user.name}</h2>

                <p class="user-email">${user.email}</p>

                <p class="user-city">${user.address.city}</p>
            `;

            // Add card to container
            container.appendChild(card);

        });

        message.textContent = "Users loaded successfully!";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        loadButton.disabled = false;

    }

}


// ==============================
// BUTTON EVENT
// ==============================

loadButton.addEventListener("click", getUsers);


// ==============================
// INITIAL LOAD
// ==============================

getUsers();
