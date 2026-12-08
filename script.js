
document.addEventListener("DOMContentLoaded", function () {

   let form = document.getElementById("contactForm");

   if (form) {
      form.addEventListener("submit", function (event) {
         event.preventDefault();

         let name = document.getElementById("name").value;

         document.getElementById("response").innerHTML =
            "Thank you, " + name + "! Your message was received.";

         form.reset();
      });
   }

});
