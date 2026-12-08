
async function getResponse() {

    let response = await fetch("legends.json");

    let content = await response.text();

    content = JSON.parse(content);

    let key;

    let node_for_insert = document.getElementById("node_for_insert");

    let node_for_navigation = document.getElementById("node_for_navigation");

    for (key in content) {

        node_for_navigation.innerHTML += `
            <li>
                <a href="#${content[key].id}">${content[key].name}</a>
            </li>
        `;

        node_for_insert.innerHTML += `

            <li id="${content[key].id}" style="width: 310px"
                class="d-flex flex-column m-2 p-3 border rounded bg-white">

                <h5 class="card-title">${content[key].name}</h5>

                <img class="position-image mb-3 align-self-center"
                     src="images/${content[key].image}"
                     alt="${content[key].name}">

                <p class="card-text">
                    <b>Страна:</b> ${content[key].country}
                </p>

                <p class="card-text">
                    <b>Игровая позиция:</b> ${content[key].position}
                </p>

                <p class="card-text">
                    ${content[key].biography}
                </p>

                <p class="card-text">
                    <b>Главные достижения:</b>
                    ${content[key].achievements}
                </p>

            </li>

        `;

    }

}

getResponse();
