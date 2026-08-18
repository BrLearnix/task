

$(function() {
    let tasks = [];
    let currentId = 1;
    let edit = false;
    let editId = null;

    $("#task-result").hide();

    renderTasks();

    function searchTasks() {
        let search = $("#search").val().toLowerCase();
        if (search) {
            let results = tasks.filter(task =>
                task.name.toLowerCase().includes(search) ||
                task.description.toLowerCase().includes(search)
            );
            let template = ``;
            results.forEach(task => {
                template += `<li><a href="#" class="task-item search-result" data-id="${task.id}">${task.name}</a></li>`;
            });
            $("#task-result").show();
            $("#container").html(template);
        } else {
            $("#task-result").hide();
            $("#container").html("");
        }
    }

    // Search task
    $("#search").keyup(searchTasks);

    $(".navbar form").submit(e => {
        e.preventDefault();
        searchTasks();
    });

    // Save or update task
    $("#task-form").submit(e => {
        e.preventDefault();

        const name = $("#name").val().trim();
        const description = $("#description").val().trim();

        if (name === "") {
            alert("El nombre de la tarea es obligatorio");
            return;
        }

        if (edit === true) {
            let task = tasks.find(t => t.id === editId);
            if (task) {
                task.name = name;
                task.description = description;
            }
        } else {
            tasks.push({ id: currentId++, name, description });
        }

        $("#task-form").trigger("reset");
        $("#taskId").val("");
        edit = false;
        editId = null;
        renderTasks();
    });

    // Render task list
    function renderTasks() {
        let template = ``;
        tasks.forEach(task => {
            template += `
                <tr taskId="${task.id}">
                    <td>${task.id}</td>
                    <td>${task.name}</td>
                    <td>${task.description}</td>
                    <td>
                        <button class="btn btn-danger task-delete">Eliminar</button>
                    </td>
                    <td>
                        <button class="btn btn-success task-item">Editar</button>
                    </td>
                </tr>
            `;
        });
        $("#tasks").html(template);
    }

    // Delete task
    $(document).on("click", ".task-delete", function() {
        if (confirm("seguro que quieres eliminar esa tarea?")) {
            const id = parseInt($(this).closest("tr").attr("taskId"));
            tasks = tasks.filter(task => task.id !== id);
            renderTasks();
        }
    });

    // Edit task
    $(document).on("click", ".task-item", function() {
        const id = parseInt($(this).closest("tr").attr("taskId"));
        const task = tasks.find(t => t.id === id);
        if (task) {
            $("#name").val(task.name);
            $("#description").val(task.description);
            $("#taskId").val(task.id);
            edit = true;
            editId = id;
            $("#task-result").hide();
            $("#container").html("");
        }
    });
})
