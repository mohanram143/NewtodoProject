let inputName = document.getElementById('name');
let age = document.getElementById('age');
let email = document.getElementById('email');
let password = document.getElementById('password');
let button = document.getElementById('button')
let todoList = document.getElementById('todoList')

let todos = [];

button.addEventListener('click', ()=>{
    let users = {
        names:inputName.value,
        age : age.value,
        email:email.value,
        password:password.value,


    }    
    todos.push(users);
    addTodo(users);
    
    inputName.value='',
    age.value='',
    email.value= '',
    password.value= ''

})

function addTodo(users){
    let para = document.createElement('p');
    para.innerText = `NAME:${users.names}, AGE:${users.age}, EMAIL:${users.email}, PASSWORD:${users.password} `;
    todoList.appendChild(para);

    //editbutton
    let editBtn = document.createElement('button')
    editBtn.innerText = "EDIT";
    todoList.appendChild(editBtn);

    //onclick
    editBtn.onclick = function(){
    let newText = prompt("ENTER A EDIT TEXT",para.firstChild.textContent)
    if(newText !== null ){
        para.firstChild.textContent = newText + "";

    }
    }
    para.appendChild(editBtn);
    todoList.appendChild(para);

    // delbtn
    let delBtn = document.createElement('button')
    delBtn.innerText = "DELETE";

    //onclick
    delBtn.onclick = function(){
        para.remove()
    }
    para.appendChild(delBtn);
    todoList.appendChild(para);

}



























// let input = document.getElementById('input');
// let button = document.getElementById('button');
// let todoList = document.getElementById('todoList');

// let todos = [];

// button.addEventListener('click', ()=>{
//     todos.push(input.value);
//     addTodo(input.value);
//     input.value =''

// })
// function addTodo(getedTodoValue){
//     let para = document.createElement('p');
//     para.innerText = getedTodoValue;
//     todoList.appendChild(para)

//     //edit button
//     let editBtn = document.createElement('button')
//     editBtn.innerText = "EDIT"
//     editBtn.style.backgroundColor = "green"
//     //onclick
//     editBtn.onclick = function (){
//         let newValue =  prompt('edit button',para.firstChild.textContent)
//         if (newValue !== null ){
//             para.firstChild.textContent = newValue + "";
//         }
//     }
//     para.appendChild(editBtn);
//     todoList.appendChild(para)

//     // delete button
//     let delBtn =  document.createElement('button')
//     delBtn.innerText = "DELETE";
//     delBtn.style.backgroundColor = "red"

//     // onclick
//      delBtn.onclick = function(){
//         para.remove();
//      }

//      para.appendChild(delBtn);
//      todoList.appendChild(para)
// }