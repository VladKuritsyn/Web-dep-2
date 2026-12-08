
async function getResponse() {

    let response = await fetch("about.json");
    let content = await response.text();

    content = JSON.parse(content);

    let node_for_insert = document.getElementById("node_for_insert");

    let key;

    for (key in content) {

        node_for_insert.innerHTML += `
            <div class="col-md-4">

                <div class="card h-100">

                    <img src="images/${content[key].image}"
                         class="card-img-top"
                         alt="${content[key].name}"
                         style="height: 230px; object-fit: cover;">

                    <div class="card-body">

                        <h3 class="card-title">${content[key].name}</h3>

                        <p class="text-muted">
                            ${content[key].role}
                        </p>

                        <p>
                            ${content[key].description}
                        </p>

                        <p>
                            <strong>Email:</strong>
                            <a href="mailto:${content[key].email}">
                                ${content[key].email}
                            </a>
                        </p>

                        <p>
                            <a href="${content[key].link}" target="_blank">
                                ${content[key].linkText}
                            </a>
                        </p>

                        ${content[key].link_control1 ? `
                            <p>
                                <a href="${content[key].link_control1}" target="_blank">
                                    ${content[key].text_control1}
                                </a>
                            </p>
                        ` : ""}

                        ${content[key].link_control2 ? `
                            <p>
                                <a href="${content[key].link_control2}" target="_blank">
                                    ${content[key].text_control2}
                                </a>
                            </p>
                        ` : ""}

                    </div>

                </div>

            </div>
        `;
    }
}

getResponse();
