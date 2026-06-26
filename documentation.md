# flex-grow: 1; 
When i want ki section parent ki jitni jgh bachi wo sb le le.
Ye tabhi kaam krega jb parent ki 'display: flex' hogi. 

# How to make any element draggable
Agar kisi element ko draggable bnana hai to usme draggable="true" kr do
cursor:grab;

# drag events 
drag
dragenter
dragleave
dragover
drag

Jab hum drop event fire krenge -> By Default jo hmara browser hai wo kisi element ko kisi dsure element pe drop krna allow nhi krta hai...
To hme phle allow krwana pdega drop krne ke liey -> 
column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

# Transparent and Translucent effect
background-color: rgba(61, 61, 61, 0.397); 
    backdrop-filter: blur(5px);