import React, { useEffect, useMemo, useState } from "react";
import {
  Alert, Image, Pressable, SafeAreaView, ScrollView, StatusBar,
  StyleSheet, Text, TextInput, View, useWindowDimensions
} from "react-native";

const CATEGORIES = [
  { id: "All", icon: "✦", note: "Browse everything" },
  { id: "Poultry", icon: "🐔", note: "Hen & poultry care" },
  { id: "Cattle", icon: "🐄", note: "Dairy & livestock" },
  { id: "Goat & Sheep", icon: "🐐", note: "Small livestock" },
  { id: "Pets", icon: "🐾", note: "Dogs & cats" },
  { id: "Veterinary Supplies", icon: "✚", note: "Animal health essentials" },
  { id: "Farm Equipment", icon: "⚙", note: "Tools & farm accessories" }
];

const PRODUCTS = [
  { id:"p01", name:"Broiler Starter Crumble Feed", category:"Poultry", type:"Feed & Nutrition", price:0, unit:"Pack size varies by manufacturer", tag:"Reference product", image:"https://cdn11.bigcommerce.com/s-vmvni2zq0j/products/39810/images/85591/Field--Farm-Poultry__99764.1662386499.500.750.png?c=2", imageSource:"https://www.countrymax.com/blue-seal-backyard-basics-chick-starter-feed-50-pounds/", description:"Starter-stage complete feed is formulated for young broiler chicks. The exact age range, crude protein, energy, amino-acid profile, medication status and feeding schedule differ by manufacturer. Check the printed feed label and follow the supplier or poultry nutritionist's guidance. Store sealed in a cool, dry place." },
  { id:"p02", name:"Layer Poultry Feed", category:"Poultry", type:"Feed & Nutrition", price:0, unit:"Pack size to be confirmed", tag:"Reference product", image:"https://www.evaurja.com/wp-content/uploads/2025/05/premium-mineral-mixture.png", imageSource:"https://www.evaurja.com/product/evamin-premium-mineral-mixture/", description:"Layer rations are designed for laying hens and normally balance energy, protein, calcium and available phosphorus for egg production. This image is a mineral-mixture reference, not a verified layer-feed pack. Confirm the actual brand, formula, bird age, pack weight and label before listing." },
  { id:"p03", name:"Poultry Feeder and Waterer Set", category:"Poultry", type:"Farm Equipment", price:0, unit:"Feeder and drinker sizes vary", tag:"Farm equipment", image:"https://www.riverwoodstores.com/cdn/shop/files/8kg_7l.png?v=1720035108", imageSource:"https://www.riverwoodstores.com/products/premier-poultry-7l-or-11l-drinkers-8kg-or-12kg-feeders", description:"A gravity-fed poultry feeder and waterer set helps make feed and drinking water available with less frequent manual refilling. The pictured example is an 8 kg feeder paired with a 7 litre drinker. Check dimensions, material, leg height, capacity and cleaning method before ordering." },
  { id:"p04", name:"Automatic Poultry Nipple Drinker", category:"Poultry", type:"Watering Equipment", price:0, unit:"Individual nipple / system component", tag:"Watering system", image:"https://ilrorwxhlqoqlm5m.ldycdn.com/cloud/jiBprKmilkSRrkiqpjmoiq/chicken-nipple.jpg", imageSource:"https://es.chickenfarmequipment.com/Automaticpoultrynippledrinkerph-17.html", description:"Nipple drinkers connect to a suitable water line and release water when birds activate the pin. The pictured PH-17-style component is a reference example. Confirm pipe compatibility, operating pressure, mounting height, leak rate and cleaning requirements with the equipment supplier." },
  { id:"p05", name:"Chicken Egg Setter Tray", category:"Poultry", type:"Hatchery Equipment", price:0, unit:"Capacity and dimensions vary", tag:"Hatchery", image:"https://cdn.shopify.com/s/files/1/0016/4485/5342/products/Egg_Setter_Tray_-_Chicken_-_80_Eggs.jpg?v=1763374018", imageSource:"https://hatchingtime.com/products/chicken-egg-setter-tray-80-egg", description:"A reusable setter tray holds eggs in separated positions during the incubation process. The pictured example is an 80-egg tray. Confirm tray dimensions, egg capacity, incubator compatibility, material and approved washing or sanitising method before purchase." },
  { id:"p06", name:"Automatic Egg Incubator", category:"Poultry", type:"Hatchery Equipment", price:0, unit:"Capacity varies by model", tag:"Hatchery equipment", image:"https://www.bigw.com.au/medias/sys_master/images/images/h34/h16/136459118805022.jpg", imageSource:"https://www.bigw.com.au/product/advwin-three-layer-108-egg-incubator-chicken-brooder-heating-plate/p/9904063074", description:"An incubator provides controlled temperature and humidity for hatching eggs. The pictured example is a multi-layer 108-egg model with automatic turning. Actual capacity depends on egg size and tray configuration. Verify temperature accuracy, humidity control, turning mechanism, power backup needs and warranty." },
  { id:"p07", name:"Poultry Disinfectant Spray", category:"Poultry", type:"Farm Hygiene", price:0, unit:"750 ml example pack", tag:"Farm hygiene", image:"https://www.wellandvalleyfeeds.co.uk/cdn/shop/files/1717507866-8040-Aqueos-Poultry-Disinfectant-Spray-750ml_1200x1200.jpg?v=1746445587", imageSource:"https://www.wellandvalleyfeeds.co.uk/products/aqueos-poultry-disinfectant-750ml", description:"A poultry-house disinfectant is used for hygiene of approved surfaces and equipment according to its product label. The pictured item is a 750 ml branded reference example, not a claim that this brand is stocked. Check active ingredients, dilution, contact time, surface compatibility, safety precautions and local approvals before sale or use." },
  { id:"p08", name:"Poultry Vitamin and Mineral Supplement", category:"Poultry", type:"Feed Supplement", price:0, unit:"Bottle size / pack size to confirm", tag:"Supplement", image:"https://www.rndlaboratories.com/images/veterinary_products/minibex-syp.png", imageSource:"https://www.rndlaboratories.com/veterinary_division.php", description:"Liquid vitamin and mineral feed supplements are product-specific formulations. The pictured Minibex Vet pack is a reference example. Confirm species indication, composition, label dosage, withdrawal guidance if any, storage and regulatory status with the manufacturer or a veterinarian. Do not use as a substitute for diagnosis or treatment." },
  { id:"c01", name:"Amul Nutri Plus Cattle Feed", category:"Cattle", type:"Feed & Nutrition", price:0, unit:"Pack size to be confirmed", tag:"Cattle feed", image:"https://tiimg.tistatic.com/fp/1/007/976/bis-type-iii-nutri-plus-cattle-feed-318.jpg", imageSource:"https://www.tradeindia.com/products/energy-booster-digestion-promotor-pure-dried-brown-amul-nutri-plus-cattel-feed-7976318.html", description:"The pictured product is marketed as Amul Nutri Plus BIS Type III cattle feed. The listing source describes a granulated feed and shows an 18% protein claim on the pack. Verify current formulation, BIS grade, protein guarantee, pack size, manufacturer and suitability for the animal's age and production stage from the actual label." },
  { id:"c02", name:"EVAMIN Premium Mineral Mixture", category:"Cattle", type:"Mineral Supplement", price:0, unit:"1 kg example pack", tag:"Mineral mixture", image:"https://www.evaurja.com/wp-content/uploads/2025/05/premium-mineral-mixture.png", imageSource:"https://www.evaurja.com/product/evamin-premium-mineral-mixture/", description:"The pictured EVAMIN product is described by its manufacturer as a 1 kg premium chelated mineral mixture for animal feed use. Check the current label for species suitability, ingredient and mineral composition, directions, precautions and manufacturer details. Use only as directed by the label or a qualified animal nutrition professional." },
  { id:"c03", name:"Redmond Beef Mineral Mix", category:"Cattle", type:"Mineral Supplement", price:0, unit:"50 lb example pack", tag:"Mineral supplement", image:"https://image.chewy.com/is/image/catalog/1054150_MAIN._AC_SS1800_V1706298404_.jpg", imageSource:"https://www.chewy.com/redmond-beef-mineral-mix-supplement/dp/1054142", description:"This reference product is a beef mineral mix sold in a 50 lb bag. Mineral blends vary substantially in salt, calcium, phosphorus and trace-mineral content. Confirm the intended livestock class, guaranteed analysis, feeding rate and local availability before presenting it as a stocked item." },
  { id:"c04", name:"Dairy Cattle Feed Pellets", category:"Cattle", type:"Feed & Nutrition", price:0, unit:"Pack size to be confirmed", tag:"Dairy nutrition", image:"https://tiimg.tistatic.com/fp/1/007/976/bis-type-iii-nutri-plus-cattle-feed-318.jpg", imageSource:"https://www.tradeindia.com/products/energy-booster-digestion-promotor-pure-dried-brown-amul-nutri-plus-cattel-feed-7976318.html", description:"Pelleted cattle feed is generally used as part of a balanced ration alongside suitable roughage and clean water. Nutrient content and feeding rate depend on the product and the animal. Confirm the exact brand, label analysis, pack weight and feeding recommendations before adding this listing to the live catalogue." },
  { id:"g01", name:"Double-Sided Sheep and Goat Hay Rack", category:"Goat & Sheep", type:"Feeding Equipment", price:0, unit:"Dimensions depend on model", tag:"Livestock equipment", image:"https://www.patura.com/PIM/Artikelgruppen/Artikelbilder/9770/image-thumb__9770__productBigNoWatermark-02/303608_Heudoppelraufe_IMG_0004.4712ffa4.png", imageSource:"https://www.patura.com/en_GB/product/303608-double-sided-hay-rack-with-trough-for-concentrate-feed", description:"A hay rack keeps forage raised and organised for livestock feeding. The pictured Patura example combines a double-sided hay holder with a lower concentrate trough. Confirm dimensions, animal capacity, bar spacing, floor fixing and material finish for the farm layout." },
  { id:"g02", name:"Galvanised Livestock Feed Trough", category:"Goat & Sheep", type:"Feeding Equipment", price:0, unit:"Length and capacity vary", tag:"Farm equipment", image:"https://www.farmex.ae/product-images/FT200-website-2023April.jpg/2212231000026650479/1100x1100", imageSource:"https://www.farmex.ae/products/a0ed0840af/2212231000026649429", description:"A galvanised feed trough provides a shared feeding space for sheep or goats. The pictured reference is a long Danish-style trough. Confirm length, width, feeding height, steel finish, capacity, installation requirements and freight cost with the supplier." },
  { id:"g03", name:"Goat and Sheep Complete Feed", category:"Goat & Sheep", type:"Feed & Nutrition", price:0, unit:"Pack size to be confirmed", tag:"Livestock nutrition", image:"https://tiimg.tistatic.com/fp/1/007/976/bis-type-iii-nutri-plus-cattle-feed-318.jpg", imageSource:"https://www.tradeindia.com/products/energy-booster-digestion-promotor-pure-dried-brown-amul-nutri-plus-cattel-feed-7976318.html", description:"Complete feed for goats and sheep must match species, age, pregnancy or lactation status and local forage conditions. This is a category reference image only, not a verified goat/sheep formula. Confirm the correct product label and feeding guidance before publishing." },
  { id:"d01", name:"Pedigree Adult Meat & Rice Dog Food", category:"Pets", type:"Dog Nutrition", price:0, unit:"2.8 kg example pack", tag:"Dog food", image:"https://zigly.com/cdn/shop/files/OTRFO1392.jpg?v=1766587770&width=1445", imageSource:"https://zigly.com/products/pedigree-meat-rice-dry-dog-food-all-breed-adult", description:"The pictured reference is Pedigree Adult Meat & Rice dry dog food. The shown pack is 2.8 kg and is marketed for adult dogs. Check the current pack for feeding guide, ingredients, nutritional analysis, best-before date and suitability for the dog's age, size and health." },
  { id:"d02", name:"Cat Litter and Shampoo Care Bundle", category:"Pets", type:"Cat Care", price:0, unit:"Bundle contents vary", tag:"Cat care", image:"https://pureoxipetcare.com/cdn/shop/files/kedi-bakim-bundle.png?v=1737627047", imageSource:"https://pureoxipetcare.com/en/products/kedi-bakim-paketi", description:"The pictured bundle combines cat litter and pet shampoo. The source describes a 10 kg sodium bentonite litter bag and a 400 ml shampoo bottle. Confirm that each item is suitable for the intended pet, check label directions and ingredients, and list the two products separately if they are not sold as a bundle." },
  { id:"d03", name:"Pet Grooming Shampoo", category:"Pets", type:"Grooming", price:0, unit:"Bottle size to be confirmed", tag:"Pet grooming", image:"https://pureoxipetcare.com/cdn/shop/files/kedi-bakim-bundle.png?v=1737627047", imageSource:"https://pureoxipetcare.com/en/products/kedi-bakim-paketi", description:"Pet shampoos are formulated for different species and coat or skin needs. Check whether the selected product is for dogs, cats or both, read the ingredient list and follow the label directions. Do not use human shampoo or an unverified product on animals." },
  { id:"v01", name:"Minibex Vet Multivitamin Syrup", category:"Veterinary Supplies", type:"Feed Supplement", price:0, unit:"200 ml example pack", tag:"Veterinary product", image:"https://www.rndlaboratories.com/images/veterinary_products/minibex-syp.png", imageSource:"https://www.rndlaboratories.com/veterinary_division.php", description:"The manufacturer page shows Minibex Vet as a multivitamin and mineral liquid feed supplement, with a 200 ml bottle pictured. Confirm the current label, intended species, ingredients, directions, warnings and regulatory classification before sale. Veterinary advice is recommended for sick animals." },
  { id:"e01", name:"Reusable Plastic Egg Tray", category:"Farm Equipment", type:"Egg Handling", price:0, unit:"Capacity varies by model", tag:"Egg handling", image:"https://cdn.shopify.com/s/files/1/0016/4485/5342/products/Egg_Setter_Tray_-_Chicken_-_80_Eggs.jpg?v=1763374018", imageSource:"https://hatchingtime.com/products/chicken-egg-setter-tray-80-egg", description:"Reusable plastic egg trays help separate eggs during handling, storage or incubation depending on the design. Confirm whether the model is for table eggs or hatching eggs, cell count, dimensions, stacking compatibility and cleaning method." },
  { id:"e02", name:"Poultry Egg Transport Tray", category:"Farm Equipment", type:"Egg Handling", price:0, unit:"Capacity and material to confirm", tag:"Transport accessory", image:"https://cdn.shopify.com/s/files/1/0016/4485/5342/products/Egg_Setter_Tray_-_Chicken_-_80_Eggs.jpg?v=1763374018", imageSource:"https://hatchingtime.com/products/chicken-egg-setter-tray-80-egg", description:"Egg transport trays are designed to keep eggs separated and reduce movement during handling. Choose the tray based on egg size, capacity, material, stacking method and compatibility with the farm's crates or collection system." },
  { id:"e03", name:"Animal Feed Storage Sack", category:"Farm Equipment", type:"Storage & Packaging", price:0, unit:"25 kg / 50 kg options to confirm", tag:"Storage accessory", image:"https://sparshpackaging.com/wp-content/uploads/2024/04/animal-feed-pp-woven-bags.jpg", imageSource:"https://sparshpackaging.com/products/animal-feed-pp-woven-bags", description:"PP woven sacks are commonly used to pack and transport poultry, cattle and other animal feeds. The manufacturer describes 25–50 kg capacity options and optional lamination. Confirm actual bag size, liner, moisture protection, stitching and food/feed-grade suitability." }
];;

