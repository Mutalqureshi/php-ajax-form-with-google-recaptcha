//   ----------------------- SEO Mailer Page ---------------------
const seo_mailer = document.getElementById("seo_mailer");
    if (seo_mailer) {
    document.getElementById("seo_mailer").addEventListener("submit", function(event) {
    
        event.preventDefault();
    
        let form = this;
        
        document.getElementById("loader_seo").style.display = "block";
        document.getElementById("submitBtn_seo").disabled = true;
       
        grecaptcha.enterprise.ready(async () => {
    
            try {
    
                const token = await grecaptcha.enterprise.execute(
                    '6LdDg48pAAxxxAAADHEGHxrrZvu1J1xofBN6YInj0bw', {
                        action: 'submit'
                    }
                );
    
                document.getElementById("g-recaptcha-response-3").value = token;
    
                let formData = new FormData(form);
    
                fetch("https://www.branex.ae/seoform_mailer.php", {
                        method: "POST",
                        body: formData
                    })
    
                    .then(response => response.text())
                    .then(data => {
    
                        document.getElementById("loader_seo").style.display = "none";
                        document.getElementById("submitBtn_seo").disabled = false;
    
                        document.getElementById("form-response_seo").innerHTML = data;
    
                        if (data.includes("successfully")) {
    
                            setTimeout(function() {
    
                                window.location.href = "https://www.branex.ae/thank-you";
    
                            }, 1500);
    
                        }
                        form.reset();
    
                    });
    
            } catch (error) {
    
                document.getElementById("loader_seo").style.display = "none";
                document.getElementById("submitBtn_seo").disabled = false;
    
                console.error("Captcha error", error);
    
                alert("Captcha verification failed");
    
            }
    
        });
    
    });
}
//   ----------------------- Services Pages ---------------------
const services_form = document.getElementById("services_form");
    if (services_form) {
    document.getElementById("services_form").addEventListener("submit", function(event) {
    
        event.preventDefault();
    
        let form = this;
        
        document.getElementById("loader").style.display = "block";
        document.getElementById("submitBtn").disabled = true;
       
        grecaptcha.enterprise.ready(async () => {
    
            try {
    
                const token = await grecaptcha.enterprise.execute(
                    '6LdDg48pAAAAADHEGHxrrZvu1J1xofBN6YInj0bw', {
                        action: 'submit'
                    }
                );
    
                document.getElementById("g-recaptcha-response").value = token;
    
                let formData = new FormData(form);
    
                fetch("https://www.branex.ae/ajax-mailer.php", {
                        method: "POST",
                        body: formData
                    })
    
                    .then(response => response.text())
                    .then(data => {
    
                        document.getElementById("loader").style.display = "none";
                        document.getElementById("submitBtn").disabled = false;
    
                        document.getElementById("form-response").innerHTML = data;
    
                        if (data.includes("successfully")) {
    
                            setTimeout(function() {
    
                                window.location.href = "https://www.branex.ae/thank-you";
    
                            }, 1500);
    
                        }
                        form.reset();
    
                    });
    
            } catch (error) {
    
                document.getElementById("loader").style.display = "none";
                document.getElementById("submitBtn").disabled = false;
    
                console.error("Captcha error", error);
    
                alert("Captcha verification failed");
    
            }
    
        });
    
    });
}
//   ----------------------- Ecommerce Page ---------------------
const ecommercepage = document.getElementById("e-commerce-form");
    if (ecommercepage) {
    document.getElementById("e-commerce-form").addEventListener("submit", function(event) {
    
        event.preventDefault();
    
        let form = this;
        
        document.getElementById("loader").style.display = "block";
        document.getElementById("submitBtn").disabled = true;
       
        grecaptcha.enterprise.ready(async () => {
    
            try {
    
                const token = await grecaptcha.enterprise.execute(
                    '6LdDg48pAAAAADHEGHxrrZvu1J1xofBN6YInj0bw', {
                        action: 'submit'
                    }
                );
    
                document.getElementById("g-recaptcha-response").value = token;
    
                let formData = new FormData(form);
    
                fetch("https://www.branex.ae/ecommerce-website-development/ecommerce-mailer.php", {
                        method: "POST",
                        body: formData
                    })
    
                    .then(response => response.text())
                    .then(data => {
    
                        document.getElementById("loader").style.display = "none";
                        document.getElementById("submitBtn").disabled = false;
    
                        document.getElementById("form-response").innerHTML = data;
    
                        if (data.includes("successfully")) {
    
                            setTimeout(function() {
    
                                window.location.href = "https://www.branex.ae/thank-you";
    
                            }, 1500);
    
                        }
                        form.reset();
    
                    });
    
            } catch (error) {
    
                document.getElementById("loader").style.display = "none";
                document.getElementById("submitBtn").disabled = false;
    
                console.error("Captcha error", error);
    
                alert("Captcha verification failed");
    
            }
    
        });
    
    });
}
//   ----------------------- Contact Page ---------------------
const contactpage = document.getElementById("contactForm__contactpage");
    if (contactpage) {
    document.getElementById("page_url").value = window.location.href;
    document.getElementById("contactForm__contactpage").addEventListener("submit", function(event) {
    
        event.preventDefault();
    
        let form = this;
    
        document.getElementById("loader").style.display = "block";
        document.getElementById("submitBtn").disabled = true;
    
        grecaptcha.enterprise.ready(async () => {
    
            try {
    
                const token = await grecaptcha.enterprise.execute(
                    '6LdDg48pAAAAADHEGHxrrZvu1J1xofBN6YInj0bw', {
                        action: 'submit'
                    }
                );
    
                document.getElementById("g-recaptcha-response").value = token;
    
                let formData = new FormData(form);
    
                fetch("https://www.branex.ae/ajax-mailer.php", {
                        method: "POST",
                        body: formData
                    })
    
                    .then(response => response.text())
                    .then(data => {
    
                        document.getElementById("loader").style.display = "none";
                        document.getElementById("submitBtn").disabled = false;
    
                        document.getElementById("form-response").innerHTML = data;
    
                        if (data.includes("successfully")) {
    
                            setTimeout(function() {
    
                                window.location.href = "https://www.branex.ae/thank-you";
    
                            }, 1500);
    
                        }
                        form.reset();
    
                    });
    
            } catch (error) {
    
                document.getElementById("loader").style.display = "none";
                document.getElementById("submitBtn").disabled = false;
    
                console.error("Captcha error", error);
    
                alert("Captcha verification failed");
    
            }
    
        });
    
    });
}
//   ----------------------- Mobile App Page ---------------------
const mobileForm = document.getElementById("contactForm__mobilepage");
    if (mobileForm) {
    document.getElementById("page_url").value = window.location.href;
    document.getElementById("contactForm__mobilepage").addEventListener("submit", function(event) {
    
        event.preventDefault();
    
        let form = this;
    
        document.getElementById("loader").style.display = "block";
        document.getElementById("submitBtn").disabled = true;
    
        grecaptcha.enterprise.ready(async () => {
    
            try {
    
                const token = await grecaptcha.enterprise.execute(
                    '6LdDg48pAAAAADHEGHxrrZvu1J1xofBN6YInj0bw', {
                        action: 'submit'
                    }
                );
    
                document.getElementById("g-recaptcha-response").value = token;
    
                let formData = new FormData(form);
    
                fetch("https://www.branex.ae/ajax-mailer.php", {
                        method: "POST",
                        body: formData
                    })
    
                    .then(response => response.text())
                    .then(data => {
    
                        document.getElementById("loader").style.display = "none";
                        document.getElementById("submitBtn").disabled = false;
    
                        document.getElementById("form-response").innerHTML = data;
    
                        if (data.includes("successfully")) {
    
                            setTimeout(function() {
    
                                window.location.href = "https://www.branex.ae/thank-you";
    
                            }, 1500);
    
                        }
                        form.reset();
    
                    });
    
            } catch (error) {
    
                document.getElementById("loader").style.display = "none";
                document.getElementById("submitBtn").disabled = false;
    
                console.error("Captcha error", error);
    
                alert("Captcha verification failed");
    
            }
    
        });
    
    });
}
//   ----------------------- Home ---------------------
const contactForm = document.getElementById("contactForm");
    if (contactForm) {
document.getElementById("page_url").value = window.location.href;
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let form = this;

    document.getElementById("loader").style.display = "block";
    document.getElementById("submitBtn").disabled = true;

    grecaptcha.enterprise.ready(async () => {

        try {

            const token = await grecaptcha.enterprise.execute(
                '6LdDg48pAAAAADHEGHxrrZvu1J1xofBN6YInj0bw', {
                    action: 'submit'
                }
            );

            document.getElementById("g-recaptcha-response").value = token;

            let formData = new FormData(form);

            fetch("ajax-mailer.php", {
                    method: "POST",
                    body: formData
                })

                .then(response => response.text())
                .then(data => {

                    document.getElementById("loader").style.display = "none";
                    document.getElementById("submitBtn").disabled = false;

                    document.getElementById("form-response").innerHTML = data;

                    if (data.includes("successfully")) {

                        setTimeout(function() {

                            window.location.href = "https://www.branex.ae/thank-you";

                        }, 1500);

                    }
                    form.reset();

                });

        } catch (error) {

            document.getElementById("loader").style.display = "none";
            document.getElementById("submitBtn").disabled = false;

            console.error("Captcha error", error);

            alert("Captcha verification failed");

        }

    });

});
}
// ----------------- Mobile app development page



// function footervalidateForm(event) {
//     event.preventDefault(); // Prevent default form submission
//     // Validation logic
//     const name = document.getElementById("footer-name").value;
//     const email = document.getElementById("footer-email").value;
//     const phone = document.getElementById("footer-phone").value;
//     if (name.trim() === '' || email.trim() === '' || phone.trim() === '') {
//         alert("Please fill in all required fields.");
//         return;
//     }

   
//       grecaptcha.enterprise.ready(async () => {
//         try {
//             const token = await grecaptcha.enterprise.execute('6LdDg48pAAAAADHEGHxrrZvu1J1xofBN6YInj0bw', { action: 'submit' });
//             document.getElementById("g-recaptcha-response-2").value = token;

           
//             document.getElementById("frmContactUs").requestSubmit();

//         } catch (error) {
//             console.error("reCAPTCHA error:", error);
//             alert("reCAPTCHA verification failed. Please try again.");
//         }
//     });
// }

