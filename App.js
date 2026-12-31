import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator, Image, KeyboardAvoidingView, Platform, Pressable,
  SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, View
} from "react-native";

const API = (process.env.EXPO_PUBLIC_API_URL || "https://hare-krishna-group-api-c39y.onrender.com").replace(/\/$/, "");
const C = {
  bg:"#08080D", panel:"#171720", panel2:"#20202B", purple:"#8B5CF6",
  teal:"#20D6C2", gold:"#E7C77A", text:"#F5F5F7", muted:"#A0A0AF",
  line:"#2A2A36", red:"#F87171", green:"#4ADE80"
};
const CATEGORIES = [
  {name:"Poultry Medicine",icon:"✚",sub:"Health & care"},
  {name:"Poultry Feeds",icon:"🐔",sub:"Feed & nutrition"},
  {name:"Cattle Medicine",icon:"✚",sub:"Animal health"},
  {name:"Cattle Feeds",icon:"🐄",sub:"Dairy nutrition"},
  {name:"Cement",icon:"▥",sub:"Construction"},
  {name:"Eggs",icon:"🥚",sub:"Fresh farm eggs"}
];
const money = n => "₹" + Number(n || 0).toLocaleString("en-IN",{minimumFractionDigits:2,maximumFractionDigits:2});
const clean = v => String(v ?? "").trim();

function Action({label,onPress,secondary=false,disabled=false,small=false}) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled}
    style={[styles.action,secondary&&styles.actionSecondary,disabled&&{opacity:.45},small&&{paddingVertical:9,paddingHorizontal:12}]}>
    <Text style={[styles.actionText,secondary&&{color:C.text},small&&{fontSize:12}]}>{label}</Text>
  </Pressable>;
}
function Field({label,value,onChangeText,placeholder,multiline=false,keyboardType="default"}) {
  return <View style={{marginBottom:13}}>
    <Text style={styles.fieldLabel}>{label}</Text>
    <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder}
      placeholderTextColor="#777786" multiline={multiline} keyboardType={keyboardType}
      style={[styles.input,multiline&&{minHeight:86,textAlignVertical:"top"}]}/>
  </View>;
}
function ProductCard({item,onOpen,onAdd}) {
  return <View style={styles.product}>
    <Pressable onPress={onOpen} style={styles.productImage}>
      {item.image_url ? <Image source={{uri:item.image_url}} style={styles.image} resizeMode="contain"/> :
        <Text style={{fontSize:42,color:C.teal}}>✦</Text>}
      {Number(item.stock)<=5 && <View style={styles.stockPill}><Text style={styles.stockText}>{item.stock>0?"LOW STOCK":"OUT OF STOCK"}</Text></View>}
    </Pressable>
    <Pressable onPress={onOpen} style={{gap:5}}>
      <Text numberOfLines={2} style={styles.productName}>{item.name}</Text>
      <Text style={styles.muted}>{item.product_type || item.category}</Text>
      <Text style={styles.price}>{money(item.price)} <Text style={styles.unit}>/ {item.unit || "unit"}</Text></Text>
    </Pressable>
    <Action small label="＋ Add to cart" onPress={onAdd} disabled={Number(item.stock)<=0}/>
  </View>;
}

