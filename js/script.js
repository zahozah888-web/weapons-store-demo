// 1. الوصول إلى النموذج وعنصر النتيجة من شجرة الـ DOM
var form = document.getElementById("contact-form");
var result = document.getElementById("form-result");


function checkForm(event) {
  
    event.preventDefault();

  
    var userName = document.getElementById("fullname").value;

    if (userName.length < 3) {
        result.innerHTML = "خطأ: يرجى كتابة الاسم الكامل بشكل صحيح.";
        result.style.color = "red";
    } else {
        result.innerHTML = "شكراً لك يا " + userName + "، تم استلام طلبك بنجاح.";
        result.style.color = "green";
    }
}


form.addEventListener("submit", checkForm);