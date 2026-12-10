
const API_URL = "https://aarti-ai-voice-agent.onrender.com";


// SAFE HTML TEXT
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}


// BOOKING ELEMENTS
const appointmentForm = document.getElementById("appointmentForm");
const bookingResult = document.getElementById("bookingResult");


// BOOK APPOINTMENT
appointmentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const appointmentData = {
        patient_name: document.getElementById("patient_name").value,
        phone: document.getElementById("phone").value,
        service_type: document.getElementById("service_type").value,
        appointment_date: document.getElementById("appointment_date").value,
        appointment_time: document.getElementById("appointment_time").value
    };

    bookingResult.textContent = "Booking your appointment...";

    try {
        const response = await fetch(`${API_URL}/appointments`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(appointmentData)
        });

        const result = await response.json();

        if (!response.ok) {
            bookingResult.textContent =
                "Booking failed: " + JSON.stringify(result.detail);
            return;
        }

        bookingResult.replaceChildren();

        const heading = document.createElement("h3");
        heading.textContent = "Appointment Booked Successfully!";

        const idText = document.createElement("p");
        idText.textContent = "Appointment ID: " + result.appointment_id;

        const thankYou = document.createElement("p");
        thankYou.textContent =
            "Thank you for choosing Aarti Dental Clinic.";

        bookingResult.append(heading, idText, thankYou);

        appointmentForm.reset();
        loadAppointments();

    } catch (error) {
        bookingResult.textContent =
            "Backend connection failed. Please check the server.";

        console.error(error);
    }
});


// LOAD ALL APPOINTMENTS
async function loadAppointments() {
    const appointmentsList =
        document.getElementById("appointmentsList");

    appointmentsList.textContent = "Loading appointments...";

    try {
        const response = await fetch(`${API_URL}/appointments`);

        if (!response.ok) {
            throw new Error("Unable to load appointments");
        }

        const appointments = await response.json();

        // DASHBOARD COUNTS
        document.getElementById("totalCount").textContent =
            appointments.length;

        document.getElementById("bookedCount").textContent =
            appointments.filter(a => a.status === "booked").length;

        document.getElementById("cancelledCount").textContent =
            appointments.filter(a => a.status === "cancelled").length;

        document.getElementById("completedCount").textContent =
            appointments.filter(a => a.status === "completed").length;

        if (appointments.length === 0) {
            appointmentsList.textContent = "No appointments found.";
            return;
        }

        let table = `
            <table border="1" cellpadding="10" cellspacing="0">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Patient</th>
                        <th>Phone</th>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
        `;

        appointments.forEach(appointment => {
            const id = Number(appointment.id);

            if (!Number.isSafeInteger(id) || id <= 0) {
                return;
            }

            const status = ["booked", "cancelled", "completed"]
                .includes(appointment.status)
                ? appointment.status
                : "unknown";

            table += `
                <tr>
                    <td>${id}</td>
                    <td>${escapeHTML(appointment.patient_name)}</td>
                    <td>${escapeHTML(appointment.phone)}</td>
                    <td>${escapeHTML(appointment.service_type)}</td>
                    <td>${escapeHTML(appointment.appointment_date)}</td>
                    <td>${escapeHTML(appointment.appointment_time)}</td>

                    <td>
                        <span class="status-badge ${status}">
                            ${escapeHTML(status)}
                        </span>
                    </td>

                    <td>
                        <button onclick="viewAppointment(${id})">
                            View Details
                        </button>

                        ${status === "booked" ? `
                            <button onclick="completeAppointment(${id})">
                                Mark Completed
                            </button>

                            <button onclick="cancelAppointment(${id})">
                                Cancel
                            </button>

                            <button onclick="rescheduleAppointment(${id})">
                                Reschedule
                            </button>
                        ` : ""}
                    </td>
                </tr>
            `;
        });

        table += `
                </tbody>
            </table>
        `;

        appointmentsList.innerHTML = table;

        applyAppointmentFilters();

    } catch (error) {
        appointmentsList.textContent =
            "Failed to load appointments.";

        console.error(error);
    }
}


// SEARCH APPOINTMENTS
function searchAppointments() {
    applyAppointmentFilters();
}


// FILTER APPOINTMENTS
function filterAppointments() {
    applyAppointmentFilters();
}


