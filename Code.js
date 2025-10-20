const Item = document.querySelectorAll(".item")
const Zones = document.querySelectorAll(".FirstZone, .SecondZone")

const input = document.getElementById('itmeInpute')



const menuProfile = document.querySelector(".profile-header")
const menuOpen = document.getElementById("Run-open")
const menuDispeared = document.getElementById("Me")

const menuClose = document.getElementById("close-profile")


menuOpen.addEventListener("click" , () =>{
    menuProfile.classList.add("active")
    menuDispeared.style.display = "none"


    

})

menuClose.addEventListener("click" , () =>{
    menuProfile.classList.remove("active")
    menuDispeared.style.display = "flex"
    

})



function addDragEvents(item) {
    item.addEventListener('dragstart', () => {
        item.classList.add("dragging");
    });

    item.addEventListener('dragend', () => {
        item.classList.remove("dragging");
    });
}



document.querySelectorAll(".item").forEach(addDragEvents);



Zones.forEach(zone => {
    zone.addEventListener("dragover" , e =>{
        e.preventDefault()
        
    })

    zone.addEventListener('drop' , ()=>{
        const dragged = document.querySelector('.dragging')
        zone.appendChild(dragged)
    })
})

function Addtasks(){

    const value = input.value
    if(!value){
        value.
        alert("Add something !!")
        return
        

    }

    else{
        const content = document.createElement("div")
        content.classList.add("item")
        content.setAttribute("draggable" , "true")
        content.textContent = value
        document.querySelector(".FirstZone").appendChild(content)

        addDragEvents(content)

        input.value  = ""
    }
}

// here remove a task 

const removed = document.querySelector(".Remove");

// Drag over & leave effects
removed.addEventListener('dragover', e => {
    e.preventDefault();
    removed.classList.add("drag-over"); // highlight
});

removed.addEventListener("dragleave", () => {
    removed.classList.remove("drag-over"); // remove highlight
});

// Drop effect
removed.addEventListener("drop", () => {
    const dragged = document.querySelector(".dragging");
    if (dragged) {
        // Animate the dragged item falling into the bin
        dragged.style.transition = "all 0.4s ease";
        const binRect = removed.getBoundingClientRect();
        const draggedRect = dragged.getBoundingClientRect();

        // Move item to bin center
        const translateX = binRect.left + binRect.width/2 - (draggedRect.left + draggedRect.width/2);
        const translateY = binRect.top + binRect.height/2 - (draggedRect.top + draggedRect.height/2);

        dragged.style.transform = `translate(${translateX}px, ${translateY}px) scale(0.2) rotate(20deg)`;
        dragged.style.opacity = "0";

        // Remove from DOM after animation
        setTimeout(() => {
            dragged.remove();
        }, 400);
    }

    // Bin animation (shake)
    removed.classList.add("bin-animate");
    setTimeout(() => {
        removed.classList.remove("bin-animate");
    }, 300);

    removed.classList.remove("drag-over");
});



window.addEventListener("keydown" , function(event){
    if(event.key == "Enter"){
        Addtasks()
    }
    


})


