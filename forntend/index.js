 document.addEventListener('DOMContentLoaded', async()=>
{
    await loadTodos1();
    await loadTodos2();
    await loadTodos3();
    await loadTodos4();
})



 let todos1 = [];
 let todos2 = [];
 let todos3 = [];
 let todos4 = [];

// Robust helpers to resolve id and text from varying backend row shapes
function resolveItemId(item) {
  if (!item || typeof item !== 'object') return undefined;
  // common explicit keys
  const candidates = ['id', 'id1', 'id3', 'id4', 'id5', 'ID', 'ID1', 'Id', 'Id1'];
  for (const k of candidates) {
    if (Object.prototype.hasOwnProperty.call(item, k)) return item[k];
  }
  // fallback: any property that starts with 'id' (case-insensitive)
  for (const k of Object.keys(item)) {
    if (k.toLowerCase().startsWith('id')) return item[k];
  }
  return undefined;
}

function resolveItemText(item) {
  if (!item || typeof item !== 'object') return undefined;
  const candidates = ['description', 'itemDescription1', 'itemDescription3', 'itemDescription4', 'itemDescription5', 'text1', 'text2', 'text3', 'text4'];
  for (const k of candidates) {
    if (Object.prototype.hasOwnProperty.call(item, k)) return item[k];
  }
  // fallback: any property that contains 'desc' or 'text' or 'item'
  for (const k of Object.keys(item)) {
    const kl = k.toLowerCase();
    if (kl.includes('desc') || kl.includes('text') || kl.includes('item')) return item[k];
  }
  // last resort: return first string-like property value
  for (const k of Object.keys(item)) {
    if (typeof item[k] === 'string') return item[k];
  }
  return undefined;
}

    // Helper functions to reload data
    async function loadTodos1() {
      let data1 = await fetch('http://localhost:8088/web', {
        method: 'GET',
        headers: {'content-type': 'application/json'}
      });
      let or1 = await data1.json();
      console.log("Loaded data for todos1:", or1);
      todos1 = [];
      or1.forEach(item1 => {
        // use robust resolvers so different DB column names still work
        const idVal = resolveItemId(item1);
        const textVal = resolveItemText(item1);
        console.log("Processing item1:", item1, "resolved ID:", idVal, "resolved text:", textVal);
        todos1.push({ ID: idVal, text1: textVal, dueAt: item1.dueAt || null, editing: false });
      });
      console.log("Final todos1 array:", todos1);
      renderTodos1();
    }

    async function loadTodos2() {
      let data2 = await fetch('http://localhost:8088/aca', {
        method: 'GET',
        headers: {'content-type': 'application/json'}
      });
      let or2 = await data2.json();
      console.log("Loaded data for todos2:", or2);
      todos2 = [];
      or2.forEach(item2 => {
        const idVal = resolveItemId(item2);
        const textVal = resolveItemText(item2);
        console.log("Processing item2:", item2, "resolved ID:", idVal, "resolved text:", textVal);
        todos2.push({ ID: idVal, text2: textVal, dueAt: item2.dueAt || null, editing: false });
      });
      console.log("Final todos2 array:", todos2);
      renderTodos2();
    }

    async function loadTodos3() {
      let data3 = await fetch('http://localhost:8088/cre', {
        method: 'GET',
        headers: {'content-type': 'application/json'}
      });
      let or3 = await data3.json();
      todos3 = [];
      or3.forEach(item3 => {
        const idVal = resolveItemId(item3);
        const textVal = resolveItemText(item3);
        todos3.push({ ID: idVal, text3: textVal, dueAt: item3.dueAt || null, editing: false });
      });
      renderTodos3();
    }

    async function loadTodos4() {
      let data4 = await fetch('http://localhost:8088/pre', {
        method: 'GET',
        headers: {'content-type': 'application/json'}
      });
      let or4 = await data4.json();
      todos4 = [];
      or4.forEach(item4 => {
        const idVal = resolveItemId(item4);
        const textVal = resolveItemText(item4);
        todos4.push({ ID: idVal, text4: textVal, dueAt: item4.dueAt || null, editing: false });
      });
      renderTodos4();
    }
    function renderTodos1() {
      const list1 = document.getElementById('todo-list_1');
      list1.innerHTML = '';
      todos1.forEach((todo1, index1) => {
        const li1 = document.createElement('li');
        li1.className = 'todo-item1';
        if (todo1.editing) {
          const input = document.createElement('input');
          input.className = 'form-control edit-input';
          input.type = 'text';
          input.id = `edit-input-1-${index1}`;
          input.value = todo1.text1;
          const actions = document.createElement('div');
          actions.className = 'todo-actions';
          const saveBtn = document.createElement('button');
          saveBtn.className = 'btn btn-success btn-sm';
          saveBtn.textContent = 'Save';
          saveBtn.addEventListener('click', () => saveTodo(index1, 1));
          actions.appendChild(saveBtn);
          li1.appendChild(input);
          li1.appendChild(actions);
        } else {
          const wrapper = document.createElement('div');
          wrapper.style.display = 'flex';
          wrapper.style.flexDirection = 'column';
          const span = document.createElement('span');
          span.textContent = todo1.text1;
          const due = document.createElement('small');
          due.className = 'todo-due';
          if (todo1.dueAt) {
            const dt = new Date(todo1.dueAt);
            due.textContent = `Due: ${dt.toLocaleString()}`;
          } else {
            due.textContent = '';
          }
          wrapper.appendChild(span);
          wrapper.appendChild(due);
          const actions = document.createElement('div');
          actions.className = 'todo-actions';
          const editBtn = document.createElement('button');
          editBtn.className = 'btn btn-sm btn-warning';
          editBtn.textContent = 'Edit';
          editBtn.addEventListener('click', () => editTodo(index1, 1));
          const delBtn = document.createElement('button');
          delBtn.className = 'btn btn-sm btn-danger';
          delBtn.textContent = 'Delete';
          // use ensureAndDelete to handle missing IDs by reloading and matching by text
          delBtn.addEventListener('click', () => ensureAndDelete(1, todo1.ID, todo1.text1));
          actions.appendChild(editBtn);
          actions.appendChild(delBtn);
          li1.appendChild(wrapper);
          li1.appendChild(actions);
        }
        list1.appendChild(li1);
      });
    }



        function renderTodos2() {
      const list2 = document.getElementById('todo-list_2');
      list2.innerHTML = '';
      todos2.forEach((todo2, index2) => {
            const li2 = document.createElement('li');
            li2.className = 'todo-item2';
            if (todo2.editing) {
              const input = document.createElement('input');
              input.className = 'form-control edit-input';
              input.type = 'text';
              input.id = `edit-input-2-${index2}`;
              input.value = todo2.text2;
              const actions = document.createElement('div');
              actions.className = 'todo-actions';
              const saveBtn = document.createElement('button');
              saveBtn.className = 'btn btn-success btn-sm';
              saveBtn.textContent = 'Save';
              saveBtn.addEventListener('click', () => saveTodo(index2, 2));
              actions.appendChild(saveBtn);
              li2.appendChild(input);
              li2.appendChild(actions);
            } else {
              const wrapper = document.createElement('div');
              wrapper.style.display = 'flex';
              wrapper.style.flexDirection = 'column';
              const span = document.createElement('span');
              span.textContent = todo2.text2;
              const due = document.createElement('small');
              due.className = 'todo-due';
              if (todo2.dueAt) {
                const dt = new Date(todo2.dueAt);
                due.textContent = `Due: ${dt.toLocaleString()}`;
              } else {
                due.textContent = '';
              }
              wrapper.appendChild(span);
              wrapper.appendChild(due);
              const actions = document.createElement('div');
              actions.className = 'todo-actions';
              const editBtn = document.createElement('button');
              editBtn.className = 'btn btn-sm btn-warning';
              editBtn.textContent = 'Edit';
              editBtn.addEventListener('click', () => editTodo(index2, 2));
              const delBtn = document.createElement('button');
              delBtn.className = 'btn btn-sm btn-danger';
              delBtn.textContent = 'Delete';
              delBtn.addEventListener('click', () => deleteTodoById(todo2.ID, 2));
              actions.appendChild(editBtn);
              actions.appendChild(delBtn);
              li2.appendChild(wrapper);
              li2.appendChild(actions);
            }
            list2.appendChild(li2);
      });
    }


        function renderTodos3() {
      const list3 = document.getElementById('todo-list_3');
      list3.innerHTML = '';
      todos3.forEach((todo3, index3) => {
            const li3 = document.createElement('li');
            li3.className = 'todo-item3';
            if (todo3.editing) {
              const input = document.createElement('input');
              input.className = 'form-control edit-input';
              input.type = 'text';
              input.id = `edit-input-3-${index3}`;
              input.value = todo3.text3;
              const actions = document.createElement('div');
              actions.className = 'todo-actions';
              const saveBtn = document.createElement('button');
              saveBtn.className = 'btn btn-success btn-sm';
              saveBtn.textContent = 'Save';
              saveBtn.addEventListener('click', () => saveTodo(index3, 3));
              actions.appendChild(saveBtn);
              li3.appendChild(input);
              li3.appendChild(actions);
            } else {
              const wrapper = document.createElement('div');
              wrapper.style.display = 'flex';
              wrapper.style.flexDirection = 'column';
              const span = document.createElement('span');
              span.textContent = todo3.text3;
              const due = document.createElement('small');
              due.className = 'todo-due';
              if (todo3.dueAt) {
                const dt = new Date(todo3.dueAt);
                due.textContent = `Due: ${dt.toLocaleString()}`;
              } else {
                due.textContent = '';
              }
              wrapper.appendChild(span);
              wrapper.appendChild(due);
              const actions = document.createElement('div');
              actions.className = 'todo-actions';
              const editBtn = document.createElement('button');
              editBtn.className = 'btn btn-sm btn-warning';
              editBtn.textContent = 'Edit';
              editBtn.addEventListener('click', () => editTodo(index3, 3));
              const delBtn = document.createElement('button');
              delBtn.className = 'btn btn-sm btn-danger';
              delBtn.textContent = 'Delete';
              delBtn.addEventListener('click', () => deleteTodoById(todo3.ID, 3));
              actions.appendChild(editBtn);
              actions.appendChild(delBtn);
              li3.appendChild(wrapper);
              li3.appendChild(actions);
            }
            list3.appendChild(li3);
      });
    }



        function renderTodos4() {
      const list4 = document.getElementById('todo-list_4');
      list4.innerHTML = '';
      todos4.forEach((todo4, index4) => {
            const li4 = document.createElement('li');
            li4.className = 'todo-item_4';
            if (todo4.editing) {
              const input = document.createElement('input');
              input.className = 'form-control edit-input';
              input.type = 'text';
              input.id = `edit-input-4-${index4}`;
              input.value = todo4.text4;
              const actions = document.createElement('div');
              actions.className = 'todo-actions';
              const saveBtn = document.createElement('button');
              saveBtn.className = 'btn btn-success btn-sm';
              saveBtn.textContent = 'Save';
              saveBtn.addEventListener('click', () => saveTodo(index4, 4));
              actions.appendChild(saveBtn);
              li4.appendChild(input);
              li4.appendChild(actions);
            } else {
              const wrapper = document.createElement('div');
              wrapper.style.display = 'flex';
              wrapper.style.flexDirection = 'column';
              const span = document.createElement('span');
              span.textContent = todo4.text4;
              const due = document.createElement('small');
              due.className = 'todo-due';
              if (todo4.dueAt) {
                const dt = new Date(todo4.dueAt);
                due.textContent = `Due: ${dt.toLocaleString()}`;
              } else {
                due.textContent = '';
              }
              wrapper.appendChild(span);
              wrapper.appendChild(due);
              const actions = document.createElement('div');
              actions.className = 'todo-actions';
              const editBtn = document.createElement('button');
              editBtn.className = 'btn btn-sm btn-warning';
              editBtn.textContent = 'Edit';
              editBtn.addEventListener('click', () => editTodo(index4, 4));
              const delBtn = document.createElement('button');
              delBtn.className = 'btn btn-sm btn-danger';
              delBtn.textContent = 'Delete';
              delBtn.addEventListener('click', () => deleteTodoById(todo4.ID, 4));
              actions.appendChild(editBtn);
              actions.appendChild(delBtn);
              li4.appendChild(wrapper);
              li4.appendChild(actions);
            }
            list4.appendChild(li4);
      });
    }

    function addtodo1() {
        let value1=document.getElementById("todo-input_1");
    let text1=value1.value;
    let dueAt=(document.getElementById("todo-due_1").value)||null;
        if (!text1.trim()) return;
        
        fetch('http://localhost:8088/add-item/web',{
        method:'POST',
        headers:{'content-type':'application/json'},
    body:JSON.stringify({text1, dueAt})
        })
        .then(response => response.text())
        .then(() => {
            value1.value = '';
      const d=document.getElementById("todo-due_1"); if(d) d.value='';
            loadTodos1();
        })
        .catch(err => console.log("Error adding item:", err));
    }
    
    function addtodo2()
    {
        let value2=document.getElementById("todo-input_2");
    let text2=value2.value;
    let dueAt=(document.getElementById("todo-due_2").value)||null;
        if (!text2.trim()) return;
        
        fetch('http://localhost:8088/add-item/acca',{
        method:'POST',
        headers:{'content-type':'application/json'},
    body:JSON.stringify({text2, dueAt})
        })
        .then(response => response.text())
        .then(() => {
            value2.value = '';
      const d=document.getElementById("todo-due_2"); if(d) d.value='';
            loadTodos2();
        })
        .catch(err => console.log("Error adding item:", err));
    }
    
    function addtodo3()
    {
        let value3=document.getElementById("todo-input_3");
    let text3=value3.value;
    let dueAt=(document.getElementById("todo-due_3").value)||null;
        if (!text3.trim()) return;
        
        fetch('http://localhost:8088/add-item/creator',{
        method:'POST',
        headers:{'content-type':'application/json'},
    body:JSON.stringify({text3, dueAt})
        })
        .then(response => response.text())
        .then(() => {
            value3.value = '';
      const d=document.getElementById("todo-due_3"); if(d) d.value='';
            loadTodos3();
        })
        .catch(err => console.log("Error adding item:", err));
    }
    
    function addtodo4()
    {
        let value4=document.getElementById("todo-input_4");      
    let text4=value4.value;
    let dueAt=(document.getElementById("todo-due_4").value)||null;
        if (!text4.trim()) return;
        
        fetch('http://localhost:8088/add-item/personal',{
        method:'POST',
        headers:{'content-type':'application/json'},
    body:JSON.stringify({text4, dueAt})
        })
        .then(response => response.text())
        .then(() => {
            value4.value = '';
      const d=document.getElementById("todo-due_4"); if(d) d.value='';
            loadTodos4();
        })
        .catch(err => console.log("Error adding item:", err));
    }
    // New helper: delete by database ID (more reliable than using array index)
    function deleteTodoById(id, listNumber) {
      if (!id && id !== 0) {
        console.log('deleteTodoById: missing id');
        return;
      }
      const endpoint = listNumber === 1 ? 'web' : listNumber === 2 ? 'aca' : listNumber === 3 ? 'cre' : 'pre';
      const encodedId = encodeURIComponent(String(id));
      const url = `http://localhost:8088/delete-item/${endpoint}/${encodedId}`;
      console.log('deleteTodoById: calling', url);
      fetch(url, {
        method: 'DELETE',
        headers: {'content-type': 'application/json'}
      })
      .then(async response => {
        const text = await response.text();
        if (!response.ok) {
          console.log('deleteTodoById: backend responded with non-OK', response.status, text);
          throw new Error(`HTTP ${response.status}: ${text}`);
        }
        return text;
      })
      .then(() => {
        console.log('Deleted id', id, 'from', endpoint);
        if (listNumber === 1) loadTodos1();
        else if (listNumber === 2) loadTodos2();
        else if (listNumber === 3) loadTodos3();
        else loadTodos4();
      })
      .catch(err => console.log('Error deleting by id:', err));
    }

    // If ID is missing, reload the list and try to find the ID by matching text, then delete
    async function ensureAndDelete(listNumber, id, text) {
      if (id || id === 0) {
        deleteTodoById(id, listNumber);
        return;
      }
      console.log('ensureAndDelete: id missing, reloading list to attempt match by text');
      try {
        if (listNumber === 1) await loadTodos1();
        else if (listNumber === 2) await loadTodos2();
        else if (listNumber === 3) await loadTodos3();
        else await loadTodos4();

        const arr = listNumber === 1 ? todos1 : listNumber === 2 ? todos2 : listNumber === 3 ? todos3 : todos4;
        // normalize target text
        const target = (text || '').toString().trim().toLowerCase();
        // helper to get any text field from item and normalize
        const getItemText = (item) => {
          const raw = item.text1 ?? item.text2 ?? item.text3 ?? item.text4 ?? '';
          return (raw || '').toString().trim().toLowerCase();
        };
        console.log('ensureAndDelete: list contents after reload:', arr.map(it => ({ ID: it.ID, text: getItemText(it) })));
        // try exact normalized match first
        let found = arr.find(item => getItemText(item) === target);
        if (!found) {
          // try includes (substring)
          found = arr.find(item => getItemText(item).includes(target) || target.includes(getItemText(item)));
        }
        if (!found) {
          // try startsWith
          found = arr.find(item => getItemText(item).startsWith(target) || target.startsWith(getItemText(item)));
        }
        if (found && (found.ID || found.ID === 0)) {
          console.log('ensureAndDelete: matched item after reload, deleting ID=', found.ID);
          deleteTodoById(found.ID, listNumber);
          return;
        }
        console.log('ensureAndDelete: could not find ID for item with text:', text);
        // As a last resort, ask the backend to delete one row that matches the exact text
        try {
          const endpoint = listNumber === 1 ? 'web' : listNumber === 2 ? 'aca' : listNumber === 3 ? 'cre' : 'pre';
          if (listNumber === 1) {
            console.log('ensureAndDelete: attempting backend delete-by-text fallback for web');
            const resp = await fetch('http://localhost:8088/delete-item/web-by-text', {
              method: 'POST',
              headers: {'content-type': 'application/json'},
              body: JSON.stringify({ text })
            });
            const txt = await resp.text();
            if (!resp.ok) {
              console.log('ensureAndDelete: backend delete-by-text responded non-OK', resp.status, txt);
            } else {
              console.log('ensureAndDelete: backend delete-by-text response:', txt);
              // reload list to reflect deletion
              await loadTodos1();
            }
          }
        } catch (err) {
          console.log('ensureAndDelete: error calling backend delete-by-text:', err);
        }
      } catch (err) {
        console.log('ensureAndDelete: error while attempting fallback delete:', err);
      }
    }

    // Backwards-compatible index-based delete that delegates to deleteTodoById
    function deleteTodo(index, listNumber) {
      const arr = listNumber === 1 ? todos1 : listNumber === 2 ? todos2 : listNumber === 3 ? todos3 : todos4;
      const item = arr[index];
      if (!item) {
        console.log('deleteTodo: invalid index', index);
        return;
      }
      deleteTodoById(item.ID, listNumber);
    }

    function editTodo(index, listNumber) {
      if (listNumber === 1) {
        todos1[index].editing = true;
        renderTodos1();
      } else if (listNumber === 2) {
        todos2[index].editing = true;
        renderTodos2();
      } else if (listNumber === 3) {
        todos3[index].editing = true;
        renderTodos3();
      } else if (listNumber === 4) {
        todos4[index].editing = true;
        renderTodos4();
      }
    }

    function saveTodo(index, listNumber) {
      let todoItem, newText, endpoint, textKey;
      
      const inputElement = document.getElementById(`edit-input-${listNumber}-${index}`);
      newText = inputElement.value;

      if (listNumber === 1) {
        todoItem = todos1[index];
        endpoint = 'web';
        textKey = 'text1';
        todos1[index].text1 = newText;
        todos1[index].editing = false;
      } else if (listNumber === 2) {
        todoItem = todos2[index];
        endpoint = 'aca';
        textKey = 'text2';
        todos2[index].text2 = newText;
        todos2[index].editing = false;
      } else if (listNumber === 3) {
        todoItem = todos3[index];
        endpoint = 'cre';
        textKey = 'text3';
        todos3[index].text3 = newText;
        todos3[index].editing = false;
      } else if (listNumber === 4) {
        todoItem = todos4[index];
        endpoint = 'pre';
        textKey = 'text4';
        todos4[index].text4 = newText;
        todos4[index].editing = false;
      }

      const body = {};
      body[textKey] = newText;

      fetch(`http://localhost:8088/update-item/${endpoint}/${todoItem.ID}`, {
        method: 'PUT',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(body)
      })
      .then(response => response.text())
      .then(() => {
        if (listNumber === 1) {
          renderTodos1();
        } else if (listNumber === 2) {
          renderTodos2();
        } else if (listNumber === 3) {
          renderTodos3();
        } else if (listNumber === 4) {
          renderTodos4();
        }
        console.log("Item updated successfully");
      })
      .catch(err => console.log("Error updating item:", err));
    }


    let add1=document.getElementById("add_1");
    add1.addEventListener('click',()=>
    {
        console.log("button was clicked ");
        addtodo1();
    })

     let add2=document.getElementById("add_2");
    add2.addEventListener('click',()=>
    {
        console.log("button was clicked ");
        addtodo2();
    })

    let add3=document.getElementById("add_3");
    add3.addEventListener('click',()=>
    {
        console.log("button was clicked ");
        addtodo3();
    })

    let add4=document.getElementById("add_4");
    add4.addEventListener('click',()=>
    {
        console.log("button was clicked ");
        addtodo4();
    })