export default function App() {
  const [products,setProducts]=useState([]);
  const [loading,setLoading]=useState(true);
  const [apiError,setApiError]=useState("");
  const [category,setCategory]=useState("All");
  const [query,setQuery]=useState("");
  const [screen,setScreen]=useState("Home");
  const [selected,setSelected]=useState(null);
  const [cart,setCart]=useState({});
  const [customer,setCustomer]=useState({name:"",phone:"",address:"",notes:""});
  const [sending,setSending]=useState(false);
  const [notice,setNotice]=useState("");

  const load=async()=>{
    setLoading(true);setApiError("");
    try{
      const r=await fetch(API+"/products");
      if(!r.ok) throw new Error("Catalogue service returned "+r.status);
      const data=await r.json();
      setProducts(Array.isArray(data)?data:[]);
    }catch(e){setApiError("We couldn't load the live catalogue. Check your connection and try again.");}
    finally{setLoading(false);}
  };
  useEffect(()=>{load();},[]);
  const visible=useMemo(()=>products.filter(p=>
    (category==="All"||p.category.toLowerCase()===category.toLowerCase()) &&
    (!query||[p.name,p.category,p.product_type,p.description].join(" ").toLowerCase().includes(query.toLowerCase()))
  ),[products,category,query]);
  const cartItems=Object.entries(cart).map(([id,qty])=>({item:products.find(p=>p.id===id),qty})).filter(x=>x.item);
  const count=cartItems.reduce((n,x)=>n+x.qty,0);
  const total=cartItems.reduce((n,x)=>n+Number(x.item.price)*x.qty,0);
  const add=p=>{setCart(old=>({...old,[p.id]:Math.min((old[p.id]||0)+1,Number(p.stock))}));setNotice(p.name+" added to cart");};
  const change=(id,delta)=>setCart(old=>{const next={...old},p=products.find(x=>x.id===id),v=(next[id]||0)+delta;if(v<=0)delete next[id];else next[id]=Math.min(v,Number(p?.stock||v));return next;});
  const placeOrder=async()=>{
    if(!clean(customer.name)||!clean(customer.phone)||!clean(customer.address)){setNotice("Please enter your name, phone number and delivery address.");return;}
    if(!/^[0-9+() -]{8,20}$/.test(customer.phone)){setNotice("Please enter a valid phone number.");return;}
    setSending(true);setNotice("");
    try{
      const r=await fetch(API+"/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        customer_name:customer.name,phone:customer.phone,address:customer.address,notes:customer.notes,
        items:cartItems.map(x=>({product_id:x.item.id,quantity:x.qty}))
      })});
      const data=await r.json();
      if(!r.ok)throw new Error(data.detail||"Order request failed");
      setCart({});setCustomer({name:"",phone:"",address:"",notes:""});
      setNotice("Order request #"+data.id+" received. The team will contact you to confirm availability and delivery.");
      setScreen("Home");await load();
    }catch(e){setNotice(e.message||"Unable to submit order. Please try again.");}
    finally{setSending(false);}
  };

  const header=<View style={styles.header}>
    <View style={styles.brandRow}>
      <View style={styles.logo}><Text style={{color:C.gold,fontWeight:"900",fontSize:19}}>HK</Text></View>
      <View style={{flex:1}}>
        <Text style={styles.brand}>PALAMANER</Text>
        <Text style={styles.brandSub}>HARIKRISHNA GROUP</Text>
      </View>
      <Pressable onPress={()=>setScreen("Cart")} style={styles.cartButton}>
        <Text style={{fontSize:20}}>🛒</Text>
        {count>0&&<View style={styles.cartBadge}><Text style={styles.cartBadgeText}>{count}</Text></View>}
      </Pressable>
    </View>
    <View style={styles.search}>
      <Text style={{fontSize:17,color:C.muted}}>⌕</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search feeds, medicines, cement, eggs..." placeholderTextColor="#858593" style={styles.searchInput}/>
      {!!query&&<Pressable onPress={()=>setQuery("")}><Text style={{color:C.teal,fontWeight:"700"}}>Clear</Text></Pressable>}
    </View>
    <View style={styles.location}><Text style={{color:C.teal}}>⌖</Text><Text style={styles.locationText}>Delivery availability depends on your PIN code</Text></View>
  </View>;

  const bottom=<View style={styles.bottom}>
    {[["Home","⌂"],["Categories","▦"],["Cart","🛒"],["Account","◉"]].map(([name,icon])=><Pressable key={name} onPress={()=>setScreen(name)} style={styles.tab}>
      <Text style={{fontSize:19,color:screen===name?C.teal:C.muted}}>{icon}</Text>
      <Text style={[styles.tabText,screen===name&&{color:C.teal}]}>{name}</Text>
    </Pressable>)}
  </View>;

  const home=<>
    <View style={styles.hero}>
      <View style={{flex:1}}>
        <Text style={styles.eyebrow}>YOUR FARM & BUSINESS PARTNER</Text>
        <Text style={styles.heroTitle}>Essentials for{"\n"}everyday growth.</Text>
        <Text style={styles.heroCopy}>Farm supplies, animal care, construction essentials and more — in one place.</Text>
        <Action small label="Explore products  →" onPress={()=>{setCategory("All");setScreen("Categories");}}/>
      </View>
      <View style={styles.heroOrb}><Text style={{fontSize:42}}>🌾</Text></View>
    </View>
    {!!notice&&<Pressable onPress={()=>setNotice("")} style={styles.notice}><Text style={styles.noticeText}>{notice}  ×</Text></Pressable>}
    <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Shop by category</Text><Text style={styles.muted}>Six focused product departments</Text></View><Pressable onPress={()=>setScreen("Categories")}><Text style={styles.link}>View all →</Text></Pressable></View>
    <View style={styles.categoryGrid}>{CATEGORIES.map(cat=><Pressable key={cat.name} onPress={()=>{setCategory(cat.name);setScreen("Categories");}} style={styles.categoryCard}>
      <View style={styles.categoryIcon}><Text style={{fontSize:23}}>{cat.icon}</Text></View><Text style={styles.categoryName}>{cat.name}</Text><Text style={styles.categorySub}>{cat.sub}</Text>
    </Pressable>)}</View>
    <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>{category==="All"?"Available products":"Products"}</Text><Text style={styles.muted}>Live catalogue from the company</Text></View><Text style={styles.count}>{visible.length} items</Text></View>
    {loading?<ActivityIndicator color={C.teal} style={{margin:30}}/>:apiError?<View style={styles.empty}><Text style={styles.emptyTitle}>Catalogue unavailable</Text><Text style={styles.muted}>{apiError}</Text><Action small label="Retry" onPress={load}/></View>:visible.length===0?<View style={styles.empty}><Text style={styles.emptyIcon}>◌</Text><Text style={styles.emptyTitle}>{query?"No matching products":"Products are being prepared"}</Text><Text style={styles.muted}>{query?"Try another product name or clear your search.":"The company has not published verified products yet. Please check back soon."}</Text></View>:
      <View style={styles.productGrid}>{visible.slice(0,12).map(p=><ProductCard key={p.id} item={p} onOpen={()=>{setSelected(p);setScreen("Detail");}} onAdd={()=>add(p)}/>)}</View>}
  </>;

  const categoriesScreen=<>
    <Text style={styles.pageTitle}>All categories</Text><Text style={styles.muted}>Choose a department to explore its catalogue.</Text>
    <View style={{gap:10,marginTop:18}}>{CATEGORIES.map(cat=><Pressable key={cat.name} onPress={()=>{setCategory(cat.name);setScreen("Home");}} style={styles.categoryWide}>
      <View style={styles.categoryIcon}><Text style={{fontSize:23}}>{cat.icon}</Text></View><View style={{flex:1}}><Text style={styles.categoryName}>{cat.name}</Text><Text style={styles.categorySub}>{cat.sub}</Text></View><Text style={styles.link}>Explore →</Text>
    </Pressable>)}</View>
  </>;

  const detail=<>
    <Pressable onPress={()=>setScreen("Home")}><Text style={styles.link}>← Back to shopping</Text></Pressable>
    {selected&&<View style={styles.detailCard}>
      <View style={styles.detailImage}>{selected.image_url?<Image source={{uri:selected.image_url}} style={styles.image} resizeMode="contain"/>:<Text style={{fontSize:70,color:C.teal}}>✦</Text>}</View>
      <Text style={styles.eyebrow}>{selected.category}</Text><Text style={styles.detailTitle}>{selected.name}</Text>
      <Text style={styles.priceLarge}>{money(selected.price)} <Text style={styles.unit}>/ {selected.unit||"unit"}</Text></Text>
      <Text style={styles.muted}>Available stock: {selected.stock}</Text>
      <Text style={styles.detailDescription}>{selected.description||"Contact the company for verified product specifications."}</Text>
      <Action label="＋ Add to cart" onPress={()=>add(selected)} disabled={Number(selected.stock)<=0}/>
    </View>}
  </>;

  const cartScreen=<>
    <Text style={styles.pageTitle}>Your cart</Text><Text style={styles.muted}>Review your selected products before sending an order request.</Text>
    {cartItems.length===0?<View style={styles.empty}><Text style={styles.emptyIcon}>🛒</Text><Text style={styles.emptyTitle}>Your cart is empty</Text><Text style={styles.muted}>Explore the catalogue and add products.</Text><Action small label="Browse products" onPress={()=>setScreen("Home")}/></View>:
      <>{cartItems.map(({item,qty})=><View key={item.id} style={styles.cartLine}>
        <View style={styles.cartThumb}>{item.image_url?<Image source={{uri:item.image_url}} style={styles.image} resizeMode="contain"/>:<Text style={{fontSize:26}}>✦</Text>}</View>
        <View style={{flex:1,gap:4}}><Text style={styles.productName}>{item.name}</Text><Text style={styles.price}>{money(item.price)}</Text><View style={styles.quantity}><Pressable onPress={()=>change(item.id,-1)}><Text style={styles.quantityText}>−</Text></Pressable><Text style={styles.quantityValue}>{qty}</Text><Pressable onPress={()=>change(item.id,1)}><Text style={styles.quantityText}>＋</Text></Pressable></View></View>
        <Text style={styles.price}>{money(item.price*qty)}</Text>
      </View>)}
      <View style={styles.totalRow}><Text style={styles.totalLabel}>Estimated subtotal</Text><Text style={styles.total}>{money(total)}</Text></View>
      <Text style={styles.muted}>Delivery charges and final availability will be confirmed by the company.</Text>
      <Text style={styles.sectionTitle}>Delivery details</Text>
      <Field label="Full name" value={customer.name} onChangeText={v=>setCustomer({...customer,name:v})} placeholder="Your name"/>
      <Field label="Phone number" value={customer.phone} onChangeText={v=>setCustomer({...customer,phone:v})} placeholder="10-digit mobile number" keyboardType="phone-pad"/>
      <Field label="Delivery address" value={customer.address} onChangeText={v=>setCustomer({...customer,address:v})} placeholder="House, street, city, state and PIN code" multiline/>
      <Field label="Additional notes (optional)" value={customer.notes} onChangeText={v=>setCustomer({...customer,notes:v})} placeholder="Preferred delivery details" multiline/>
      <Action label={sending?"Submitting...":"Submit order request"} onPress={placeOrder} disabled={sending}/>
      <Text style={styles.finePrint}>This submits an order request, not an online payment. The company will contact you to confirm the order.</Text></>}
    {!!notice&&<View style={styles.notice}><Text style={styles.noticeText}>{notice}</Text></View>}
  </>;

  const account=<>
    <Text style={styles.pageTitle}>Welcome</Text><Text style={styles.muted}>PALAMANER HARIKRISHNA GROUP customer support and shopping information.</Text>
    <View style={styles.accountCard}><Text style={styles.sectionTitle}>Customer support</Text><Text style={styles.muted}>For product availability, bulk orders, pricing and delivery serviceability, contact the company directly.</Text><Text style={styles.finePrint}>Company contact details will be added after owner verification.</Text></View>
    <View style={styles.accountCard}><Text style={styles.sectionTitle}>About the store</Text><Text style={styles.muted}>A single-company shopping platform for poultry medicines and feeds, cattle medicines and feeds, cement and eggs.</Text></View>
  </>;

  let content=screen==="Categories"?categoriesScreen:screen==="Detail"?detail:screen==="Cart"?cartScreen:screen==="Account"?account:home;
  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={C.bg}/>
    {header}
    <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==="ios"?"padding":undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {screen!=="Cart"&&screen!=="Detail"&&screen!=="Categories"&&screen!=="Account"&&null}
        {content}
      </ScrollView>
    </KeyboardAvoidingView>
    {bottom}
  </SafeAreaView>;
}

