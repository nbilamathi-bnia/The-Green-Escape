
// Login and Registration Sections

const loginSection =
    document.getElementById("login-section");

const signupSection =
    document.getElementById("signup-section");

const showSignup =
    document.getElementById("show-signup");

const showLogin =
    document.getElementById("show-login");


// Login and Registration Switching

if (loginSection && signupSection &&
    showSignup && showLogin) {

    function switchSection(current, next) {

        current.hidden = true;
        next.hidden = false;

        next.classList.remove("form-animation");

        void next.offsetWidth;

        next.classList.add("form-animation");

        next.querySelector("input")?.focus();
    }


    // Open Registration Form

    showSignup.addEventListener("click", function () {

        switchSection(loginSection, signupSection);

    });


    // Open Login Form

    showLogin.addEventListener("click", function () {

        switchSection(signupSection, loginSection);

    });

}


// Password Visibility Toggle

const passwordButtons =
    document.querySelectorAll(".password-toggle");

passwordButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const passwordInput =
            document.getElementById(button.dataset.target);

        if (!passwordInput) return;

        const isHidden =
            passwordInput.type === "password";

        passwordInput.type =
            isHidden ? "text" : "password";

        button.setAttribute(
            "aria-label",
            isHidden ? "Hide password" : "Show password"
        );

        button.style.opacity =
            isHidden ? "0.5" : "1";

    });

});

