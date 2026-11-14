let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let btn_create = document.getElementById('btn_create');

let tbody = document.getElementById('tbody');

// clear Data
function clearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    count.value = '';
    category.value = '';
    calcul_total()
}

// show Data
function showData(){
    let products = JSON.parse(localStorage.getItem('prodacts')) || [];
    let content_tr = '';
    for(let i = 0 ; i < products.length ; ++i){
        let obj = products[i];
        content_tr += `<tr>
                            <td>${i+1}</td>
                            <td>${obj.title}</td>
                            <td>${obj.price}</td>
                            <td>${obj.taxes}</td>
                            <td>${obj.ads}</td>
                            <td>${obj.discount}</td>
                            <td>${obj.total}</td>
                            <td>${obj.category}</td>
                            <td><button class="update_btn" onclick=updateData(${i})>UPDATE</button></td>
                            <td><button class="delete_btn" onclick=deleteData(${i})>DELETE</button></td>
                        </tr>`
    }
    tbody.innerHTML = content_tr;

    // show btn delete All
    show_btn_deleteAll();
}


// calculer price total
let result ;
function calcul_total(){
    if(price.value.length > 0){
        result = (Number(price.value) + Number(taxes.value) + Number(ads.value)) - Number(discount.value) ;
        total.innerText = `Total : ${result}`;
        total.style.backgroundColor = 'green';
    }
    else{
        total.innerText = 'Total : ';
        total.style.backgroundColor = '#ee474765';
    }  
}

price.onkeyup = function(){
    calcul_total();
}
discount.onkeyup = function(){
    calcul_total();
}
taxes.onkeyup = function(){
    calcul_total();
}
ads.onkeyup = function(){
    calcul_total();
}


// create product
function create_product(){
    if(title.value.length > 0 && price.value.length > 0 && category.value.length > 0){
        if(localStorage.prodacts == undefined){
            localStorage.prodacts = JSON.stringify([])
        }
        
        let table = JSON.parse(localStorage.prodacts);
        let i = 0 ;
        do{
            table.push({title:title.value, price:price.value, taxes:taxes.value, ads:ads.value, discount:discount.value, total:result, count:count.value, category:category.value});
            ++i;
        }while(i < +count.value);
        localStorage.prodacts = JSON.stringify(table);
    }

    showData();
    clearData();
}

btn_create.onclick = function(){
    create_product()
}





// searche
let input_search = document.getElementById('search');
let btn_search_title = document.getElementById('btn_search_title');
let btn_search_category = document.getElementById('btn_search_category');


function search(){
    let search_by ;
    if(input_search.placeholder == 'search by title'){
        search_by = 'title';
    }
    else if(input_search.placeholder == 'search'){
        input_search.placeholder = 'search by title';
        search_by = 'title';
    }
    else{
        search_by = 'category';
    }
    let content_tr = '';
    let products = JSON.parse(localStorage.getItem('prodacts')) || [];

    for(let i = 0 ; i < products.length ; ++i){
        let obj = products[i];
        if(obj[search_by].toLowerCase().includes(input_search.value.toLowerCase())){
            content_tr += `<tr>
                    <td>${i+1}</td>
                    <td>${obj.title}</td>
                    <td>${obj.price}</td>
                    <td>${obj.taxes}</td>
                    <td>${obj.ads}</td>
                    <td>${obj.discount}</td>
                    <td>${obj.total}</td>
                    <td>${obj.category}</td>
                    <td><button class="update_btn" onclick=updateData(${i})>UPDATE</button></td>
                    <td><button class="delete_btn" onclick=deleteData(${i})>DELETE</button></td>
                </tr>`
        }
    }
    tbody.innerHTML = content_tr;
}

btn_search_title.onclick = function(){
    input_search.placeholder = 'search by title';
    input_search.value = '';
    input_search.focus();
    showData();
}
btn_search_category.onclick = function(){
    input_search.placeholder = 'search by category';
    input_search.value = '';
    input_search.focus();
    showData();
}

input_search.onkeyup = function(){
    search();
}


// update
function updateData(id){
    let products = JSON.parse(localStorage.getItem('prodacts'));
    let obj = products[id];
    title.value = obj.title;
    price.value = obj.price;
    category.value = obj.category;
    calcul_total();
    count.style.opacity = 0;
    btn_create.innerText = 'UPDATE';
    btn_create.onclick = function(){
        obj.title = title.value;
        obj.price = price.value;
        obj.taxes = taxes.value;
        obj.ads = ads.value;
        obj.discount = discount.value;
        obj.category = category.value;
        calcul_total();
        obj.total = result;
        localStorage.setItem('prodacts', JSON.stringify(products));
        showData();
        clearData()

        
        btn_create.innerText = 'CREATE';
        count.style.opacity = 1;
        btn_create.onclick = create_product ;
    }
}


// Delete
function deleteData(id){
    let products = JSON.parse(localStorage.getItem('prodacts'));
    products.splice(id, 1);
    localStorage.setItem('prodacts', JSON.stringify(products));
    // showData();
    search('title');
    show_btn_deleteAll();

}


// Delete All
let btn_delet_all = document.getElementById('btn_delet_all');

function show_btn_deleteAll(){
    let prodacts = JSON.parse(localStorage.getItem('prodacts')) || [];
    let nbr_prodacts = prodacts.length;
    if(nbr_prodacts > 0){
        btn_delet_all.style.display = 'block';
        btn_delet_all.innerText = `Delete All (${nbr_prodacts})`;
    }
}

btn_delet_all.onclick = function(){
    localStorage.removeItem('prodacts');
    // Refresh Page
    location.reload();
}





showData();
