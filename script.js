const courses = [
  {
    id: 1,
    title: "HTML Fundamentals",
    description: "Learn the structure of web pages using HTML tags and elements.",
    difficulty: "Beginner",
    duration: "3 hours",
    instructor: "John Doe",
    lessons: ["Introduction to HTML", "Basic Tags", "Forms & Inputs", "Semantic HTML"]
  },
  {
    id: 2,
    title: "CSS Styling Mastery",
    description: "Design beautiful websites with CSS styling and layouts.",
    difficulty: "Intermediate",
    duration: "4 hours",
    instructor: "Jane Smith",
    lessons: ["Selectors & Colors", "Flexbox & Grid", "Transitions", "Responsive Design"]
  },
  {
    id: 3,
    title: "JavaScript Basics",
    description: "Make your web pages dynamic and interactive using JS.",
    difficulty: "Intermediate",
    duration: "5 hours",
    instructor: "Carlos Rivera",
    lessons: ["Variables", "DOM Manipulation", "Events", "Loops & Arrays"]
  },
  {
    id: 4,
    title: "Python for Beginners",
    description: "Learn Python programming to start your coding journey.",
    difficulty: "Beginner",
    duration: "6 hours",
    instructor: "David Kim",
    lessons: ["Syntax", "Data Types", "Loops", "Projects"]
  }
];

let currentUser = null;

/* === AUTH LOGIC === */
document.getElementById("go-signup").addEventListener("click", () => {
  document.getElementById("login-section").style.display = "none";
  document.getElementById("signup-section").style.display = "block";
});

document.getElementById("go-login").addEventListener("click", () => {
  document.getElementById("signup-section").style.display = "none";
  document.getElementById("login-section").style.display = "block";
});

document.getElementById("signup-btn").addEventListener("click", () => {
  const username = document.getElementById("signup-username").value.trim();
  if (username === "") {
    alert("Please enter a username.");
    return;
  }

  if (localStorage.getItem(`user_${username}`)) {
    alert("Username already exists.");
    return;
  }

  localStorage.setItem(`user_${username}`, JSON.stringify({ username }));
  const progress = {};
  courses.forEach(c => progress[c.id] = false);
  localStorage.setItem(`progress_${username}`, JSON.stringify(progress));

  alert("Account created! You can now log in.");
  document.getElementById("signup-section").style.display = "none";
  document.getElementById("login-section").style.display = "block";
});

document.getElementById("login-btn").addEventListener("click", () => {
  const username = document.getElementById("login-username").value.trim();
  if (username === "") {
    alert("Enter username.");
    return;
  }

  if (!localStorage.getItem(`user_${username}`)) {
    alert("User not found. Please sign up first.");
    return;
  }

  currentUser = username;
  localStorage.setItem("currentUser", username);
  showCourses();
});

function showCourses() {
  document.getElementById("login-section").style.display = "none";
  document.getElementById("signup-section").style.display = "none";
  document.getElementById("courses-section").style.display = "block";

  const username = localStorage.getItem("currentUser");
  document.getElementById("welcome-text").textContent = `Welcome, ${username}!`;
  loadCourses();
}

/* === COURSE DISPLAY === */
function loadCourses() {
  const username = localStorage.getItem("currentUser");
  const progress = JSON.parse(localStorage.getItem(`progress_${username}`));
  const courseContainer = document.getElementById("courses");
  courseContainer.innerHTML = "";

  courses.forEach(course => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <button onclick="viewCourse(${course.id})">View Details</button>
      ${progress[course.id] ? `<div class='completed'>✔ Completed</div>` : ""}
    `;
    courseContainer.appendChild(card);
  });
}

/* === COURSE DETAILS === */
function viewCourse(id) {
  const username = localStorage.getItem("currentUser");
  const course = courses.find(c => c.id === id);
  const progress = JSON.parse(localStorage.getItem(`progress_${username}`));

  document.getElementById("courses-section").style.display = "none";
  document.getElementById("course-detail").style.display = "block";

  document.getElementById("course-content").innerHTML = `
    <h2>${course.title}</h2>
    <p><b>Instructor:</b> ${course.instructor}</p>
    <p><b>Difficulty:</b> ${course.difficulty}</p>
    <p><b>Duration:</b> ${course.duration}</p>
    <p>${course.description}</p>
    <h3>Lessons:</h3>
    <ul class="lesson-list">
      ${course.lessons.map(lesson => `<li>${lesson}</li>`).join('')}
    </ul>
    <button onclick="toggleComplete(${course.id})">
      ${progress[id] ? "Unmark Completed" : "Mark as Completed"}
    </button>
    ${progress[id] ? `<div class='completed'>✔ You completed this course!</div>` : ""}
  `;
}

function toggleComplete(id) {
  const username = localStorage.getItem("currentUser");
  const progress = JSON.parse(localStorage.getItem(`progress_${username}`));
  progress[id] = !progress[id];
  localStorage.setItem(`progress_${username}`, JSON.stringify(progress));
  viewCourse(id);
}

/* === NAVIGATION === */
document.getElementById("back-btn").addEventListener("click", () => {
  document.getElementById("course-detail").style.display = "none";
  document.getElementById("courses-section").style.display = "block";
  loadCourses();
});

document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  document.getElementById("courses-section").style.display = "none";
  document.getElementById("login-section").style.display = "block";
});
