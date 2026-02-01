// -------- Utility Functions --------

function randomPhone() {
  return `(555) ${Math.floor(100 + Math.random() * 900)}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function formatBirthday(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
}

function showToast() {
  const t = document.getElementById("toast");
  t.style.display = "block";
  setTimeout(() => {
    t.style.display = "none";
  }, 900);
}

function copyText(text) {
  navigator.clipboard.writeText(text);
  showToast();
}

// -------- Main Generator --------

async function generateUsers(count) {
  if (count > 10) {
    alert("Maximum 10 users allowed");
    return;
  }

  const container = document.getElementById("results");
  container.innerHTML = "";

  for (let i = 0; i < count; i++) {
    // API call for basic identity
    const res = await fetch("https://randomuser.me/api/?nat=us");
    const data = await res.json();
    const u = data.results[0];

    // Location from ZIP dataset
    const loc = getRandomLocationByState(getRandomStateCode());

    // Test card
    const card = generateTestCard();

    // Derived data
    const fullName = `${u.name.first} ${u.name.last}`;
    const birthday = formatBirthday(u.dob.date);
    const age = u.dob.age;
    const email = `${u.name.first.toLowerCase()}.${u.name.last.toLowerCase()}@example.com`;
    const phone = randomPhone();

    const addressText = `${loc.street}\n${loc.city}, ${loc.state_code} ${loc.zip}`;

    // -------- Render UI --------

    container.innerHTML += `
      <div class="card">

        <div class="section-title">Personal</div>
        <div class="field" onclick="copyText('${fullName}')">
          <span class="label">Full Name</span>
          <span class="value">${fullName}</span>
        </div>
        <div class="field" onclick="copyText('${birthday}')">
          <span class="label">Birthday</span>
          <span class="value">${birthday}</span>
        </div>
        <div class="field" onclick="copyText('${age} years old')">
          <span class="label">Age</span>
          <span class="value">${age} years old</span>
        </div>

        <div class="section-title">Contact</div>
        <div class="field" onclick="copyText('${email}')">
          <span class="label">Email</span>
          <span class="value">${email}</span>
        </div>
        <div class="field" onclick="copyText('${phone}')">
          <span class="label">Phone</span>
          <span class="value">${phone}</span>
        </div>

        <div class="section-title">Address</div>
        <div class="field " onclick="copyText(\`${addressText}\`)">
          <span class="label">Location</span>
          <span class="value">
            ${loc.street}<br>
            ${loc.city}, ${loc.state_code} ${loc.zip}
          </span>
        </div>

        <div class="section-title">Payment </div>
        <div class="field" onclick="copyText('${card.type}')">
          <span class="label">Card Type</span>
          <span class="value">${card.type}</span>
        </div>
        <div class="field" onclick="copyText('${card.number}')">
          <span class="label">Card Number</span>
          <span class="value">${card.number}</span>
        </div>
        <div class="field" onclick="copyText('${card.expiry}')">
          <span class="label">Expiry</span>
          <span class="value">${card.expiry}</span>
        </div>
        <div class="field" onclick="copyText('${card.cvc}')">
          <span class="label">CVC</span>
          <span class="value">${card.cvc}</span>
        </div>

      </div>
    `;
  }
}
