// Foodar — shared JavaScript (home page features + request calculator).

// Advertisement banner: appears at the top of the home page after 5 seconds.
document.addEventListener("DOMContentLoaded", function () {
  var banner = document.getElementById("ad-banner");
  if (banner) {
    setTimeout(function () {
      banner.style.display = "block";
    }, 5000);
  }

  // ---- Home page: ZIP service-area checker ----
  var zipForm = document.getElementById("zip-form");
  if (zipForm) {
    // ZIP codes Foodar currently serves, with their cities.
    var serviceArea = {
      "10001": "New York",
      "60601": "Chicago",
      "73301": "Austin",
      "90012": "Los Angeles",
      "94110": "San Francisco"
    };
    zipForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var zip = document.getElementById("zip").value.trim();
      var message = document.getElementById("zip-message");
      if (serviceArea.hasOwnProperty(zip)) {
        message.textContent =
          "Good news! " + serviceArea[zip] + " (ZIP " + zip + ") is within the Foodar service area.";
        message.style.color = "#2e7d32";
      } else {
        message.textContent =
          "Sorry, ZIP " + zip + " is not within the Foodar service area yet. We are expanding soon!";
        message.style.color = "#b3392e";
      }
    });
  }

  // ---- Request page: total calculator ----
  var requestForm = document.getElementById("request-form");
  if (requestForm) {
    var totalOut = document.getElementById("total");

    function checkedValue(name) {
      var el = requestForm.querySelector('input[name="' + name + '"]:checked');
      return el ? parseFloat(el.value) : 0;
    }

    function calculateTotal() {
      var stylePrice = checkedValue("foodStyle"); // 5, 7, or 10 dollars
      var tipPercent = checkedValue("tip");       // 10, 15, or 20
      var total = stylePrice + stylePrice * (tipPercent / 100);
      totalOut.textContent = "$" + total.toFixed(2);
      return total;
    }

    // Recalculate whenever a style or tip choice changes.
    var radios = requestForm.querySelectorAll('input[type="radio"]');
    for (var i = 0; i < radios.length; i++) {
      radios[i].addEventListener("change", calculateTotal);
    }
    calculateTotal();

    requestForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var total = calculateTotal();
      document.getElementById("request-message").textContent =
        "Thank you! Your Foodar request has been received. Your total is $" +
        total.toFixed(2) + ".";
    });
  }
});
