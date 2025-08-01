// Reveal elements on scroll
const revealElements = document.querySelectorAll(".fade-in, .slide-in");

function revealOnScroll() {
  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("show");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Sidebar Project Viewer
function openSidebar(project) {
  const sidebar = document.getElementById("projectSidebar");
  const content = document.getElementById("sidebarContent");

  let html = "";
  if (project === "todo") {
    html = `
      <h2>To-Do List</h2>
      <img src="todo1.png" alt="To-Do List Project Screenshot">
      <img src="todo2.png" alt="To-Do List Project Screenshot">
      <img src="todo3.png" alt="To-Do List Project Screenshot">
      <pre>To-Do List Web App!
Highlights of the Project:
o Splash screen with “To Do List” title and a notepad icon
o Add, edit, delete, and mark tasks as complete
o Separate lists for completed and pending tasks
o Search bar to easily find tasks in a long list
o Night mode toggle for better user experience
o Timer alerts for reminders
o LocalStorage support to keep tasks saved across sessions
o Simple and clean UI design</pre>
    `;
  } else if (project === "weather") {
    html = `
      <h2>Weather Dashboard</h2>
      <img src="weather1.png" alt="Weather Dashboard Screenshot">
      <img src="weather2.png" alt="Weather Dashboard Screenshot">
      <pre>A Dynamic Weather Dashboard!
Features I Implemented:
o Search weather by city name
o Display of real-time weather data (temperature, humidity, etc.)
o Add cities to a favorites list with data saved via LocalStorage
o Error handling for invalid inputs or API issues
o Clean and responsive UI for a smooth user experience
Tools & Technologies Used:
 JavaScript | OpenWeather API | HTML | CSS | LocalStorage</pre>
    `;
  } else if (project === "bookhaven") {
    html = `
      <h2>Book Haven</h2>
      <img src="bookhaven1.png" alt="Book Haven Screenshot">
      <img src="bookhaven2.png" alt="Book Haven Screenshot">
      <pre>BookHaven is a web-based platform designed to provide users with easy access to a wide range of books categorized by genre and subject. Users can explore various book categories, read their favorite titles online, or download them for offline reading. The platform offers a smooth and organized interface, making it simple for users to find, access, and enjoy books of their choice.

To enhance user engagement and continually improve the experience, BookHaven includes a feedback form where users can share their thoughts, suggestions, and overall experience with the platform.

Key Features:

Categorized book browsing

Online reading interface

Download option for offline access

Feedback form for user reviews and suggestions</p>
    `;
  }

  content.innerHTML = html;
  sidebar.classList.add("open");
}

function closeSidebar() {
  document.getElementById("projectSidebar").classList.remove("open");
}
