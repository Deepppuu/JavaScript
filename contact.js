function contact()
{
    const email=document.getElementById("exampleFormControlInput1")
    const textarea=document.getElementById("exampleFormControlTextarea1")
    pattern=/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(!pattern.test(email.value))
    {
        alert("InValid Email")
        return;
    }
    if(textarea.value.length<10)
    {
        alert("Message should be aleast 10 characters")
        return;
    }
   alert("Thank you for reaching out")
    console.log(email.value);
    console.log(textarea.value);
   email.value=''
   textarea.value=''
}