// =========================================
// COTTAGE BOOKING FUNCTIONALITY
// =========================================

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    // =====================================
    // PROPERTY INFORMATION
    // =====================================

    const property = bookingForm.dataset.property;

    const pricePerNight = Number(
        bookingForm.dataset.price
    );

    const maxGuests = Number(
        bookingForm.dataset.maxGuests
    );

    const breakfastIncluded =
        bookingForm.dataset.breakfastIncluded === "true";


    // =====================================
    // FORM ELEMENTS
    // =====================================

    const checkIn = document.getElementById("check-in");
    const checkOut = document.getElementById("check-out");
    const guests = document.getElementById("guests");

    const guestName = document.getElementById("guest-name");
    const guestEmail = document.getElementById("guest-email");
    const guestPhone = document.getElementById("guest-phone");

    const breakfast = document.getElementById("breakfast");
    const barbecue = document.getElementById("barbecue");
    const bonfire = document.getElementById("bonfire");

    const terms = document.getElementById("terms");

    const confirmButton =
        document.getElementById("confirm-booking");

    const bookingError =
        document.getElementById("booking-error");


    // =====================================
    // BOOKING SUMMARY ELEMENTS
    // =====================================

    const nightlyPrice =
        document.getElementById("nightly-price");

    const totalNights =
        document.getElementById("total-nights");

    const accommodationPrice =
        document.getElementById("accommodation-price");

    const additionalPrice =
        document.getElementById("additional-price");

    const totalPrice =
        document.getElementById("total-price");


    // =====================================
    // ADDITIONAL EXPERIENCE PRICES
    // =====================================

    const BREAKFAST_PRICE = 200;
    const BARBECUE_PRICE = 800;
    const BONFIRE_PRICE = 500;


    // =====================================
    // CURRENCY FORMATTING
    // =====================================

    function formatCurrency(amount) {

        return new Intl.NumberFormat("en-IN", {

            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0

        }).format(amount);

    }


    // =====================================
    // DATE FORMATTING
    // =====================================

    function formatDate(date) {

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            date.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    // =====================================
    // MINIMUM BOOKING DATES
    // =====================================

    const today = new Date();

    const tomorrow = new Date(today);

    tomorrow.setDate(tomorrow.getDate() + 1);

    checkIn.min = formatDate(today);

    checkOut.min = formatDate(tomorrow);


    // =====================================
    // UPDATE CHECK-OUT DATE
    // =====================================

    checkIn.addEventListener("change", function () {

        if (!checkIn.value) {

            checkOut.min = formatDate(tomorrow);

            return;

        }

        const nextDay = new Date(
            checkIn.value + "T00:00:00"
        );

        nextDay.setDate(nextDay.getDate() + 1);

        checkOut.min = formatDate(nextDay);

        if (checkOut.value < checkOut.min) {

            checkOut.value = "";

        }

    });


    // =====================================
    // CALCULATE NUMBER OF NIGHTS
    // =====================================

    function calculateNights() {

        if (!checkIn.value || !checkOut.value) {

            return 0;

        }

        const startDate = Date.parse(checkIn.value);
        const endDate = Date.parse(checkOut.value);

        const millisecondsPerDay =
            1000 * 60 * 60 * 24;

        const nights =
            (endDate - startDate) / millisecondsPerDay;

        return Math.max(0, nights);

    }


    // =====================================
    // CALCULATE BOOKING COST
    // =====================================

    function calculateBooking() {

        const nights = calculateNights();

        const guestCount = Number(guests.value);

        const accommodationCost =
            pricePerNight * nights;

        let breakfastCost = 0;
        let barbecueCost = 0;
        let bonfireCost = 0;

        if (nights > 0) {

            if (breakfast?.checked && !breakfastIncluded) {

                breakfastCost =
                    BREAKFAST_PRICE * guestCount * nights;

            }

            if (barbecue?.checked) {

                barbecueCost = BARBECUE_PRICE;

            }

            if (bonfire?.checked) {

                bonfireCost = BONFIRE_PRICE;

            }

        }

        const additionalCost =
            breakfastCost +
            barbecueCost +
            bonfireCost;

        const total =
            accommodationCost + additionalCost;

        return {

            nights,
            guestCount,
            accommodationCost,
            breakfastCost,
            barbecueCost,
            bonfireCost,
            additionalCost,
            total

        };

    }


    // =====================================
    // UPDATE BOOKING SUMMARY
    // =====================================

    function updateBookingSummary() {

        const booking = calculateBooking();

        nightlyPrice.textContent =
            formatCurrency(pricePerNight);

        totalNights.textContent =
            booking.nights;

        accommodationPrice.textContent =
            formatCurrency(booking.accommodationCost);

        additionalPrice.textContent =
            formatCurrency(booking.additionalCost);

        totalPrice.textContent =
            formatCurrency(booking.total);

        validateBooking();

    }


    // =====================================
    // VALIDATE BOOKING FORM
    // =====================================

    function validateBooking() {

        const nights = calculateNights();

        const guestCount = Number(guests.value);

        const validDates =
            checkIn.value >= checkIn.min &&
            checkOut.value >= checkOut.min &&
            nights > 0;

        const validGuests =
            Number.isInteger(guestCount) &&
            guestCount >= 1 &&
            guestCount <= maxGuests;

        const validName =
            guestName.value.trim().length > 0;

        const isValid =
            bookingForm.checkValidity() &&
            validDates &&
            validGuests &&
            validName &&
            terms.checked;

        confirmButton.disabled = !isValid || bookingInProgress;

        return isValid;

    }


    // =====================================
    // REAL-TIME FORM UPDATES
    // =====================================

    bookingForm.addEventListener("input", function () {

        bookingError.hidden = true;

        updateBookingSummary();

    });

    bookingForm.addEventListener("change", function () {

        bookingError.hidden = true;

        updateBookingSummary();

    });
 
// =====================================
// SUPABASE BOOKING SUBMISSION
// =====================================

let bookingInProgress = false;

bookingForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    if (bookingInProgress) return;

    if (!validateBooking()) {

        bookingError.textContent =
            "Please complete all required booking details.";

        bookingError.hidden = false;

        bookingForm.reportValidity();

        return;
    }

    const client = window.supabaseClient;

    if (!client) {

        bookingError.textContent =
            "Booking service is unavailable.";

        bookingError.hidden = false;

        return;
    }

    bookingInProgress = true;

    confirmButton.disabled = true;

    confirmButton.textContent = "Confirming booking...";

    bookingError.hidden = true;

    try {

        // Verify authenticated customer

        const { data: authData, error: authError } =
            await client.auth.getUser();

        if (authError || !authData.user) {

            window.location.replace("login.html");

            return;
        }

        // Prepare reservation details

        const bookingDetails = {

            user_id: authData.user.id,

            cottage_id: property,

            guest_name: guestName.value.trim(),

            guest_email: guestEmail.value.trim(),

            guest_phone: guestPhone.value.trim(),

            check_in: checkIn.value,

            check_out: checkOut.value,

            guests: Number(guests.value),

            breakfast:
                breakfastIncluded || Boolean(breakfast?.checked),

            barbecue: Boolean(barbecue?.checked),

            bonfire: Boolean(bonfire?.checked)
        };

        // Insert reservation into Supabase

        const { data, error } = await client
            .from("bookings")
            .insert(bookingDetails)
            .select()
            .single();

        if (error) throw error;

        // Send booking & contact details to Google Apps Script (alert emails + Google Sheet)

        const appsScriptUrl =
            window.APPS_SCRIPT_URL ||
            "https://script.google.com/macros/s/AKfycbzPjVSA3mCtuKikoG8IjFq_p4Rglfb5PDZhphnZ4w3pN0lKRTeH_vsguBpU9iytWTcMmg/exec";

        await fetch(appsScriptUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
                id: data.id,
                ...bookingDetails
            })
        }).catch((err) => console.warn("Apps Script alert failed:", err));

        // Navigate using the actual database booking ID

        window.location.href =
            "confirmation.html?booking=" +
            encodeURIComponent(data.id);

    } catch (error) {

        console.error("Booking failed:", error);

        if (error.code === "23P01") {

            bookingError.textContent =
                "This cottage is already booked for the selected dates. Please choose different dates.";

        } else {

            bookingError.textContent =
                error.message || "Unable to confirm booking.";
        }

        bookingError.hidden = false;

    } finally {

        bookingInProgress = false;

        confirmButton.textContent = "Confirm Booking";

        validateBooking();
    }
});



    // =====================================
    // INITIALIZE BOOKING PAGE
    // =====================================

    updateBookingSummary();

}


