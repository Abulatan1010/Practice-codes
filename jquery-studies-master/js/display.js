let getter = JSON.parse(localStorage.getItem("listManagement"))

getter.forEach((element) => {
    let tbody = document.createElement("tbody")

    tbody.innerHTML = `
        <tr >
            <td class="unit">${element.input}</td>
            <td>${element.category}</td>

            <div >
                <button type="button">Edit</button>
                <button type="button" class="delete-list js-delete-list">Delete</button>
            </div>
        </tr>
    `

    document.getElementById('con').append(tbody)

})

//delete

let del = document.getElementsByClassName('js-delete-list')[0];
let tbody = document.getElementsByTagName('tbody')[0];

function deletelist (key) {
    const index = listManagement.findIndex(item => item.id === Number(key))
    const listmag = {
        deleted: true,
        ...listManagement[index]
    };
    listManagement = listManagement.filter(item => item.id !== Number(key))
    localStorage.setItem("listManagement", JSON.stringify(list))


}

del.addEventListener('click', function(e) {
    e.preventDefault()
    // const itemKey = e.parentElement.id;
    // console.log(itemKey)
    tbody.style.display = 'none'
})