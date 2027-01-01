// Ubah daftar produk di bawah dengan produk dan tautan affiliate milikmu.
const products = [
 {name:"Tas Ransel Outdoor",category:"Outdoor",platform:"shopee",price:89000,old:149000,badge:"Pilihan Raihan",desc:"Tas praktis untuk perjalanan dan aktivitas luar ruang.",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",link:"https://shopee.co.id/"},
 {name:"Earphone Wireless",category:"Elektronik",platform:"tiktok",price:79000,old:129000,badge:"Rekomendasi",desc:"Teman mendengarkan audio sehari-hari.",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",link:"https://www.tiktok.com/shop"},
 {name:"Smartwatch Minimalis",category:"Aksesoris",platform:"shopee",price:149000,old:199000,badge:"Pilihan Raihan",desc:"Desain simpel untuk menemani aktivitas.",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",link:"https://shopee.co.id/"},
 {name:"Lampu Camping",category:"Outdoor",platform:"tiktok",price:49000,old:79000,badge:"Menarik",desc:"Perlengkapan praktis untuk kegiatan camping.",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",link:"https://www.tiktok.com/shop"},
 {name:"Sepatu Kasual",category:"Fashion",platform:"shopee",price:119000,old:159000,badge:"Pilihan Raihan",desc:"Sepatu kasual untuk kegiatan sehari-hari.",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",link:"https://shopee.co.id/"},
 {name:"Botol Minum",category:"Rumah & Dapur",platform:"tiktok",price:59000,old:89000,badge:"Praktis",desc:"Botol minum untuk menemani aktivitasmu.",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85",link:"https://www.tiktok.com/shop"}
];
let category="Semua",platform="all",query="";
const grid=document.getElementById("grid"),empty=document.getElementById("empty");
const money=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
function render(){
 let list=products.filter(p=>(category==="Semua"||p.category===category)&&(platform==="all"||p.platform===platform)&&(`${p.name} ${p.category} ${p.desc}`.toLowerCase().includes(query)));
 const sort=document.getElementById("sort").value;
 if(sort==="low")list.sort((a,b)=>a.price-b.price);
 if(sort==="high")list.sort((a,b)=>b.price-a.price);
 if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name,"id"));
 grid.innerHTML=list.map(p=>`<article class="card"><div class="photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="tag">${p.badge}</span></div><div class="details"><div class="meta"><span class="category-name">${p.category.toUpperCase()}</span><span class="platform ${p.platform}">${p.platform==="shopee"?"● Shopee":"♪ TikTok Shop"}</span></div><h3>${p.name}</h3><p class="description">${p.desc}</p><div class="price">${money(p.price)}<small>${money(p.old)}</small></div><a class="buy ${p.platform}" href="${p.link}" target="_blank" rel="noopener noreferrer">Lihat di ${p.platform==="shopee"?"Shopee":"TikTok Shop"} ↗</a></div></article>`).join("");
 empty.hidden=list.length>0;grid.hidden=list.length===0;
 document.getElementById("count").textContent=`Menampilkan ${list.length} dari ${products.length} produk`;
}
document.querySelectorAll(".category").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));render()}));
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{platform=b.dataset.platform;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()}));
document.getElementById("search").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();render()});
document.getElementById("sort").addEventListener("change",render);
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
render();
