import React, { useEffect, useMemo, useState } from "react";

const initialProducts = [
  {
    "id": 1,
    "name": "Optimum Nutrition Whey Protein",
    "brand": "Optimum Nutrition",
    "category": "Whey Protein",
    "price": 2999,
    "oldPrice": 3499,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700",
    "description": "Optimum Nutrition Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 2,
    "name": "MuscleBlaze Whey Protein",
    "brand": "MuscleBlaze",
    "category": "Whey Protein",
    "price": 3174,
    "oldPrice": 3674,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=700",
    "description": "MuscleBlaze Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 3,
    "name": "Myprotein Whey Protein",
    "brand": "Myprotein",
    "category": "Whey Protein",
    "price": 3349,
    "oldPrice": 3849,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1550572017-edd951b55104?w=700",
    "description": "Myprotein Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 4,
    "name": "AS-IT-IS Whey Protein",
    "brand": "AS-IT-IS",
    "category": "Whey Protein",
    "price": 3524,
    "oldPrice": 4024,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700",
    "description": "AS-IT-IS Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 5,
    "name": "BigMuscles Whey Protein",
    "brand": "BigMuscles",
    "category": "Whey Protein",
    "price": 3699,
    "oldPrice": 4199,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1616671276441-2f2c2f0b5b9d?w=700",
    "description": "BigMuscles Whey Protein product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 11,
    "name": "MuscleBlaze Creatine",
    "brand": "MuscleBlaze",
    "category": "Creatine",
    "price": 1499,
    "oldPrice": 1799,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=700",
    "description": "MuscleBlaze Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 12,
    "name": "Optimum Nutrition Creatine",
    "brand": "Optimum Nutrition",
    "category": "Creatine",
    "price": 1674,
    "oldPrice": 1974,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1550572017-edd951b55104?w=700",
    "description": "Optimum Nutrition Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 13,
    "name": "Myprotein Creatine",
    "brand": "Myprotein",
    "category": "Creatine",
    "price": 1849,
    "oldPrice": 2149,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700",
    "description": "Myprotein Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 14,
    "name": "GNC Creatine",
    "brand": "GNC",
    "category": "Creatine",
    "price": 2024,
    "oldPrice": 2324,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1616671276441-2f2c2f0b5b9d?w=700",
    "description": "GNC Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 15,
    "name": "AS-IT-IS Creatine",
    "brand": "AS-IT-IS",
    "category": "Creatine",
    "price": 2199,
    "oldPrice": 2499,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700",
    "description": "AS-IT-IS Creatine product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 21,
    "name": "TrueBasics Fish Oil",
    "brand": "TrueBasics",
    "category": "Fish Oil",
    "price": 899,
    "oldPrice": 1199,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1550572017-edd951b55104?w=700",
    "description": "TrueBasics Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 22,
    "name": "HK Vitals Fish Oil",
    "brand": "HK Vitals",
    "category": "Fish Oil",
    "price": 1074,
    "oldPrice": 1374,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700",
    "description": "HK Vitals Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 23,
    "name": "MuscleBlaze Fish Oil",
    "brand": "MuscleBlaze",
    "category": "Fish Oil",
    "price": 1249,
    "oldPrice": 1549,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1616671276441-2f2c2f0b5b9d?w=700",
    "description": "MuscleBlaze Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 24,
    "name": "Carbamide Forte Fish Oil",
    "brand": "Carbamide Forte",
    "category": "Fish Oil",
    "price": 1424,
    "oldPrice": 1724,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700",
    "description": "Carbamide Forte Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 25,
    "name": "HealthKart Fish Oil",
    "brand": "HealthKart",
    "category": "Fish Oil",
    "price": 1599,
    "oldPrice": 1899,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700",
    "description": "HealthKart Fish Oil product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 31,
    "name": "Centrum Vitamins",
    "brand": "Centrum",
    "category": "Vitamins",
    "price": 699,
    "oldPrice": 899,
    "rating": 4.5,
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700",
    "description": "Centrum Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 32,
    "name": "HealthKart Vitamins",
    "brand": "HealthKart",
    "category": "Vitamins",
    "price": 874,
    "oldPrice": 1074,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1616671276441-2f2c2f0b5b9d?w=700",
    "description": "HealthKart Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 33,
    "name": "HK Vitals Vitamins",
    "brand": "HK Vitals",
    "category": "Vitamins",
    "price": 1049,
    "oldPrice": 1249,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700",
    "description": "HK Vitals Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 34,
    "name": "TrueBasics Vitamins",
    "brand": "TrueBasics",
    "category": "Vitamins",
    "price": 1224,
    "oldPrice": 1424,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700",
    "description": "TrueBasics Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 35,
    "name": "GNC Vitamins",
    "brand": "GNC",
    "category": "Vitamins",
    "price": 1399,
    "oldPrice": 1599,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=700",
    "description": "GNC Vitamins product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 41,
    "name": "MuscleBlaze Pre Workout",
    "brand": "MuscleBlaze",
    "category": "Pre Workout",
    "price": 1299,
    "oldPrice": 1599,
    "rating": 4.6,
    "image": "https://images.unsplash.com/photo-1616671276441-2f2c2f0b5b9d?w=700",
    "description": "MuscleBlaze Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 42,
    "name": "GNC Pre Workout",
    "brand": "GNC",
    "category": "Pre Workout",
    "price": 1474,
    "oldPrice": 1774,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700",
    "description": "GNC Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 43,
    "name": "Myprotein Pre Workout",
    "brand": "Myprotein",
    "category": "Pre Workout",
    "price": 1649,
    "oldPrice": 1949,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700",
    "description": "Myprotein Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 44,
    "name": "BigMuscles Pre Workout",
    "brand": "BigMuscles",
    "category": "Pre Workout",
    "price": 1824,
    "oldPrice": 2124,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=700",
    "description": "BigMuscles Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 45,
    "name": "Optimum Nutrition Pre Workout",
    "brand": "Optimum Nutrition",
    "category": "Pre Workout",
    "price": 1999,
    "oldPrice": 2299,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1550572017-edd951b55104?w=700",
    "description": "Optimum Nutrition Pre Workout product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 51,
    "name": "Optimum Nutrition Mass Gainer",
    "brand": "Optimum Nutrition",
    "category": "Mass Gainer",
    "price": 2299,
    "oldPrice": 2799,
    "rating": 4.7,
    "image": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=700",
    "description": "Optimum Nutrition Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 52,
    "name": "MuscleBlaze Mass Gainer",
    "brand": "MuscleBlaze",
    "category": "Mass Gainer",
    "price": 2474,
    "oldPrice": 2974,
    "rating": 4.8,
    "image": "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700",
    "description": "MuscleBlaze Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 53,
    "name": "BigMuscles Mass Gainer",
    "brand": "BigMuscles",
    "category": "Mass Gainer",
    "price": 2649,
    "oldPrice": 3149,
    "rating": 4.2,
    "image": "https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?w=700",
    "description": "BigMuscles Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 54,
    "name": "GNC Mass Gainer",
    "brand": "GNC",
    "category": "Mass Gainer",
    "price": 2824,
    "oldPrice": 3324,
    "rating": 4.3,
    "image": "https://images.unsplash.com/photo-1550572017-edd951b55104?w=700",
    "description": "GNC Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  },
  {
    "id": 55,
    "name": "Myprotein Mass Gainer",
    "brand": "Myprotein",
    "category": "Mass Gainer",
    "price": 2999,
    "oldPrice": 3499,
    "rating": 4.4,
    "image": "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=700",
    "description": "Myprotein Mass Gainer product listing. Check the product packaging and label for ingredients, serving information and usage guidance."
  }
];
const categories = ["All Categories", "Whey Protein", "Creatine", "Fish Oil", "Vitamins", "Pre Workout", "Mass Gainer"];
const readStore = (key, fallback) => {
  try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) : fallback; }
  catch { return fallback; }
};

