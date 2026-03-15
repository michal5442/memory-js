password = document.querySelector("#password")
email = document.querySelector("#email")
form = document.querySelector("form")

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let flag = true
    let tmp = -1
    let arr = JSON.parse(localStorage.getItem("arr_users"))
    if(!arr) arr = []
    for(let i=0;i<arr.length;i++)
    {
        if(email.value===arr[i]["mail"] && password.value===arr[i]["pass"])
        {
            tmp = i
            flag = false
            break
        }
    }  
    if(flag)
    {
        alert("you didn't register")
        window.location.replace('../html/register.html')
    }   
    else
    {
        localStorage.setItem("current_user",JSON.stringify(arr[tmp])) 
        window.location.replace('../html/loby.html')
    } 
})





       
         