
document.addEventListener("DOMContentLoaded", function () {

    const seatMap = document.getElementById("seatMap");

    const movie = document.getElementById("movie");
    const bookingDate = document.getElementById("bookingDate");
    const showtime = document.getElementById("showtime");

    const summaryMovie = document.getElementById("summaryMovie");
    const summaryDate = document.getElementById("summaryDate");
    const summaryTime = document.getElementById("summaryTime");
    const summarySeats = document.getElementById("summarySeats");
    const summaryCount = document.getElementById("summaryCount");
    const totalPrice = document.getElementById("totalPrice");

    const customerName = document.getElementById("customerName");
    const customerPhone = document.getElementById("customerPhone");
    const confirmBooking = document.getElementById("confirmBooking");

    const REGULAR_PRICE = 300;
    const VIP_PRICE = 600;

    let selectedSeats = [];

    // Set today's date as the minimum booking date.
    const today = new Date();
    const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    bookingDate.min = localToday;
    bookingDate.value = localToday;

    // Generate the seat map.
    function createSeats() {

        seatMap.innerHTML = "";

        const rows = ["A", "B", "C", "D", "E"];

        const bookedKey = getBookingKey();
        const bookings = JSON.parse(
            localStorage.getItem(bookedKey) || "[]"
        );

        rows.forEach(row => {

            const rowElement = document.createElement("div");
            rowElement.className = "seat-row";

            const rowLabel = document.createElement("span");
            rowLabel.className = "row-label";
            rowLabel.textContent = row;

            rowElement.appendChild(rowLabel);

            for (let number = 1; number <= 8; number++) {

                const seatID = row + number;

                const seat = document.createElement("button");
                seat.type = "button";
                seat.className = "seat";
                seat.textContent = number;
                seat.dataset.seat = seatID;

                if (number === 5) {
                    seat.classList.add("seat-gap");
                }

                const isVIP = row === "D" || row === "E";

                if (isVIP) {
                    seat.classList.add("vip-seat");
                    seat.title = "VIP - ETB " + VIP_PRICE;
                } else {
                    seat.title = "Regular - ETB " + REGULAR_PRICE;
                }

                if (bookings.includes(seatID)) {

                    seat.classList.add("booked-seat");
                    seat.disabled = true;

                } else {

                    seat.addEventListener("click", function () {
                        toggleSeat(seatID, seat);
                    });

                }

                if (selectedSeats.includes(seatID)) {
                    seat.classList.add("selected-seat");
                }

                rowElement.appendChild(seat);
            }

            seatMap.appendChild(rowElement);
        });
    }

    // Unique booking group for movie, date and showtime.
    function getBookingKey() {
        return "cinehomeSeats_" +
            movie.value + "_" +
            bookingDate.value + "_" +
            showtime.value;
    }

    // Select or deselect seats.
    function toggleSeat(seatID, seatElement) {

        if (selectedSeats.includes(seatID)) {

            selectedSeats = selectedSeats.filter(
                seat => seat !== seatID
            );

            seatElement.classList.remove("selected-seat");

        } else {

            selectedSeats.push(seatID);
            seatElement.classList.add("selected-seat");

        }

        updateSummary();
    }

    // Calculate total price.
    function calculateTotal() {

        return selectedSeats.reduce((total, seat) => {

            const row = seat.charAt(0);

            if (row === "D" || row === "E") {
                return total + VIP_PRICE;
            }

            return total + REGULAR_PRICE;

        }, 0);
    }

    // Update booking information.
    function updateSummary() {

        const regularCount = selectedSeats.filter(
            seat => ["A", "B", "C"].includes(seat.charAt(0))
        ).length;

        const vipCount = selectedSeats.length - regularCount;

        summaryMovie.textContent = movie.value;

        summaryDate.textContent = bookingDate.value || "Not selected";

        summaryTime.textContent = showtime.value;

        summarySeats.textContent =
            selectedSeats.length
                ? selectedSeats.join(", ")
                : "None";

        summaryCount.textContent = selectedSeats.length;

        totalPrice.textContent =
            "ETB " + calculateTotal().toLocaleString();

    }

    // Change movie/date/time and refresh available seats.
    function refreshBooking() {

        selectedSeats = [];

        createSeats();
        updateSummary();
    }

    movie.addEventListener("change", refreshBooking);
    bookingDate.addEventListener("change", refreshBooking);
    showtime.addEventListener("change", refreshBooking);

    // Confirm booking.
    confirmBooking.addEventListener("click", function () {

        const name = customerName.value.trim();
        const phone = customerPhone.value.trim();

        if (!name || !phone) {
            alert("Please enter your name and phone number.");
            return;
        }

        if (selectedSeats.length === 0) {
            alert("Please select at least one seat.");
            return;
        }

        const key = getBookingKey();

        const existingBookings = JSON.parse(
            localStorage.getItem(key) || "[]"
        );

        // Check that seats have not already been booked.
        const conflict = selectedSeats.some(
            seat => existingBookings.includes(seat)
        );

        if (conflict) {
            alert("One or more seats are already booked. Please choose again.");
            selectedSeats = [];
            refreshBooking();
            return;
        }

        const booking = {
            name: name,
            phone: phone,
            movie: movie.value,
            date: bookingDate.value,
            time: showtime.value,
            seats: [...selectedSeats],
            total: calculateTotal(),
            bookingDateCreated: new Date().toISOString()
        };

        existingBookings.push(...selectedSeats);

        localStorage.setItem(
            key,
            JSON.stringify(existingBookings)
        );

        const allBookings = JSON.parse(
            localStorage.getItem("cinehomeBookings") || "[]"
        );

        allBookings.push(booking);

        localStorage.setItem(
            "cinehomeBookings",
            JSON.stringify(allBookings)
        );

        alert(
            "BOOKING CONFIRMED!\n\n" +
            "Movie: " + booking.movie + "\n" +
            "Seats: " + booking.seats.join(", ") + "\n" +
            "Total: ETB " + booking.total.toLocaleString()
        );

        customerName.value = "";
        customerPhone.value = "";

        refreshBooking();

    });

    createSeats();
    updateSummary();

});
