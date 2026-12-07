
/* ==========================
   RANDOM ONLINE STATUS
========================== */

const statusText = document.getElementById("online-status");
const statusIndicator = document.getElementById("status-indicator");

// 50% chance of being online or offline
const isOnline = Math.random() < 0.5;

if (isOnline) {

    statusText.textContent = "Online";
    statusIndicator.classList.remove("offline");

} else {

    statusText.textContent = "Offline";
    statusIndicator.classList.add("offline");

}
