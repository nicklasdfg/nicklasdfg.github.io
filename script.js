const products=[...document.querySelectorAll('.product-card')];
const filters=[...document.querySelectorAll('.filter')];
const cartPanel=document.getElementById('cartPanel');
const backdrop=document.getElementById('backdrop');
const cartCount=document.getElementById('cartCount');
const cartItems=document.getElementById('cartItems');
const cartSubtotal=document.getElementById('cartSubtotal');
let cart=JSON.parse(localStorage.getItem('nicklasdfg-cart')||'[]');

filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;products.forEach(p=>p.classList.toggle('hidden',f!=='all'&&p.dataset.category!==f));}));

document.querySelectorAll('.add-cart').forEach(btn=>btn.addEventListener('click',e=>{const p=e.target.closest('.product-card');cart.push({name:p.dataset.name,price:Number(p.dataset.price)});saveCart();renderCart();openCart();}));

function saveCart(){localStorage.setItem('nicklasdfg-cart',JSON.stringify(cart));}
function renderCart(){cartCount.textContent=cart.length;if(!cart.length){cartItems.innerHTML='<p class="empty-cart">Your cart is empty.</p>';cartSubtotal.textContent='$0';return;}cartItems.innerHTML=cart.map((item,i)=>`<div class="cart-item"><div><strong>${item.name}</strong><small>$${item.price.toLocaleString()}</small></div><button class="remove-item" data-i="${i}">Remove</button></div>`).join('');cartSubtotal.textContent='$'+cart.reduce((s,i)=>s+i.price,0).toLocaleString();document.querySelectorAll('.remove-item').forEach(b=>b.onclick=()=>{cart.splice(Number(b.dataset.i),1);saveCart();renderCart();});}
function openCart(){cartPanel.classList.add('open');backdrop.classList.add('show');cartPanel.setAttribute('aria-hidden','false');}
function closeCart(){cartPanel.classList.remove('open');backdrop.classList.remove('show');cartPanel.setAttribute('aria-hidden','true');}
document.getElementById('cartButton').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;backdrop.onclick=closeCart;
document.getElementById('checkoutDemo').onclick=()=>alert('Demo checkout only. Connect a real payment provider before accepting orders.');

const searchOverlay=document.getElementById('searchOverlay');const searchInput=document.getElementById('searchInput');const searchResults=document.getElementById('searchResults');
document.getElementById('searchToggle').onclick=()=>{searchOverlay.classList.add('show');searchOverlay.setAttribute('aria-hidden','false');setTimeout(()=>searchInput.focus(),100)};
document.getElementById('closeSearch').onclick=()=>{searchOverlay.classList.remove('show');searchOverlay.setAttribute('aria-hidden','true')};
searchOverlay.addEventListener('click',e=>{if(e.target===searchOverlay)document.getElementById('closeSearch').click()});
searchInput.addEventListener('input',()=>{const q=searchInput.value.toLowerCase().trim();if(!q){searchResults.innerHTML='';return;}const hits=products.filter(p=>(p.dataset.name+' '+p.dataset.category+' '+p.textContent).toLowerCase().includes(q));searchResults.innerHTML=hits.length?hits.map(p=>`<a class="search-result" href="#products" onclick="document.getElementById('closeSearch').click()"><span>${p.dataset.name}</span><strong>$${Number(p.dataset.price).toLocaleString()}</strong></a>`).join(''):'<p>No matching products found.</p>';});

document.getElementById('menuButton').onclick=()=>document.getElementById('mobileNav').classList.toggle('open');document.querySelectorAll('#mobileNav a').forEach(a=>a.onclick=()=>document.getElementById('mobileNav').classList.remove('open'));
document.getElementById('contactForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('formStatus').textContent='Demo request captured locally — connect your official form service before launch.';e.target.reset();});
renderCart();