const money = (n) => "₹" + n.toLocaleString("en-IN");
const API_BASE = (process.env.EXPO_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function App() {
  const { width } = useWindowDimensions();
  const desktop = width >= 900;
  const [page, setPage] = useState("Shop");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});
  const [product, setProduct] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [catalog, setCatalog] = useState(PRODUCTS);
  const [catalogMode, setCatalogMode] = useState("sample");
  const [sendingOrder, setSendingOrder] = useState(false);

  useEffect(() => {
    if (!API_BASE) return;
    fetch(API_BASE + "/products")
      .then(response => { if (!response.ok) throw new Error("Catalogue unavailable"); return response.json(); })
      .then(items => {
        setCatalog(items.map(p => ({ ...p, type: p.product_type, image: p.image_url || "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=80", rating: "—", tag: p.stock > 0 ? "In stock" : "Availability on request" })));
        setCatalogMode("live");
      })
      .catch(() => { setCatalog([]); setCatalogMode("offline"); });
  }, []);

  const products = useMemo(() => catalog.filter(p =>
    (category === "All" || p.category === category) &&
    (p.name + " " + p.category + " " + p.type).toLowerCase().includes(search.toLowerCase())
  ), [catalog, category, search]);
  const cartItems = catalog.filter(p => (cart[p.id] || 0) > 0);
  const cartCount = cartItems.reduce((n, p) => n + cart[p.id], 0);
  const total = cartItems.reduce((n, p) => n + p.price * cart[p.id], 0);
  const add = id => setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 }));
  const quantity = (id, delta) => setCart(old => {
    const next = { ...old, [id]: Math.max(0, (old[id] || 0) + delta) };
    if (!next[id]) delete next[id];
    return next;
  });
  const navigate = p => { setPage(p); setProduct(null); };

  const ProductCard = ({ item }) => (
    <View style={[s.productCard, { width: desktop ? "23.5%" : width < 540 ? "48%" : "31.5%" }]}>
      <Pressable onPress={() => setProduct(item)} style={s.productPhoto}>
        <Image source={{ uri: item.image }} style={s.image} resizeMode="cover" />
        <Text style={s.tag}>{item.tag}</Text>
      </Pressable>
      <View style={s.productBody}>
        <Text style={s.kicker}>{item.category.toUpperCase()} · {item.type.toUpperCase()}</Text>
        <Pressable onPress={() => setProduct(item)}><Text style={s.productName}>{item.name}</Text></Pressable>
        <Text style={s.rating}>Illustrative catalogue item</Text>
        <View style={s.priceRow}>
          <View><Text style={s.price}>Price on request</Text><Text style={s.unit}>{item.unit}</Text></View>
          <Pressable onPress={() => add(item.id)} style={s.addButton}><Text style={s.addText}>＋ Add</Text></Pressable>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fbfaf7" />
      <View style={s.announcement}><Text style={s.announcementText}>CLIENT PREVIEW · PRODUCT RANGE AND PRICES SUBJECT TO OWNER CONFIRMATION</Text></View>
      <View style={s.header}>
        <Pressable style={s.brand} onPress={() => navigate("Shop")}>
          <View style={s.logo}><Text style={s.logoText}>HK</Text></View>
          <View><Text style={s.brandName}>Hare Krishna Group</Text><Text style={s.brandCaption}>ANIMAL CARE & FARM SUPPLIES</Text></View>
        </Pressable>
        {desktop ? <View style={s.nav}>{["Shop", "Categories", "Cart", "Contact"].map(x =>
          <Pressable key={x} onPress={() => navigate(x)} style={[s.navLink, page === x && s.navSelected]}><Text style={[s.navText, page === x && s.navTextSelected]}>{x}{x === "Cart" && cartCount ? " (" + cartCount + ")" : ""}</Text></Pressable>
        )}</View> : null}
        <Pressable style={s.bagButton} onPress={() => navigate("Cart")}><Text style={s.bagText}>Bag · {cartCount}</Text></Pressable>
      </View>
      {!desktop ? <View style={s.mobileNav}>{["Shop", "Categories", "Cart", "Contact"].map(x =>
        <Pressable key={x} onPress={() => navigate(x)}><Text style={[s.mobileNavText, page === x && s.navTextSelected]}>{x}</Text></Pressable>
      )}</View> : null}

      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        {page === "Shop" && !product ? <>
          <View style={[s.hero, desktop && s.heroDesktop]}>
            <View style={s.heroCopy}>
              <Text style={s.kicker}>A BETTER WAY TO CARE</Text>
              <Text style={s.heroTitle}>Good care starts{ "\n" }with the right essentials.</Text>
              <Text style={s.heroDescription}>Shop thoughtfully selected supplies for poultry, livestock and the pets who are part of your family.</Text>
              <Pressable style={s.primaryButton} onPress={() => { setCategory("All"); setSearch(""); }}><Text style={s.primaryButtonText}>Explore the range  →</Text></Pressable>
              <Text style={s.heroFootnote}>Poultry · Cattle · Pets · Goat & Sheep</Text>
            </View>
            <View style={s.heroVisual}><Image source={{ uri: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200&q=90" }} style={s.heroImage} resizeMode="cover" /></View>
          </View>
          <View style={s.benefits}>
            {["Farm and pet essentials", "One simple shopping experience", "Helpful product information"].map((x,i) =>
              <View key={x} style={s.benefit}><Text style={s.benefitIcon}>{["✦","♧","♡"][i]}</Text><Text style={s.benefitText}>{x}</Text></View>
            )}
          </View>
          <View style={s.sectionHeader}><View><Text style={s.kicker}>BROWSE BY ANIMAL</Text><Text style={s.sectionTitle}>Who are you shopping for?</Text></View><Pressable onPress={() => navigate("Categories")}><Text style={s.link}>All categories →</Text></Pressable></View>
          <View style={s.categoryGrid}>{CATEGORIES.slice(1).map(c =>
            <Pressable key={c.id} onPress={() => { setCategory(c.id); setSearch(""); }} style={s.categoryCard}><Text style={s.categoryIcon}>{c.icon}</Text><Text style={s.categoryName}>{c.id}</Text><Text style={s.categoryNote}>{c.note}</Text><Text style={s.categoryArrow}>↗</Text></Pressable>
          )}</View>
          <View style={s.sectionHeader}><View><Text style={s.kicker}>THE SHOP</Text><Text style={s.sectionTitle}>Explore products</Text></View><Text style={s.countText}>{products.length} items{catalogMode === "live" ? " · Live" : catalogMode === "offline" ? " · Offline" : " · Demo"}</Text></View>
          <View style={s.searchBox}><Text style={s.searchGlyph}>⌕</Text><TextInput value={search} onChangeText={setSearch} placeholder="Search feed, supplements, equipment..." placeholderTextColor="#969489" style={s.searchInput} /></View>
          <View style={s.filters}>{CATEGORIES.map(c => <Pressable key={c.id} onPress={() => setCategory(c.id)} style={[s.filter, category === c.id && s.filterActive]}><Text style={[s.filterText, category === c.id && s.filterTextActive]}>{c.id}</Text></Pressable>)}</View>
          <View style={s.products}>{products.map(p => <ProductCard key={p.id} item={p} />)}</View>
          {products.length === 0 ? <Text style={s.emptyText}>No matching products. Try a different search.</Text> : null}
          <View style={s.infoBanner}><Text style={s.bannerTitle}>Need help choosing?</Text><Text style={s.bannerText}>Contact the team for product availability and bulk enquiries. For animal health concerns, consult a qualified veterinarian.</Text><Pressable onPress={() => navigate("Contact")} style={s.secondaryButton}><Text style={s.secondaryButtonText}>Contact us →</Text></Pressable></View>
        </> : null}

        {page === "Categories" && !product ? <>
          <Text style={s.kicker}>SHOP THE RANGE</Text><Text style={s.pageTitle}>Browse categories</Text><Text style={s.pageIntro}>A growing range for farms, livestock and companion animals.</Text>
          <View style={s.categoryGrid}>{CATEGORIES.slice(1).map(c =>
            <Pressable key={c.id} onPress={() => { setCategory(c.id); navigate("Shop"); }} style={s.categoryLarge}><Text style={s.categoryIcon}>{c.icon}</Text><Text style={s.categoryName}>{c.id}</Text><Text style={s.categoryNote}>{c.note}</Text><Text style={s.link}>Explore products →</Text></Pressable>
          )}</View>
        </> : null}

        {page === "Cart" && !product ? <>
          <Text style={s.kicker}>YOUR SELECTION</Text><Text style={s.pageTitle}>Shopping bag</Text>
          {cartItems.length === 0 ? <View style={s.emptyCart}><Text style={s.emptyIcon}>🛍️</Text><Text style={s.sectionTitle}>Your bag is empty</Text><Text style={s.pageIntro}>Discover useful essentials for your animals.</Text><Pressable style={s.primaryButton} onPress={() => navigate("Shop")}><Text style={s.primaryButtonText}>Continue shopping →</Text></Pressable></View> :
            <View style={[s.cartLayout, desktop && s.cartDesktop]}>
              <View style={s.cartList}>{cartItems.map(p => <View key={p.id} style={s.cartItem}><Image source={{ uri: p.image }} style={s.cartImage} /><View style={s.cartItemInfo}><Text style={s.productName}>{p.name}</Text><Text style={s.unit}>{p.unit}</Text><Text style={s.price}>Price on request</Text></View><View style={s.quantity}><Pressable onPress={() => quantity(p.id,-1)} style={s.qtyButton}><Text>−</Text></Pressable><Text style={s.qtyValue}>{cart[p.id]}</Text><Pressable onPress={() => quantity(p.id,1)} style={s.qtyButton}><Text>＋</Text></Pressable></View></View>)}</View>
              <View style={s.summary}><Text style={s.summaryTitle}>Order summary</Text><View style={s.summaryLine}><Text style={s.muted}>Product subtotal</Text><Text style={s.summaryValue}>To be confirmed</Text></View><View style={s.summaryLine}><Text style={s.muted}>Delivery charges</Text><Text style={s.summaryValue}>To be confirmed</Text></View><View style={s.rule} /><View style={s.summaryLine}><Text style={s.summaryTotal}>Final total</Text><Text style={s.summaryTotal}>To be confirmed</Text></View>
                <Text style={s.fieldLabel}>NAME</Text><TextInput value={name} onChangeText={setName} placeholder="Your name" style={s.field} />
                <Text style={s.fieldLabel}>MOBILE NUMBER</Text><TextInput value={phone} onChangeText={setPhone} placeholder="10-digit number" keyboardType="phone-pad" maxLength={10} style={s.field} />
                {API_BASE ? <><Text style={s.fieldLabel}>DELIVERY ADDRESS</Text><TextInput value={address} onChangeText={setAddress} placeholder="Full address with area and pincode" multiline style={[s.field,{minHeight:76,textAlignVertical:"top"}]} /></> : null}
                <Pressable style={s.primaryFull} disabled={sendingOrder} onPress={async () => {
                  if (!name.trim() || !/^\d{10}$/.test(phone)) { Alert.alert("Check your details", "Enter your name and a valid 10-digit mobile number."); return; }
                  if (!API_BASE) { Alert.alert("Demo order request", "Configure EXPO_PUBLIC_API_URL to save orders."); return; }
                  if (!address.trim()) { Alert.alert("Delivery address required", "Enter the full delivery address."); return; }
                  try {
                    setSendingOrder(true);
                    const response = await fetch(API_BASE + "/orders", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({customer_name:name.trim(),phone,address:address.trim(),items:cartItems.map(p=>({product_id:p.id,quantity:cart[p.id]}))}) });
                    const result = await response.json();
                    if (!response.ok) throw new Error(result.detail || "Could not submit order");
                    Alert.alert("Order request received", "Your request #" + result.id + " has been saved. The team will contact you to confirm.");
                    setCart({}); setName(""); setPhone(""); setAddress("");
                  } catch (error) { Alert.alert("Order not submitted", error.message); }
                  finally { setSendingOrder(false); }
                }}><Text style={s.primaryButtonText}>{sendingOrder ? "Sending..." : API_BASE ? "Submit order request →" : "Request an order →"}</Text></Pressable>
                <Text style={s.finePrint}>{API_BASE ? "Order requests are saved. Payment and delivery are confirmed separately." : "Demo mode — configure the backend URL to save customer orders."}</Text></View>
            </View>
          }
        </> : null}

        {page === "Contact" && !product ? <>
          <Text style={s.kicker}>WE'RE HERE TO HELP</Text><Text style={s.pageTitle}>Contact Hare Krishna Group</Text><Text style={s.pageIntro}>For product questions, availability and bulk enquiries, reach out to the business team.</Text>
          <View style={s.contactCard}><Text style={s.contactIcon}>✉</Text><Text style={s.contactTitle}>Product enquiries</Text><Text style={s.bannerText}>Ask about product specifications, pack sizes, availability and bulk requirements.</Text><Text style={s.contactPlaceholder}>Business email and phone number to be added by the owner.</Text></View>
          <View style={s.contactCard}><Text style={s.contactIcon}>⌂</Text><Text style={s.contactTitle}>Business details</Text><Text style={s.bannerText}>Hare Krishna Group · Animal Care & Farm Supplies</Text><Text style={s.contactPlaceholder}>Principal business location: Palamaner, Chittoor, Andhra Pradesh – 517408.</Text><Text style={s.contactPlaceholder}>Trade name: PALAMANER HARIKRISHNA GROUP.</Text></View>
          <View style={s.infoBanner}><Text style={s.bannerTitle}>Important</Text><Text style={s.bannerText}>This store helps customers discover products. It does not provide veterinary diagnosis or replace professional advice.</Text></View>
        </> : null}

        {product ? <View style={[s.detail, desktop && s.detailDesktop]}><Image source={{ uri: product.image }} style={s.detailImage} resizeMode="cover" /><View style={s.detailInfo}><Pressable onPress={() => setProduct(null)}><Text style={s.link}>← Back to products</Text></Pressable><Text style={[s.kicker,{marginTop:24}]}>{product.category.toUpperCase()} · {product.type.toUpperCase()}</Text><Text style={s.detailTitle}>{product.name}</Text><Text style={s.rating}>Illustrative catalogue item</Text><Text style={s.detailPrice}>Price on request</Text><Text style={s.unit}>{product.unit}</Text><Text style={s.detailDescription}>{product.description}</Text><Pressable style={s.primaryFull} onPress={() => { add(product.id); setProduct(null); navigate("Cart"); }}><Text style={s.primaryButtonText}>Add to bag →</Text></Pressable><Text style={s.finePrint}>Reference product photo and information: {product.imageSource}. This is not confirmation of stock or brand affiliation. Obtain supplier permission and replace with owner-approved product photos before commercial launch.</Text></View></View> : null}

        <View style={s.footer}><View><Text style={s.footerBrand}>Hare Krishna Group</Text><Text style={s.brandCaption}>ANIMAL CARE & FARM SUPPLIES</Text></View><Text style={s.footerTagline}>Care for every creature. Support for every caretaker.</Text><Text style={s.finePrint}>© {new Date().getFullYear()} Hare Krishna Group · Storefront preview</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#fbfaf7"}, announcement:{backgroundColor:"#173d32",paddingVertical:8,paddingHorizontal:22,alignItems:"center"},announcementText:{color:"#e8eee8",fontSize:9,letterSpacing:1.4,fontWeight:"800"},
  header:{minHeight:76,backgroundColor:"#fffefa",borderBottomWidth:1,borderColor:"#e9e5dc",paddingHorizontal:22,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},brand:{flexDirection:"row",alignItems:"center",gap:10},logo:{width:42,height:42,borderRadius:13,backgroundColor:"#173d32",alignItems:"center",justifyContent:"center"},logoText:{color:"#f0c879",fontWeight:"900",fontSize:15},brandName:{fontSize:16,fontWeight:"900",color:"#173d32"},brandCaption:{fontSize:8,letterSpacing:1.3,color:"#999487",fontWeight:"800",marginTop:3},nav:{flexDirection:"row",gap:25,alignItems:"center"},navLink:{paddingVertical:10,borderBottomWidth:2,borderColor:"transparent"},navSelected:{borderColor:"#c18b42"},navText:{fontSize:12,color:"#77786d",fontWeight:"700"},navTextSelected:{color:"#173d32"},bagButton:{backgroundColor:"#173d32",paddingHorizontal:17,paddingVertical:12,borderRadius:25},bagText:{color:"#fff",fontWeight:"800",fontSize:11},mobileNav:{flexDirection:"row",justifyContent:"space-around",paddingVertical:12,backgroundColor:"#fffefa",borderBottomWidth:1,borderColor:"#e9e5dc"},mobileNavText:{fontSize:11,color:"#77786d",fontWeight:"700"},
  content:{width:"100%",maxWidth:1400,alignSelf:"center",paddingHorizontal:22,paddingTop:22,paddingBottom:40},hero:{backgroundColor:"#eff1e9",borderRadius:22,padding:24,gap:18},heroDesktop:{flexDirection:"row",padding:38,minHeight:370},heroCopy:{flex:1,justifyContent:"center",paddingVertical:8},kicker:{fontSize:9,color:"#a87938",letterSpacing:1.8,fontWeight:"900"},heroTitle:{fontSize:40,lineHeight:46,fontWeight:"900",color:"#173d32",letterSpacing:-1.4,marginTop:14},heroDescription:{fontSize:13,lineHeight:22,color:"#697066",maxWidth:440,marginTop:12},primaryButton:{alignSelf:"flex-start",backgroundColor:"#173d32",paddingHorizontal:20,paddingVertical:14,borderRadius:28,marginTop:20},primaryButtonText:{color:"#fff",fontWeight:"900",fontSize:11},heroFootnote:{color:"#69776a",fontSize:10,fontWeight:"700",marginTop:20},heroVisual:{flex:1,minHeight:220,borderRadius:16,overflow:"hidden"},heroImage:{width:"100%",height:"100%",minHeight:220},
  benefits:{paddingVertical:20,borderBottomWidth:1,borderColor:"#e9e5dc",flexDirection:"row",justifyContent:"space-around",flexWrap:"wrap",gap:12},benefit:{flexDirection:"row",alignItems:"center",gap:8},benefitIcon:{fontSize:20,color:"#a87938"},benefitText:{fontSize:10,color:"#526255",fontWeight:"800"},
  sectionHeader:{marginTop:34,marginBottom:16,flexDirection:"row",alignItems:"flex-end",justifyContent:"space-between"},sectionTitle:{fontSize:25,fontWeight:"900",color:"#173d32",letterSpacing:-.7,marginTop:5},link:{color:"#a27335",fontSize:11,fontWeight:"900"},countText:{fontSize:10,color:"#8d8a7e"},categoryGrid:{flexDirection:"row",flexWrap:"wrap",gap:12},categoryCard:{flexGrow:1,flexBasis:145,minHeight:132,backgroundColor:"#fffefa",borderWidth:1,borderColor:"#e9e5dc",borderRadius:15,padding:16},categoryLarge:{flexGrow:1,flexBasis:220,minHeight:170,backgroundColor:"#fffefa",borderWidth:1,borderColor:"#e9e5dc",borderRadius:16,padding:20},categoryIcon:{fontSize:27,marginBottom:10},categoryName:{fontSize:14,fontWeight:"900",color:"#203d30"},categoryNote:{fontSize:10,color:"#8c8a7e",marginTop:5},categoryArrow:{position:"absolute",right:15,top:15,color:"#a87938"},
  searchBox:{height:48,backgroundColor:"#fffefa",borderWidth:1,borderColor:"#e5e1d8",borderRadius:11,flexDirection:"row",alignItems:"center",paddingHorizontal:13,gap:8},searchGlyph:{fontSize:22,color:"#9b998e"},searchInput:{flex:1,fontSize:12,color:"#243c30"},filters:{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:13,marginBottom:16},filter:{borderWidth:1,borderColor:"#e5e1d8",borderRadius:20,paddingHorizontal:13,paddingVertical:8,backgroundColor:"#fffefa"},filterActive:{backgroundColor:"#173d32",borderColor:"#173d32"},filterText:{fontSize:10,color:"#696b60",fontWeight:"800"},filterTextActive:{color:"#fff"},products:{flexDirection:"row",flexWrap:"wrap",gap:12},productCard:{backgroundColor:"#fffefa",borderWidth:1,borderColor:"#e9e5dc",borderRadius:14,overflow:"hidden",marginBottom:4},productPhoto:{height:145,backgroundColor:"#eeeee7"},image:{width:"100%",height:"100%"},tag:{position:"absolute",top:10,left:10,backgroundColor:"#fffefa",color:"#48634d",fontSize:8,fontWeight:"900",paddingHorizontal:9,paddingVertical:5,borderRadius:15,overflow:"hidden"},productBody:{padding:11},productName:{fontSize:12,fontWeight:"900",color:"#203d30",marginTop:7},rating:{fontSize:10,color:"#b17d36",fontWeight:"800",marginTop:7},muted:{color:"#969286",fontWeight:"500"},priceRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:11},price:{fontSize:14,color:"#173d32",fontWeight:"900"},unit:{fontSize:9,color:"#969286",marginTop:3},addButton:{backgroundColor:"#edf1e9",paddingHorizontal:10,paddingVertical:8,borderRadius:8},addText:{color:"#244a37",fontSize:10,fontWeight:"900"},emptyText:{padding:22,color:"#777"},
  infoBanner:{backgroundColor:"#e9eee6",borderRadius:16,padding:22,marginTop:35},bannerTitle:{fontSize:19,fontWeight:"900",color:"#173d32"},bannerText:{fontSize:12,lineHeight:19,color:"#687267",marginTop:7,maxWidth:680},secondaryButton:{alignSelf:"flex-start",borderWidth:1,borderColor:"#6d806d",borderRadius:22,paddingHorizontal:15,paddingVertical:10,marginTop:14},secondaryButtonText:{fontSize:10,fontWeight:"900",color:"#294c37"},
  pageTitle:{fontSize:33,fontWeight:"900",color:"#173d32",marginTop:8,letterSpacing:-.8},pageIntro:{fontSize:13,lineHeight:21,color:"#77796e",marginTop:8,marginBottom:23,maxWidth:650},emptyCart:{alignItems:"center",paddingVertical:60},emptyIcon:{fontSize:42,marginBottom:14},cartLayout:{gap:17},cartDesktop:{flexDirection:"row",alignItems:"flex-start"},cartList:{flex:1},cartItem:{flexDirection:"row",alignItems:"center",gap:12,padding:12,backgroundColor:"#fffefa",borderWidth:1,borderColor:"#e9e5dc",borderRadius:13,marginBottom:10},cartImage:{width:72,height:72,borderRadius:9},cartItemInfo:{flex:1},quantity:{flexDirection:"row",alignItems:"center",gap:10},qtyButton:{width:27,height:27,borderWidth:1,borderColor:"#e2ded4",borderRadius:15,alignItems:"center",justifyContent:"center"},qtyValue:{fontWeight:"900",color:"#173d32"},summary:{width:"100%",maxWidth:380,backgroundColor:"#fffefa",borderWidth:1,borderColor:"#e9e5dc",borderRadius:15,padding:18},summaryTitle:{fontSize:17,fontWeight:"900",color:"#173d32",marginBottom:18},summaryLine:{flexDirection:"row",justifyContent:"space-between",marginBottom:12},summaryValue:{fontSize:11,color:"#37483c",fontWeight:"800"},rule:{height:1,backgroundColor:"#e9e5dc",marginVertical:7},summaryTotal:{fontSize:15,fontWeight:"900",color:"#173d32"},fieldLabel:{fontSize:9,color:"#77796e",fontWeight:"900",letterSpacing:1,marginTop:14,marginBottom:6},field:{borderWidth:1,borderColor:"#e3dfd5",borderRadius:8,padding:11,fontSize:12,color:"#173d32",backgroundColor:"#fff"},primaryFull:{backgroundColor:"#173d32",padding:14,borderRadius:9,alignItems:"center",marginTop:17},finePrint:{fontSize:9,lineHeight:14,color:"#999589",marginTop:9},
  contactCard:{maxWidth:650,backgroundColor:"#fffefa",borderWidth:1,borderColor:"#e9e5dc",borderRadius:15,padding:20,marginBottom:13},contactIcon:{fontSize:24,color:"#a87938"},contactTitle:{fontSize:17,fontWeight:"900",color:"#173d32",marginTop:10,marginBottom:6},contactPlaceholder:{fontSize:10,color:"#a87938",fontWeight:"800",marginTop:12},detail:{gap:20},detailDesktop:{flexDirection:"row",alignItems:"flex-start"},detailImage:{width:"100%",maxWidth:500,height:330,borderRadius:17,backgroundColor:"#eee"},detailInfo:{flex:1,maxWidth:560},detailTitle:{fontSize:30,fontWeight:"900",color:"#173d32",marginTop:10},detailPrice:{fontSize:26,fontWeight:"900",color:"#173d32",marginTop:20},detailDescription:{fontSize:13,lineHeight:22,color:"#687267",marginTop:18},
  footer:{borderTopWidth:1,borderColor:"#e9e5dc",marginTop:40,paddingTop:22,paddingBottom:15,gap:10},footerBrand:{fontSize:15,fontWeight:"900",color:"#173d32"},footerTagline:{fontSize:10,color:"#7c7c70"}
});
