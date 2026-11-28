const form = document.getElementById("talentForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const talent = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        education: document.getElementById("education").value,
        skills: document.getElementById("skills").value,
        experience: document.getElementById("experience").value,
        employment: document.getElementById("employment").value
    };

    try {

        const response = await fetch("/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(talent)
        });

        const result = await response.json();

        document.getElementById("message").textContent =
            result.message;

        if (response.ok) {
            form.reset();
            loadAnalytics();
        }

    } catch (error) {

        document.getElementById("message").textContent =
            "Unable to connect to the server.";

    }

});


async function loadAnalytics() {

    const response = await fetch("/analytics");

    const data = await response.json();

    document.getElementById("total").textContent = data.total;

    document.getElementById("employed").textContent =
        data.employed;

    document.getElementById("unemployed").textContent =
        data.unemployed;

    document.getElementById("rate").textContent =
        data.employment_rate + "%";

    document.getElementById("average").textContent =
        data.average_experience + " years";

    displayData("skillsData", data.skills);

    displayData("educationData", data.education);

}


function displayData(elementId, data) {

    const container = document.getElementById(elementId);

    container.innerHTML = "";

    for (const [name, count] of Object.entries(data)) {

        const item = document.createElement("p");

        item.textContent = `${name}: ${count}`;

        container.appendChild(item);

    }

}


async function exportData() {

    const response = await fetch("/export");

    const data = await response.json();

    const csv = [
        ["ID", "Name", "Email", "Education",
         "Skills", "Experience", "Employment"].join(","),

        ...data.map(row => [
            row.id,
            row.name,
            row.email,
            row.education,
            row.skills,
            row.experience,
            row.employment
        ].map(value =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(","))
    ].join("\n");

    const blob = new Blob([csv], {
        type: "text/csv"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "refugee_talent_data.csv";

    link.click();

    URL.revokeObjectURL(link.href);

}


loadAnalytics();
