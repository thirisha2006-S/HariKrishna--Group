import React, { useMemo, useState } from "react";
import {
  SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput,
  Pressable, View, ImageBackground, useWindowDimensions, Alert
} from "react-native";
import { PRODUCTS, PRODUCT_CATEGORIES } from "./data/products";

const C = {
  green: "#263B80", dark: "#172554", mint: "#E9EEFF", cream: "#F5F7FC",
  white: "#FFFFFF", ink: "#172033", muted: "#667085", line: "#E2E7F0",
  yellow: "#22B8A7", orange: "#FF8A5B", pale: "#EAF8F6", red: "#B94B3B"
};

const CAT_ICONS = {
  "poultry-medicine": "🐔", "poultry-feeds": "🌾", "cattle-medicine": "🐄",
  "cattle-feeds": "🥬", cement: "🏗️", eggs: "🥚"
};

function Header({ cartCount, onCart, onProfile }) {
  return <>
    <View style={s.topline}><Text style={s.toplineText}>PALAMANER HARIKRISHNA GROUP  ·  FARM & EVERYDAY SUPPLIES</Text></View>
    <View style={s.header}>
      <View style={s.brand}>
        <View style={s.logo}><Text style={s.logoText}>H</Text></View>
        <View style={{flex:1}}><Text style={s.brandName}>HARIKRISHNA</Text><Text style={s.brandSub}>GROUP</Text></View>
      </View>
      <View style={s.headerActions}>
        <Pressable style={s.headerBtn} onPress={onProfile}><Text style={s.headerBtnIcon}>♙</Text><Text style={s.headerBtnLabel}>Account</Text></Pressable>
        <Pressable style={s.headerBtn} onPress={onCart}><Text style={s.headerBtnIcon}>🛒</Text><Text style={s.headerBtnLabel}>Cart{cartCount ? " ("+cartCount+")" : ""}</Text></Pressable>
      </View>
    </View>
  </>;
}

function ProductCard({ product, onPress, onAdd, wide, inCart }) {
  const category = PRODUCT_CATEGORIES.find(x => x.id === product.categoryId)?.title || "Category to be confirmed";
  return <View style={[s.productCard, wide && s.productCardWide]}>
    <Pressable onPress={onPress}>
      <View style={s.productVisual}>
        <View style={s.productIconCircle}><Text style={s.productEmoji}>{CAT_ICONS[product.categoryId] || "📦"}</Text></View>
        <View style={s.tag}><Text style={s.tagText}>STORE PRODUCT</Text></View>
      </View>
      <View style={s.productInfo}>
        <Text numberOfLines={1} style={s.productCategory}>{category.toUpperCase()}</Text>
        <Text numberOfLines={2} style={s.productName}>{product.name}</Text>
        <Text numberOfLines={2} style={s.productDesc}>{product.description}</Text>
        <View style={s.priceLine}><Text style={s.priceText}>Price on request</Text></View>
      </View>
    </Pressable>
    <Pressable onPress={() => onAdd(product)} style={s.addCartButton}>
      <Text style={s.addCartText}>{inCart ? "＋ Add another" : "＋ Add to cart"}</Text>
    </Pressable>
  </View>;
}

