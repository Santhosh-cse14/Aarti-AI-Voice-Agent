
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

    bookingResult.innerHTML = "Booking your appointment...";

    try {
        const response = await fetch("http://127.0.0.1:8000/appointments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(appointmentData)
        });

        const result = await response.json();

        if (!response.ok) {
            bookingResult.innerHTML =
                "Booking failed: " + JSON.stringify(result.detail);
            return;
        }

        bookingResult.innerHTML = `
            <h3>Appointment Booked Successfully!</h3>
            <p>Appointment ID: ${result.appointment_id}</p>
            <p>Thank you for choosing Aarti Dental Clinic.</p>
        `;

        appointmentForm.reset();

    } catch (error) {
        bookingResult.innerHTML =
            "Backend connection failed. Please check the server.";
        console.error(error);
    }
});


// LOAD ALL APPOINTMENTS
async function loadAppointments() {
    const appointmentsList = document.getElementById("appointmentsList");

    appointmentsList.innerHTML = "Loading appointments...";

    try {
        const response = await fetch("http://127.0.0.1:8000/appointments");
        const appointments = await response.json();

        if (!response.ok) {
            throw new Error("Unable to load appointments");
        }

        // UPDATE DASHBOARD COUNTS
        document.getElementById("totalCount").textContent =
            appointments.length;

        document.getElementById("bookedCount").textContent =
            appointments.filter(a => a.status === "booked").length;

        document.getElementById("cancelledCount").textContent =
            appointments.filter(a => a.status === "cancelled").length;

        document.getElementById("completedCount").textContent =
            appointments.filter(a => a.status === "completed").length;

        if (appointments.length === 0) {
            appointmentsList.innerHTML = "No appointments found.";
            return;
        }

        let table = `
            <table border="1" cellpadding="10" cellspacing="0">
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
        `;

        appointments.forEach(appointment => {
            table += `
                <tr>
                    <td>${appointment.id}</td>
                    <td>${appointment.patient_name}</td>
                    <td>${appointment.phone}</td>
                    <td>${appointment.service_type}</td>
                    <td>${appointment.appointment_date}</td>
                    <td>${appointment.appointment_time}</td>

                    <td>
                        <span class="status-badge ${appointment.status}">
                            ${appointment.status}
                        </span>
                    </td>

                    <td>
                        <button onclick="viewAppointment(${appointment.id})">
                            View Details
                        </button>
                        ${appointment.status === "booked"
    ? `
        <button onclick="completeAppointment(${appointment.id})">
            Mark Completed
        </button>
    `
    : ""}

                        ${appointment.status === "booked"
                            ? `
                                <button onclick="cancelAppointment(${appointment.id})">
                                    Cancel
                                </button>

                                <button onclick="rescheduleAppointment(${appointment.id})">
                                    Reschedule
                                </button>
                            `
                            : " "}
                    </td>
                </tr>
            `;
        });

        table += `</table>`;
        appointmentsList.innerHTML = table;

    } catch (error) {
        appointmentsList.innerHTML = "Failed to load appointments.";
        console.error(error);
    }
}



// SEARCH APPOINTMENTS
function searchAppointments() {
    applyAppointmentFilters();
}


// FILTER APPOINTMENTS BY STATUS
function filterAppointments() {
    applyAppointmentFilters();
}


// APPLY SEARCH AND STATUS FILTER TOGETHER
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
            `http://127.0.0.1:8000/appointments/${appointmentId}`
        );

        const appointment = await response.json();

        if (!response.ok) {
            alert("Unable to load appointment details.");
            return;
        }

        document.getElementById("appointmentDetails").innerHTML = `
            <p><strong>Appointment ID:</strong> ${appointment.id}</p>
            <p><strong>Patient Name:</strong> ${appointment.patient_name}</p>
            <p><strong>Phone:</strong> ${appointment.phone}</p>
            <p><strong>Service:</strong> ${appointment.service_type}</p>
            <p><strong>Date:</strong> ${appointment.appointment_date}</p>
            <p><strong>Time:</strong> ${appointment.appointment_time}</p>
            <p><strong>Status:</strong> ${appointment.status}</p>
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
            `http://127.0.0.1:8000/appointments/${appointmentId}`,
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


// RESCHEDULE APPOINTMENT - MODAL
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

    try {
        const response = await fetch(
            `http://127.0.0.1:8000/appointments/${selectedAppointmentId}`,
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
            `http://127.0.0.1:8000/appointments/${appointmentId}/status?status=completed`,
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
