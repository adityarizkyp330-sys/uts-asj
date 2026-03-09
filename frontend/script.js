async function lihatFile(){
const res = await fetch("http://10.86.245.158:8080/files")
const data = await res.json()

let list=document.getElementById("files")
list.innerHTML=""

data.forEach(file=>{
let li=document.createElement("li")
li.innerText=file
list.appendChild(li)
})
}
