console.log("JS loaded");

// EVENTS
document.querySelectorAll("#nose, #gun").forEach((el) => {
  el.addEventListener("mouseover", mouseoverHead);
  el.addEventListener("mouseout", mouseoutHead);
  el.addEventListener("click", clickHead);
});

// FUNCTIONS
function mouseoverHead() {
  this.style.fill = "#D96B0F";
}

function mouseoutHead() {
  this.style.fill = "black";
}

function clickHead() {
  const id = this.id;

  if (id === "nose") {
    document.querySelector(".info-text h2").textContent = "Næsen er vigtig!";
    document.querySelector(".info-text .placeholder").innerHTML =
      "<p>Hundens lugtesans er op til 100.000 gange bedre end menneskets og kan være afgørende på en rummission. Den kan opdage gaslækager, røg eller fejl længe før både mennesker og teknologi. I et lukket rumskib kan det give livsvigtige sekunder til at reagere. Samtidig skaber hunden ro i pressede situationer. Derfor er den en vigtig del af missionen.</p>";
  } else if (id === "gun") {
    document.querySelector(".info-text h2").textContent = "Våbnet er vigtigt!";
    document.querySelector(".info-text .placeholder").innerHTML =
      "<p>Pistolen bruges til at beskytte teamet mod farer i rummet og reagere hurtigt i kritiske situationer.</p>";
  }

  document.querySelector("#efficiency").textContent = "";
  document.querySelector("#requirement").textContent = "";
}

const form = document.querySelector("#webform");

/****opsummering*******/

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const navn = document.querySelector("#agentensnavn").value;
    const hund = document.querySelector("#hundnavn").value;
    const kraft = document.querySelector("#superkraft").value;
    const adresse = document.querySelector("#adresse").value;
    const nummer = document.querySelector("#phonenumber").value;
    const email = document.querySelector("#email").value;
    const type = document.querySelector("#mission").value;
    const erfaring = document.querySelector("#niveau").value;
    const besked = document.querySelector("#besked").value;

    document.querySelector("#sum-navn").textContent = "Agent: " + navn;
    document.querySelector("#sum-hund").textContent = "Makker: " + hund;
    document.querySelector("#sum-kraft").textContent = "Superkraft: " + kraft;
    document.querySelector("#sum-adresse").textContent = "Adresse: " + adresse;
    document.querySelector("#sum-nummer").textContent =
      "Telefonnummer: " + nummer;
    document.querySelector("#sum-email").textContent = "Email: " + email;
    document.querySelector("#sum-type").textContent = "Missionstype: " + type;
    document.querySelector("#sum-erfaring").textContent =
      "Erfaringsniveau: " + erfaring;
    document.querySelector("#sum-besked").textContent =
      "Fortrolig besked: " + besked;
    document.querySelector("#sum-klar").textContent = "Klar på mission:" + klar;
  });
}
