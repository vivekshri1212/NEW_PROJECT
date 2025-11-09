// helper: get value
const $ = id => document.getElementById(id);

// populate preview
function generatePreview(){
  // basics
  const title = $("title").value.trim() || "Project Title Here";
  const students = $("students").value.trim() || "Student Name(s) - Roll No.";
  const course = $("course").value.trim() || "Course / Department";
  const college = $("college").value.trim() || "College / University";
  const guide = $("guide").value.trim() || "Guide / Supervisor";
  const date = $("date").value || new Date().toLocaleDateString();

  $("p_title").innerText = title;
  $("p_students").innerText = students;
  $("p_course").innerText = course;
  $("p_college").innerText = college;
  $("p_guide").innerText = "Guide: " + guide;
  $("p_date").innerText = "Date: " + date;

  // sections
  $("s_title").innerText = title;
  $("s_intro").innerText = $("intro").value.trim() || "Background and importance of the project...";
  $("s_problem").innerText = $("problem").value.trim() || "Clear problem statement...";
  // objectives - split lines
  const objText = $("objectives").value.trim();
  const objList = $("#s_objectives");
  objList.innerHTML = "";
  if(objText){
    objText.split(/\n+/).forEach(o=>{
      const li = document.createElement("li"); li.innerText = o.trim(); objList.appendChild(li);
    });
  } else {
    const li = document.createElement("li"); li.innerText = "Objective 1"; objList.appendChild(li);
    const li2 = document.createElement("li"); li2.innerText = "Objective 2"; objList.appendChild(li2);
  }

  $("s_scope").innerText = $("scope").value.trim() || "Scope and limitations...";
  $("s_literature").innerText = $("literature").value.trim() || "Key references...";
  $("s_method").innerText = $("method").value.trim() || "Methodology / Block diagram / Steps...";
  // tools badge (try to detect some keywords)
  const toolsDiv = $("s_tools"); toolsDiv.innerHTML = "";
  const method = $("method").value.toLowerCase();
  const tools = [];
  if(method.includes("python")) tools.push("Python");
  if(method.includes("node") || method.includes("express")) tools.push("Node.js");
  if(method.includes("react")) tools.push("React");
  if(method.includes("mysql") || method.includes("sql")) tools.push("MySQL");
  if(method.includes("ml") || method.includes("tensorflow")) tools.push("ML/AI");
  if(tools.length>0){
    tools.forEach(t=>{
      const sp = document.createElement("span"); sp.innerText = t; toolsDiv.appendChild(sp);
    });
  }

  // modules
  const modulesText = $("modules").value.trim();
  const modList = $("s_modules"); modList.innerHTML = "";
  if(modulesText){
    modulesText.split(",").map(s=>s.trim()).filter(Boolean).forEach(m=>{
      const li = document.createElement("li"); li.innerText = m; modList.appendChild(li);
    });
  } else {
    ["Login & Auth","Dashboard","Admin Panel"].forEach(m=>{
      const li = document.createElement("li"); li.innerText = m; modList.appendChild(li);
    });
  }

  $("s_outcome").innerText = $("outcome").value.trim() || "Expected deliverables & benefits...";
  $("s_req").innerText = $("req").value.trim() || "Software: ... Hardware: ...";
  $("s_future").innerText = $("future").value.trim() || "Extensions & improvements...";
  $("s_refs").innerText = $("refs").value.trim() || "Reference1; Reference2";

  // scroll preview into view
  document.getElementById("preview").scrollIntoView({behavior:"smooth"});
}

// Print / Save PDF
$("printBtn").addEventListener("click", ()=> {
  // ensure latest preview
  generatePreview();
  window.print();
});

// Download .txt (simple plain text)
$("downloadBtn").addEventListener("click", ()=>{
  generatePreview();
  const text = document.getElementById("preview").innerText;
  const blob = new Blob([text], {type:'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = ($("title").value.trim() || "synopsis") + ".txt";
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
});

// Generate button
$("generate").addEventListener("click", (e)=>{ e.preventDefault(); generatePreview(); });
// Clear
$("clear").addEventListener("click", ()=>{
  if(confirm("Clear all fields?")) {
    document.querySelectorAll("input, textarea").forEach(i => i.value = "");
    generatePreview();
  }
});

// initial preview with defaults
generatePreview();
