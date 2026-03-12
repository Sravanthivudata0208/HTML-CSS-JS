document.getElementById("ticketForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value;

    let ticketId = "T" + Math.floor(Math.random() * 100000); // Generate ticket number

    let ticket = {
        id: ticketId,
        name: name,
        email: email,
        category: category,
        description: description,
        status: "Submitted"
    };

    // Save to localStorage
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));

    alert("Ticket Submitted! Ticket ID: " + ticketId);

    this.reset();
    loadTickets();
});

// Load Tickets
function loadTickets() {
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    let tableBody = document.querySelector("#ticketTable tbody");

    tableBody.innerHTML = "";

    tickets.forEach((t, index) => {
        let row = `
            <tr>
                <td>${t.id}</td>
                <td>${t.name}</td>
                <td>${t.category}</td>
                <td class="status ${t.status.toLowerCase()}">${t.status}</td>
                <td>
                    <select onchange="updateStatus(${index}, this.value)">
                        <option value="Submitted" ${t.status === "Submitted" ? "selected" : ""}>Submitted</option>
                        <option value="In Review" ${t.status === "In Review" ? "selected" : ""}>In Review</option>
                        <option value="Closed" ${t.status === "Closed" ? "selected" : ""}>Closed</option>
                    </select>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

function updateStatus(index, newStatus) {
    let tickets = JSON.parse(localStorage.getItem("tickets"));
    tickets[index].status = newStatus;
    localStorage.setItem("tickets", JSON.stringify(tickets));
    loadTickets();
}

// Load on page start
loadTickets();
