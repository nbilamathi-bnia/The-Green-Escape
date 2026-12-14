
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

        confirmButton.disabled = !isValid;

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
    // GENERATE BOOKING REFERENCE
    // =====================================

    function generateBookingReference() {

        const randomId = crypto.randomUUID()
            .replaceAll("-", "")
            .slice(0, 12)
            .toUpperCase();

        return `TGE-${randomId}`;

    }


    // =====================================
    // CONFIRM BOOKING
    // =====================================

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!validateBooking()) {

            bookingError.textContent =
                "Please complete all required booking details.";

            bookingError.hidden = false;

            bookingForm.reportValidity();

            return;

        }

        const booking = calculateBooking();

        const propertyNames = {

            standard: "Standard Cottage",
            premium: "Premium Cottage",
            luxury: "Luxury Cottage"

        };

        const bookingDetails = {

            reference: generateBookingReference(),

            property: propertyNames[property],

            checkIn: checkIn.value,

            checkOut: checkOut.value,

            guests: booking.guestCount,

            nights: booking.nights,

            pricePerNight: pricePerNight,

            accommodationCost: booking.accommodationCost,

            additionalCost: booking.additionalCost,

            total: booking.total,

            experiences: {

                breakfast:
                    breakfastIncluded || Boolean(breakfast?.checked),

                barbecue: Boolean(barbecue?.checked),

                bonfire: Boolean(bonfire?.checked)

            }

        };


        // Store temporary booking information

        try {

            sessionStorage.setItem(
                "greenEscapeBooking",
                JSON.stringify(bookingDetails)
            );

        } catch (error) {

            bookingError.textContent =
                "Unable to save your booking. Please check your browser settings.";

            bookingError.hidden = false;

            return;

        }


        // Redirect to confirmation page

        window.location.href = "confirmation.html";

    });


    // =====================================
    // INITIALIZE BOOKING PAGE
    // =====================================

    updateBookingSummary();

}

/* =========================================
   BOOKING CONFIRMATION PAGE
========================================= */

const confirmationContent = document.getElementById(
    "confirmation-content"
);

const noBookingContent = document.getElementById(
    "no-booking-content"
);


if (confirmationContent && noBookingContent) {

    /* =====================================
       RETRIEVE BOOKING DATA
    ===================================== */

    let savedBooking = null;

    try {

        const storedBooking = sessionStorage.getItem(
            "greenEscapeBooking"
        );

        if (storedBooking) {

            savedBooking = JSON.parse(storedBooking);

        }

    } catch (error) {

        console.error(
            "Unable to retrieve booking details:",
            error
        );

    }


    /* =====================================
       FORMAT CURRENCY
    ===================================== */

    function formatConfirmationCurrency(amount) {

        return new Intl.NumberFormat("en-IN", {

            style: "currency",

            currency: "INR",

            maximumFractionDigits: 0

        }).format(amount);

    }


    /* =====================================
       FORMAT RESERVATION DATES
    ===================================== */

    function formatConfirmationDate(date) {

        return new Intl.DateTimeFormat("en-IN", {

            day: "numeric",

            month: "short",

            year: "numeric",

            timeZone: "UTC"

        }).format(new Date(date));

    }


    /* =====================================
       UPDATE CONFIRMATION TEXT
    ===================================== */

    function setConfirmationText(id, value) {

        const element = document.getElementById(id);

        if (element) {

            element.textContent = value;

        }

    }


    /* =====================================
       UPDATE EXPERIENCE STATUS
    ===================================== */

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


    /* =====================================
       VALIDATE STORED BOOKING DATA
    ===================================== */

    function isValidConfirmation(booking) {

        if (!booking || typeof booking !== "object") {

            return false;

        }


        const validProperties = [

            "Standard Cottage",

            "Premium Cottage",

            "Luxury Cottage"

        ];


        return (

            typeof booking.reference === "string" &&

            booking.reference.startsWith("TGE-") &&

            validProperties.includes(booking.property) &&

            typeof booking.checkIn === "string" &&

            typeof booking.checkOut === "string" &&

            Number.isFinite(Date.parse(booking.checkIn)) &&

            Number.isFinite(Date.parse(booking.checkOut)) &&

            Date.parse(booking.checkOut) >
            Date.parse(booking.checkIn) &&

            Number.isInteger(booking.nights) &&

            booking.nights > 0 &&

            Number.isInteger(booking.guests) &&

            booking.guests > 0 &&

            Number.isFinite(booking.accommodationCost) &&

            booking.accommodationCost > 0 &&

            Number.isFinite(booking.additionalCost) &&

            booking.additionalCost >= 0 &&

            Number.isFinite(booking.total) &&

            booking.total ===
            booking.accommodationCost +
            booking.additionalCost &&

            booking.experiences !== null &&

            typeof booking.experiences === "object"

        );

    }


    /* =====================================
       DISPLAY BOOKING CONFIRMATION
    ===================================== */

    if (isValidConfirmation(savedBooking)) {


        /* Booking Reference */

        setConfirmationText(

            "confirmation-reference",

            savedBooking.reference

        );


        /* Cottage Name */

        setConfirmationText(

            "confirmation-property",

            savedBooking.property

        );


        /* Check-in Date */

        setConfirmationText(

            "confirmation-check-in",

            formatConfirmationDate(
                savedBooking.checkIn
            )

        );


        /* Check-out Date */

        setConfirmationText(

            "confirmation-check-out",

            formatConfirmationDate(
                savedBooking.checkOut
            )

        );


        /* Number of Nights */

        setConfirmationText(

            "confirmation-nights",

            `${savedBooking.nights} ${
                savedBooking.nights === 1
                    ? "Night"
                    : "Nights"
            }`

        );


        /* Number of Guests */

        setConfirmationText(

            "confirmation-guests",

            `${savedBooking.guests} ${
                savedBooking.guests === 1
                    ? "Guest"
                    : "Guests"
            }`

        );


        /* =================================
           ADDITIONAL EXPERIENCES
        ================================= */

        const isLuxuryCottage =

            savedBooking.property === "Luxury Cottage";


        /* Breakfast */

        setExperienceStatus(

            "confirmation-breakfast",

            savedBooking.experiences.breakfast,

            isLuxuryCottage

        );


        /* Barbecue */

        setExperienceStatus(

            "confirmation-barbecue",

            savedBooking.experiences.barbecue

        );


        /* Bonfire */

        setExperienceStatus(

            "confirmation-bonfire",

            savedBooking.experiences.bonfire

        );


        /* =================================
           BOOKING PRICE SUMMARY
        ================================= */

        setConfirmationText(

            "confirmation-accommodation",

            formatConfirmationCurrency(
                savedBooking.accommodationCost
            )

        );


        setConfirmationText(

            "confirmation-additional",

            formatConfirmationCurrency(
                savedBooking.additionalCost
            )

        );


        setConfirmationText(

            "confirmation-total-price",

            formatConfirmationCurrency(
                savedBooking.total
            )

        );


        /* =================================
           SHOW SUCCESSFUL CONFIRMATION
        ================================= */

        noBookingContent.hidden = true;

        confirmationContent.hidden = false;


    } else {


        /* =================================
           SHOW NO BOOKING FOUND
        ================================= */

        confirmationContent.hidden = true;

        noBookingContent.hidden = false;

    }

}
