let btnNext = document.querySelector('.next');
let btnBack = document.querySelector('.back');

let list = document.querySelector('.container .list');
let thumbnail = document.querySelector('.thumbnail');
let container = document.querySelector('.container');

btnNext.onclick = () => MoveItemsOnClick('next');
btnBack.onclick = () => MoveItemsOnClick('back');

function MoveItemsOnClick(type) {
    let listItems = document.querySelectorAll('.list .list-item');
    let thumbItems = document.querySelectorAll('.thumbnail .thumb-item');

    if (type === 'next') {
        list.appendChild(listItems[0]);
        thumbnail.appendChild(thumbItems[0]);
        container.classList.add('next');
    } else {
        list.prepend(listItems[listItems.length - 1]);
        thumbnail.prepend(thumbItems[thumbItems.length - 1]);
        container.classList.add('back');
    }



    setTimeout(() => {


        container.classList.remove('next')
        container.classList.remove('back')}
        
        ,3000);
    

}
