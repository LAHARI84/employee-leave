const API_URL = "http://localhost:5000/leaves";

document.getElementById("leaveForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let type = document.getElementById("type").value;
    let start_date = document.getElementById("start").value;
    let end_date = document.getElementById("end").value;
    let reason = document.getElementById("reason").value;

    let leaveData = {
        name,
        type,
        start_date,
        end_date,
        reason
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(leaveData)
        });

        if (response.ok) {
            this.reset();
            loadLeaves();
        } else {
            alert("Error applying for leave.");
        }
    } catch (error) {
        console.error("Fetch Error:", error);
    }
});

async function loadLeaves() {
    try {
        const response = await fetch(API_URL);
        const leaves = await response.json();
        renderTable(leaves);
        updateDashboard(leaves);
    } catch (error) {
        console.error("Error loading leaves:", error);
    }
}

function renderTable(leaves) {
    let tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";

    leaves.forEach(l => {
        let row = document.createElement("tr");

        // Format dates
        const start = new Date(l.start_date).toISOString().split('T')[0];
        const end = new Date(l.end_date).toISOString().split('T')[0];

        row.innerHTML = `
            <td>${l.id}</td>
            <td>${l.name}</td>
            <td>${l.type}</td>
            <td>${start}</td>
            <td>${end}</td>
            <td>${l.reason}</td>
            <td>${l.status}</td>
            <td>
                <button class="approve" onclick="updateStatus(${l.id}, 'Approved')">Approve</button>
                <button class="reject" onclick="updateStatus(${l.id}, 'Rejected')">Reject</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

async function updateStatus(id, status) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status })
        });

        if (response.ok) {
            loadLeaves();
        } else {
            alert("Error updating status.");
        }
    } catch (error) {
        console.error("Error updating status:", error);
    }
}

function updateDashboard(leaves) {
    let total = leaves.length;
    let pending = leaves.filter(l => l.status === "Pending").length;
    let approved = leaves.filter(l => l.status === "Approved").length;
    let rejected = leaves.filter(l => l.status === "Rejected").length;

    document.getElementById("total").innerText = total;
    document.getElementById("pending").innerText = pending;
    document.getElementById("approved").innerText = approved;
    document.getElementById("rejected").innerText = rejected;
}

document.getElementById("search").addEventListener("keyup", function () {
    let value = this.value.toLowerCase();
    let rows = document.querySelectorAll("#tableBody tr");

    rows.forEach(row => {
        let name = row.children[1].innerText.toLowerCase();
        row.style.display = name.includes(value) ? "" : "none";
    });
});

function toggleDark() {
    document.body.classList.toggle("dark");
}

// Initial load
loadLeaves();