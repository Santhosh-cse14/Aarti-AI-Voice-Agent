
const API_URL = "https://aarti-ai-voice-agent.onrender.com";

// ========================================
// ADMIN AUTHENTICATION
// ========================================

const adminLoginForm = document.getElementById("adminLoginForm");
const adminLoginSection = document.getElementById("adminLoginSection");
const adminDashboard = document.getElementById("adminDashboard");
const loginResult = document.getElementById("loginResult");

let adminToken = sessionStorage.getItem("adminToken");

function showAdminDashboard() {
    adminLoginSection.hidden = true;
    adminDashboard.hidden = false;
}

function adminLogout(message = "Logged out successfully.") {
    sessionStorage.removeItem("adminToken");
    adminToken = null;

    adminDashboard.hidden = true;
    adminLoginSection.hidden = false;

    adminLoginForm.reset();
    loginResult.textContent = message;

    document.getElementById("appointmentsList").textContent = "";
    document.getElementById("totalCount").textContent = "0";
    document.getElementById("bookedCount").textContent = "0";
    document.getElementById("cancelledCount").textContent = "0";
    document.getElementById("completedCount").textContent = "0";
}

// ========================================
// ADMIN AUTHENTICATED FETCH
// ========================================

async function adminFetch(url, options = {}) {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
        adminLogout("Please log in to access the admin dashboard.");
        throw new Error("Admin authentication required");
    }

    adminToken = token;

    const headers = new Headers(options.headers || {});
    headers.set("Authorization", `Bearer ${token}`);

    const response = await fetch(url, {
        ...options,
        headers,
        cache: "no-store"
    });

    if (response.status === 401) {
        adminLogout("Your session has expired. Please log in again.");
        throw new Error("Unauthorized: Please log in again.");
    }

    return response;
}

// ========================================
// ADMIN LOGIN
// ========================================

adminLoginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    loginResult.textContent = "Logging in...";

    const loginData = {
        username: document.getElementById("adminUsername").value.trim(),
        password: document.getElementById("adminPassword").value
    };

    try {
        const response = await fetch(`${API_URL}/admin/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginData),
            cache: "no-store"
        });

        const result = await response.json();

        if (!response.ok) {
            loginResult.textContent = result.detail || "Login failed.";
            return;
        }

        if (!result.access_token) {
            loginResult.textContent = "Login failed: No access token received.";
            return;
        }

        adminToken = result.access_token;
        sessionStorage.setItem("adminToken", adminToken);

        loginResult.textContent = "";
        adminLoginForm.reset();

        showAdminDashboard();

        await loadAppointments();

    } catch (error) {
        loginResult.textContent =
            "Backend connection failed. Please try again.";

        console.error("Admin login error:", error);
    }
});

// ========================================
// RESTORE EXISTING SESSION
// ========================================

adminToken = sessionStorage.getItem("adminToken");

if (adminToken) {
    showAdminDashboard();
    loadAppointments();
} else {
    adminDashboard.hidden = true;
    adminLoginSection.hidden = false;
}

// ========================================
// SAFE HTML TEXT
// ========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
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

// ========================================
// BOOKING ELEMENTS
// ========================================

const appointmentForm = document.getElementById("appointmentForm");
const bookingResult = document.getElementById("bookingResult");

// ========================================
// BOOK APPOINTMENT - PUBLIC API
// ========================================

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

        if (adminToken) {
            loadAppointments();
        }

    } catch (error) {
        bookingResult.textContent =
            "Backend connection failed. Please check the server.";

        console.error("Booking error:", error);
    }
});

// ========================================
// LOAD ALL APPOINTMENTS - ADMIN API
// ========================================

async function loadAppointments() {
    const appointmentsList =
        document.getElementById("appointmentsList");

    if (!adminToken) {
        appointmentsList.textContent = "Please log in first.";
        return;
    }

    appointmentsList.textContent = "Loading appointments...";

    try {
        const response = await adminFetch(`${API_URL}/appointments`);

        if (!response.ok) {
            appointmentsList.textContent =
                "Unable to load appointments. Please check authentication.";
            return;
        }

        const appointments = await response.json();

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
        appointmentsList.textContent = "Failed to load appointments.";
        console.error("Load appointments error:", error);
    }
}

// ========================================
// SEARCH APPOINTMENTS
// ========================================

function searchAppointments() {
    applyAppointmentFilters();
}

// ========================================
// FILTER APPOINTMENTS
// ========================================

function filterAppointments() {
    applyAppointmentFilters();
}

// ========================================
// APPLY SEARCH AND STATUS FILTER
// ========================================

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

// ========================================
// VIEW APPOINTMENT DETAILS - ADMIN API
// ========================================

async function viewAppointment(appointmentId) {
    try {
        const response = await adminFetch(
            `${API_URL}/appointments/${appointmentId}`
        );

        if (!response.ok) {
            alert("Unable to load appointment details.");
            return;
        }

        const appointment = await response.json();

        const details = document.getElementById("appointmentDetails");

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
        console.error("View appointment error:", error);
    }
}

// ========================================
// CLOSE DETAILS POPUP
// ========================================

function closeDetails() {
    document.getElementById("detailsModal").style.display = "none";
}

// ========================================
// CANCEL APPOINTMENT - ADMIN API
// ========================================

async function cancelAppointment(appointmentId) {
    const confirmCancel = confirm(
        "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) {
        return;
    }

    try {
        const response = await adminFetch(
            `${API_URL}/appointments/${appointmentId}`,
            {
                method: "DELETE"
            }
        );

        if (response.ok) {
            alert("Appointment cancelled successfully!");
            await loadAppointments();
        } else {
            alert("Unable to cancel appointment.");
        }

    } catch (error) {
        alert("Backend connection failed.");
        console.error("Cancel appointment error:", error);
    }
}

// ========================================
// RESCHEDULE APPOINTMENT
// ========================================

let selectedAppointmentId = null;

function rescheduleAppointment(appointmentId) {
    selectedAppointmentId = appointmentId;

    document.getElementById("rescheduleModal").style.display = "block";
}

// ========================================
// CLOSE RESCHEDULE MODAL
// ========================================

function closeReschedule() {
    document.getElementById("rescheduleModal").style.display = "none";
    selectedAppointmentId = null;
}

// ========================================
// SAVE NEW DATE AND TIME - ADMIN API
// ========================================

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
        const response = await adminFetch(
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
            await loadAppointments();
        } else {
            alert("Reschedule failed: " + JSON.stringify(result.detail));
        }

    } catch (error) {
        alert("Backend connection failed.");
        console.error("Reschedule error:", error);
    }
}

// ========================================
// MARK APPOINTMENT AS COMPLETED - ADMIN API
// ========================================

async function completeAppointment(appointmentId) {
    const confirmComplete = confirm(
        "Mark this appointment as completed?"
    );

    if (!confirmComplete) {
        return;
    }

    try {
        const response = await adminFetch(
            `${API_URL}/appointments/${appointmentId}/status?status=completed`,
            {
                method: "PATCH"
            }
        );

        const result = await response.json();

        if (response.ok) {
            alert("Appointment marked as completed!");
            await loadAppointments();
        } else {
            alert("Unable to update status: " + JSON.stringify(result.detail));
        }

    } catch (error) {
        alert("Backend connection failed.");
        console.error("Complete appointment error:", error);
    }
}
