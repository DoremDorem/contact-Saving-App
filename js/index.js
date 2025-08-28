/*all global variable start*/
var sActive=document.querySelector("#s-active-btn");
var lActive=document.querySelector("#l-active-btn");
var s_active_el=document.querySelector(".s-active");
var l_active_el=document.querySelector(".l-active");
var signupBtn=document.querySelector(".signup-btn");
var f_name=document.querySelector("#f-name");
var l_name=document.querySelector("#l-name")
var s_username=document.querySelector("#s-username");
var s_password=document.querySelector("#s-password");
var s_notice=document.querySelector("#s-notice");
var formData=document.querySelector("#form-data");

/*all globale variable end*/
sActive.onclick=function(){
    s_active_el.style.opacity="0";
    s_active_el.classList="animate__animated animate__fadeOutUp active-box s-active";
    l_active_el.style.opacity="1";
    l_active_el.style.zIndex="1";
    l_active_el.classList="animate__animated animate__fadeInDown active-box l-active";
}
lActive.onclick=function(){
    l_active_el.style.opacity="0";
    l_active_el.classList="animate__animated animate__fadeOutUp active-box s-active";
    s_active_el.style.opacity="1";
    s_active_el.style.zIndex="1";
    s_active_el.classList="animate__animated animate__fadeInDown active-box l-active";
}
/*signup code start*/
signupBtn.onclick=function(e){
    e.preventDefault();
    if(f_name.value!="" && l_name.value!="" && s_username.value!="" && s_password.value!=""){
        if(localStorage.getItem(s_username.value)==null){
            var data={
                f_name:f_name.value,
                l_name:l_name.value,
                s_username:s_username.value,
                s_password:s_password.value
              }
              var s_string=JSON.stringify(data);
              localStorage.setItem(s_username.value,s_string)
              formData.reset("");
              s_notice.innerHTML="signup successfully done"
              s_notice.style.color="green";
              setTimeout(function(){
                s_notice.innerHTML="";
            },3000)
        }
        else{
            s_notice.innerHTML="User name already exist";
            s_notice.style.color="red";
            setTimeout(function(){
                s_notice.innerHTML="";
            },3000)
    
        }
        
    }
    else{
        s_notice.innerHTML="❌please all field!";
        s_notice.style.color="red";
        setTimeout(function(){
            s_notice.innerHTML="";
        },3000)

    }
 
}
/*signup code end*/

/* start login code*/
var l_username=document.querySelector("#username");
var l_password=document.querySelector("#password");
var loginBtn=document.querySelector(".login-btn");
var l_notice=document.querySelector("#l-notice");
var form1Data=document.querySelector("#form1-data");
loginBtn.onclick=function(e){
    e.preventDefault();
  if(l_username.value!="" && l_password.value!=""){
    if(localStorage.getItem(l_username.value)!=null){
        var data=localStorage.getItem(l_username.value);
        var obj=JSON.parse(data);
        passwor=obj.s_password;
        if(l_password.value==passwor){
           window.location="contact/contact.html";
           sessionStorage.setItem("username",l_username.value);
        }
        else{
            l_notice.innerHTML="password is not matched";
            l_notice.style.color="red";
            setTimeout(function(){
                l_notice.innerHTML=""
            },3000);
        }
    }
    else{
        l_notice.innerHTML="username not found";
        l_notice.style.color="red";
        setTimeout(function(){
            l_notice.innerHTML=""
        },3000);
    }
  }
  else{
    l_notice.innerHTML="all fiels is required";
    l_notice.style.color="red";
    setTimeout(function(){
        l_notice.innerHTML=""
    },3000);
  }
}

/* end login code*/