export default function App() {
  const { width } = useWindowDimensions();
  const columns = width >= 1050 ? 4 : width >= 680 ? 3 : 2;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [pincode, setPincode] = useState("");
  const [page, setPage] = useState("Home");
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);

  const addToCart = (product) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found
        ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    Alert.alert("Added to cart", product.name + " has been added. The final price will be confirmed by the store.");
  };
  const changeQuantity = (id, delta) => setCart(current =>
    current.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)
  );
  const removeFromCart = (id) => setCart(current => current.filter(item => item.id !== id));

  const visibleProducts = useMemo(() => PRODUCTS.filter(p => {
    const matchesCategory = category === "all" || p.categoryId === category;
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || [p.name, p.description, PRODUCT_CATEGORIES.find(c => c.id === p.categoryId)?.title || ""].join(" ").toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  }), [category, query]);

  const openProduct = (product) => {
    setSelected(product);
    Alert.alert(product.name, product.description + "\n\nPrice, pack size and stock are awaiting confirmation. Contact the store for current details.", [
      { text: "Close", style: "cancel" },
      { text: "Request price", onPress: () => Alert.alert("Price enquiry", "Please contact the store to confirm the current selling price and availability.") }
    ]);
  };

  const changeCategory = (id) => { setCategory(id); setPage("Shop"); };
  const goHome = () => { setPage("Home"); setCategory("all"); setQuery(""); };

  return <SafeAreaView style={s.safe}>
    <StatusBar barStyle="light-content" backgroundColor={C.dark} />
    <Header cartCount={cart.length} onCart={() => setPage("Cart")} onProfile={() => setPage("Account")} />
    <View style={s.deliveryBar}>
      <Text style={s.pinIcon}>⌖</Text><Text style={s.deliverLabel}>Deliver to</Text>
      <TextInput value={pincode} onChangeText={v => setPincode(v.replace(/[^0-9]/g,"").slice(0,6))} placeholder="Enter PIN code" placeholderTextColor="#68766D" keyboardType="number-pad" style={s.pinInput} maxLength={6}/>
      <Text style={s.deliveryHint}>India-wide delivery</Text>
    </View>
    <View style={s.searchWrap}>
      <View style={s.searchBox}><Text style={s.searchIcon}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search products, categories..." placeholderTextColor="#718078" style={s.searchInput}/>{!!query && <Pressable onPress={() => setQuery("")}><Text style={s.clear}>Clear</Text></Pressable>}</View>
      <Pressable style={s.searchButton} onPress={() => setPage("Shop")}><Text style={s.searchButtonText}>Search</Text></Pressable>
    </View>
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.categoryNav}>
        <Pressable onPress={() => {setCategory("all");setPage("Shop");}} style={[s.navChip, category==="all" && s.navChipActive]}><Text style={[s.navChipText,category==="all"&&s.navChipTextActive]}>All</Text></Pressable>
        {PRODUCT_CATEGORIES.map(c => <Pressable key={c.id} onPress={() => changeCategory(c.id)} style={[s.navChip,category===c.id&&s.navChipActive]}><Text style={[s.navChipText,category===c.id&&s.navChipTextActive]}>{c.title}</Text></Pressable>)}
      </ScrollView>

      {page === "Home" ? <>
        <ImageBackground source={{uri:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1500&q=85"}} imageStyle={s.heroImage} style={s.hero}>
          <View style={s.heroOverlay}>
            <View style={s.heroPill}><Text style={s.heroPillText}>YOUR FARM. YOUR STORE.</Text></View>
            <Text style={s.heroTitle}>Everything your{ "\n" }farm needs.</Text>
            <Text style={s.heroCopy}>Shop poultry, cattle, farm essentials and more — all in one place.</Text>
            <Pressable style={s.heroCTA} onPress={() => {setPage("Shop");setCategory("all");}}><Text style={s.heroCTAText}>Shop all products  →</Text></Pressable>
          </View>
        </ImageBackground>
        <View style={s.promiseRow}>
          <View style={s.promise}><Text style={s.promiseIcon}>🚚</Text><Text style={s.promiseTitle}>India-wide delivery</Text><Text style={s.promiseCopy}>Company delivery network</Text></View>
          <View style={s.promise}><Text style={s.promiseIcon}>💳</Text><Text style={s.promiseTitle}>Flexible payments</Text><Text style={s.promiseCopy}>COD and online payment</Text></View>
          <View style={s.promise}><Text style={s.promiseIcon}>🤝</Text><Text style={s.promiseTitle}>Bulk enquiries</Text><Text style={s.promiseCopy}>For farms and businesses</Text></View>
        </View>
        <View style={s.sectionHead}><View><Text style={s.eyebrow}>SHOP YOUR WAY</Text><Text style={s.sectionTitle}>Explore categories</Text></View><Pressable onPress={() => setPage("Shop")}><Text style={s.viewAll}>View all  ›</Text></Pressable></View>
        <View style={s.categoryGrid}>
          {PRODUCT_CATEGORIES.map(c => <Pressable key={c.id} onPress={() => changeCategory(c.id)} style={s.categoryCard}><View style={s.categoryArt}><Text style={s.categoryEmoji}>{CAT_ICONS[c.id]}</Text></View><Text style={s.categoryTitle}>{c.title}</Text><Text style={s.categorySub}>Explore products  ›</Text></Pressable>)}
        </View>
        <View style={s.sectionHead}><View><Text style={s.eyebrow}>FROM OUR CATALOGUE</Text><Text style={s.sectionTitle}>Popular products</Text></View><Pressable onPress={() => setPage("Shop")}><Text style={s.viewAll}>See all  ›</Text></Pressable></View>
        <View style={s.productGrid}>{PRODUCTS.map(p => <ProductCard key={p.id} product={p} onPress={() => openProduct(p)} onAdd={addToCart} inCart={cart.some(item => item.id === p.id)} />)}</View>
      </> : page === "Shop" ? <>
        <Text style={s.eyebrow}>THE STORE</Text><Text style={s.sectionTitle}>Shop products</Text>
        <Text style={s.resultCount}>{visibleProducts.length} products in catalogue</Text>
        <View style={s.productGrid}>{visibleProducts.map(p => <ProductCard key={p.id} product={p} onPress={() => openProduct(p)} onAdd={addToCart} inCart={cart.some(item => item.id === p.id)} />)}</View>
        {!visibleProducts.length && <View style={s.empty}><Text style={s.emptyTitle}>No matching products</Text><Text style={s.emptyCopy}>Try another search or category.</Text></View>}
        <Text style={s.disclaimer}>Prices, pack sizes and stock are not yet confirmed for online sale. Contact the store before ordering.</Text>
      </> : <View style={s.pagePanel}>
        <Text style={s.eyebrow}>{page.toUpperCase()}</Text>
        <Text style={s.sectionTitle}>{page === "Cart" ? "Your shopping cart" : page === "Account" ? "Your account" : "Your orders"}</Text>
        {page === "Cart" ? <>{cart.length ? <>{cart.map(item => <View key={item.id} style={s.cartRow}><View style={s.cartProductIcon}><Text style={{fontSize:22}}>{CAT_ICONS[item.categoryId] || "📦"}</Text></View><View style={{flex:1}}><Text style={s.cartProductName}>{item.name}</Text><Text style={s.cartPrice}>Price to be confirmed</Text><View style={s.quantityRow}><Pressable style={s.qtyButton} onPress={() => changeQuantity(item.id,-1)}><Text style={s.qtyText}>−</Text></Pressable><Text style={s.qtyValue}>{item.quantity}</Text><Pressable style={s.qtyButton} onPress={() => changeQuantity(item.id,1)}><Text style={s.qtyText}>＋</Text></Pressable><Pressable onPress={() => removeFromCart(item.id)}><Text style={s.removeText}>Remove</Text></Pressable></View></View></View>)}<View style={s.cartSummary}><Text style={s.cartSummaryTitle}>Order summary</Text><Text style={s.emptyCopy}>{cart.reduce((sum,item)=>sum+item.quantity,0)} items · Final total pending price confirmation</Text><Text style={s.cartWarning}>Checkout is not enabled yet. The store must confirm selling prices, pack sizes and stock before orders can be accepted.</Text></View></> : <><Text style={s.emptyCopy}>Your cart is empty. Browse the catalogue and add products to your cart.</Text><Pressable style={s.primaryBtn} onPress={() => setPage("Shop")}><Text style={s.primaryBtnText}>Browse products</Text></Pressable></>}</> : <Text style={s.emptyCopy}>Account and order services will be connected in the next implementation stage.</Text>}
      </View>}
      <View style={s.footer}><Text style={s.footerBrand}>PALAMANER HARIKRISHNA GROUP</Text><Text style={s.footerCopy}>Farm essentials. Business supplies. One trusted store.</Text><Text style={s.footerCopy}>Product details and availability are subject to confirmation.</Text></View>
    </ScrollView>
    <View style={s.bottomNav}>
      {[["Home","⌂"],["Shop","▦"],["Bulk","▤"],["Orders","◷"],["Cart","🛒"]].map(([name,icon]) => <Pressable key={name} style={s.bottomItem} onPress={() => setPage(name==="Bulk"?"Account":name)}><Text style={[s.bottomIcon,page===name&&s.bottomActive]}>{icon}</Text><Text style={[s.bottomLabel,page===name&&s.bottomActive]}>{name}</Text></Pressable>)}
    </View>
  </SafeAreaView>;
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.cream}, topline:{height:25,backgroundColor:C.dark,alignItems:"center",justifyContent:"center"},toplineText:{color:"#F4D98A",fontSize:8,fontWeight:"800",letterSpacing:1.1},
  header:{minHeight:67,backgroundColor:C.green,flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:16,paddingVertical:9,gap:8},
  brand:{flexDirection:"row",alignItems:"center",gap:9,flex:1},logo:{width:42,height:42,borderRadius:13,backgroundColor:C.white,alignItems:"center",justifyContent:"center"},logoText:{fontSize:25,fontWeight:"900",color:C.green},brandName:{fontSize:14,fontWeight:"900",letterSpacing:1,color:C.white},brandSub:{fontSize:8,fontWeight:"800",letterSpacing:2,color:"#DCEBDD"},
  headerActions:{flexDirection:"row",gap:14},headerBtn:{alignItems:"center",justifyContent:"center",minWidth:43},headerBtnIcon:{fontSize:18,color:C.white},headerBtnLabel:{fontSize:8,fontWeight:"800",color:C.white,marginTop:2},
  deliveryBar:{height:39,backgroundColor:"#E8F0E8",flexDirection:"row",alignItems:"center",paddingHorizontal:16,gap:7},pinIcon:{fontSize:17,color:C.dark},deliverLabel:{fontSize:9,color:C.muted,fontWeight:"700"},pinInput:{fontSize:10,fontWeight:"800",color:C.ink,minWidth:100,paddingVertical:4},deliveryHint:{marginLeft:"auto",fontSize:9,color:C.green,fontWeight:"800"},
  searchWrap:{flexDirection:"row",gap:7,paddingHorizontal:14,paddingVertical:11,backgroundColor:C.green},searchBox:{flex:1,minHeight:42,backgroundColor:C.white,borderRadius:9,flexDirection:"row",alignItems:"center",paddingHorizontal:10,gap:7},searchIcon:{fontSize:23,color:C.green},searchInput:{flex:1,fontSize:11,color:C.ink,paddingVertical:7},clear:{fontSize:9,color:C.green,fontWeight:"800"},searchButton:{backgroundColor:C.yellow,borderRadius:9,paddingHorizontal:15,alignItems:"center",justifyContent:"center"},searchButtonText:{fontSize:10,fontWeight:"900",color:C.dark},
  content:{paddingHorizontal:14,paddingBottom:22,maxWidth:1200,width:"100%",alignSelf:"center"},categoryNav:{gap:8,paddingVertical:12},navChip:{paddingHorizontal:14,paddingVertical:8,borderRadius:20,borderWidth:1,borderColor:"#DCE5DC",backgroundColor:C.white},navChipActive:{backgroundColor:C.dark,borderColor:C.dark},navChipText:{fontSize:9,color:C.ink,fontWeight:"800"},navChipTextActive:{color:C.white},
  hero:{height:290,borderRadius:16,overflow:"hidden",backgroundColor:C.dark,marginTop:5,marginBottom:13},heroImage:{borderRadius:16},heroOverlay:{flex:1,justifyContent:"center",padding:23,backgroundColor:"rgba(9,42,28,0.65)"},heroPill:{alignSelf:"flex-start",backgroundColor:"rgba(255,255,255,0.16)",paddingHorizontal:10,paddingVertical:6,borderRadius:20},heroPillText:{fontSize:8,color:"#F9E6A8",fontWeight:"900",letterSpacing:1},heroTitle:{fontSize:35,lineHeight:39,color:C.white,fontWeight:"900",marginTop:12,letterSpacing:-1},heroCopy:{fontSize:11,lineHeight:17,color:"#E5EEE7",maxWidth:330,marginTop:8},heroCTA:{alignSelf:"flex-start",backgroundColor:C.yellow,paddingHorizontal:15,paddingVertical:11,borderRadius:8,marginTop:15},heroCTAText:{fontSize:10,color:C.dark,fontWeight:"900"},
  promiseRow:{flexDirection:"row",backgroundColor:C.white,borderRadius:12,borderWidth:1,borderColor:C.line,paddingVertical:12,marginBottom:24},promise:{flex:1,alignItems:"center",paddingHorizontal:3},promiseIcon:{fontSize:17},promiseTitle:{fontSize:8,color:C.ink,fontWeight:"900",marginTop:5,textAlign:"center"},promiseCopy:{fontSize:7,color:C.muted,marginTop:3,textAlign:"center"},
  sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"flex-end",marginTop:8,marginBottom:12},eyebrow:{fontSize:8,color:"#9A742B",fontWeight:"900",letterSpacing:1.4,marginBottom:4},sectionTitle:{fontSize:21,lineHeight:25,color:C.ink,fontWeight:"900",letterSpacing:-.5},viewAll:{fontSize:9,color:C.green,fontWeight:"900",paddingBottom:3},
  categoryGrid:{flexDirection:"row",flexWrap:"wrap",gap:9,marginBottom:22},categoryCard:{width:"31.7%",minWidth:100,flexGrow:1,backgroundColor:C.white,borderRadius:12,borderWidth:1,borderColor:C.line,padding:10},categoryArt:{height:75,backgroundColor:C.mint,borderRadius:9,alignItems:"center",justifyContent:"center"},categoryEmoji:{fontSize:31},categoryTitle:{fontSize:10,fontWeight:"900",color:C.ink,marginTop:8},categorySub:{fontSize:8,color:C.green,fontWeight:"800",marginTop:5},
  productGrid:{flexDirection:"row",flexWrap:"wrap",gap:9,marginBottom:18},productCard:{width:"48.5%",flexGrow:1,maxWidth:400,backgroundColor:C.white,borderRadius:12,borderWidth:1,borderColor:C.line,overflow:"hidden"},productCardWide:{width:"23.5%"},productVisual:{height:112,backgroundColor:"#F0F4EF",alignItems:"center",justifyContent:"center"},productIconCircle:{width:64,height:64,borderRadius:32,backgroundColor:C.white,alignItems:"center",justifyContent:"center"},productEmoji:{fontSize:30},tag:{position:"absolute",top:8,left:8,backgroundColor:"#E3EFE5",paddingHorizontal:6,paddingVertical:4,borderRadius:4},tagText:{fontSize:6,color:C.green,fontWeight:"900",letterSpacing:.6},productInfo:{padding:10},productCategory:{fontSize:7,color:C.green,fontWeight:"900",letterSpacing:.5},productName:{fontSize:12,color:C.ink,fontWeight:"900",marginTop:5,minHeight:30},productDesc:{fontSize:8,color:C.muted,lineHeight:12,minHeight:26,marginTop:3},priceLine:{borderTopWidth:1,borderTopColor:C.line,marginTop:8,paddingTop:7},priceText:{fontSize:9,color:"#916B1E",fontWeight:"900"},cardBottom:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:9},detailsLink:{fontSize:8,color:C.green,fontWeight:"900"},plus:{width:25,height:25,borderRadius:7,backgroundColor:C.green,alignItems:"center",justifyContent:"center"},plusText:{fontSize:17,color:C.white,fontWeight:"700",lineHeight:20},
  resultCount:{fontSize:9,color:C.muted,marginTop:6,marginBottom:14},disclaimer:{fontSize:9,lineHeight:15,color:C.muted,backgroundColor:C.pale,padding:12,borderRadius:9,marginBottom:16},pagePanel:{backgroundColor:C.white,borderWidth:1,borderColor:C.line,borderRadius:14,padding:20,minHeight:220,marginTop:16},empty:{padding:25,alignItems:"center"},emptyTitle:{fontSize:16,color:C.ink,fontWeight:"900"},emptyCopy:{fontSize:10,lineHeight:16,color:C.muted,marginTop:8},primaryBtn:{alignSelf:"flex-start",backgroundColor:C.green,paddingHorizontal:15,paddingVertical:11,borderRadius:8,marginTop:15},primaryBtnText:{fontSize:10,color:C.white,fontWeight:"900"},
  footer:{backgroundColor:C.dark,padding:18,borderRadius:12,marginTop:18,marginBottom:10},footerBrand:{fontSize:11,color:C.white,fontWeight:"900",letterSpacing:1},footerCopy:{fontSize:8,color:"#D6E3D9",marginTop:6},bottomNav:{height:59,backgroundColor:C.white,borderTopWidth:1,borderTopColor:C.line,flexDirection:"row",alignItems:"center",justifyContent:"space-around"},bottomItem:{flex:1,alignItems:"center",gap:3},bottomIcon:{fontSize:18,color:"#7A887E"},bottomLabel:{fontSize:8,color:"#7A887E",fontWeight:"700"},bottomActive:{color:C.green,fontWeight:"900"},addCartButton:{backgroundColor:C.yellow,marginHorizontal:9,marginBottom:9,borderRadius:7,paddingVertical:9,alignItems:"center"},addCartText:{fontSize:9,color:C.dark,fontWeight:"900"},cartRow:{flexDirection:"row",gap:10,paddingVertical:13,borderBottomWidth:1,borderBottomColor:C.line},cartProductIcon:{width:52,height:52,borderRadius:10,backgroundColor:C.mint,alignItems:"center",justifyContent:"center"},cartProductName:{fontSize:11,color:C.ink,fontWeight:"900"},cartPrice:{fontSize:9,color:C.muted,marginTop:4},quantityRow:{flexDirection:"row",alignItems:"center",gap:10,marginTop:9},qtyButton:{width:25,height:25,borderRadius:6,backgroundColor:C.mint,alignItems:"center",justifyContent:"center"},qtyText:{fontSize:15,color:C.green,fontWeight:"900"},qtyValue:{fontSize:10,color:C.ink,fontWeight:"900"},removeText:{fontSize:9,color:C.red,fontWeight:"800",marginLeft:5},cartSummary:{marginTop:16,padding:13,borderRadius:10,backgroundColor:C.pale},cartSummaryTitle:{fontSize:13,color:C.ink,fontWeight:"900"},cartWarning:{fontSize:9,lineHeight:14,color:C.dark,marginTop:9}
});
