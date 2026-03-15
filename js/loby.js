let obj = JSON.parse(localStorage.getItem("current_user"))
if(!obj) {
    window.location.replace('enter.html')
}
const game = document.querySelector(".in.m")
console.log(obj)
console.log(obj.record)
console.log(obj["record"])
if(obj["record"]!=0)
{
    // if(obj)
    //     game.innerHTML = `your record is: ${obj["record"]} checks`
}