/* =========================================
   SUPABASE BOOKING CONFIRMATION PAGE
========================================= */

const confirmationContent = document.getElementById(
    "confirmation-content"
);

const noBookingContent = document.getElementById(
    "no-booking-content"
);

if (confirmationContent && noBookingContent) {

    // Currency formatting

    function formatConfirmationCurrency(amount) {

        return new Intl.NumberFormat("en-IN", {

            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0

        }).format(Number(amount));
    }

    // Date formatting

    function formatConfirmationDate(date) {

        return new Intl.DateTimeFormat("en-IN", {

            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC"

        }).format(new Date(date));
    }

    // Update confirmation text

    function setConfirmationText(id, value) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }
    }

    // Update additional experiences

    function setExperienceStatus(
        id,
        isSelected,
        isComplimentary = false
    ) {

        const element = document.getElementById(id);

        if (!element) return;

        element.classList.remove(
            "experience-selected",
            "experience-unselected"
        );

        if (isComplimentary) {

            element.textContent = "Complimentary";

            element.classList.add(
                "experience-selected"
            );

        } else if (isSelected) {

            element.textContent = "Selected";

            element.classList.add(
                "experience-selected"
            );

        } else {

            element.textContent = "Not selected";

            element.classList.add(
                "experience-unselected"
            );
        }
    }

    // Display missing reservation

    function showNoBooking() {

        confirmationContent.hidden = true;

        noBookingContent.hidden = false;
    }

    // Retrieve actual reservation

    async function loadBookingConfirmation() {

        console.log("Confirmation function started");

        confirmationContent.hidden = true;

        noBookingContent.hidden = true;

        const client = window.supabaseClient;

        const params = new URLSearchParams(
            window.location.search
        );

        const bookingId = params.get("booking");

        if (!client || !bookingId) {

            showNoBooking();

            return;
        }

        try {

            // Verify authenticated customer

            const { data: authData, error: authError } =
                await client.auth.getUser();

            if (authError || !authData.user) {

                window.location.replace("login.html");

                return;
            }

            // Retrieve customer's booking

            const { data: booking, error } = await client
                .from("bookings")
                .select("*")
                .eq("id", bookingId)
                .eq("user_id", authData.user.id)
                .single();

            if (error) throw error;

            if (!booking || booking.status !== "confirmed") {

                showNoBooking();

                return;
            }

            // Cottage names

            const propertyNames = {

                standard: "Standard Cottage",

                premium: "Premium Cottage",

                luxury: "Luxury Cottage"
            };

            // Booking reference

            setConfirmationText(
                "confirmation-reference",
                booking.booking_reference
            );

            // Cottage name

            setConfirmationText(
                "confirmation-property",
                propertyNames[booking.cottage_id]
            );

            // Check-in date

            setConfirmationText(
                "confirmation-check-in",
                formatConfirmationDate(booking.check_in)
            );

            // Check-out date

            setConfirmationText(
                "confirmation-check-out",
                formatConfirmationDate(booking.check_out)
            );

            // Number of nights

            setConfirmationText(
                "confirmation-nights",
                `${booking.nights} ${
                    booking.nights === 1
                        ? "Night"
                        : "Nights"
                }`
            );

            // Number of guests

            setConfirmationText(
                "confirmation-guests",
                `${booking.guests} ${
                    booking.guests === 1
                        ? "Guest"
                        : "Guests"
                }`
            );

            // Breakfast

            setExperienceStatus(
                "confirmation-breakfast",
                booking.breakfast,
                booking.cottage_id === "luxury"
            );

            // Barbecue

            setExperienceStatus(
                "confirmation-barbecue",
                booking.barbecue
            );

            // Bonfire

            setExperienceStatus(
                "confirmation-bonfire",
                booking.bonfire
            );

            // Accommodation price

            setConfirmationText(
                "confirmation-accommodation",
                formatConfirmationCurrency(
                    booking.accommodation_price
                )
            );

            // Additional experience price

            setConfirmationText(
                "confirmation-additional",
                formatConfirmationCurrency(
                    booking.additional_price
                )
            );

            // Total booking price

            setConfirmationText(
                "confirmation-total-price",
                formatConfirmationCurrency(
                    booking.total_price
                )
            );

            // Display confirmed reservation

            noBookingContent.hidden = true;

            confirmationContent.hidden = false;

            console.log(
                "Booking retrieved successfully from Supabase"
            );

        } catch (error) {

            console.error(
                "Unable to retrieve booking:",
                error
            );

            showNoBooking();
        }
    }

    // Initialize confirmation page

    loadBookingConfirmation();
}
