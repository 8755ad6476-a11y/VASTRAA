let cart=0;
const cartBox=document.getElementById("cart");

function addCart(){
 cart++;
 cartBox.innerText=cart;
}

function pay(price){
 new Razorpay({
  key:"rzp_test_YourKeyHere",
  amount:price*100,
  currency:"INR",
  name:"VASTRAA Fashion",
  handler:()=>alert("Payment Successful")
 }).open();
}

// Trending Products
const base=[
{cat:"Men",name:"Men Casual Shirt",old:1599,price:1299,img:"https://images.unsplash.com/photo-1521334884684-d80222895322",review:"⭐⭐⭐⭐☆ (148)",delivery:"3–5 Days",ret:true},
{cat:"Women",name:"Women Stylish Dress",old:2699,price:2199,img:"https://images.unsplash.com/photo-1483985988355-763728e1935b",review:"⭐⭐⭐⭐⭐ (96)",delivery:"3–5 Days",ret:true},
{cat:"Kids",name:"Kids Wear Combo",old:1099,price:899,img:"https://images.unsplash.com/photo-1602810316657-b9c9a6bde6b4",review:"⭐⭐⭐⭐☆ (72)",delivery:"5–7 Days",ret:false}
];

let products=[];
for(let i=0;i<20;i++) products=products.concat(base);

function show(list){
 document.getElementById("products").innerHTML="";
 list.forEach(p=>{
 document.getElementById("products").innerHTML+=`
 <div class="card">
 <span class="sale">SALE</span>
 <img src="${p.img}">
 <h4>${p.name}</h4>
 <div class="price">
 <span class="old">₹${p.old}</span>
 <span class="new"> ₹${p.price}</span>
 </div>
 <div class="info">
 ${p.review}<br>
 🚚 ${p.delivery}<br>
 ${p.ret?"🔁 7 Days Return":"❌ Non-Returnable"}
 </div>
 <button onclick="addCart()">Add to Cart</button>
 <a class="whatsapp" href="https://wa.me/917973790171?text=Order%20${p.name}%20₹${p.price}">Order on WhatsApp</a>
 <button class="pay" onclick="pay(${p.price})">Pay Online</button>
 </div>`;
 });
}

function filter(cat){
 if(cat==="All") show(products);
 else show(products.filter(p=>p.cat===cat));
}

show(products);

// Customer Details Form
function sendOrder(){
 let msg =
 "Name: "+name.value+
 "%0AMobile: "+mobile.value+
 "%0AAddress: "+address.value+
 "%0APincode: "+pincode.value+
 "%0ACity: "+city.value+
 "%0AState: "+state.value;

 window.open(
 "https://wa.me/917973790171?text="+msg,
 "_blank"
 );
}
