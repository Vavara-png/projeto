const API_URL = "http://localhost:3000/tarefas";
const tarefas = document.getElementById('listaTarefas');

function renderTarefas(listaDeTarefas) {
  tarefas.innerHTML = "";
  listaDeTarefas.forEach(tarefa => {
    const item = document.createElement('li');
    item.classList.add('item');
    item.innerHTML = `
      <input type="checkbox" class="checkbox" data-id="${tarefa._id}" ${tarefa.concluida ? "checked" : ""}>
      <span class="item-label ${tarefa.concluida ? "concluida" : ""}">${tarefa.descricao}</span>
      <button class="btn-delete" type="button" data-id="${tarefa._id}">X</button>`;
    tarefas.appendChild(item);
  });
}

// Toast
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.classList.add("toast", type);
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Carregar tarefas
fetch(API_URL)
  .then(res => res.json())
  .then(renderTarefas);

// Adicionar tarefa
document.getElementById('add').addEventListener('click', () => {
  const descricao = document.getElementById('tarefa').value;
  if (!descricao.trim()) return;

  fetch(API_URL, {
    method: 'POST',
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ descricao })
  })
  .then(res => res.json())
  .then(() => {
    fetch(API_URL).then(res => res.json()).then(renderTarefas);
    showToast("Tarefa adicionada com sucesso!", "success");
  })
  .catch(() => showToast("Erro ao adicionar tarefa", "error"));

  document.getElementById('tarefa').value = "";
});

// Excluir tarefa
document.getElementById('listaTarefas').addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-delete')) {
    const id = e.target.getAttribute('data-id');
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => {
        fetch(API_URL).then(res => res.json()).then(renderTarefas);
        showToast("Tarefa excluída com sucesso!", "success");
      })
      .catch(() => showToast("Erro ao excluir tarefa", "error"));
  }
});

// Marcar como concluída
document.getElementById('listaTarefas').addEventListener('change', (e) => {
  if (e.target.classList.contains('checkbox')) {
    const id = e.target.getAttribute('data-id');
    const concluida = e.target.checked;
    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ concluida })
    })
    .then(() => {
      fetch(API_URL).then(res => res.json()).then(renderTarefas);
      showToast(concluida ? "Tarefa concluída!" : "Tarefa marcada como pendente!");
    });
  }
});