// Questions
const questions = [
  { q: "Who is known as the God of Cricket?", a: ["Virat Kohli", "MS Dhoni", "Sachin Tendulkar", "Rohit Sharma"], correct: 2 },
  { q: "India won first World Cup in?", a: ["1983", "1992", "2011", "1975"], correct: 0 },
  { q: "Which country hosts IPL?", a: ["India", "Australia", "England", "South Africa"], correct: 0 },
  { q: "Who is Captain Cool?", a: ["Rahul Dravid", "MS Dhoni", "Hardik Pandya", "Ricky Ponting"], correct: 1 },
  { q: "What does LBW stand for?", a: ["Leg Before Wicket", "Left Bat Win", "Long Ball Wide", "League Ball Wicket"], correct: 0 }
];

let current = 0, score = 0, userAns = [];

// Sounds
const clickSound = document.getElementById("audioClick");
const rightSound = document.getElementById("audioRight");
const wrongSound = document.getElementById("audioWrong");
const bgSound = document.getElementById("audioBg");

// Toggle Dark Mode
document.getElementById("themeToggle").addEventListener("click", ()=>{
  document.body.classList.toggle("dark");
});

// Start Quiz
document.getElementById("startBtn").addEventListener("click", ()=>{
  clickSound.play();

  const name = document.getElementById("fullName").value.trim();
  const roll = document.getElementById("rollNumber").value.trim();
  const email = document.getElementById("email").value.trim();

  if(!name || !roll || !email){
    alert("Fill All Fields!");
    return;
  }

  document.getElementById("home").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");

  bgSound.volume = 0.3;
  bgSound.play();

  loadQuestion();
});

// Load Q
function loadQuestion(){
  const q = questions[current];
  document.getElementById("questionText").innerText = q.q;

  const options = document.getElementById("options");
  options.innerHTML = "";

  q.a.forEach((opt,i)=>{
    const div = document.createElement("div");
    div.classList.add("option");
    div.innerText = opt;

    div.onclick = ()=>selectOption(div,i);
    options.appendChild(div);
  });

  document.getElementById("nextBtn").disabled = true;
}

function selectOption(element,index){
  clickSound.play();
  const q = questions[current];

  if(index === q.correct){ element.classList.add("correct"); rightSound.play(); score++; }
  else { element.classList.add("wrong"); wrongSound.play(); }

  userAns.push(index);
  Array.from(document.querySelectorAll(".option")).forEach(opt=>opt.style.pointerEvents="none");
  document.getElementById("nextBtn").disabled = false;
}

// Next
document.getElementById("nextBtn").addEventListener("click",()=>{
  clickSound.play();
  current++;
  if(current >= questions.length){ showResult(); return; }
  loadQuestion();
});

// Result Page
function showResult(){
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  document.getElementById("finalScore").innerText = `${score} / ${questions.length}`;

  const sumDiv = document.getElementById("summary");
  sumDiv.innerHTML = "";

  questions.forEach((q,i)=>{
    const div = document.createElement("div");
    const correct = q.a[q.correct];
    const user = userAns[i] !== undefined ? q.a[userAns[i]] : "No Answer";

    div.innerHTML = `<p><strong>Q${i+1}:</strong> ${q.q}</p>
                     <p style="color:green;">Correct: ${correct}</p>
                     <p style="color:${(user === correct)?"green":"red"};">Your Answer: ${user}</p><hr>`;
    sumDiv.appendChild(div);
  });
}

// Buttons
document.getElementById("retryBtn").onclick = ()=>location.reload();
document.getElementById("newBtn").onclick = ()=>location.reload();
