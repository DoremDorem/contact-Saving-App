// start logout coding
var welcome_el=document.querySelector("#welcome");
var username=sessionStorage.getItem("username");
if(username==null){
    document.body.innerHTML="<h1>Illegal Action Perform</h1>";
    document.body.classList.add('illigal');
}
var logout_btn=document.querySelector("#logout-btn");
logout_btn.onclick=function(){
    window.location="../index.html";
    sessionStorage.removeItem("username");
}

var user_data=JSON.parse(localStorage.getItem(username));
welcome_el.innerHTML="Welcome Mr/Mrs"+" "+user_data.f_name+" "+user_data.l_name;

// start contact list coding

var create_btn=document.querySelector(".create-btn");
var update_btn=document.querySelector(".update-btn");
var contact_detail=document.querySelector(".contact-details");
var input_name=document.querySelector(".name");
var input_number=document.querySelector(".number");

create_btn.onclick=function(e){
    e.preventDefault();
    if(input_name.value!="" && input_number.value!=""){
        newContactApp();
        updateLocalStorage();
    }
    else{
        alert("input field is Emputy");
    }
}

if(localStorage.getItem(username+"_list")!=null){
    var arry_list=JSON.parse(localStorage.getItem(username+"_list"));
    arry_list.forEach(task=>{
    newContactApp(task);
})
}


function newContactApp(task){
    var i;
    var name=input_name.value;
    var number=input_number.value;
    if(task){
        name=task.co_name;
        number=task.co_number;
    }
    var accordion=document.createElement("DIV");
    accordion.classList="accordion mb-3";

    var all_accordion=contact_detail.getElementsByClassName("accordion");
    for(i=0;i<all_accordion.length;i++){

    }
    var accordion_item=document.createElement("DIV");
    accordion_item.classList="accordion-item";
    accordion.append(accordion_item);
    var accordion_header=document.createElement("H5");
    accordion_header.classList="accordion-header";
    accordion_item.append(accordion_header);
    var button=document.createElement("BUTTON");
    button.classList="accordion-button";
    button.innerText=name;
    button.setAttribute("data-bs-toggle","collapse");
    button.setAttribute("data-bs-target","#collapse-"+i);
    accordion_header.append(button);
    var accordion_collapse=document.createElement("DIV");
    accordion_collapse.classList="accordion-collapse collapse";
    accordion_collapse.id="collapse-"+i;
    accordion_item.append(accordion_collapse);
    var accordion_body=document.createElement("accordion-body");
    accordion_body.classList="accordion-body";
    accordion_collapse.append(accordion_body);
    var row=document.createElement("DIV");
    row.classList="row";
    accordion_body.append(row);
    var col_one=document.createElement("DIV");
    col_one.classList="col-md-6";
    row.append(col_one);
    var h5=document.createElement("H5");
    col_one.append(h5);
    h5.innerText=name;
    h5.id="contact"+i;
    h5.style.margin="8px";
    var p=document.createElement("P");
    col_one.append(p);
    p.innerText=number;
    p.style.margin="8px"
    var col_two=document.createElement("DIV");
    col_two.classList="col-md-6 d-flex justify-content-around align-items-center position-relative";
    col_two.innerHTML='<i class="fa-regular fa-message"></i><i class="fa-solid fa-square-phone"></i><i class="fa-solid fa-ellipsis-vertical op-btn"></i>';
    row.append(col_two);
    var option_box=document.createElement("DIV");
    option_box.classList="option-box";
    option_box.innerHTML='<i class="fa fa-edit text-primary"></i><i class="fa fa-trash text-danger mt-2"></i>';
    col_two.append(option_box);
    contact_detail.append(accordion);
    input_name.value="";
    input_number.value="";

      var i_tag=option_box.getElementsByTagName("I");
      //start update coding
        i_tag[0].onclick=function(){
        var parent=this.parentElement.parentElement.parentElement;
        var h5=parent.getElementsByTagName("H5");
        var p=parent.getElementsByTagName("P");
        var edited_name=h5[0].innerHTML;
        var edited_co=p[0].innerHTML;
        input_name.value=edited_name;
        input_number.value=edited_co;
        input_name.focus();
        create_btn.classList.add("d-none");
        update_btn.classList.remove("d-none");
        update_btn.onclick=function(){
            var id=h5[0].getAttribute("id").replace("contact","");
            var co_name=input_name.value;
            var co_number=input_number.value;
            updateLocalStorage(co_name,co_number,id);
        }
        updateLocalStorage();
        }
      //end update code
      //start delete coding
      i_tag[1].onclick=function(){
        var cnf=window.confirm("do you want to delete contact");
        if(cnf){
            accordion.remove();
            updateLocalStorage();
        }
        else{
            alert("your data is safe");
        }
      }
    //option box coding
    var op_btn=document.querySelectorAll(".op-btn");
    for(i=0;i<op_btn.length;i++){
        op_btn[i].onclick=function(e){
            e.preventDefault();
            var parent=this.parentElement;
            var op_box=parent.querySelector(".option-box");
            op_box.classList.toggle("active");
        }
    }
}
function updateLocalStorage(co_name,co_number,id){
    if(co_name!="" && co_number!=""){
        arry_list[id]={
            co_name:co_name,
            co_number:co_number
        }
     }
    
        var accordion_el=contact_detail.querySelectorAll(".accordion");
        var i;
        arry_list=[];
        for(i=0;i<accordion_el.length;i++){
            var h5=accordion_el[i].getElementsByTagName("H5");
            var p=accordion_el[i].getElementsByTagName("P");
            arry_list.push({
                co_name:h5[1].innerHTML,
                co_number:p[0].innerHTML,
            });
        }
     
    localStorage.setItem(username+"_list",JSON.stringify(arry_list));
    
}