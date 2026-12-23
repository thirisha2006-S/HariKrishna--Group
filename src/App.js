import React, { useMemo, useState } from "react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "./data/products";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  View,
  ImageBackground,
  useWindowDimensions,
} from "react-native";

const COLORS = {
  forest: "#173F35",
  forestDeep: "#102F28",
  forestSoft: "#E8F0E9",
  ivory: "#F7F5EE",
  white: "#FFFFFF",
  ink: "#1E2A25",
  muted: "#68756D",
  gold: "#D9A441",
  line: "#E6E8E1",
  paleGold: "#FBF3E2",
};

const CATEGORIES = [
  { id: "poultry-medicine", title: "Poultry Medicine", icon: "🐔", note: "Health essentials", tint: "#F8E9D9" },
  { id: "poultry-feeds", title: "Poultry Feeds", icon: "🌾", note: "Feed & nutrition", tint: "#EAF0D9" },
  { id: "cattle-medicine", title: "Cattle Medicine", icon: "🐄", note: "Animal care", tint: "#E8EAF3" },
  { id: "cattle-feeds", title: "Cattle Feeds", icon: "🥬", note: "Daily nutrition", tint: "#E5F0E8" },
  { id: "cement", title: "Cement", icon: "🏗️", note: "Building supplies", tint: "#ECEAE6" },
  { id: "eggs", title: "Eggs", icon: "🥚", note: "Farm fresh supply", tint: "#F8EEDB" },
];

const QUICK_LINKS = [
  { icon: "📦", title: "Track orders", caption: "Follow your delivery" },
  { icon: "🧾", title: "Bulk enquiries", caption: "Request volume pricing" },
  { icon: "📍", title: "Delivery area", caption: "Check your PIN code" },
];

