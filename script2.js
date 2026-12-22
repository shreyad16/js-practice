// Movie data using objects stored inside an array

let movies = [
    {
        name: "Avengers: Endgame",
        price: 200
    },
    {
        name: "Inception",
        price: 180
    },
    {
        name: "Interstellar",
        price: 220
    }
];

// Stores the currently selected movie
let selectedMovie = null;

// Stores selected seat numbers
let selectedSeats = [];

// Select a movie
function selectMovie(movieName, price) {

    selectedMovie = {
        name: movieName,
        price: price
    };

    document.getElementById("selectedMovie").textContent = movieName;
    document.getElementById("ticketPrice").textContent = price;
    document.getElementById("summaryMovie").textContent = movieName;

    calculateTicketPrice();
}

// Required Function 1: Select a seat
function selectSeat(seatNo) {

    // If already selected, remove it
    if (selectedSeats.includes(seatNo)) {
        removeSeat(seatNo);
        return;
    }

    // Add seat to array
    selectedSeats.push(seatNo);

    // Change the appearance of the selected seat
    let seats = document.querySelectorAll(".seat");

    seats.forEach(function(seat) {
        if (seat.textContent === seatNo) {
            seat.classList.add("selected");
        }
    });

    calculateTicketPrice();
}

// Required Function 2: Remove a selected seat
function removeSeat(seatNo) {

    let index = selectedSeats.indexOf(seatNo);

    if (index !== -1) {
        selectedSeats.splice(index, 1);
    }

    let seats = document.querySelectorAll(".seat");

    seats.forEach(function(seat) {
        if (seat.textContent === seatNo) {
            seat.classList.remove("selected");
        }
    });

    calculateTicketPrice();
}

// Required Function 3: Calculate ticket price
function calculateTicketPrice() {

    let count = selectedSeats.length;
    let total = 0;

    if (selectedMovie !== null) {
        total = count * selectedMovie.price;
    }

    document.getElementById("ticketCount").textContent = count;
    document.getElementById("totalPrice").textContent = total;

    if (selectedSeats.length > 0) {
        document.getElementById("summarySeats").textContent =
            selectedSeats.join(", ");
    } else {
        document.getElementById("summarySeats").textContent = "None";
    }
}

// Book tickets
function bookTickets() {

    if (selectedMovie === null) {
        alert("Please select a movie.");
        return;
    }

    if (selectedSeats.length === 0) {
        alert("Please select at least one seat.");
        return;
    }

    let total = selectedSeats.length * selectedMovie.price;

    alert(
        "Booking Successful!\n\n" +
        "Movie: " + selectedMovie.name + "\n" +
        "Seats: " + selectedSeats.join(", ") + "\n" +
        "Total Amount: ₹" + total
    );
}