const styles=StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg},header:{paddingHorizontal:18,paddingTop:10,paddingBottom:12,borderBottomWidth:1,borderBottomColor:C.line,backgroundColor:C.bg},
 brandRow:{flexDirection:"row",alignItems:"center",gap:11},logo:{width:43,height:43,borderRadius:14,backgroundColor:"#28213C",borderWidth:1,borderColor:"#59427F",alignItems:"center",justifyContent:"center"},
 brand:{color:C.text,fontSize:14,fontWeight:"900",letterSpacing:2},brandSub:{color:C.gold,fontSize:10,fontWeight:"800",letterSpacing:1.7,marginTop:2},
 cartButton:{width:43,height:43,borderRadius:14,backgroundColor:C.panel,alignItems:"center",justifyContent:"center"},cartBadge:{position:"absolute",right:-3,top:-4,backgroundColor:C.teal,borderRadius:10,minWidth:18,height:18,alignItems:"center",justifyContent:"center"},cartBadgeText:{color:C.bg,fontSize:10,fontWeight:"900"},
 search:{marginTop:13,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:13,paddingHorizontal:13,height:46,flexDirection:"row",alignItems:"center",gap:9},searchInput:{flex:1,color:C.text,fontSize:13,paddingVertical:0},
 location:{flexDirection:"row",alignItems:"center",gap:7,marginTop:9},locationText:{fontSize:11,color:C.muted},
 content:{padding:17,paddingBottom:30,maxWidth:980,width:"100%",alignSelf:"center"},
 hero:{backgroundColor:"#191629",borderColor:"#3B2C59",borderWidth:1,borderRadius:22,padding:20,flexDirection:"row",alignItems:"center",overflow:"hidden",marginBottom:23},
 eyebrow:{color:C.teal,fontSize:9,fontWeight:"900",letterSpacing:1.6,marginBottom:9},heroTitle:{fontSize:29,lineHeight:34,color:C.text,fontWeight:"900",letterSpacing:-.7},heroCopy:{fontSize:12,color:"#C1BDCE",lineHeight:19,marginTop:9,marginBottom:14,maxWidth:280},heroOrb:{width:75,height:75,borderRadius:40,backgroundColor:"#30254A",alignItems:"center",justifyContent:"center",marginLeft:7},
 action:{backgroundColor:C.purple,borderRadius:11,paddingVertical:13,paddingHorizontal:16,alignItems:"center",justifyContent:"center",alignSelf:"flex-start"},actionSecondary:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line},actionText:{color:"#fff",fontWeight:"800",fontSize:13},
 sectionHead:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:5,marginBottom:13},sectionTitle:{fontSize:17,color:C.text,fontWeight:"800"},muted:{fontSize:11,color:C.muted,lineHeight:17},link:{color:C.teal,fontSize:12,fontWeight:"800"},count:{color:C.gold,fontSize:11,fontWeight:"700"},
 categoryGrid:{flexDirection:"row",flexWrap:"wrap",gap:9,marginBottom:23},categoryCard:{width:"31.5%",minWidth:94,flexGrow:1,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:15,padding:11,minHeight:115},categoryIcon:{width:39,height:39,borderRadius:12,backgroundColor:"#252238",alignItems:"center",justifyContent:"center",marginBottom:9},categoryName:{color:C.text,fontSize:11,fontWeight:"800"},categorySub:{color:C.muted,fontSize:9,marginTop:4},
 productGrid:{flexDirection:"row",flexWrap:"wrap",gap:11},product:{width:"47.5%",flexGrow:1,maxWidth:330,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:15,padding:10,gap:8},productImage:{height:130,backgroundColor:"#111119",borderRadius:10,alignItems:"center",justifyContent:"center",overflow:"hidden"},image:{width:"100%",height:"100%"},productName:{color:C.text,fontSize:12,fontWeight:"800",lineHeight:17,minHeight:33},price:{color:C.gold,fontSize:14,fontWeight:"900"},unit:{fontSize:9,color:C.muted,fontWeight:"500"},stockPill:{position:"absolute",top:7,left:7,backgroundColor:"#30251F",borderRadius:7,paddingHorizontal:6,paddingVertical:4},stockText:{color:C.gold,fontSize:8,fontWeight:"900"},
 empty:{backgroundColor:C.panel,borderRadius:16,borderWidth:1,borderColor:C.line,padding:23,alignItems:"center",gap:9,marginTop:8},emptyIcon:{fontSize:35,color:C.teal},emptyTitle:{fontSize:15,color:C.text,fontWeight:"800",textAlign:"center"},
 pageTitle:{fontSize:25,color:C.text,fontWeight:"900",marginBottom:5},categoryWide:{flexDirection:"row",alignItems:"center",gap:12,padding:12,backgroundColor:C.panel,borderRadius:15,borderWidth:1,borderColor:C.line},
 detailCard:{marginTop:14,backgroundColor:C.panel,borderRadius:18,borderWidth:1,borderColor:C.line,padding:16,gap:12},detailImage:{height:230,backgroundColor:"#111119",borderRadius:13,alignItems:"center",justifyContent:"center"},detailTitle:{fontSize:22,color:C.text,fontWeight:"900"},priceLarge:{fontSize:23,color:C.gold,fontWeight:"900"},detailDescription:{fontSize:13,color:"#C4C4D0",lineHeight:21},
 cartLine:{flexDirection:"row",alignItems:"center",gap:10,paddingVertical:13,borderBottomWidth:1,borderBottomColor:C.line},cartThumb:{width:66,height:66,backgroundColor:C.panel2,borderRadius:10,alignItems:"center",justifyContent:"center",overflow:"hidden"},quantity:{flexDirection:"row",alignItems:"center",gap:14,marginTop:4},quantityText:{color:C.teal,fontSize:19,fontWeight:"900"},quantityValue:{color:C.text,fontWeight:"800"},totalRow:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:19,marginBottom:6},totalLabel:{color:C.text,fontWeight:"700"},total:{color:C.gold,fontSize:20,fontWeight:"900"},
 fieldLabel:{color:C.muted,fontSize:11,fontWeight:"700",marginBottom:6},input:{backgroundColor:C.panel,borderColor:C.line,borderWidth:1,borderRadius:11,paddingHorizontal:12,paddingVertical:12,color:C.text,fontSize:13},finePrint:{color:C.muted,fontSize:10,lineHeight:16,marginTop:10},notice:{padding:12,borderRadius:10,backgroundColor:"#202B2C",borderWidth:1,borderColor:"#285C58",marginBottom:14},noticeText:{color:C.teal,fontSize:12,lineHeight:18},
 accountCard:{backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:15,padding:16,gap:9,marginTop:15},
 bottom:{height:64,backgroundColor:"#111118",borderTopWidth:1,borderTopColor:C.line,flexDirection:"row",justifyContent:"space-around",alignItems:"center"},tab:{alignItems:"center",justifyContent:"center",gap:3,minWidth:60},tabText:{fontSize:9,color:C.muted,fontWeight:"700"}
});