function SectionHeading({ eyebrow, title, action, onAction }) {
  return (
    <View style={styles.sectionHeading}>
      <View style={{ flex: 1 }}>
        {!!eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {!!action && <Pressable onPress={onAction} hitSlop={8}><Text style={styles.textAction}>{action} →</Text></Pressable>}
    </View>
  );
}

function CategoryCard({ item, compact, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.categoryCard, compact && styles.categoryCardCompact]}>
      <View style={[styles.categoryIconWrap, { backgroundColor: item.tint }]}>
        <Text style={styles.categoryIcon}>{item.icon}</Text>
      </View>
      <Text style={styles.categoryName}>{item.title}</Text>
      <Text style={styles.categoryNote}>{item.note}</Text>
      <View style={styles.categoryArrow}><Text style={styles.categoryArrowText}>↗</Text></View>
    </Pressable>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const isWide = width >= 720;
  const [search, setSearch] = useState("");
  const [pincode, setPincode] = useState("");
  const [activeTab, setActiveTab] = useState("Home");

  const filteredCategories = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.filter((item) => (item.title + " " + item.note).toLowerCase().includes(q));
  }, [search]);

  const chooseTab = (tab) => setActiveTab(tab);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.forestDeep} />
      <View style={styles.topStrip}>
        <Text style={styles.topStripText}>FARM & EVERYDAY ESSENTIALS · ONE TRUSTED STORE</Text>
      </View>

      <View style={styles.header}>
        <View style={styles.brandLockup}>
          <View style={styles.brandMark}><Text style={styles.brandMarkText}>H</Text></View>
          <View style={{ flex: 1 }}>
            <Text numberOfLines={1} style={styles.brandName}>HARIKRISHNA GROUP</Text>
            <Text style={styles.brandCaption}>PALAMANER · FARM & SUPPLIES</Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.headerIconButton} accessibilityLabel="Notifications"><Text style={styles.headerIcon}>♧</Text></Pressable>
          <Pressable style={styles.cartButton} onPress={() => chooseTab("Cart")}><Text style={styles.cartIcon}>🛒</Text><Text style={styles.cartLabel}>Cart</Text></Pressable>
        </View>
      </View>

      <View style={styles.locationRow}>
        <Text style={styles.locationPin}>⌖</Text>
        <Text style={styles.locationLabel}>Deliver to</Text>
        <TextInput
          value={pincode}
          onChangeText={(value) => setPincode(value.replace(/[^0-9]/g, "").slice(0, 6))}
          placeholder="Enter PIN code"
          placeholderTextColor="#849087"
          keyboardType="number-pad"
          style={styles.pincodeInput}
          maxLength={6}
        />
        <Text style={styles.locationArrow}>›</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search products, categories and brands"
            placeholderTextColor="#7C887F"
            style={styles.searchInput}
            returnKeyType="search"
          />
          {search.length > 0 && <Pressable onPress={() => setSearch("")}><Text style={styles.clearSearch}>Clear</Text></Pressable>}
        </View>

        {activeTab === "Home" ? (
          <>
            <ImageBackground
              source={{ uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85" }}
              imageStyle={styles.heroImage}
              style={[styles.hero, isWide && styles.heroWide]}
            >
              <View style={styles.heroShade}>
                <View style={styles.heroPill}><Text style={styles.heroPillText}>YOUR FARM. YOUR STORE.</Text></View>
                <Text style={styles.heroTitle}>Good supplies.{ "\n" }Better growing.</Text>
                <Text style={styles.heroDescription}>Everyday essentials for poultry, cattle, farms and building projects.</Text>
                <Pressable style={styles.heroButton} onPress={() => setActiveTab("Categories")}>
                  <Text style={styles.heroButtonText}>Explore categories <Text style={{ fontSize: 17 }}>→</Text></Text>
                </Pressable>
              </View>
            </ImageBackground>

            <View style={styles.trustRow}>
              <View style={styles.trustItem}><Text style={styles.trustIcon}>✓</Text><Text style={styles.trustText}>Clear product details</Text></View>
              <View style={styles.trustDivider} />
              <View style={styles.trustItem}><Text style={styles.trustIcon}>⌖</Text><Text style={styles.trustText}>PIN-based delivery</Text></View>
              <View style={styles.trustDivider} />
              <View style={styles.trustItem}><Text style={styles.trustIcon}>♡</Text><Text style={styles.trustText}>Customer support</Text></View>
            </View>

            <SectionHeading eyebrow="FIND WHAT YOU NEED" title="Shop by category" action="View all" onAction={() => setActiveTab("Categories")} />
            <View style={styles.categoryGrid}>
              {CATEGORIES.map((item) => <CategoryCard key={item.id} item={item} compact={!isWide} onPress={() => { setSearch(item.title); setActiveTab("Categories"); }} />)}
            </View>

            <View style={styles.bulkBanner}>
              <View style={styles.bulkIconWrap}><Text style={styles.bulkIcon}>📦</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.bulkEyebrow}>BUYING FOR A FARM OR BUSINESS?</Text>
                <Text style={styles.bulkTitle}>Make bulk buying simpler.</Text>
                <Text style={styles.bulkCopy}>Share your quantities and request a business quotation.</Text>
              </View>
              <Pressable style={styles.bulkButton} onPress={() => setActiveTab("Bulk")}><Text style={styles.bulkButtonText}>Explore →</Text></Pressable>
            </View>

            <SectionHeading eyebrow="HELPFUL SHORTCUTS" title="Your shopping, made easier" />
            <View style={styles.quickLinks}>
              {QUICK_LINKS.map((item) => (
                <Pressable key={item.title} style={styles.quickCard} onPress={() => chooseTab(item.title === "Bulk enquiries" ? "Bulk" : item.title === "Track orders" ? "Orders" : "Delivery")}>
                  <Text style={styles.quickIcon}>{item.icon}</Text>
                  <Text style={styles.quickTitle}>{item.title}</Text>
                  <Text style={styles.quickCaption}>{item.caption}</Text>
                  <Text style={styles.quickArrow}>→</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.bottomNote}>
              <Text style={styles.bottomNoteTitle}>A better way to shop for your business.</Text>
              <Text style={styles.bottomNoteCopy}>Product availability, final prices and delivery serviceability will be confirmed before checkout.</Text>
            </View>
          </>
        ) : (
          <View style={styles.secondaryPage}>
            <Text style={styles.eyebrow}>{activeTab.toUpperCase()}</Text>
            <Text style={styles.sectionTitle}>{activeTab === "Categories" ? "Explore all categories" : activeTab === "Bulk" ? "Bulk buying made easier" : activeTab === "Cart" ? "Your shopping cart" : activeTab === "Orders" ? "Your orders" : "Delivery information"}</Text>
            {activeTab === "Categories" ? (
              <>
                <View style={styles.categoryGrid}>
                  {filteredCategories.map((item) => <CategoryCard key={item.id} item={item} onPress={() => setSearch(item.title)} />)}
                </View>
                <SectionHeading eyebrow="CLIENT CATALOGUE" title="Products from the supplied list" />
                {PRODUCTS.filter((product) => {
                  const q = search.trim().toLowerCase();
                  if (!q || PRODUCT_CATEGORIES.some((category) => category.title.toLowerCase() === q)) {
                    return !q || product.categoryId === PRODUCT_CATEGORIES.find((category) => category.title.toLowerCase() === q)?.id;
                  }
                  return product.name.toLowerCase().includes(q);
                }).map((product) => (
                  <View key={product.id} style={styles.productRow}>
                    <View style={styles.productInitial}><Text style={styles.productInitialText}>{product.name.charAt(0)}</Text></View>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.productName}>{product.name}</Text>
                      <Text style={styles.productCategory}>{PRODUCT_CATEGORIES.find((category) => category.id === product.categoryId)?.title || "CATEGORY TO CONFIRM"}</Text>
                      <Text style={styles.productDescription}>{product.description}</Text>
                    </View>
                    <Text style={styles.productPrice}>Price to be confirmed</Text>
                  </View>
                ))}
                <Text style={styles.catalogueNote}>Only products found in the supplied brochures and price list are shown. Final selling price, pack size and stock will be added after client confirmation.</Text>
              </>
            ) : (
              <View style={styles.emptyPanel}>
                <Text style={styles.emptyIcon}>{activeTab === "Cart" ? "🛒" : activeTab === "Orders" ? "📦" : activeTab === "Bulk" ? "🧾" : "📍"}</Text>
                <Text style={styles.emptyTitle}>{activeTab === "Cart" ? "Your cart is ready for products" : activeTab === "Orders" ? "Your orders will appear here" : activeTab === "Bulk" ? "Tell us what you need in bulk" : "Check delivery by PIN code"}</Text>
                <Text style={styles.emptyCopy}>{activeTab === "Cart" ? "Choose a category to start exploring the catalogue." : activeTab === "Orders" ? "Once you place an order, you can follow its progress here." : activeTab === "Bulk" ? "Bulk quantities and negotiated prices will be supported here." : "Enter your six-digit PIN code above to check whether delivery is available."}</Text>
                {activeTab === "Delivery" && <Text style={styles.pinFeedback}>{pincode.length === 6 ? "PIN entered. Serviceability will be checked against the company's delivery network." : "Enter a valid six-digit PIN code."}</Text>}
                <Pressable style={styles.emptyButton} onPress={() => setActiveTab(activeTab === "Categories" ? "Home" : "Categories")}><Text style={styles.emptyButtonText}>{activeTab === "Categories" ? "Back to home" : "Browse categories →"}</Text></Pressable>
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomTabs}>
        {[
          { id: "Home", icon: "⌂" },
          { id: "Categories", icon: "▦" },
          { id: "Bulk", icon: "▤" },
          { id: "Orders", icon: "◷" },
          { id: "Cart", icon: "🛒" },
        ].map((tab) => (
          <Pressable key={tab.id} onPress={() => chooseTab(tab.id)} style={styles.tab}>
            <Text style={[styles.tabIcon, activeTab === tab.id && styles.tabIconActive]}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, activeTab === tab.id && styles.tabLabelActive]}>{tab.id}</Text>
            {activeTab === tab.id && <View style={styles.tabIndicator} />}
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.ivory },
  topStrip: { backgroundColor: COLORS.forestDeep, minHeight: 25, alignItems: "center", justifyContent: "center", paddingHorizontal: 12 },
  topStripText: { color: "#E7D5A7", fontSize: 8, fontWeight: "800", letterSpacing: 1.3 },
  header: { backgroundColor: COLORS.forest, minHeight: 68, paddingHorizontal: 18, paddingVertical: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  brandLockup: { flexDirection: "row", alignItems: "center", gap: 10, flex: 1, minWidth: 0 },
  brandMark: { width: 42, height: 42, borderRadius: 14, backgroundColor: COLORS.ivory, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#D9C48F" },
  brandMarkText: { color: COLORS.forest, fontSize: 23, fontWeight: "900" },
  brandName: { color: COLORS.white, fontSize: 14, fontWeight: "900", letterSpacing: 0.6 },
  brandCaption: { color: "#D5E1D8", fontSize: 8, fontWeight: "700", letterSpacing: 1.1, marginTop: 3 },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  headerIconButton: { width: 38, height: 38, borderRadius: 13, backgroundColor: "rgba(255,255,255,0.10)", alignItems: "center", justifyContent: "center" },
  headerIcon: { color: COLORS.white, fontSize: 19 },
  cartButton: { flexDirection: "row", alignItems: "center", gap: 6, backgroundColor: COLORS.gold, paddingHorizontal: 13, paddingVertical: 10, borderRadius: 13 },
  cartIcon: { fontSize: 13 },
  cartLabel: { color: COLORS.forestDeep, fontWeight: "900", fontSize: 11 },
  locationRow: { minHeight: 42, paddingHorizontal: 18, flexDirection: "row", alignItems: "center", gap: 7, backgroundColor: "#EDF1E9", borderBottomWidth: 1, borderBottomColor: "#DCE3D9" },
  locationPin: { color: COLORS.forest, fontSize: 18 },
  locationLabel: { color: COLORS.muted, fontSize: 10, fontWeight: "700" },
  pincodeInput: { minWidth: 112, paddingVertical: 5, color: COLORS.ink, fontSize: 11, fontWeight: "800" },
  locationArrow: { marginLeft: "auto", color: COLORS.forest, fontSize: 23 },
  scrollContent: { paddingHorizontal: 18, paddingTop: 16, paddingBottom: 30, maxWidth: 1180, width: "100%", alignSelf: "center" },
  searchBar: { minHeight: 48, borderRadius: 15, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.white, flexDirection: "row", alignItems: "center", paddingHorizontal: 13, gap: 9, marginBottom: 17 },
  searchIcon: { color: COLORS.forest, fontSize: 24 },
  searchInput: { flex: 1, minWidth: 0, color: COLORS.ink, fontSize: 12, paddingVertical: 9 },
  clearSearch: { color: COLORS.forest, fontSize: 10, fontWeight: "800" },
  hero: { minHeight: 310, borderRadius: 24, overflow: "hidden", backgroundColor: COLORS.forest, marginBottom: 13 },
  heroWide: { minHeight: 350 },
  heroImage: { borderRadius: 24 },
  heroShade: { flex: 1, padding: 25, justifyContent: "center", backgroundColor: "rgba(12, 43, 34, 0.68)" },
  heroPill: { alignSelf: "flex-start", borderRadius: 20, backgroundColor: "rgba(247,245,238,0.16)", borderWidth: 1, borderColor: "rgba(247,245,238,0.35)", paddingHorizontal: 11, paddingVertical: 7 },
  heroPillText: { color: "#F8E7BC", fontSize: 8, fontWeight: "900", letterSpacing: 1.3 },
  heroTitle: { color: COLORS.white, fontSize: 38, lineHeight: 43, fontWeight: "900", letterSpacing: -1.2, marginTop: 15, maxWidth: 480 },
  heroDescription: { color: "#E4EDE6", fontSize: 12, lineHeight: 19, maxWidth: 440, marginTop: 10 },
  heroButton: { alignSelf: "flex-start", backgroundColor: COLORS.gold, paddingHorizontal: 17, paddingVertical: 12, borderRadius: 12, marginTop: 18 },
  heroButtonText: { color: COLORS.forestDeep, fontSize: 11, fontWeight: "900" },
  trustRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-around", backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, paddingVertical: 13, paddingHorizontal: 8, marginBottom: 30, gap: 6 },
  trustItem: { flex: 1, alignItems: "center", gap: 4 },
  trustIcon: { color: COLORS.forest, fontSize: 14, fontWeight: "900" },
  trustText: { color: COLORS.muted, fontSize: 8, fontWeight: "700", textAlign: "center" },
  trustDivider: { width: 1, height: 26, backgroundColor: COLORS.line },
  sectionHeading: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: 12, marginBottom: 13, marginTop: 10 },
  eyebrow: { color: "#9A742B", fontSize: 8, fontWeight: "900", letterSpacing: 1.5, marginBottom: 5 },
  sectionTitle: { color: COLORS.ink, fontSize: 22, lineHeight: 27, fontWeight: "900", letterSpacing: -0.55 },
  textAction: { color: COLORS.forest, fontSize: 10, fontWeight: "900", paddingBottom: 3 },
  categoryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 11, marginBottom: 25 },
  categoryCard: { width: "48%", minHeight: 150, backgroundColor: COLORS.white, borderRadius: 18, borderWidth: 1, borderColor: COLORS.line, padding: 13, marginBottom: 10 },
  categoryCardCompact: { width: "48.5%", minHeight: 142 },
  categoryIconWrap: { width: 44, height: 44, borderRadius: 15, alignItems: "center", justifyContent: "center", marginBottom: 11 },
  categoryIcon: { fontSize: 23 },
  categoryName: { color: COLORS.ink, fontSize: 11, fontWeight: "900", lineHeight: 15 },
  categoryNote: { color: COLORS.muted, fontSize: 9, marginTop: 4 },
  categoryArrow: { position: "absolute", right: 12, bottom: 11, width: 25, height: 25, borderRadius: 9, backgroundColor: COLORS.forestSoft, alignItems: "center", justifyContent: "center" },
  categoryArrowText: { color: COLORS.forest, fontWeight: "900", fontSize: 12 },
  bulkBanner: { flexDirection: "row", alignItems: "center", gap: 12, padding: 17, borderRadius: 20, backgroundColor: COLORS.forest, marginBottom: 26 },
  bulkIconWrap: { width: 42, height: 42, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.13)", alignItems: "center", justifyContent: "center" },
  bulkIcon: { fontSize: 20 },
  bulkEyebrow: { color: "#E8D6A8", fontSize: 7, fontWeight: "900", letterSpacing: 1.1 },
  bulkTitle: { color: COLORS.white, fontSize: 14, fontWeight: "900", marginTop: 4 },
  bulkCopy: { color: "#D9E5DD", fontSize: 9, lineHeight: 14, marginTop: 4 },
  bulkButton: { backgroundColor: COLORS.gold, paddingHorizontal: 12, paddingVertical: 11, borderRadius: 11 },
  bulkButtonText: { color: COLORS.forestDeep, fontSize: 9, fontWeight: "900" },
  quickLinks: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 23 },
  quickCard: { flexGrow: 1, flexBasis: "30%", minWidth: 100, backgroundColor: COLORS.white, borderRadius: 16, borderWidth: 1, borderColor: COLORS.line, padding: 13 },
  quickIcon: { fontSize: 20 },
  quickTitle: { color: COLORS.ink, fontSize: 10, fontWeight: "900", marginTop: 9 },
  quickCaption: { color: COLORS.muted, fontSize: 8, marginTop: 4 },
  quickArrow: { color: COLORS.forest, fontSize: 14, fontWeight: "900", marginTop: 10 },
  bottomNote: { borderRadius: 17, backgroundColor: COLORS.paleGold, borderWidth: 1, borderColor: "#F0E2C2", padding: 16, marginBottom: 15 },
  bottomNoteTitle: { color: COLORS.forestDeep, fontSize: 12, fontWeight: "900" },
  bottomNoteCopy: { color: "#6C695E", fontSize: 9, lineHeight: 15, marginTop: 5 },
  productRow: { flexDirection: "row", alignItems: "center", gap: 11, padding: 13, marginBottom: 9, backgroundColor: COLORS.white, borderRadius: 15, borderWidth: 1, borderColor: COLORS.line },
  productInitial: { width: 40, height: 40, borderRadius: 13, backgroundColor: COLORS.forestSoft, alignItems: "center", justifyContent: "center" },
  productInitialText: { color: COLORS.forest, fontSize: 18, fontWeight: "900" },
  productName: { color: COLORS.ink, fontSize: 12, fontWeight: "900" },
  productCategory: { color: COLORS.forest, fontSize: 8, fontWeight: "800", marginTop: 3 },
  productDescription: { color: COLORS.muted, fontSize: 9, lineHeight: 13, marginTop: 3 },
  productPrice: { color: "#8A6A2C", fontSize: 8, fontWeight: "900", maxWidth: 78, textAlign: "right" },
  catalogueNote: { color: COLORS.muted, fontSize: 9, lineHeight: 15, marginTop: 8, marginBottom: 18, padding: 12, backgroundColor: COLORS.paleGold, borderRadius: 12 },
  secondaryPage: { paddingTop: 13, minHeight: 420 },
  emptyPanel: { backgroundColor: COLORS.white, borderRadius: 20, borderWidth: 1, borderColor: COLORS.line, padding: 24, marginTop: 18, alignItems: "center" },
  emptyIcon: { fontSize: 34, marginBottom: 12 },
  emptyTitle: { color: COLORS.ink, fontSize: 17, fontWeight: "900", textAlign: "center" },
  emptyCopy: { color: COLORS.muted, fontSize: 11, lineHeight: 18, textAlign: "center", marginTop: 8, maxWidth: 420 },
  pinFeedback: { color: COLORS.forest, fontSize: 10, fontWeight: "800", marginTop: 12, textAlign: "center" },
  emptyButton: { backgroundColor: COLORS.forest, paddingHorizontal: 17, paddingVertical: 12, borderRadius: 11, marginTop: 18 },
  emptyButtonText: { color: COLORS.white, fontSize: 10, fontWeight: "900" },
  bottomTabs: { minHeight: 62, backgroundColor: COLORS.white, borderTopWidth: 1, borderTopColor: COLORS.line, flexDirection: "row", alignItems: "center", justifyContent: "space-around", paddingHorizontal: 7, paddingTop: 5, paddingBottom: 7 },
  tab: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3 },
  tabIcon: { color: "#849087", fontSize: 19, fontWeight: "700" },
  tabIconActive: { color: COLORS.forest },
  tabLabel: { color: "#849087", fontSize: 8, fontWeight: "700" },
  tabLabelActive: { color: COLORS.forest, fontWeight: "900" },
  tabIndicator: { position: "absolute", top: -6, width: 22, height: 3, borderRadius: 3, backgroundColor: COLORS.gold },
});
