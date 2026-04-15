
        let users = [
    {
        name: "nehanshu singh",
        pic: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "silent chaos in a loud world | not for everyone"
    },
    {
        name: "aarav sharma",
        pic: "https://images.unsplash.com/photo-1546961329-78bef0414d7c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "dream big, hustle harder | creating my own path"
    },
    {
        name: "riya verma",
        pic: "https://plus.unsplash.com/premium_photo-1688350808212-4e6908a03925?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "coffee lover ☕ | living life one vibe at a time"
    },
    {
        name: "kabir khan",
        pic: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "lost in thoughts | found in music 🎧"
    },
    {
        name: "ananya gupta",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "smiles, sunsets & self-love ✨"
    },
    {
        name: "dev patel",
        pic: "https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "work in silence, let success make noise"
    },
    {
        name: "isha malhotra",
        pic: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "chaotic but aesthetic 🌙"
    },
    {
        name: "rohan das",
        pic: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=761&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "gym | grind | growth 💪"
    },
    {
        name: "meera joshi",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "old soul with a modern mind"
    },
    {
        name: "yash thakur",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        bio: "coding my way through life 💻"
    }
];
function capitalizeWords(str){
    return str.replace(/\b\w/g, char => char.toUpperCase());
}


let container=document.querySelector(".container")


function showUsers(arr){
    arr.forEach(function(user){
       
       
        // Create main card div
let card = document.createElement("div");
card.classList.add("card");

// Create image
let img = document.createElement("img");
img.src = user.pic
img.classList.add("bg-img");

// Create blurred layer
let blurLayer = document.createElement("div");
blurLayer.style.backgroundImage = `url(${user.pic})`;
blurLayer.style.backgroundSize = "cover"
blurLayer.classList.add("blurred-layer");

// Create content div
let content = document.createElement("div");
content.classList.add("content");

// Create heading
let heading = document.createElement("h3");
heading.textContent = capitalizeWords(user.name);

// Create paragraph
let para = document.createElement("p");
para.textContent = user.bio

// Append elements
content.appendChild(heading);
content.appendChild(para);

card.appendChild(img);
card.appendChild(blurLayer);
card.appendChild(content);

// Finally add to body (or any container)
container.appendChild(card);


    })
}

showUsers(users);


let inp=document.querySelector(".inp")

inp.addEventListener("input",function(){
   
     
   let newUsers= users.filter(function(use){
   
      return  use.name.toLowerCase().startsWith(inp.value.toLowerCase());

     
    })

    document.querySelector(".container").innerHTML= "";
    if(newUsers.length===0){
        let elmh2=document.createElement("h2")
        elmh2.style.color="white"
           elmh2.textContent= "no user found";
        container.append(elmh2)
        
            
    }
    else{
    showUsers(newUsers)

    }
    

})