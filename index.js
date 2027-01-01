
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js"
import { getDatabase,
         ref, 
         push, 
         onValue,
         remove
        } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js"

const firebaseConfig = {
    databaseURL: "https://leads-tracker-app-3e22d-default-rtdb.europe-west1.firebasedatabase.app/"
}

const app = initializeApp(firebaseConfig)
const database = getDatabase(app)
const referenceInDB = ref(database, "Leads")



const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")



// Links without a scheme (e.g. "google.com") need https:// to open correctly
function toUrl(lead) {
    const hasScheme = /^([a-z][a-z0-9+.-]*:\/\/|mailto:|tel:|about:)/i.test(lead)
    return hasScheme ? lead : "https://" + lead
}

function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${toUrl(leads[i])}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems
}

deleteBtn.addEventListener("dblclick", function() {
    remove(referenceInDB)
    ulEl.innerHTML = ""
})


onValue(referenceInDB, function(snapshot){
    const snapshotExist = snapshot.exists()

    if(snapshotExist){
        const snapshotValue = snapshot.val()
        const leads = Object.values(snapshotValue)
        render(leads)
    }
    
})

inputBtn.addEventListener("click", function() {
    const lead = inputEl.value.trim()
    if (!lead) {
        return
    }
    // onValue re-renders the list when the new lead is added
    push(referenceInDB, lead)
    inputEl.value = ""

})