const API = "http://localhost:5000/api/tasks";

let allTasks = [];
let currentFilter = "all";

// ─── FETCH ALL TASKS ────────────────────────────────────────
async function loadTasks() {
  try {
    const res = await fetch(`${API}/`);
    allTasks = await res.json();
    renderTasks(allTasks);
  } catch (err) {
    document.getElementById("task-list").innerHTML =
      `<div class="empty">⚠ Could not connect to backend. Is Flask running?</div>`;
  }
}

// ─── RENDER ─────────────────────────────────────────────────
function renderTasks(tasks) {
  const list = document.getElementById("task-list");

  const filtered = currentFilter === "all"
    ? tasks
    : tasks.filter(t => t.status === currentFilter);

  if (filtered.length === 0) {
    list.innerHTML = `<div class="empty">No tasks found.</div>`;
    return;
  }

  list.innerHTML = filtered.map(t => `
    <div class="task-card ${t.status === 'done' ? 'done-card' : ''}">
      <div class="status-dot status-${t.status.replace(' ', '-')}"></div>
      <div class="task-body">
        <div class="task-title">${escHtml(t.title)}</div>
        ${t.description ? `<div class="task-desc">${escHtml(t.description)}</div>` : ""}
        <div class="task-meta">
          <span class="task-status-badge badge-${t.status.replace(' ', '-')}">${t.status}</span>
          <span class="task-date">${formatDate(t.created_at)}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="btn-edit" onclick="editTask('${t.id}')">EDIT</button>
        <button class="btn-delete" onclick="deleteTask('${t.id}')">DEL</button>
      </div>
    </div>
  `).join("");
}

// ─── SUBMIT (CREATE or UPDATE) ────────────────────────────────
async function submitTask() {
  const id = document.getElementById("edit-id").value;
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const status = document.getElementById("status").value;

  if (!title) {
    showToast("Title is required!", true);
    return;
  }

  const payload = { title, description, status };

  try {
    if (id) {
      // PUT — update
      const res = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error();
      showToast("Task updated ✓");
    } else {
      // POST — create
      const res = await fetch(`${API}/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error();
      showToast("Task created ✓");
    }
    cancelEdit();
    loadTasks();
  } catch {
    showToast("Something went wrong.", true);
  }
}

// ─── EDIT (prefill form) ──────────────────────────────────────
async function editTask(id) {
  try {
    const res = await fetch(`${API}/${id}`);
    const task = await res.json();

    document.getElementById("edit-id").value = task.id;
    document.getElementById("title").value = task.title;
    document.getElementById("description").value = task.description || "";
    document.getElementById("status").value = task.status;

    document.getElementById("form-title").textContent = "✏ Edit Task";
    document.getElementById("submit-btn").textContent = "UPDATE TASK";
    document.getElementById("cancel-btn").style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch {
    showToast("Could not load task.", true);
  }
}

// ─── DELETE ────────────────────────────────────────────────────
async function deleteTask(id) {
  if (!confirm("Delete this task?")) return;
  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error();
    showToast("Task deleted.");
    loadTasks();
  } catch {
    showToast("Delete failed.", true);
  }
}

// ─── CANCEL EDIT ───────────────────────────────────────────────
function cancelEdit() {
  document.getElementById("edit-id").value = "";
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("status").value = "pending";
  document.getElementById("form-title").textContent = "+ New Task";
  document.getElementById("submit-btn").textContent = "CREATE TASK";
  document.getElementById("cancel-btn").style.display = "none";
}

// ─── FILTER ────────────────────────────────────────────────────
function filterTasks(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderTasks(allTasks);
}

// ─── HELPERS ───────────────────────────────────────────────────
function escHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" });
}

let toastTimer;
function showToast(msg, isError = false) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.className = "toast show" + (isError ? " error" : "");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

// ─── INIT ───────────────────────────────────────────────────────
loadTasks();