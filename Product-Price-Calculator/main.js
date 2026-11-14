
let entree_btn = document.getElementById('btn_entree');
let final_price = document.getElementById('finale_price');



entree_btn.onclick = function(){
    let price = Number(document.getElementById('price').value);
    let taxes = Number(document.getElementById('taxes').value);
    let ads = Number(document.getElementById('ads').value);

    if (price != 0) {
        taxes_en_$ = price * (taxes / 100);

        let result = price + taxes_en_$ + ads ;
    
        final_price.value = result ;
    }
    final_price.style.backgroundColor = '#5cc05c';
    final_price.style.color = '#fff';

    
}



