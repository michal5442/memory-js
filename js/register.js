const f_name = document.querySelector("#f_name")
const l_name = document.querySelector("#l_name")
const email = document.querySelector("#email")
const password = document.querySelector("#password")
const v_password = document.querySelector("#v_password")
const form = document.querySelector("form")
let arr = []

form.addEventListener("submit",(e)=>{
      if(password.value!=v_password.value)
      {
        e.preventDefault()
        alert("your validation of password failed")
      }
      let obj={
        name: f_name.value,
        family: l_name.value,
        mail: email.value,
        pass: password.value,
        v_pass: v_password.value,
        record: 0
      }
      localStorage.setItem("current_user",JSON.stringify(obj))
      arr = JSON.parse(localStorage.getItem("arr_users"))     
      if(!arr)
      {
        arr = []
      }
      let flag = true
      for(let i=0;i<arr.length;i++)
      {
        if(email.value===arr[i]["mail"] && password.value===arr[i]["pass"] && f_name.value===arr[i]["name"] && l_name.value===arr[i]["family"])
        {
          flag = false
          e.preventDefault()
          alert("you already register")
          window.location.replace('../html/enter.html')
        }
      }  
      if(flag)
      {
        arr.push(obj)
        localStorage.setItem("arr_users",JSON.stringify(arr))   
      }     
})

