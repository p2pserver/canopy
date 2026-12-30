const searchInput=document.getElementById('searchProducts');
const filterSidebar=document.getElementById('filterSidebar');
const filterToggle=document.getElementById('filterToggle');
const clearFilters=document.getElementById('clearFilters');
const sortSelect=document.getElementById('sortProducts');
const productGrid=document.getElementById('productGrid');
const resultCount=document.getElementById('resultCount');
const emptyState=document.getElementById('emptyState');
const toast=document.getElementById('marketToast');
const cartCount=document.getElementById('cartCount');
const maxPrice=document.getElementById('maxPrice');
const priceValue=document.getElementById('priceValue');
let cart=0;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove('show'),2200)}
function checkedValues(name){return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(input=>input.value)}
function filterProducts(){
 const query=searchInput.value.trim().toLowerCase(),categories=checkedValues('category'),stores=checkedValues('store'),deals=checkedValues('deal'),cap=Number(maxPrice.value);
 const cards=[...productGrid.querySelectorAll('.product-card')];
 cards.forEach(card=>{const text=`${card.dataset.name} ${card.dataset.category} ${card.dataset.store}`.toLowerCase();const cardDeals=(card.dataset.deals||'').split(',').filter(Boolean);const match=text.includes(query)&&(!categories.length||categories.includes(card.dataset.category))&&(!stores.length||stores.includes(card.dataset.store))&&(!deals.length||deals.some(d=>cardDeals.includes(d)))&&Number(card.dataset.price)<=cap;card.hidden=!match});
 const visible=cards.filter(card=>!card.hidden),sort=sortSelect.value;
 visible.sort((a,b)=>sort==='price-low'?Number(a.dataset.price)-Number(b.dataset.price):sort==='price-high'?Number(b.dataset.price)-Number(a.dataset.price):sort==='name'?a.dataset.name.localeCompare(b.dataset.name):cards.indexOf(a)-cards.indexOf(b)).forEach(card=>productGrid.appendChild(card));
 resultCount.textContent=`Showing ${visible.length} of ${cards.length} items near your address`;emptyState.hidden=visible.length!==0;
}
searchInput.addEventListener('input',filterProducts);
document.querySelectorAll('input[name="category"],input[name="store"],input[name="deal"]').forEach(input=>input.addEventListener('change',filterProducts));
sortSelect.addEventListener('change',filterProducts);maxPrice.addEventListener('input',()=>{priceValue.textContent=maxPrice.value==50?'$50+':`$${maxPrice.value}`;filterProducts()});
clearFilters.addEventListener('click',()=>{document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(input=>input.checked=false);searchInput.value='';maxPrice.value=50;priceValue.textContent='$50+';sortSelect.value='featured';filterProducts()});
filterToggle.addEventListener('click',()=>{const open=filterSidebar.classList.toggle('open');filterToggle.setAttribute('aria-expanded',String(open))});
document.getElementById('applyFilters').addEventListener('click',()=>{filterProducts();filterSidebar.classList.remove('open');filterToggle.setAttribute('aria-expanded','false')});
document.getElementById('locationForm').addEventListener('submit',event=>{event.preventDefault();const value=document.getElementById('deliveryAddress').value.trim();notify(value?`Delivery location set to ${value}`:'Enter a delivery address first.')});
document.querySelectorAll('.add-button').forEach(button=>button.addEventListener('click',()=>{cart++;cartCount.textContent=cart;notify(`${button.closest('.product-card').dataset.name} added to your cart.`)}));
document.getElementById('checkoutButton').addEventListener('click',()=>notify(cart?`Your demo cart has ${cart} item${cart===1?'':'s'}. Connect a retailer to check out.`:'Your cart is empty. Add an item to get started.'));
document.getElementById('cartButton').addEventListener('click',()=>notify(cart?`Your cart has ${cart} item${cart===1?'':'s'}.`:'Your cart is empty.'));
document.getElementById('accountButton').addEventListener('click',()=>notify('Sign-in will be available when accounts are connected.'));
filterProducts();