export default function App() {
  const [products, setProducts] = useState(() => readStore("nutricart_products", initialProducts));
  const [cart, setCart] = useState(() => readStore("nutricart_cart", []));
  const [orders, setOrders] = useState(() => readStore("nutricart_orders", []));
  const [profile, setProfile] = useState(() => readStore("nutricart_profile_"+readStore("nutricart_session", {})?.email, {name:"", email:"", phone:"", address:""}));
  const [accounts, setAccounts] = useState(() => readStore("nutricart_accounts", []));
  const [session, setSession] = useState(() => readStore("nutricart_session", null));
  const [auth, setAuth] = useState({name:"",email:"",password:""});
  const [register, setRegister] = useState(false);
  const [authError, setAuthError] = useState("");
  const [page, setPage] = useState(() => readStore("nutricart_session", null)?.role === "admin" ? "admin" : "home");
  const userOrders = orders.filter(o => o.owner === session?.email && o.owner);
  useEffect(() => localStorage.setItem("nutricart_accounts", JSON.stringify(accounts)), [accounts]);
  useEffect(() => localStorage.setItem("nutricart_session", JSON.stringify(session)), [session]);
  function authenticate(e) {
    e.preventDefault();
    const email = auth.email.trim().toLowerCase();
    const adminEmail = "admin@nutricart.com";
    let account;
    if (register) {
      if (email === adminEmail || accounts.some(a => a.email === email) || email === "user@nutricart.com") { setAuthError("Email already registered or reserved."); return; }
      if (!auth.name.trim() || auth.password.length < 6) { setAuthError("Enter your name and at least 6 password characters."); return; }
      account = {name:auth.name.trim(), email, password:auth.password, role:"user"};
      setAccounts(old => [...old, account]);
    } else {
      account = [{name:"Admin",email:adminEmail,password:"Admin@123",role:"admin"},{name:"Customer",email:"user@nutricart.com",password:"User@123",role:"user"},...accounts].find(a => a.email === email && a.password === auth.password);
      if (!account) { setAuthError("Invalid email or password."); return; }
    }
    setSession({name:account.name,email:account.email,role:account.role});
    setProfile(readStore("nutricart_profile_"+email,{name:account.name,email,phone:"",address:""}));
    setAuth({name:"",email:"",password:""}); setAuthError(""); setRegister(false);
    setPage(account.role === "admin" ? "admin" : "home");
  }
  function logout() { setSession(null); setPage("home"); setCart([]); setCustomer({name:"",phone:"",address:""}); setAuthError(""); }

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [brandFilter, setBrandFilter] = useState("All Brands");
  const [sort, setSort] = useState("popular");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [notice, setNotice] = useState("");
  const [editingId, setEditingId] = useState(null);
  const emptyForm = {name:"",brand:"",category:"Whey Protein",price:"",oldPrice:"",image:"",description:"",rating:4.5};
  const [form, setForm] = useState(emptyForm);
  const [customer, setCustomer] = useState({name:"",phone:"",address:""});
  const [payment, setPayment] = useState("UPI");

  useEffect(() => localStorage.setItem("nutricart_products", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("nutricart_cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("nutricart_orders", JSON.stringify(orders)), [orders]);
  useEffect(() => { if(session?.role === "user") localStorage.setItem("nutricart_profile_"+session.email, JSON.stringify(profile)); }, [profile,session]);

  const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
  const cartCount = cart.reduce((s,p) => s + p.quantity, 0);
  const total = cart.reduce((s,p) => s + p.price*p.quantity, 0);
  const brands = ["All Brands", ...new Set(products.map(p => p.brand).filter(Boolean))];
  const filtered = useMemo(() => products.filter(p =>
    (p.name+" "+(p.brand||"")+" "+p.category).toLowerCase().includes(search.toLowerCase()) &&
    (category === "All Categories" || p.category === category) &&
    (brandFilter === "All Brands" || p.brand === brandFilter)
  ).sort((a,b) => sort==="low" ? a.price-b.price : sort==="high" ? b.price-a.price : b.rating-a.rating), [products,search,category,brandFilter,sort]);

  function navigate(next) { if (next === "admin" && session?.role !== "admin") next = "login"; if (["user","checkout"].includes(next) && session?.role !== "user") next = session?.role === "admin" ? "admin" : "login"; setPage(next); window.scrollTo({top:0,behavior:"smooth"}); }
  function flash(message) { setNotice(message); window.setTimeout(() => setNotice(""), 2600); }
  function addToCart(product) {
    setCart(old => old.some(x=>x.id===product.id)
      ? old.map(x=>x.id===product.id?{...x,quantity:x.quantity+1}:x)
      : [...old,{...product,quantity:1}]);
    flash(`${product.name} added to your cart`);
  }
  function updateQty(id,delta) { setCart(old=>old.map(x=>x.id===id?{...x,quantity:x.quantity+delta}:x).filter(x=>x.quantity>0)); }
  function saveProduct(e) {
    e.preventDefault();
    const item = {...form,id:editingId ?? Date.now(),price:Number(form.price),oldPrice:Number(form.oldPrice||form.price),rating:Number(form.rating||4.5),image:form.image||"https://placehold.co/500x500?text=Supplement"};
    setProducts(old => editingId ? old.map(p=>p.id===editingId?item:p) : [item,...old]);
    setEditingId(null); setForm(emptyForm); flash(editingId ? "Product updated successfully" : "Product added to the store");
  }
  function editProduct(p) { setEditingId(p.id); setForm({...p}); document.getElementById("admin-product-form")?.scrollIntoView({behavior:"smooth"}); }
  function deleteProduct(id) { if(window.confirm("Delete this product from NutriCart?")) setProducts(old=>old.filter(p=>p.id!==id)); }
  function handleImage(e) {
    const file=e.target.files?.[0]; if(!file) return;
    if(!file.type.startsWith("image/")) { flash("Please choose an image file"); return; }
    if(file.size>2*1024*1024) { flash("Image must be smaller than 2 MB"); return; }
    const reader=new FileReader(); reader.onload=()=>setForm(old=>({...old,image:reader.result})); reader.readAsDataURL(file);
  }
  function placeOrder(e) {
    e.preventDefault();
    if(session?.role !== "user") { navigate("login"); return; }
    if(!/^[0-9]{10}$/.test(customer.phone)) { flash("Enter a valid 10-digit phone number"); return; }
    if(!cart.length) return;
    const order={owner:session.email,id:"NC"+Date.now(),customer:{...customer},products:[...cart],total,payment,date:new Date().toLocaleString(),status:"Confirmed"};
    setOrders(old=>[order,...old]); setCart([]); setCustomer({name:"",phone:"",address:""}); navigate("success");
  }
  const productGrid = (items) => <div className="product-grid">{items.map(p=><article className="product-card" key={p.id}>
    <div className="product-image" onClick={()=>{setSelectedProduct(p);navigate("details")}}><img src={p.image} alt={p.name}/><span className="discount-pill">{Math.max(0,Math.round((1-p.price/Math.max(p.oldPrice,1))*100))}% OFF</span></div>
    <div className="product-info"><span className="product-category">{p.category} · {p.brand}</span><h3>{p.name}</h3><p className="rating">⭐ {p.rating} / 5</p><div className="product-price"><b>{money(p.price)}</b><del>{money(p.oldPrice)}</del></div>
    <button className="primary-btn full-btn" onClick={()=>addToCart(p)}>Add to Cart</button><button className="text-btn" onClick={()=>{setSelectedProduct(p);navigate("details")}}>View Details</button></div></article>)}</div>;

  return <div className="app">
    <div className="top-strip">Big savings on your fitness essentials · Shop smart with NutriCart</div>
    <header className="navbar">
      <div className="logo" onClick={()=>navigate("home")}>✚ Nutri<span>Cart</span></div>
      <div className="search-box"><input value={search} placeholder="Search for products, brands and more..." onChange={e=>{setSearch(e.target.value);setPage("shop")}}/><button onClick={()=>navigate("shop")}>⌕</button></div>
      <nav>
        <button onClick={()=>navigate("home")}>Home</button><button onClick={()=>navigate("shop")}>Shop</button>
        {session ? <><button onClick={()=>navigate(session.role === "admin" ? "admin" : "user")}>{session.role === "admin" ? "Admin Dashboard" : "My Account"}</button><button onClick={logout}>Logout</button></> : <button onClick={()=>navigate("login")}>Login</button>}
        <button className="cart-link" onClick={()=>navigate("cart")}>🛒 Cart ({cartCount})</button>
      </nav>
    </header>

    {page==="login" && <section className="auth-section"><form className="panel auth-panel" onSubmit={authenticate}><span className="tag">NUTRICART ACCOUNT</span><h1>{register ? "Create account" : "Welcome back"}</h1><p>{register ? "Register as a customer" : "Sign in to your account"}</p>{register && <><label htmlFor="auth-name">Full name</label><input id="auth-name" required value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})}/></>}<label htmlFor="auth-email">Email</label><input id="auth-email" type="email" required autoComplete="email" value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})}/><label htmlFor="auth-password">Password</label><input id="auth-password" type="password" required autoComplete={register ? "new-password" : "current-password"} value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})}/>{authError && <p role="alert" className="auth-error">{authError}</p>}<button className="primary-btn full-btn">{register ? "Register" : "Login"}</button><button type="button" className="text-btn" onClick={()=>{setRegister(!register);setAuthError("")}}>{register ? "Already registered? Login" : "New customer? Create account"}</button></form></section>}
    {page==="home" && <>
      <section className="hero"><div className="hero-content"><span className="tag">FITNESS STARTS HERE</span><h1>Power your goals.<br/><span>Choose your nutrition.</span></h1><p>Compare trusted supplement brands, discover your favourites and shop all in one place.</p><button className="primary-btn" onClick={()=>navigate("shop")}>Explore Products →</button><div className="hero-points"><span>✓ Multiple brands</span><span>✓ Easy shopping</span><span>✓ Order tracking</span></div></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=900" alt="Fitness supplements"/></div></section>
      <section className="benefits"><div>🚚 <b>Easy Delivery</b><small>Delivery details at checkout</small></div><div>🏷️ <b>Brand Choices</b><small>Compare multiple brands</small></div><div>🔒 <b>Simple Checkout</b><small>Demo order flow</small></div><div>💬 <b>Customer Account</b><small>Manage your orders</small></div></section>
      <section className="section"><div className="section-heading"><div><h2>Shop by Category</h2><p>Find the right aisle for your fitness routine.</p></div><button onClick={()=>{setCategory("All Categories");navigate("shop")}}>View all →</button></div><div className="category-grid">{categories.slice(1).map((c,i)=><button className="category-card" key={c} onClick={()=>{setCategory(c);setBrandFilter("All Brands");navigate("shop")}}><span className="category-icon">{["💪","⚡","🐟","🌿","🔥","🏋️"][i]}</span><h3>{c}</h3><small>{products.filter(p=>p.category===c).length} products</small></button>)}</div></section>
      <section className="section"><div className="section-heading"><div><h2>Popular picks</h2><p>Explore products across our supplement range.</p></div><button onClick={()=>navigate("shop")}>Shop all →</button></div>{productGrid(products.slice(0,8))}</section>
    </>}

    {page==="shop" && <section className="section shop-layout"><aside className="filters"><h3>Categories</h3>{categories.map(c=><button key={c} className={category===c?"active-filter":""} onClick={()=>setCategory(c)}>{c}</button>)}<h3 className="filter-subtitle">Brands</h3><select value={brandFilter} onChange={e=>setBrandFilter(e.target.value)}>{brands.map(b=><option key={b}>{b}</option>)}</select><button className="clear-filter" onClick={()=>{setCategory("All Categories");setBrandFilter("All Brands");setSearch("")}}>Clear filters</button></aside>
      <div className="shop-products"><div className="section-heading"><div><h2>Explore Supplements</h2><p>{filtered.length} products found</p></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Recommended</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></div>{productGrid(filtered)}</div></section>}

    {page==="details" && selectedProduct && <section className="section detail-layout"><img src={selectedProduct.image} alt={selectedProduct.name}/><div className="detail-info"><span className="tag">{selectedProduct.brand} · {selectedProduct.category}</span><h1>{selectedProduct.name}</h1><p className="rating">⭐ {selectedProduct.rating} / 5</p><h2 className="price">{money(selectedProduct.price)}</h2><del>{money(selectedProduct.oldPrice)}</del><p>{selectedProduct.description}</p><p>Review the product label and seller information before purchase.</p><div className="detail-actions"><button className="primary-btn" onClick={()=>addToCart(selectedProduct)}>Add to Cart</button><button className="secondary-btn" onClick={()=>{setCart([{...selectedProduct,quantity:1}]);navigate("checkout")}}>Buy Now</button></div></div></section>}

    {page==="cart" && <section className="section"><h2>My Shopping Cart</h2>{!cart.length?<div className="empty-state"><h2>Your cart is empty</h2><button className="primary-btn" onClick={()=>navigate("shop")}>Start shopping</button></div>:<div className="cart-layout"><div>{cart.map(p=><div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-item-info"><h3>{p.name}</h3><small>{p.brand}</small><p>{money(p.price)}</p><div className="quantity"><button onClick={()=>updateQty(p.id,-1)}>−</button>{p.quantity}<button onClick={()=>updateQty(p.id,1)}>+</button></div></div><button className="remove-btn" onClick={()=>setCart(old=>old.filter(x=>x.id!==p.id))}>Remove</button></div>)}</div><div className="summary"><h3>Price Details</h3><p>Subtotal <b>{money(total)}</b></p><p>Delivery <b>Free</b></p><hr/><h2>Total: {money(total)}</h2><button className="primary-btn full-btn" onClick={()=>navigate("checkout")}>Proceed to Checkout →</button></div></div>}</section>}

    {page==="checkout" && session?.role === "user" && <section className="section checkout-layout"><form className="checkout-form" onSubmit={placeOrder}><h2>Delivery Details</h2><label>Full Name</label><input required value={customer.name} onChange={e=>setCustomer({...customer,name:e.target.value})}/><label>Phone Number</label><input required maxLength="10" inputMode="numeric" value={customer.phone} onChange={e=>setCustomer({...customer,phone:e.target.value.replace(/\D/g,"").slice(0,10)})}/><label>Delivery Address</label><textarea required value={customer.address} onChange={e=>setCustomer({...customer,address:e.target.value})}/><h2>Payment Method</h2>{["UPI","Credit / Debit Card","Net Banking","Cash on Delivery"].map(m=><label className="payment-option" key={m}><input type="radio" name="payment" checked={payment===m} onChange={()=>setPayment(m)}/>{m}</label>)}<button className="primary-btn full-btn" type="submit">Place Demo Order · {money(total)}</button><small className="demo-note">Demo only — no real payment is collected.</small></form><div className="summary"><h2>Order Summary</h2>{cart.map(p=><p key={p.id}>{p.name} × {p.quantity}<b>{money(p.price*p.quantity)}</b></p>)}<hr/><h2>{money(total)}</h2></div></section>}

    {page==="success" && <section className="success-page"><div className="success-icon">✓</div><h1>Order placed successfully!</h1><p>Your NutriCart demo order has been created.</p><button className="primary-btn" onClick={()=>navigate("user")}>View My Account</button><button className="secondary-btn" onClick={()=>navigate("shop")}>Continue shopping</button></section>}

    {page==="user" && session?.role === "user" && <section className="section dashboard"><div className="dashboard-heading"><div><span className="tag">CUSTOMER SPACE</span><h1>My Account</h1><p>Manage your details and keep track of your purchases.</p></div><div className="avatar">👤</div></div><div className="dashboard-stats"><div><b>{userOrders.length}</b><span>Total orders</span></div><div><b>{cartCount}</b><span>Items in cart</span></div><div><b>{money(userOrders.reduce((s,o)=>s+o.total,0))}</b><span>Total purchased</span></div></div><div className="dashboard-columns"><form className="panel" onSubmit={e=>{e.preventDefault();flash("Profile saved")}}><h2>Personal information</h2><label>Full name</label><input value={profile.name} onChange={e=>setProfile({...profile,name:e.target.value})} placeholder="Your name"/><label>Email</label><input type="email" value={profile.email} readOnly placeholder="you@example.com"/><label>Phone</label><input value={profile.phone} onChange={e=>setProfile({...profile,phone:e.target.value})} placeholder="Phone number"/><label>Address</label><textarea value={profile.address} onChange={e=>setProfile({...profile,address:e.target.value})} placeholder="Delivery address"/><button className="primary-btn">Save profile</button></form><div className="panel"><div className="section-heading"><h2>Recent orders</h2><span className="tag">ORDER HISTORY</span></div>{!userOrders.length?<div className="empty-state">Your orders will appear here after checkout.</div>:userOrders.map(o=><div className="order-card" key={o.id}><div className="order-head"><b>{o.id}</b><span className="order-status">{o.status}</span></div><p>{o.date}</p><p>{o.products.map(x=>`${x.name} × ${x.quantity}`).join(", ")}</p><strong>{money(o.total)}</strong></div>)}</div></div></section>}

    {page==="admin" && session?.role === "admin" && <section className="section dashboard"><div className="dashboard-heading"><div><span className="tag">STORE MANAGEMENT</span><h1>Admin Dashboard</h1><p>Manage catalogue items and monitor incoming demo orders.</p></div><div className="avatar">⚙️</div></div><div className="dashboard-stats"><div><b>{products.length}</b><span>Total products</span></div><div><b>{orders.length}</b><span>Orders received</span></div><div><b>{money(orders.reduce((s,o)=>s+o.total,0))}</b><span>Demo sales value</span></div></div>
      <div className="panel admin-form-panel" id="admin-product-form"><h2>{editingId?"Edit product":"Add a new product"}</h2><form className="admin-form" onSubmit={saveProduct}><div><label>Product name</label><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Gold Standard Whey"/></div><div><label>Brand</label><input required value={form.brand} onChange={e=>setForm({...form,brand:e.target.value})} placeholder="Brand name"/></div><div><label>Category</label><select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.slice(1).map(c=><option key={c}>{c}</option>)}</select></div><div><label>Selling price (₹)</label><input required type="number" min="1" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></div><div><label>MRP (₹)</label><input type="number" min="0" value={form.oldPrice} onChange={e=>setForm({...form,oldPrice:e.target.value})}/></div><div><label>Rating (0–5)</label><input type="number" min="0" max="5" step=".1" value={form.rating} onChange={e=>setForm({...form,rating:e.target.value})}/></div><div className="wide-field"><label>Image URL (optional)</label><input value={form.image?.startsWith("data:")?"":form.image} onChange={e=>setForm({...form,image:e.target.value})} placeholder="Paste an image URL"/></div><div className="wide-field"><label>Or upload image (max 2 MB)</label><input type="file" accept="image/*" onChange={handleImage}/>{form.image&&<img className="image-preview" src={form.image} alt="Product preview"/>}</div><div className="wide-field"><label>Description</label><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Product description"/></div><div className="wide-field form-actions"><button className="primary-btn">{editingId?"Save changes":"Add product to store"}</button>{editingId&&<button type="button" className="secondary-btn" onClick={()=>{setEditingId(null);setForm(emptyForm)}}>Cancel edit</button>}</div></form></div>
      <div className="panel"><div className="section-heading"><h2>Manage products</h2><span>{products.length} listings</span></div><div className="admin-list">{products.map(p=><div className="admin-product" key={p.id}><img src={p.image} alt={p.name}/><div className="admin-product-info"><b>{p.name}</b><small>{p.brand} · {p.category}</small><strong>{money(p.price)}</strong></div><button className="secondary-btn small-btn" onClick={()=>editProduct(p)}>Edit</button><button className="remove-btn" onClick={()=>deleteProduct(p.id)}>Delete</button></div>)}</div></div>
      <div className="panel"><h2>Customer orders</h2>{!orders.length?<p className="muted">No orders yet.</p>:orders.map(o=><div className="order-card" key={o.id}><div className="order-head"><b>{o.id} · {o.customer.name}</b><strong>{money(o.total)}</strong></div><p>{o.customer.phone} · {o.date}</p><p>{o.products.map(x=>`${x.name} × ${x.quantity}`).join(", ")}</p><select value={o.status} onChange={e=>setOrders(old=>old.map(x=>x.id===o.id?{...x,status:e.target.value}:x))}><option>Confirmed</option><option>Packed</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select></div>)}</div>
    </section>}

    {notice&&<div className="toast">✓ {notice}</div>}
    <footer className="footer"><h2>✚ NutriCart</h2><p>Your Health. Your Fitness. Your NutriCart.</p><p>© 2026 NutriCart · Frontend demo store</p><small>Demo checkout only. Not connected to live payments or a shared database.</small></footer>
  </div>;
}
