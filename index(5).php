<form id="contactForm" class="homeForm" method="POST">
  <input type="text" name="name" placeholder="Name" required>
  <input type="email" name="email" placeholder="Email" required>
  <input type="text" name="phone" placeholder="Phone" required>
  <textarea name="message" placeholder="What’s your project about?"></textarea>
  <input type="hidden" name="page_url" id="page_url">
  <input type="hidden" id="g-recaptcha-response" name="g-recaptcha-response">
  <button type="submit" id="submitBtn">Submit Request</button>
  <div class="loader" id="loader"></div>
  <div id="form-response"></div>
</form>
<script>             
  var delayTime = 4000;

  function loadReCaptcha() {
    var script = document.createElement('script');
    script.src = "https://www.google.com/recaptcha/enterprise.js?render=6LdDg48pAAAAADHEGHxrxxxrZvu1J1xofBN6YInj0bw";
    document.head.appendChild(script);
  }

  setTimeout(loadReCaptcha, delayTime);
</script>
<script src="https://www.branex.ae/js/form.js"></script>