// APPLY SEARCH AND STATUS FILTER
function applyAppointmentFilters() {
    const searchValue = document
        .getElementById("searchAppointment")
        .value.trim().toLowerCase();

    const statusValue = document
        .getElementById("statusFilter")
        .value;

    const rows = document.querySelectorAll(
        "#appointmentsList table tbody tr"
    );

    rows.forEach(row => {
        const patientName = row.cells[1].textContent.toLowerCase();
        const phone = row.cells[2].textContent.toLowerCase();
        const status = row.cells[6].textContent.trim().toLowerCase();

        const matchesSearch =
            patientName.includes(searchValue) ||
            phone.includes(searchValue);

        const matchesStatus =
            statusValue === "all" || status === statusValue;

        row.style.display =
            matchesSearch && matchesStatus ? "" : "none";
    });
}


// VIEW APPOINTMENT DETAILS
async function viewAppointment(appointmentId) {
    try {
        const response = await fetch(
            `${API_URL}/appointments/${appointmentId}`
        );

        const appointment = await response.json();

        if (!response.ok) {
            alert("Unable to load appointment details.");
            return;
        }

        const details =
            document.getElementById("appointmentDetails");

        details.innerHTML = `
            <p><strong>Appointment ID:</strong> ${escapeHTML(appointment.id)}</p>
            <p><strong>Patient Name:</strong> ${escapeHTML(appointment.patient_name)}</p>
            <p><strong>Phone:</strong> ${escapeHTML(appointment.phone)}</p>
            <p><strong>Service:</strong> ${escapeHTML(appointment.service_type)}</p>
            <p><strong>Date:</strong> ${escapeHTML(appointment.appointment_date)}</p>
            <p><strong>Time:</strong> ${escapeHTML(appointment.appointment_time)}</p>
            <p><strong>Status:</strong> ${escapeHTML(appointment.status)}</p>
        `;

        document.getElementById("detailsModal").style.display = "block";

    } catch (error) {
        alert("Backend connection failed.");
        console.error(error);
    }
}


// CLOSE DETAILS POPUP
function closeDetails() {
    document.getElementById("detailsModal").style.display = "none";
}


// CANCEL APPOINTMENT
async function cancelAppointment(appointmentId) {
    const confirmCancel = confirm(
        "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/appointments/${appointmentId}`,
            {
                method: "DELETE"
            }
        );

        if (response.ok) {
            alert("Appointment cancelled successfully!");
            loadAppointments();
        } else {
            alert("Unable to cancel appointment.");
        }

    } catch (error) {
        alert("Backend connection failed.");
        console.error(error);
    }
}


// RESCHEDULE APPOINTMENT
let selectedAppointmentId = null;

function rescheduleAppointment(appointmentId) {
    selectedAppointmentId = appointmentId;

    document.getElementById("rescheduleModal").style.display = "block";
}


// CLOSE RESCHEDULE MODAL
function closeReschedule() {
    document.getElementById("rescheduleModal").style.display = "none";
    selectedAppointmentId = null;
}


// SAVE NEW DATE AND TIME
async function submitReschedule() {
    const newDate = document.getElementById("newDate").value;
    const newTime = document.getElementById("newTime").value;

    if (!newDate || !newTime) {
        alert("Please select both date and time.");
        return;
    }

    if (selectedAppointmentId === null) {
        alert("Please select an appointment.");
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/appointments/${selectedAppointmentId}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    appointment_date: newDate,
                    appointment_time: newTime
                })
            }
        );

        const result = await response.json();

        if (response.ok) {
            alert("Appointment rescheduled successfully!");
            closeReschedule();
            loadAppointments();
        } else {
            alert("Reschedule failed: " + JSON.stringify(result.detail));
        }

    } catch (error) {
        alert("Backend connection failed.");
        console.error(error);
    }
}


// MARK APPOINTMENT AS COMPLETED
async function completeAppointment(appointmentId) {
    const confirmComplete = confirm(
        "Mark this appointment as completed?"
    );

    if (!confirmComplete) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/appointments/${appointmentId}/status?status=completed`,
            {
                method: "PATCH"
            }
        );

        const result = await response.json();

        if (response.ok) {
            alert("Appointment marked as completed!");
            loadAppointments();
        } else {
            alert("Unable to update status: " + JSON.stringify(result.detail));
        }

    } catch (error) {
        alert("Backend connection failed.");
        console.error(error);
    }
}
