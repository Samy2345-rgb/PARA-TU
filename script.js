function showReminder() {
    document.getElementById("catCard").classList.remove("visible");
    document.getElementById("reminderCard").classList.add("visible");
}

function showCat() {
    document.getElementById("reminderCard").classList.remove("visible");
    document.getElementById("catCard").classList.add("visible");
}