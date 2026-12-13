const API_URL = 'http://localhost:5000/api';

async function loadDashboard() {
    try {
        const [flightsResponse, passengersResponse, bookingsResponse] =
            await Promise.all([
                fetch(`${API_URL}/flights`),
                fetch(`${API_URL}/passengers`),
                fetch(`${API_URL}/bookings`)
            ]);

        const flightsData = await flightsResponse.json();
        const passengersData = await passengersResponse.json();
        const bookingsData = await bookingsResponse.json();

        const flights = flightsData.flights || [];
        const passengers = passengersData.passengers || [];
        const bookings = bookingsData.bookings || [];

        document.getElementById('totalFlights').textContent = flights.length;
        document.getElementById('totalPassengers').textContent = passengers.length;
        document.getElementById('totalBookings').textContent = bookings.length;

        displayFlights(flights);
        displayPassengers(passengers);
        displayBookings(bookings);

    } catch (error) {
        console.error('Dashboard Error:', error);
    }
}
function displayFlights(flights) {
    const tableBody = document.getElementById('flightTableBody');

    if (flights.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">No flights available.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = flights.slice(0, 5).map(flight => `
        <tr>
            <td>${flight.flight_number}</td>
            <td>${flight.airline}</td>
            <td>${flight.departure}</td>
            <td>${flight.destination}</td>
            <td>${flight.status}</td>
            <td>
                <button onclick="editFlight(${flight.flight_id})" class="edit-btn">
                    Edit
                </button>

                <button onclick="deleteFlight(${flight.flight_id})" class="delete-btn">
                    Delete
                </button>
            </td>
        </tr>
    `).join('');
}
// Display Passengers
function displayPassengers(passengers) {
    const tableBody = document.getElementById('passengerTableBody');

    if (passengers.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7">No passengers available.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = passengers.map(passenger => `
        <tr>
            <td>${passenger.passenger_id}</td>
            <td>${passenger.first_name}</td>
            <td>${passenger.last_name}</td>
            <td>${passenger.email}</td>
            <td>${passenger.passport_number}</td>
            <td>${passenger.phone}</td>
            <td>
                <button onclick="editPassenger(${passenger.passenger_id})" class="edit-btn">Edit</button>
                <button onclick="deletePassenger(${passenger.passenger_id})" class="delete-btn">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Display Bookings
function displayBookings(bookings) {
    const tableBody = document.getElementById('bookingTableBody');

    if (bookings.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6">No bookings available.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = bookings.map(booking => `
        <tr>
            <td>${booking.booking_id}</td>
            <td>${booking.passenger_id}</td>
            <td>${booking.flight_id}</td>
            <td>${booking.seat_number || 'N/A'}</td>
            <td>${booking.booking_status}</td>
            <td>
                <button onclick="editBooking(${booking.booking_id})" class="edit-btn">Edit</button>
                <button onclick="deleteBooking(${booking.booking_id})" class="delete-btn">Delete</button>
            </td>
        </tr>
    `).join('');
}

document.addEventListener('DOMContentLoaded', loadDashboard);
function openAddFlightForm() {
    document.getElementById('addFlightForm').style.display = 'block';
}

function closeAddFlightForm() {
    document.getElementById('addFlightForm').style.display = 'none';
}
function openAddPassengerForm() {
    document.getElementById('addPassengerForm').style.display = 'block';
}

function closeAddPassengerForm() {
    document.getElementById('addPassengerForm').style.display = 'none';
}
document.getElementById('flightForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const flightData = {
        flight_number: document.getElementById('flightNumber').value,
        airline: document.getElementById('airline').value,
        departure: document.getElementById('departure').value,
        destination: document.getElementById('destination').value,
        departure_time: document.getElementById('departureTime').value,
        arrival_time: document.getElementById('arrivalTime').value,
        status: document.getElementById('status').value
    };
// Flight Form Validation

const requiredFields = [
    flightData.flight_number,
    flightData.airline,
    flightData.departure,
    flightData.destination,
    flightData.departure_time,
    flightData.arrival_time,
    flightData.status
];

if (requiredFields.some(field => !String(field).trim())) {
    alert('Please fill in all flight details.');
    return;
}

const departureTime = new Date(flightData.departure_time);
const arrivalTime = new Date(flightData.arrival_time);

console.log('Departure:', flightData.departure_time);
console.log('Arrival:', flightData.arrival_time);
console.log('FLIGHT VALIDATION RUNNING');
console.log('Comparison:', arrivalTime <= departureTime);

if (arrivalTime <= departureTime) {
    alert('Arrival time must be after departure time.');
    return;
}
    try {
        const response = await fetch('http://localhost:5000/api/flights', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(flightData)
        });

        const result = await response.json();

        if (result.success) {
            alert('Flight added successfully!');

            document.getElementById('flightForm').reset();
            closeAddFlightForm();

            loadDashboard();
        } else {
            alert('Error: ' + result.message);
        }

    } catch (error) {
        console.error('Error:', error);
        alert('Unable to add flight. Please try again.');
    }
});
async function deleteFlight(id) {
    const confirmDelete = confirm('Are you sure you want to delete this flight?');

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`http://localhost:5000/api/flights/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            alert('Flight deleted successfully!');
            loadDashboard();
        } else {
            alert('Error: ' + result.message);
        }

    } catch (error) {
        console.error('Delete Error:', error);
        alert('Unable to delete flight.');
    }
}
async function editFlight(id) {
    try {
        const response = await fetch(`http://localhost:5000/api/flights/${id}`);
        const result = await response.json();

        if (!result.success) {
            alert('Unable to get flight details.');
            return;
        }

        const flight = result.flight;

        const flightNumber = prompt('Flight Number:', flight.flight_number);
        if (flightNumber === null) return;

        const airline = prompt('Airline:', flight.airline);
        if (airline === null) return;

        const departure = prompt('Departure:', flight.departure);
        if (departure === null) return;

        const destination = prompt('Destination:', flight.destination);
        if (destination === null) return;

        const status = prompt('Status (Scheduled, Delayed, Cancelled):', flight.status);
        if (status === null) return;
        const updateResponse = await fetch(`http://localhost:5000/api/flights/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                flight_number: flightNumber,
                airline: airline,
                departure: departure,
                destination: destination,
                status: status
                            })
        });
        const updateResult = await updateResponse.json();

        if (updateResult.success) {
            alert('Flight updated successfully!');
            loadDashboard();
        } else {
            alert('Update failed: ' + updateResult.message);
        }
    } catch (error) {
        console.error(error);
        alert('Error getting flight details.');
    }
}
document.getElementById('passengerForm').addEventListener('submit', async function (event) {
    event.preventDefault();

    const passengerData = {
        first_name: document.getElementById('firstName').value,
        last_name: document.getElementById('lastName').value,
        email: document.getElementById('passengerEmail').value,
        passport_number: document.getElementById('passportNumber').value,
        phone: document.getElementById('phone').value
    };

    try {
        const response = await fetch(`${API_URL}/passengers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(passengerData)
        });

        const result = await response.json();

        if (result.success) {
            alert('Passenger added successfully!');

            document.getElementById('passengerForm').reset();
            closeAddPassengerForm();

            loadDashboard();
        } else {
            alert('Error: ' + result.message);
        }

     } catch (error) {
    console.error('Error:', error);
    alert('Unable to add passenger.');
}
});
async function editPassenger(id) {
    try {
        const response = await fetch(`${API_URL}/passengers/${id}`);
        const result = await response.json();

        if (!result.success) {
            alert('Unable to get passenger details.');
            return;
        }

        const passenger = result.passenger;

        const firstName = prompt('First Name:', passenger.first_name);
        if (firstName === null) return;

        const lastName = prompt('Last Name:', passenger.last_name);
        if (lastName === null) return;

        const email = prompt('Email:', passenger.email);
        if (email === null) return;

        const passportNumber = prompt('Passport Number:', passenger.passport_number);
        if (passportNumber === null) return;

        const phone = prompt('Phone:', passenger.phone);
        if (phone === null) return;

        const updateResponse = await fetch(`${API_URL}/passengers/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                email: email,
                passport_number: passportNumber,
                phone: phone
            })
        });

        const updateResult = await updateResponse.json();

        if (updateResult.success) {
            alert('Passenger updated successfully!');
            loadDashboard();
        } else {
            alert('Update failed: ' + updateResult.message);
        }

       } catch (error) {
        console.error('Edit Passenger Error:', error);
        alert('Error updating passenger.');
    }
}

async function deletePassenger(id) {
    const confirmDelete = confirm('Are you sure you want to delete this passenger?');

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/passengers/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            alert('Passenger deleted successfully!');
            loadDashboard();
        } else {
            alert('Error: ' + result.message);
        }

    } catch (error) {
        console.error('Delete Passenger Error:', error);
        alert('Unable to delete passenger.');
    }
}
// Open Booking Form
function openAddBookingForm() {
    document.getElementById('addBookingForm').style.display = 'block';
}

// Close Booking Form
function closeAddBookingForm() {
    document.getElementById('addBookingForm').style.display = 'none';
}

// Add New Booking
document.getElementById('bookingForm').addEventListener('submit', async function(event) {
    event.preventDefault();

    const bookingData = {
        passenger_id: document.getElementById('bookingPassengerId').value,
        flight_id: document.getElementById('bookingFlightId').value,
        seat_number: document.getElementById('bookingSeatNumber').value,
        booking_status: document.getElementById('bookingStatus').value
    };

    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json();

        if (result.success) {
            alert('Booking created successfully!');

            document.getElementById('bookingForm').reset();
            closeAddBookingForm();
            loadDashboard();
        } else {
            alert('Error: ' + result.message);
        }

    } catch (error) {
        console.error('Booking Error:', error);
        alert('Unable to create booking.');
    }
});
window.openAddBookingForm = function() {
    document.getElementById('addBookingForm').style.display = 'block';
};

window.closeAddBookingForm = function() {
    document.getElementById('addBookingForm').style.display = 'none';
};
window.openAddBookingForm = function() {
    const form = document.getElementById('addBookingForm');
    form.style.display = 'block';
};

window.closeAddBookingForm = function() {
    const form = document.getElementById('addBookingForm');
    form.style.display = 'none';
};
// EDIT BOOKING
window.editBooking = async function(id) {
    const seat = prompt('Enter new Seat Number:');
    if (!seat) return;

    const status = prompt('Enter Booking Status (Confirmed / Pending / Cancelled):');
    if (!status) return;

    try {
        const response = await fetch(`${API_URL}/bookings/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                seat_number: seat,
                booking_status: status
            })
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        alert('Booking updated successfully!');
        loadDashboard();
    } catch (error) {
        alert(error.message);
    }
};

// DELETE BOOKING
window.deleteBooking = async function(id) {
    if (!confirm('Are you sure you want to delete this booking?')) return;

    try {
        const response = await fetch(`${API_URL}/bookings/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message);

        alert('Booking deleted successfully!');
        loadDashboard();
    } catch (error) {
        alert(error.message);
    }
};
