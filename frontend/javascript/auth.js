
"use strict";

(() => {

    const client = window.supabaseClient;

    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
    const authMessage = document.getElementById("auth-message");

    // Display authentication messages

    function showMessage(message, type = "error") {

        if (!authMessage) return;

        authMessage.textContent = message;
        authMessage.hidden = false;
        authMessage.className = `auth-message ${type}`;
    }

    // Disable form submission while processing

    function setLoading(form, loading, label) {

        const button = form.querySelector(
            'button[type="submit"]'
        );

        button.disabled = loading;
        button.textContent = label;
    }

    // CUSTOMER REGISTRATION

    if (signupForm) {

        signupForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            if (!client) {
                showMessage("Authentication service unavailable.");
                return;
            }

            const fullName = document
                .getElementById("signup-name").value.trim();

            const email = document
                .getElementById("signup-email").value.trim();

            const phone = document
                .getElementById("signup-phone").value.trim();

            const password = document
                .getElementById("signup-password").value;

            if (!fullName || !/^[0-9]{10}$/.test(phone)) {

                showMessage("Enter a valid name and mobile number.");
                return;
            }

            if (password.length < 8) {

                showMessage("Password must contain at least 8 characters.");
                return;
            }

            setLoading(signupForm, true, "Creating account...");

            try {

                const { data, error } = await client.auth.signUp({

                    email: email,
                    password: password,

                    options: {

                        emailRedirectTo: new URL(
                            "login.html",
                            window.location.href
                        ).href,

                        data: {
                            full_name: fullName,
                            phone: phone
                        }
                    }
                });

                if (error) throw error;

                signupForm.reset();

                if (data.session) {

                    window.location.replace("allhouse.html");
                    return;
                }

                document.getElementById("show-login")?.click();

                showMessage(
                    "Check your email for a confirmation link, then log in.",
                    "success"
                );

            } catch (error) {

                showMessage(error.message);

            } finally {

                setLoading(
                    signupForm,
                    false,
                    "Create Account"
                );
            }
        });
    }

    // CUSTOMER LOGIN

    if (loginForm) {

        loginForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            if (!client) {
                showMessage("Authentication service unavailable.");
                return;
            }

            const email = document
                .getElementById("login-email").value.trim();

            const password = document
                .getElementById("login-password").value;

            setLoading(loginForm, true, "Logging in...");

            try {

                const { data, error } =
                    await client.auth.signInWithPassword({

                        email: email,
                        password: password

                    });

                if (error) throw error;

                if (!data.session) {
                    throw new Error("Unable to establish a session.");
                }

                window.location.replace("allhouse.html");

            } catch (error) {

                showMessage(error.message);

            } finally {

                setLoading(loginForm, false, "Login");
            }
        });
    }

})();
