
"use strict";

(() => {

    const client = window.supabaseClient;

    // Verify authenticated customer

    async function protectPage() {

        if (!client) {
            window.location.replace("login.html");
            return;
        }

        try {

            const { data, error } =
                await client.auth.getUser();

            if (error || !data.user) {

                window.location.replace("login.html");
                return;
            }

            console.log("Authenticated session verified");

        } catch (error) {

            window.location.replace("login.html");
        }
    }

    // Customer logout

    const logoutButton =
        document.getElementById("logout-btn");

    if (logoutButton) {

        logoutButton.addEventListener("click", async (event) => {

            event.preventDefault();

            try {

                const { error } = await client.auth.signOut();

                if (error) throw error;

                sessionStorage.removeItem("greenEscapeBooking");

                window.location.replace("login.html");

            } catch (error) {

                alert("Unable to log out. Please try again.");
            }
        });
    }

    // Verify session when opening the page

    protectPage();

    // Verify session when returning through browser history

    window.addEventListener("pageshow", (event) => {

        if (event.persisted) {
            protectPage();
        }
    });

})();
