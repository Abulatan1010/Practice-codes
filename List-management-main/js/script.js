document.addEventListener("DOMContentLoaded", function(){
    //get the list items
    let saved_notes = getSavedNotes();
    let h3 = document.querySelector(".list-area h3");
    let list_items_content = document.querySelector(".list-items-content")

    if(saved_notes.length == 0){
        //there are no notes at the moments
        h3.innerHTML = "You have 0 notes at the moment";
    }else{
        h3.innerHTML = `You have ${saved_notes.length} notes at the moment`;


         let items_code = `<table>
                                                <thead>
                                                    <th>Item</th>
                                                    <th></th>
                                                </thead>
                                                <tbody>
                                            `

        for(let i = 0; i < saved_notes.length; i++){

            items_code += `<tr class="details">
                                            <td colspan="2" align="left">${saved_notes[i]['item_name']}</td>
                                            <td class="det-btn"><button type="button" onclick="Edit(${saved_notes[i].id})">Edit</button> | <button onClick="del(${saved_notes[i].id}) "><ion-icon name="close-circle"></ion-icon></button></td>
                                    </tr>`


        }
        items_code += `</tbody>
                                            </table>
                                            `

        list_items_content.innerHTML = items_code;

    }

    



})




function createNewItem(event){
    event.preventDefault();

    const createItemDialog = document.querySelector(".create-item-dialog");

    createItemDialog.style.display = "block";
}


const closeDialog = document.querySelector(".close-dialog");

closeDialog.addEventListener("click", function(event){
    const createItemDialog = document.querySelector(".create-item-dialog");
    event.preventDefault();

    createItemDialog.style.display = "none";

});







const createItemForm = document.querySelector("#create-item-form");

//once the form is submitted
createItemForm.addEventListener("submit", function(event){
    event.preventDefault();

    let item_name = this.item_name.value.trim();
    let item_category = this.item_category.value;

    if(item_name.length != 0){
        //proceed
        const feedback = saveItem(item_name, item_category);

        if(feedback){
            alert("Item saved");
            location.reload()
        }
    }
})


function saveItem(item_name, item_category){
    //save to localStorage
    const list_object = {
        item_name: item_name,
        item_category: item_category,
        id: Date.now()
    }

    //check if the storage exists already
    let result = localStorage.getItem("lists");

    if(result == null || typeof result == undefined){
        let list_storage = [];

        list_storage.push(list_object);

        localStorage.setItem("lists", JSON.stringify(list_storage));
    }else{
        result = JSON.parse(result);

        result.push(list_object);

        localStorage.setItem("lists", JSON.stringify(result));

    }
    

    return true;
}




function getSavedNotes(){

    let result = localStorage.getItem("lists");

    if(result == null || typeof result == undefined){
        return [];
    }else{

        result = JSON.parse(result);

        return result;

    }

};


function del(id) {
    console.log(id);

    let getstore = JSON.parse(localStorage.getItem('lists'))
    let del = getstore.filter((saved_notes) => {
        // console.log ('hello')

        return saved_notes.id != id;
    })
    localStorage.setItem("lists", JSON.stringify(del));
    location.reload()
}
function Edit(id){
    // location.href = "edit.html"
    let notes = document.querySelector("#updated")
    let uped = ''
    let getstore = JSON.parse(localStorage.getItem('lists'));
    for(let i=0; i<getstore.length; i++){
        if(getstore[i].id == id){
            console.log(getstore[i].id)
            uped = ` <div class="form-area">
                       <h3>Update New List</h3>
                       <form class="form" action="#" method="POST" id="up-item">
                       <div class="form-group">
                        <label>Old Item</label>
                        <input type="text" class="form-control" name="item_name" value='${getstore[i].item_name}'>
                    </div>
                   <div class="form-group">
                        <label>Item Category</label>
                        <select class="form-control" name="item_category">
                            <option value="general">General</option>
                            <option value="private">Private</option>
                        </select>
                    </div> 
                    <hr/>
                    <form class="form" action="#" method="POST" id="up-item">
                    <div class="form-group">
                     <label>NEW Item</label>
                     <input type="text" class="form-control" id="item_update">
                 </div>
                <div class="form-group">
                     <label>Item Category</label>
                     <select class="form-control" name="item_category">
                         <option value="general">General</option>
                         <option value="private">Private</option>
                     </select>
                 </div> 

                            <div class="form-group">
                               <button class="btn btn-primary" type="button" onclick="updated(${getstore[i].id})">Update Item</button>
                           </div>
                       </form>
                   </div>`
        }

    }


  notes.innerHTML = uped
//   console.log(notes)
 }

 function updated(id){
    console.log(id)
    let notes = document.querySelector("#item_update").value.trim()
    if(notes.length > 0){
        // there eite note
        let edited_note = notes
        //console.log(edited_note)
        let lists = JSON.parse(localStorage.getItem('lists'));
        for(let i=0; i<lists.length; i++){
            if(lists[i].id==id){
               lists[i].item_name = edited_note
                 console.log(lists[i])
            }
        } 
        lists=JSON.stringify(lists)
        localStorage.setItem('lists', lists)
        location.reload()
    }else{
        // no note
        alert('no note to be edited')
    }
}