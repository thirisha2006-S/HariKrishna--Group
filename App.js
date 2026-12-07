import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert, Animated, Image, Pressable, SafeAreaView, ScrollView, StatusBar,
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

const ANIMAL_OPTIONS = [
  { id:"Poultry", icon:"🐔", detail:"Chickens, hens & broilers" },
  { id:"Cattle", icon:"🐄", detail:"Cows, calves & buffaloes" },
  { id:"Goat & Sheep", icon:"🐐", detail:"Goats, sheep & lambs" },
  { id:"Pets", icon:"🐾", detail:"Dogs & cats" }
];
const CARE_NEEDS = [
  { id:"All essentials", icon:"✦", terms:[] },
  { id:"Feed & nutrition", icon:"◈", terms:["feed","nutrition","supplement","mineral","vitamin","food"] },
  { id:"Health & hygiene", icon:"✚", terms:["health","hygiene","disinfect","first aid","bandage","glove","thermometer","stethoscope","drench","shampoo"] },
  { id:"Equipment", icon:"⚙", terms:["equipment","feeder","waterer","drinker","tray","incubator","rack","trough","storage","marker","tag"] }
];

const PRODUCTS = [
  { id:"p01", name:"Broiler Starter Crumble Feed", category:"Poultry", type:"Feed & Nutrition", price:5139, unit:"Pack size varies by manufacturer", tag:"Reference product", image:"https://cdn11.bigcommerce.com/s-vmvni2zq0j/products/39810/images/85591/Field--Farm-Poultry__99764.1662386499.500.750.png?c=2", imageSource:"https://www.countrymax.com/blue-seal-backyard-basics-chick-starter-feed-50-pounds/", description:"Starter-stage complete feed is formulated for young broiler chicks. The exact age range, crude protein, energy, amino-acid profile, medication status and feeding schedule differ by manufacturer. Check the printed feed label and follow the supplier or poultry nutritionist's guidance. Store sealed in a cool, dry place." },
  { id:"p02", name:"Layer Poultry Feed", category:"Poultry", type:"Feed & Nutrition", price:4720, unit:"Pack size to be confirmed", tag:"Reference product", image:"https://www.evaurja.com/wp-content/uploads/2025/05/premium-mineral-mixture.png", imageSource:"https://www.evaurja.com/product/evamin-premium-mineral-mixture/", description:"Layer rations are designed for laying hens and normally balance energy, protein, calcium and available phosphorus for egg production. This image is a mineral-mixture reference, not a verified layer-feed pack. Confirm the actual brand, formula, bird age, pack weight and label before listing." },
  { id:"p03", name:"Poultry Feeder and Waterer Set", category:"Poultry", type:"Farm Equipment", price:3480, unit:"Feeder and drinker sizes vary", tag:"Farm equipment", image:"https://www.riverwoodstores.com/cdn/shop/files/8kg_7l.png?v=1720035108", imageSource:"https://www.riverwoodstores.com/products/premier-poultry-7l-or-11l-drinkers-8kg-or-12kg-feeders", description:"A gravity-fed poultry feeder and waterer set helps make feed and drinking water available with less frequent manual refilling. The pictured example is an 8 kg feeder paired with a 7 litre drinker. Check dimensions, material, leg height, capacity and cleaning method before ordering." },
  { id:"p04", name:"Automatic Poultry Nipple Drinker", category:"Poultry", type:"Watering Equipment", price:514, unit:"Individual nipple / system component", tag:"Watering system", image:"https://ilrorwxhlqoqlm5m.ldycdn.com/cloud/jiBprKmilkSRrkiqpjmoiq/chicken-nipple.jpg", imageSource:"https://es.chickenfarmequipment.com/Automaticpoultrynippledrinkerph-17.html", description:"Nipple drinkers connect to a suitable water line and release water when birds activate the pin. The pictured PH-17-style component is a reference example. Confirm pipe compatibility, operating pressure, mounting height, leak rate and cleaning requirements with the equipment supplier." },
  { id:"p05", name:"Chicken Egg Setter Tray", category:"Poultry", type:"Hatchery Equipment", price:850, unit:"Capacity and dimensions vary", tag:"Hatchery", image:"https://cdn.shopify.com/s/files/1/0016/4485/5342/products/Egg_Setter_Tray_-_Chicken_-_80_Eggs.jpg?v=1763374018", imageSource:"https://hatchingtime.com/products/chicken-egg-setter-tray-80-egg", description:"A reusable setter tray holds eggs in separated positions during the incubation process. The pictured example is an 80-egg tray. Confirm tray dimensions, egg capacity, incubator compatibility, material and approved washing or sanitising method before purchase." },
  { id:"p06", name:"Automatic Egg Incubator", category:"Poultry", type:"Hatchery Equipment", price:9731, unit:"Capacity varies by model", tag:"Hatchery equipment", image:"https://www.advwin.com.au/cdn/shop/files/45ad6e1d3ff6c8c5_1024x.jpg?v=1775549170", imageSource:"https://www.advwin.com.au/products/advwin-egg-incubator-with-automatic-egg-turning-108-eggs-630401600", description:"An incubator provides controlled temperature and humidity for hatching eggs. The pictured example is a multi-layer 108-egg model with automatic turning. Actual capacity depends on egg size and tray configuration. Verify temperature accuracy, humidity control, turning mechanism, power backup needs and warranty." },
  { id:"p07", name:"Poultry Disinfectant Spray", category:"Poultry", type:"Farm Hygiene", price:350, unit:"750 ml example pack", tag:"Farm hygiene", image:"https://www.wellandvalleyfeeds.co.uk/cdn/shop/files/1717507866-8040-Aqueos-Poultry-Disinfectant-Spray-750ml_1200x1200.jpg?v=1746445587", imageSource:"https://www.wellandvalleyfeeds.co.uk/products/aqueos-poultry-disinfectant-750ml", description:"A poultry-house disinfectant is used for hygiene of approved surfaces and equipment according to its product label. The pictured item is a 750 ml branded reference example, not a claim that this brand is stocked. Check active ingredients, dilution, contact time, surface compatibility, safety precautions and local approvals before sale or use." },
  { id:"p08", name:"Poultry Vitamin and Mineral Supplement", category:"Poultry", type:"Feed Supplement", price:105, unit:"Bottle size / pack size to confirm", tag:"Supplement", image:"https://www.rndlaboratories.com/images/veterinary_products/minibex-syp.png", imageSource:"https://www.rndlaboratories.com/veterinary_division.php", description:"Liquid vitamin and mineral feed supplements are product-specific formulations. The pictured Minibex Vet pack is a reference example. Confirm species indication, composition, label dosage, withdrawal guidance if any, storage and regulatory status with the manufacturer or a veterinarian. Do not use as a substitute for diagnosis or treatment." },
  { id:"c01", name:"Amul Nutri Plus Cattle Feed", category:"Cattle", type:"Feed & Nutrition", price:1200, unit:"Pack size to be confirmed", tag:"Cattle feed", image:"https://tiimg.tistatic.com/fp/1/007/976/bis-type-iii-nutri-plus-cattle-feed-318.jpg", imageSource:"https://www.tradeindia.com/products/energy-booster-digestion-promotor-pure-dried-brown-amul-nutri-plus-cattel-feed-7976318.html", description:"The pictured product is marketed as Amul Nutri Plus BIS Type III cattle feed. The listing source describes a granulated feed and shows an 18% protein claim on the pack. Verify current formulation, BIS grade, protein guarantee, pack size, manufacturer and suitability for the animal's age and production stage from the actual label." },
  { id:"c02", name:"EVAMIN Premium Mineral Mixture", category:"Cattle", type:"Mineral Supplement", price:220, unit:"1 kg example pack", tag:"Mineral mixture", image:"https://www.evaurja.com/wp-content/uploads/2025/05/premium-mineral-mixture.png", imageSource:"https://www.evaurja.com/product/evamin-premium-mineral-mixture/", description:"The pictured EVAMIN product is described by its manufacturer as a 1 kg premium chelated mineral mixture for animal feed use. Check the current label for species suitability, ingredient and mineral composition, directions, precautions and manufacturer details. Use only as directed by the label or a qualified animal nutrition professional." },
  { id:"c03", name:"Redmond Beef Mineral Mix", category:"Cattle", type:"Mineral Supplement", price:2500, unit:"50 lb example pack", tag:"Mineral supplement", image:"https://image.chewy.com/is/image/catalog/1054150_MAIN._AC_SS1800_V1706298404_.jpg", imageSource:"https://www.chewy.com/redmond-beef-mineral-mix-supplement/dp/1054142", description:"This reference product is a beef mineral mix sold in a 50 lb bag. Mineral blends vary substantially in salt, calcium, phosphorus and trace-mineral content. Confirm the intended livestock class, guaranteed analysis, feeding rate and local availability before presenting it as a stocked item." },
  { id:"c04", name:"Dairy Cattle Feed Pellets", category:"Cattle", type:"Feed & Nutrition", price:1300, unit:"Pack size to be confirmed", tag:"Dairy nutrition", image:"https://tiimg.tistatic.com/fp/1/007/976/bis-type-iii-nutri-plus-cattle-feed-318.jpg", imageSource:"https://www.tradeindia.com/products/energy-booster-digestion-promotor-pure-dried-brown-amul-nutri-plus-cattel-feed-7976318.html", description:"Pelleted cattle feed is generally used as part of a balanced ration alongside suitable roughage and clean water. Nutrient content and feeding rate depend on the product and the animal. Confirm the exact brand, label analysis, pack weight and feeding recommendations before adding this listing to the live catalogue." },
  { id:"g01", name:"Double-Sided Sheep and Goat Hay Rack", category:"Goat & Sheep", type:"Feeding Equipment", price:3800, unit:"Dimensions depend on model", tag:"Livestock equipment", image:"https://www.patura.com/PIM/Artikelgruppen/Artikelbilder/9770/image-thumb__9770__productBigNoWatermark-02/303608_Heudoppelraufe_IMG_0004.4712ffa4.png", imageSource:"https://www.patura.com/en_GB/product/303608-double-sided-hay-rack-with-trough-for-concentrate-feed", description:"A hay rack keeps forage raised and organised for livestock feeding. The pictured Patura example combines a double-sided hay holder with a lower concentrate trough. Confirm dimensions, animal capacity, bar spacing, floor fixing and material finish for the farm layout." },
  { id:"g02", name:"Galvanised Livestock Feed Trough", category:"Goat & Sheep", type:"Feeding Equipment", price:5500, unit:"Length and capacity vary", tag:"Farm equipment", image:"https://www.farmex.ae/product-images/FT200-website-2023April.jpg/2212231000026650479/1100x1100", imageSource:"https://www.farmex.ae/products/a0ed0840af/2212231000026649429", description:"A galvanised feed trough provides a shared feeding space for sheep or goats. The pictured reference is a long Danish-style trough. Confirm length, width, feeding height, steel finish, capacity, installation requirements and freight cost with the supplier." },
  { id:"g03", name:"Goat and Sheep Complete Feed", category:"Goat & Sheep", type:"Feed & Nutrition", price:1200, unit:"Pack size to be confirmed", tag:"Livestock nutrition", image:"https://tiimg.tistatic.com/fp/1/007/976/bis-type-iii-nutri-plus-cattle-feed-318.jpg", imageSource:"https://www.tradeindia.com/products/energy-booster-digestion-promotor-pure-dried-brown-amul-nutri-plus-cattel-feed-7976318.html", description:"Complete feed for goats and sheep must match species, age, pregnancy or lactation status and local forage conditions. This is a category reference image only, not a verified goat/sheep formula. Confirm the correct product label and feeding guidance before publishing." },
  { id:"d01", name:"Pedigree Adult Meat & Rice Dog Food", category:"Pets", type:"Dog Nutrition", price:639, unit:"2.8 kg example pack", tag:"Dog food", image:"https://zigly.com/cdn/shop/files/OTRFO1392.jpg?v=1766587770&width=1445", imageSource:"https://zigly.com/products/pedigree-meat-rice-dry-dog-food-all-breed-adult", description:"The pictured reference is Pedigree Adult Meat & Rice dry dog food. The shown pack is 2.8 kg and is marketed for adult dogs. Check the current pack for feeding guide, ingredients, nutritional analysis, best-before date and suitability for the dog's age, size and health." },
  { id:"d02", name:"Cat Litter and Shampoo Care Bundle", category:"Pets", type:"Cat Care", price:750, unit:"Bundle contents vary", tag:"Cat care", image:"https://pureoxipetcare.com/cdn/shop/files/kedi-bakim-bundle.png?v=1737627047", imageSource:"https://pureoxipetcare.com/en/products/kedi-bakim-paketi", description:"The pictured bundle combines cat litter and pet shampoo. The source describes a 10 kg sodium bentonite litter bag and a 400 ml shampoo bottle. Confirm that each item is suitable for the intended pet, check label directions and ingredients, and list the two products separately if they are not sold as a bundle." },
  { id:"d03", name:"Pet Grooming Shampoo", category:"Pets", type:"Grooming", price:250, unit:"Bottle size to be confirmed", tag:"Pet grooming", image:"https://pureoxipetcare.com/cdn/shop/files/kedi-bakim-bundle.png?v=1737627047", imageSource:"https://pureoxipetcare.com/en/products/kedi-bakim-paketi", description:"Pet shampoos are formulated for different species and coat or skin needs. Check whether the selected product is for dogs, cats or both, read the ingredient list and follow the label directions. Do not use human shampoo or an unverified product on animals." },
  { id:"v01", name:"Minibex Vet Multivitamin Syrup", category:"Veterinary Supplies", type:"Feed Supplement", price:120, unit:"200 ml example pack", tag:"Veterinary product", image:"https://www.rndlaboratories.com/images/veterinary_products/minibex-syp.png", imageSource:"https://www.rndlaboratories.com/veterinary_division.php", description:"The manufacturer page shows Minibex Vet as a multivitamin and mineral liquid feed supplement, with a 200 ml bottle pictured. Confirm the current label, intended species, ingredients, directions, warnings and regulatory classification before sale. Veterinary advice is recommended for sick animals." },
  { id:"e01", name:"Reusable Plastic Egg Tray", category:"Farm Equipment", type:"Egg Handling", price:850, unit:"Capacity varies by model", tag:"Egg handling", image:"https://cdn.shopify.com/s/files/1/0016/4485/5342/products/Egg_Setter_Tray_-_Chicken_-_80_Eggs.jpg?v=1763374018", imageSource:"https://hatchingtime.com/products/chicken-egg-setter-tray-80-egg", description:"Reusable plastic egg trays help separate eggs during handling, storage or incubation depending on the design. Confirm whether the model is for table eggs or hatching eggs, cell count, dimensions, stacking compatibility and cleaning method." },
  { id:"e02", name:"Poultry Egg Transport Tray", category:"Farm Equipment", type:"Egg Handling", price:355, unit:"Capacity and material to confirm", tag:"Transport accessory", image:"https://cdn.shopify.com/s/files/1/0016/4485/5342/products/Egg_Setter_Tray_-_Chicken_-_80_Eggs.jpg?v=1763374018", imageSource:"https://hatchingtime.com/products/chicken-egg-setter-tray-80-egg", description:"Egg transport trays are designed to keep eggs separated and reduce movement during handling. Choose the tray based on egg size, capacity, material, stacking method and compatibility with the farm's crates or collection system." },
  { id:"e03", name:"Animal Feed Storage Sack", category:"Farm Equipment", type:"Storage & Packaging", price:10, unit:"25 kg / 50 kg options to confirm", tag:"Storage accessory", image:"https://image.made-in-china.com/2f0j00pVEMSaCsAwoI/Plain-Plastic-PP-Woven-Bags-50kg-Poultry-Feed-Packaging-Bag-for-Sale.webp", imageSource:"https://sparshpackaging.com/products/animal-feed-pp-woven-bags", description:"PP woven sacks are commonly used to pack and transport poultry, cattle and other animal feeds. The manufacturer describes 25–50 kg capacity options and optional lamination. Confirm actual bag size, liner, moisture protection, stitching and food/feed-grade suitability." },
  { id:"v02", name:"Veterinary Digital Thermometer", category:"Veterinary Supplies", type:"Diagnostic Equipment", price:169, unit:"1 piece · model to confirm", tag:"Temperature monitoring", image:"https://m.media-amazon.com/images/I/71IR%2Bx%2B5JhL.jpg", imageSource:"https://bigamart.com/product/milltrip-veterinary-digital-thermometer-soft-tip-pet-thermometer-for-dogs-cats-cattle-horses-pigs-sheep-fast-accurate-lcd-reading-with-high-sensitivity-probe/", description:"A digital veterinary thermometer is used by trained handlers or veterinary professionals to measure body temperature. This reference model is described with a soft tip and LCD display for several animal species. Confirm measurement range, probe type, waterproof rating, accuracy, battery and cleaning instructions from the supplied manufacturer manual." },
  { id:"v03", name:"Veterinary Stethoscope", category:"Veterinary Supplies", type:"Diagnostic Equipment", price:450, unit:"1 piece · model to confirm", tag:"Clinical instrument", image:"https://australag.au/cdn/shop/files/stethoscope-6428216.jpg?v=1773373569", imageSource:"https://australag.au/products/stethoscope-2", description:"A veterinary stethoscope helps trained users listen to heart, lung and other internal body sounds during an examination. The pictured reference has flexible tubing and a metal chest piece. Confirm tube length, chest-piece type, animal-size suitability, warranty and supplier availability before listing." },
  { id:"v04", name:"Livestock Oral Drench Gun 50 ml", category:"Veterinary Supplies", type:"Dosing Equipment", price:439, unit:"50 ml example model", tag:"Dosing equipment", image:"https://ozfarmer.com/cdn/shop/files/2ef333c5-d66a-4907-b67e-db0434a6ee3a.jpg?v=1737414078", imageSource:"https://ozfarmer.com/products/fusion-drench-gun-50ml", description:"A reusable oral drench gun is a dosing tool for administering suitable oral liquids to livestock under the direction of a veterinarian or product label. The pictured reference is a 50 ml model with a transparent reservoir and adjustable dose selector. Confirm dose range, nozzle type, replacement seals, cleaning method and compatibility before purchase." },
  { id:"v05", name:"Cattle Ear Tag Applicator Kit", category:"Veterinary Supplies", type:"Animal Identification", price:714, unit:"Applicator and tag count to confirm", tag:"Animal identification", image:"https://m.media-amazon.com/images/I/71KATOPe15L._SL1500_.jpg", imageSource:"https://bigamart.com/product/speedwox-livestock-ear-tag-applicator-with-1-100-number-plastic-cow-cattle-ear-tag-and-2-replaceable-ear-tag-needle-pins/", description:"An ear-tag applicator is used to attach identification tags to livestock as part of herd record keeping. This reference kit shows a hand plier, numbered tags and replaceable pins. Confirm tag material, tag numbering, applicator compatibility, replacement pin availability and local animal-identification requirements." },
  { id:"v06", name:"Veterinary Gauze Bandage Roll", category:"Veterinary Supplies", type:"Wound Dressing", price:260, unit:"10 cm × 4 m example roll", tag:"Wound dressing", image:"https://agroarko.pl/hpeciai/240d18df59d7743275b20c90f67f2bed/pol_pl_Bandaz-Mullino-10-cm-x-4-m-20-szt-Kerbl-4516_1.webp", imageSource:"https://agroarko.pl/product-pol-4516-Bandaz-Mullino-10-cm-x-4-m-20-szt-Kerbl-4516.html", description:"A gauze bandage roll is a wound-dressing consumable used as part of a veterinary-directed dressing plan. The pictured reference is listed as 10 cm wide and 4 m long. Confirm sterile or non-sterile status, material, pack quantity and intended use; dressings should be applied with appropriate veterinary guidance." },
  { id:"v07", name:"Veterinary First Aid Kit", category:"Veterinary Supplies", type:"First Aid & Field Kit", price:1050, unit:"Kit contents to be confirmed", tag:"First-aid essentials", image:"https://rx-equine.com/cdn/shop/products/RX_LargeKit_Contents.png?v=1709233862&width=1445", imageSource:"https://rx-equine.com/products/professional-first-aid-kit", description:"A veterinary first-aid kit can organise non-prescription field essentials such as gauze, bandages, gloves, scissors, thermometer and basic examination accessories. The pictured kit is an example of a professional equine kit, not a confirmed PALAMANER HARIKRISHNA GROUP bundle. Publish an exact contents checklist and expiry/storage details before sale. Medicines should be handled separately under veterinary direction." },
  { id:"v08", name:"Veterinary Examination Gloves", category:"Veterinary Supplies", type:"Protective Equipment", price:250, unit:"Pack size and material to confirm", tag:"Protective equipment", image:"https://goodharborpet.com/cdn/shop/files/4_e5cf2dcc-8672-44e1-956e-0d2dcf32f040.jpg?v=1708724253", imageSource:"https://goodharborpet.com/products/birthing-essentials-kit-for-newborn-puppy-kitten-pets", description:"Disposable examination gloves help reduce direct contact during routine animal handling and basic care. The reference image shows nitrile gloves as part of a birthing essentials kit. Confirm glove material, size, powder-free status, sterile or non-sterile status, quantity per pack and intended use before listing." },
  { id:"v09", name:"Veterinary Animal Care Kit", category:"Veterinary Supplies", type:"Clinical Starter Kit", price:3500, unit:"Contents and sizes to confirm", tag:"Field-care kit", image:"https://www.gesagriquip.com/uploads/9/2/5/1/92516372/sh17-670-vet_orig.jpg", imageSource:"https://www.gesagriquip.com/vetset.html", description:"A veterinary field kit can combine practical farm-care items such as disposable gloves, identification accessories, syringes and hygiene products in one organised case. The pictured VetSet is a supplier reference kit. Confirm the exact contents, product brands, expiry dates, replacement parts and whether the kit is intended for trained animal-health workers." },
  { id:"v10", name:"Stainless Steel Veterinary Irrigator Can", category:"Veterinary Supplies", type:"Clinical Equipment", price:1500, unit:"2 litre example model", tag:"Clinical equipment", image:"https://www.vet-shop.ro/upload/galerie_foto_produs/trusa-medicala-de-prim_ajutor-vet-34149_2.jpg", imageSource:"https://chamundaenterprise.org/product/irrigator-can-ss-2-ltr/", description:"An irrigator can is a reusable clinical container used for controlled irrigation in veterinary settings by trained personnel. A supplier lists a 2 litre stainless-steel example. Confirm the exact nozzle, capacity, steel grade, sterilisation method and intended clinical use with the supplier before purchase." },

  { id:"v11", name:"VetSet Farm Animal Care Kit", category:"Veterinary Supplies", type:"Field Care Kit", price:3500, unit:"Kit contents to be confirmed", tag:"Farm care kit", image:"https://www.gesagriquip.com/uploads/9/2/5/1/92516372/sh17-670-vet_orig.jpg", imageSource:"https://www.gesagriquip.com/vetset.html", description:"A portable veterinary field kit can organise commonly used farm-care accessories such as gloves, syringes, identification supplies and hygiene products. This VetSet image is a supplier reference. Confirm the exact contents, sizes, brands, expiry dates and suitability for the intended animal-care tasks before sale." },
  { id:"v12", name:"Large Animal First Aid Box", category:"Veterinary Supplies", type:"First Aid & Wound Care", price:2500, unit:"Kit contents and size to confirm", tag:"Farm first aid", image:"https://cvsonline.com.au/cdn/shop/files/20230902_152900.jpg?v=1724996168&width=1445", imageSource:"https://cvsonline.com.au/products/advanced-first-aid-kit", description:"A large-animal first aid box can keep dressings, gloves, bandages and basic care accessories organised for farm use. The image is an example kit from a supplier. Confirm every included item, sterile status, expiry dates and storage conditions; medicines and treatment products require separate professional guidance." },
  { id:"v13", name:"Livestock Stable First Aid Kit", category:"Veterinary Supplies", type:"First Aid & Wound Care", price:1200, unit:"Contents vary by supplier", tag:"Stable essentials", image:"https://www.equinics.eu/cdn/shop/products/2_47307679-a0b1-491d-8483-e74fa3cca1d4.png?v=1669471454", imageSource:"https://www.equinics.eu/sv/products/forste-hjaelp-kit-til-stalden", description:"A stable first-aid kit may combine bandages, gauze, gloves, a thermometer and basic non-prescription care accessories. This supplier image is a reference example. Verify the contents list, animal suitability, expiry dates and instructions before adding it to the commercial catalogue." },
  { id:"v14", name:"Animal Birthing & Newborn Care Kit", category:"Veterinary Supplies", type:"Maternity & Newborn Care", price:999, unit:"Kit contents to confirm", tag:"Newborn care", image:"https://goodharborpet.com/cdn/shop/files/1_095e245b-eee9-4b79-86cf-f1ce48bdc6f9.jpg?v=1695672959", imageSource:"https://goodharborpet.com/products/birthing-essentials-kit-for-newborn-puppy-kitten-pets", description:"A birthing and newborn-care kit can contain disposable gloves, measuring or feeding accessories and basic hygiene items. The pictured supplier kit is designed for puppies and kittens, not automatically suitable for livestock. Confirm species-specific contents and obtain veterinary guidance before use." },
  { id:"v15", name:"Veterinary Syringe & Measuring Set", category:"Veterinary Supplies", type:"Dosing Accessories", price:420, unit:"Sizes and pack quantity to confirm", tag:"Dosing accessories", image:"https://goatsauthority.com/images/posts/goat-medicine-cabinet.webp", imageSource:"https://goatsauthority.com/goat-medication-dosage-chart/", description:"Reusable or disposable syringes and measuring accessories are selected according to the product being administered and the animal. This is an illustrative category reference, not a confirmed pack. Confirm volume markings, sterile status, material, needle inclusion and local regulatory requirements. Dosing must follow veterinary or label instructions." },
  { id:"v16", name:"Livestock Examination Gloves", category:"Veterinary Supplies", type:"Protective Equipment", price:250, unit:"Material, length and pack size to confirm", tag:"Protective wear", image:"https://goodharborpet.com/cdn/shop/files/4_e5cf2dcc-8672-44e1-956e-0d2dcf32f040.jpg?v=1708724253", imageSource:"https://goodharborpet.com/products/birthing-essentials-kit-for-newborn-puppy-kitten-pets", description:"Examination gloves help reduce direct contact during animal handling and routine care. Select the correct material, size, length and sterile or non-sterile type for the task. The image is a reference from a supplier kit; confirm the actual standalone product and pack quantity." },
  { id:"v17", name:"Livestock Bandage & Dressing Pack", category:"Veterinary Supplies", type:"Wound Dressing", price:500, unit:"Roll dimensions and pack quantity to confirm", tag:"Wound care", image:"https://smgvet.de/cdn/shop/files/ChatGPT_Image_7._Mai_2026_16_12_07.png?v=1778163150&width=800", imageSource:"https://happieanimals.com/die-perfekte-stallapotheke/", description:"A wound-dressing pack may include gauze, padding and cohesive or self-adhesive bandages for veterinary-directed care. This is a stable first-aid reference image. Confirm material, dimensions, sterile status and pack quantity. Significant wounds require assessment by a qualified veterinarian." },
  { id:"v18", name:"Livestock Health & Identification Marker", category:"Veterinary Supplies", type:"Animal Identification", price:350, unit:"Colour and pack size to confirm", tag:"Herd management", image:"https://www.gesagriquip.com/uploads/9/2/5/1/92516372/sh17-670-vet_orig.jpg", imageSource:"https://www.gesagriquip.com/vetset.html", description:"Livestock identification markers are used with a suitable herd-record process to help distinguish animals during routine management. The image is a reference from a multi-item field kit, not a verified standalone marker. Confirm marker type, animal-safe formulation, colour and supplier details." }

];

const money = (n) => "₹" + n.toLocaleString("en-IN");
const API_BASE = (process.env.EXPO_PUBLIC_API_URL || "").replace(/\/$/, "");

export default function App() {
  const { width } = useWindowDimensions();
  const wideScreen = width >= 900;
  const desktop = width >= 760;
  const isPhone = width < 760;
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
  const [finderAnimal, setFinderAnimal] = useState("Poultry");
  const [farmSize, setFarmSize] = useState("100");
  const [purchaseCycle, setPurchaseCycle] = useState("Weekly");
  const [plannerQuantities, setPlannerQuantities] = useState({});
  const [sendingOrder, setSendingOrder] = useState(false);
  const [bulkCategory, setBulkCategory] = useState("All");
  const [bulkQuantities, setBulkQuantities] = useState({});
  const [bulkBuyerType, setBulkBuyerType] = useState("Farm owner");
  const [hubTenderTitle, setHubTenderTitle] = useState("");
  const [hubTenderCategory, setHubTenderCategory] = useState("Poultry");
  const [hubTenderQty, setHubTenderQty] = useState("");
  const [hubTenderLocation, setHubTenderLocation] = useState("");
  const [hubTenderDate, setHubTenderDate] = useState("");
  const [hubTenders, setHubTenders] = useState([]);
  const [hubSupplierName, setHubSupplierName] = useState("");
  const [hubQuotePrice, setHubQuotePrice] = useState("");
  const [hubQuoteDays, setHubQuoteDays] = useState("");
  const [hubQuotes, setHubQuotes] = useState([]);
  const [hubQuoteTenderId, setHubQuoteTenderId] = useState("");
  const [hubQuoteValidity, setHubQuoteValidity] = useState("");

  const [vetAnimal, setVetAnimal] = useState("Poultry");
  const [vetConcern, setVetConcern] = useState("");
  const [vetMessage, setVetMessage] = useState("");
  const [vetMessages, setVetMessages] = useState([]);
  const [vetRequests, setVetRequests] = useState([]);
  const [vetPreferredDate, setVetPreferredDate] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [showBrandIntro, setShowBrandIntro] = useState(true);
  const introOpacity = useRef(new Animated.Value(1)).current;
  const introScale = useRef(new Animated.Value(0.72)).current;
  const introReveal = useRef(new Animated.Value(0)).current;
  const motion = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const reveal = Animated.parallel([
      Animated.spring(introScale, { toValue: 1, speed: 1.2, bounciness: 7, useNativeDriver: true }),
      Animated.timing(introReveal, { toValue: 1, duration: 1500, useNativeDriver: true })
    ]);
    reveal.start();
    const closeTimer = setTimeout(() => {
      Animated.timing(introOpacity, { toValue: 0, duration: 650, useNativeDriver: true }).start(() => setShowBrandIntro(false));
    }, 4300);
    return () => clearTimeout(closeTimer);
  }, [introOpacity, introScale, introReveal]);

  useEffect(() => {
    const animation = Animated.loop(Animated.sequence([
      Animated.timing(motion, { toValue: 1, duration: 5200, useNativeDriver: true }),
      Animated.timing(motion, { toValue: 0, duration: 5200, useNativeDriver: true })
    ]));
    animation.start();
    return () => animation.stop();
  }, [motion]);

  useEffect(() => {
    if (!API_BASE) return;
    fetch(API_BASE + "/products")
      .then(response => { if (!response.ok) throw new Error("Catalogue unavailable"); return response.json(); })
      .then(items => {
        if (Array.isArray(items) && items.length) {
          setCatalog(items.map(p => ({ ...p, type: p.product_type, image: p.image_url || "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=80", rating: "—", tag: p.stock > 0 ? "In stock" : "Availability on request" })));
          setCatalogMode("live");
        } else {
          setCatalog(PRODUCTS);
          setCatalogMode("sample");
        }
      })
      .catch(() => { setCatalog(PRODUCTS); setCatalogMode("offline"); });
  }, []);

  const products = useMemo(() => catalog.filter(p =>
    (category === "All" || p.category === category) &&
    (p.name + " " + p.category + " " + p.type).toLowerCase().includes(search.toLowerCase())
  ), [catalog, category, search]);
  const cartItems = catalog.filter(p => (cart[p.id] || 0) > 0);
  const bulkProducts = catalog.filter(p => bulkCategory === "All" || p.category === bulkCategory);
  const bulkSelected = bulkProducts.filter(p => (bulkQuantities[p.id] || 0) > 0);
  const bulkCount = bulkSelected.reduce((sum, p) => sum + bulkQuantities[p.id], 0);
  const bulkEstimate = bulkSelected.reduce((sum, p) => sum + (Number.isFinite(Number(p.price)) ? Number(p.price) * bulkQuantities[p.id] : 0), 0);
  const bulkPricedLines = bulkSelected.filter(p => Number.isFinite(Number(p.price)) && Number(p.price) > 0).length;
  const setBulkQuantity = (id, value) => setBulkQuantities(old => ({ ...old, [id]: Math.max(0, Math.min(9999, value)) }));
  const cartCount = cartItems.reduce((n, p) => n + cart[p.id], 0);
  const plannerProducts = catalog.filter(p => p.category === finderAnimal || p.category === "Veterinary Supplies").slice(0, 8);
  const plannerSelected = plannerProducts.filter(p => (plannerQuantities[p.id] || 0) > 0);
  const setPlannerQuantity = (id, value) => setPlannerQuantities(old => ({ ...old, [id]: Math.max(0, Math.min(99, value)) }));
  const total = cartItems.reduce((n, p) => n + p.price * cart[p.id], 0);
  const add = id => setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 }));
  const quantity = (id, delta) => setCart(old => {
    const next = { ...old, [id]: Math.max(0, (old[id] || 0) + delta) };
    if (!next[id]) delete next[id];
    return next;
  });
  const navigate = p => { setPage(p); setProduct(null); };

  const ProductCard = ({ item }) => (
    <View style={[s.productCard, { width: desktop ? 268 : isPhone ? Math.min(width * 0.78, 310) : 238 }]}>
      <Pressable onPress={() => setProduct(item)} style={s.productPhoto}>
        <Image source={{ uri: item.image }} style={s.image} resizeMode="cover" />
        <Text style={s.tag}>{item.tag}</Text>
      </Pressable>
      <View style={[s.productBody, isPhone && s.phoneProductBody]}>
        <Text style={s.kicker}>{item.category.toUpperCase()} · {item.type.toUpperCase()}</Text>
        <Pressable onPress={() => setProduct(item)}><Text style={s.productName}>{item.name}</Text></Pressable>
        <Text style={s.rating}>Online market benchmark · indicative, not a confirmed PALAMANER HARIKRISHNA GROUP selling price</Text>
        <View style={s.priceRow}>
          <View><Text style={s.price}>{money(item.price)}</Text><Text style={s.unit}>{item.unit}</Text><Text style={s.finePrint}>Online reference · may vary</Text></View>
          <Pressable onPress={() => add(item.id)} style={s.addButton}><Text style={s.addText}>＋ Add</Text></Pressable>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#102A56" />
      <View style={[s.announcement, isPhone && s.phoneAnnouncement]}><Text style={[s.announcementText, isPhone && s.phoneAnnouncementText]}>THE FARM & ANIMAL CARE COLLECTION  ·  CURATED BY PALAMANER HARIKRISHNA GROUP</Text></View>
      <View style={[s.header, isPhone && s.phoneHeader]}>
        <Pressable style={[s.brand, isPhone && s.phoneBrand]} onPress={() => navigate("Shop")}>
          <Image source={{ uri: "https://raw.githubusercontent.com/thirisha2006-S/HariKrishna--Group/main/assets/hk-group-logo.svg?v=palamaner" }} style={isPhone ? { width: 40, height: 40, borderRadius: 10 } : { width: 50, height: 50, borderRadius: 13 }} resizeMode="contain" />
          <View style={{flex:1,minWidth:0}}><Text numberOfLines={1} adjustsFontSizeToFit style={[s.brandName, isPhone && {fontSize:11,letterSpacing:0.1} ]}>PALAMANER HARIKRISHNA GROUP</Text><Text numberOfLines={1} style={[s.brandCaption, isPhone && {fontSize:7,letterSpacing:0.8}]}>ANIMAL CARE & FARM SUPPLIES</Text></View>
        </Pressable>
        {wideScreen ? <View style={s.nav}>{["Shop", "Wholesale", "Bulk Deals", "Doctor Chat", "Categories", "Cart", "Contact"].map(x =>
          <Pressable key={x} onPress={() => navigate(x === "Bulk Deals" ? "Business Hub" : x)} style={[s.navLink, (x === "Bulk Deals" ? page === "Business Hub" : page === x) && s.navSelected]}><Text style={[s.navText, (x === "Bulk Deals" ? page === "Business Hub" : page === x) && s.navTextSelected]}>{x}{x === "Cart" && cartCount ? " (" + cartCount + ")" : ""}</Text></Pressable>
        )}</View> : null}
        <Pressable style={[s.bagButton, isPhone && s.phoneBagButton]} onPress={() => navigate("Cart")}><Text style={[s.bagText, isPhone && s.phoneBagText]}>Bag · {cartCount}</Text></Pressable>
      </View>
      {!wideScreen ? <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.mobileNavScroll} contentContainerStyle={s.mobileNav}>{["Shop", "Wholesale", "Bulk Deals", "Doctor Chat", "Categories", "Cart", "Contact"].map(x =>
        <Pressable key={x} onPress={() => navigate(x === "Bulk Deals" ? "Business Hub" : x)} style={[s.mobileNavItem, (x === "Bulk Deals" ? page === "Business Hub" : x === page) && s.mobileNavItemSelected]}><Text numberOfLines={1} style={[s.mobileNavText, (x === "Bulk Deals" ? page === "Business Hub" : x === page) && s.navTextSelected]}>{x}{x === "Cart" && cartCount ? " · "+cartCount : ""}</Text></Pressable>
      )}</ScrollView> : null}

      <ScrollView contentContainerStyle={[s.content, isPhone && s.phoneContent]} showsVerticalScrollIndicator={false}>
        {page === "Shop" && !product ? <>
          <View style={[s.hero, desktop && s.heroDesktop, isPhone && s.phoneHero]}>
            {!isPhone ? <>
              <Animated.View pointerEvents="none" style={[s.orb, s.orbOne, { transform:[{ translateY: motion.interpolate({ inputRange:[0,1], outputRange:[0,-28] }) }, { scale: motion.interpolate({ inputRange:[0,1], outputRange:[1,1.12] }) }] }]} />
              <Animated.View pointerEvents="none" style={[s.orb, s.orbTwo, { transform:[{ translateY: motion.interpolate({ inputRange:[0,1], outputRange:[0,34] }) }, { scale: motion.interpolate({ inputRange:[0,1], outputRange:[1,0.9] }) }] }]} />
            </> : null}
            <View style={[s.heroCopy, isPhone && s.phoneHeroCopy]}>
              <Text style={s.heroKicker}>THE HOME OF FARM & ANIMAL CARE</Text>
              <Text style={[s.heroTitle, isPhone && s.phoneHeroTitle]}>Discover the essentials{"\n"}for every farm.</Text>
              <Text style={[s.heroDescription, isPhone && s.phoneHeroDescription]}>A curated destination for poultry, livestock, veterinary essentials and the pets who make a house a home.</Text>
              <Pressable style={[s.primaryButton, isPhone && s.phoneHeroButton]} onPress={() => { setCategory("All"); setSearch(""); navigate("Categories"); }}><Text style={s.primaryButtonText}>Explore the range  →</Text></Pressable>
              <Pressable onPress={() => navigate("Doctor Chat")} style={[{marginTop:10,alignSelf:"flex-start",paddingHorizontal:18,paddingVertical:13,borderRadius:12,borderWidth:1.5,borderColor:"#D8B56A",backgroundColor:"#17263B"}, isPhone && s.phoneDoctorButton]}>
                <Text style={{fontSize:11,fontWeight:"900",color:"#F7F4EC"}}>✚  Talk to a Veterinary Doctor  →</Text>
              </Pressable>
              <View style={[s.heroCategoryLinks, isPhone && s.phoneCategoryLinks]}>
                {["Poultry", "Cattle", "Pets", "Goat & Sheep"].map((name, index) => (
                  <React.Fragment key={name}>
                    {index > 0 ? <Text style={s.heroCategoryDot}>·</Text> : null}
                    <Pressable onPress={() => { setCategory(name); setSearch(""); navigate("Shop"); }}>
                      <Text style={s.heroCategoryLink}>{name}</Text>
                    </Pressable>
                  </React.Fragment>
                ))}
              </View>
            </View>
            <View style={[s.heroVisual, isPhone && s.phoneHeroVisual]}><Image source={{ uri: "https://www.hindustanengineering.in/__l5e/assets-v1/f691a5fd-fad9-469a-838c-8cc6b8d81ff8/animal-feed-hero.jpg" }} style={[s.heroImage, isPhone && s.phoneHeroImage]} resizeMode="cover" /></View>
          </View>
          <View style={[s.benefits, isPhone && s.phoneBenefits]}>
            {[
              { icon:"✦", title:"Thoughtful selection", detail:"Essentials across animal care" },
              { icon:"◇", title:"Clear product details", detail:"Pack and specification guidance" },
              { icon:"♡", title:"Personal assistance", detail:"Help with product enquiries" }
            ].map(item =>
              <View key={item.title} style={s.benefit}>
                <Text style={s.benefitIcon}>{item.icon}</Text>
                <View><Text style={s.benefitText}>{item.title}</Text><Text style={s.benefitDetail}>{item.detail}</Text></View>
              </View>
            )}
          </View>
          <View style={[s.plannerPanel, isPhone && s.phonePlannerPanel]}>
            <View style={[s.plannerHeading, isPhone && s.phonePlannerHeading]}>
              <View style={s.plannerIcon}><Text style={s.plannerIconText}>✦</Text></View>
              <View style={{flex:1}}>
                <Text style={s.plannerEyebrow}>PLAN YOUR NEXT FARM ORDER</Text>
                <Text style={s.plannerTitle}>Build your farm shopping list.</Text>
                <Text style={s.plannerDescription}>Choose the animal group, set your farm size and select the products you want to request.</Text>
              </View>
            </View>
            <View style={[s.plannerMeta, isPhone && s.phonePlannerMeta]}>
              <View style={[s.plannerMetaField, isPhone && s.phonePlannerMetaField]}>
                <Text style={s.finderLabel}>ANIMAL GROUP</Text>
                <View style={s.plannerAnimalRow}>
                  {ANIMAL_OPTIONS.map(option => <Pressable key={option.id} onPress={() => { setFinderAnimal(option.id); setPlannerQuantities({}); }} style={[s.plannerAnimal, finderAnimal === option.id && s.plannerAnimalActive]}><Text style={[s.plannerAnimalText, finderAnimal === option.id && s.plannerAnimalTextActive]}>{option.icon} {option.id}</Text></Pressable>)}
                </View>
              </View>
              <View style={s.plannerMetaField}>
                <Text style={s.finderLabel}>NUMBER OF ANIMALS</Text>
                <TextInput value={farmSize} onChangeText={value => setFarmSize(value.replace(/[^0-9]/g,"").slice(0,6))} keyboardType="number-pad" placeholder="e.g. 100" placeholderTextColor="#948B7B" style={[s.plannerInput, isPhone && s.phoneFormField]}/>
              </View>
            </View>
            <Text style={s.finderLabel}>HOW OFTEN DO YOU PLAN TO ORDER?</Text>
            <View style={s.finderNeeds}>
              {["Weekly","Fortnightly","Monthly","One-time"].map(cycle => <Pressable key={cycle} onPress={() => setPurchaseCycle(cycle)} style={[s.finderNeed, purchaseCycle === cycle && s.finderNeedActive]}><Text style={[s.finderNeedText, purchaseCycle === cycle && s.finderNeedTextActive]}>{cycle}</Text></Pressable>)}
            </View>
            <View style={s.plannerListHeader}><Text style={s.finderLabel}>SELECT PRODUCTS & QUANTITIES</Text><Text style={s.plannerCount}>{plannerSelected.length} selected</Text></View>
            {plannerProducts.length ? plannerProducts.map(item => <View key={item.id} style={s.plannerProductRow}>
              <Image source={{uri:item.image}} style={s.plannerProductImage} resizeMode="cover"/>
              <View style={s.plannerProductCopy}><Text style={s.plannerProductName}>{item.name}</Text><Text style={s.plannerProductType}>{item.type} · {item.unit}</Text></View>
              <View style={s.plannerStepper}>
                <Pressable onPress={() => setPlannerQuantity(item.id, (plannerQuantities[item.id] || 0) - 1)} style={s.plannerStepButton}><Text style={s.plannerStepText}>−</Text></Pressable>
                <Text style={s.plannerStepValue}>{plannerQuantities[item.id] || 0}</Text>
                <Pressable onPress={() => setPlannerQuantity(item.id, (plannerQuantities[item.id] || 0) + 1)} style={s.plannerStepButton}><Text style={s.plannerStepText}>＋</Text></Pressable>
              </View>
            </View>) : <Text style={s.finderEmpty}>No products are listed for this animal group yet.</Text>}
            <View style={[s.plannerSummary, isPhone && s.phonePlannerSummary]}>
              <View style={{flex:1}}><Text style={s.plannerSummaryTitle}>Your farm order draft</Text><Text style={s.plannerSummaryText}>{farmSize || "0"} animals · {purchaseCycle.toLowerCase()} · {plannerSelected.length} product types</Text></View>
              <Pressable disabled={!plannerSelected.length || !Number(farmSize)} onPress={() => { setCart(old => { const next = {...old}; plannerSelected.forEach(item => { next[item.id] = (next[item.id] || 0) + plannerQuantities[item.id]; }); return next; }); navigate("Cart"); }} style={[s.plannerBuildButton, isPhone && s.phonePlannerBuildButton, (!plannerSelected.length || !Number(farmSize)) && {opacity:.45}]}><Text style={s.plannerBuildText}>Add list to bag →</Text></Pressable>
            </View>
            <Text style={s.finderDisclaimer}>Quantities above are the number of product packs or units you choose to request, not calculated feed rations. Confirm pack sizes, animal suitability, availability and pricing with the business before ordering.</Text>
          </View>
          <View style={[s.sectionHeader, isPhone && s.phoneSectionHeader]}><View><Text style={s.kicker}>SHOP BY CATEGORY</Text><Text style={[s.sectionTitle, isPhone && s.phoneSectionTitle]}>Care for every kind of animal.</Text></View><Pressable onPress={() => navigate("Categories")}><Text style={s.link}>All categories →</Text></Pressable></View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[s.categoryRail, isPhone && s.phoneSectionRail]}>{CATEGORIES.slice(1).map(c =>
            <Pressable key={c.id} onPress={() => { setCategory(c.id); setSearch(""); }} style={s.categoryCard}><Text style={s.categoryIcon}>{c.icon}</Text><Text style={s.categoryName}>{c.id}</Text><Text style={s.categoryNote}>{c.note}</Text><Text style={s.categoryArrow}>↗</Text></Pressable>
          )}</ScrollView>
          <View style={[s.sectionHeader, isPhone && s.phoneSectionHeader]}><View><Text style={s.kicker}>YOUR NEXT FARM ESSENTIALS</Text><Text style={[s.sectionTitle, isPhone && s.phoneSectionTitle]}>Popular on PALAMANER HARIKRISHNA GROUP</Text></View><Text style={s.countText}>{products.length} items{catalogMode === "live" ? " · Live catalogue" : catalogMode === "offline" ? " · Preview catalogue" : " · Preview catalogue"}</Text></View>
          <View style={s.searchBox}><Text style={s.searchGlyph}>⌕</Text><TextInput value={search} onChangeText={setSearch} placeholder="Search feed, supplements, equipment..." placeholderTextColor="#71809A" style={[s.searchInput, isPhone && s.phoneFormField]} /></View>
          <View style={s.filters}>{CATEGORIES.map(c => <Pressable key={c.id} onPress={() => setCategory(c.id)} style={[s.filter, category === c.id && s.filterActive]}><Text style={[s.filterText, category === c.id && s.filterTextActive]}>{c.id}</Text></Pressable>)}</View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.products}>{products.map(p => <ProductCard key={p.id} item={p} />)}</ScrollView>
          {products.length === 0 ? <Text style={s.emptyText}>No matching products. Try a different search.</Text> : null}
          <View style={[s.infoBanner, isPhone && s.phoneInfoBanner]}><Text style={s.bannerTitle}>Need help choosing?</Text><Text style={s.bannerText}>Contact the team for product availability and bulk enquiries. For animal health concerns, consult a qualified veterinarian.</Text><Pressable onPress={() => navigate("Contact")} style={s.secondaryButton}><Text style={s.secondaryButtonText}>Contact us →</Text></Pressable></View>
        </> : null}


        {page === "Wholesale" && !product ? <>
          <View style={{backgroundColor:"#102544",borderRadius:24,padding:desktop?34:22,borderWidth:1,borderColor:"#D8B56A",marginBottom:22}}>
            <Text style={{fontSize:9,letterSpacing:2,fontWeight:"900",color:"#E3C77F"}}>HARIKRISHNA WHOLESALE DESK</Text>
            <Text style={{fontSize:desktop?34:27,lineHeight:desktop?41:34,fontWeight:"900",color:"#FFFDF7",marginTop:10}}>Buy smarter. Source in bulk.</Text>
            <Text style={{fontSize:12,lineHeight:21,color:"#E1E6ED",marginTop:9,maxWidth:680}}>Build a consolidated farm-supply basket for your farm, shop or distribution business. Share the quantities you need and request a business quotation.</Text>
            <View style={{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:18}}>
              {["Bulk basket builder","Multiple product categories","Price by quotation"].map(label=><View key={label} style={{backgroundColor:"#263D5D",padding:10,borderRadius:10}}><Text style={{fontSize:10,color:"#F1D99E",fontWeight:"800"}}>{label}</Text></View>)}
            </View>
          </View>
          <View style={{backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:17,padding:18,marginBottom:18}}>
            <Text style={s.kicker}>WHO IS BUYING?</Text><Text style={{fontSize:19,fontWeight:"900",color:"#F7F4EC",marginTop:6}}>Choose your buyer profile</Text>
            <View style={{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:13}}>
              {["Farm owner","Retailer / reseller","Poultry integrator","Institution / distributor"].map(type=><Pressable key={type} onPress={()=>setBulkBuyerType(type)} style={{paddingHorizontal:13,paddingVertical:10,borderRadius:20,borderWidth:1,borderColor:bulkBuyerType===type?"#F7F4EC":"#3A4A60",backgroundColor:bulkBuyerType===type?"#F7F4EC":"#17263B"}}><Text style={{fontSize:10,fontWeight:"800",color:bulkBuyerType===type?"#F1D99E":"#C0CAD6"}}>{type}</Text></Pressable>)}
            </View>
          </View>
          <View style={{flexDirection:desktop?"row":"column",alignItems:desktop?"center":"flex-start",justifyContent:"space-between",gap:12,marginBottom:14}}>
            <View><Text style={s.kicker}>WHOLESALE CATALOGUE</Text><Text style={[s.sectionTitle, isPhone && s.phoneSectionTitle]}>Build your bulk basket</Text><Text style={{fontSize:10,color:"#AAB4C2",marginTop:5}}>Select the quantities you want quoted.</Text></View>
            <View style={{backgroundColor:"#17263B",borderRadius:12,padding:12,borderWidth:1,borderColor:"#3A4A60"}}><Text style={{fontSize:10,fontWeight:"900",color:"#F7F4EC"}}>{bulkSelected.length} products · {bulkCount} units selected</Text></View>
          </View>
          <View style={{backgroundColor:"#17263B",borderWidth:1,borderColor:"#3A4A60",borderRadius:17,padding:17,marginBottom:16}}>
            <View style={{flexDirection:desktop?"row":"column",justifyContent:"space-between",gap:12}}>
              <View style={{flex:1}}>
                <Text style={s.kicker}>BULK PRICE ESTIMATOR</Text>
                <Text style={{fontSize:19,fontWeight:"900",color:"#F7F4EC",marginTop:6}}>Estimate your basket value.</Text>
                <Text style={{fontSize:10,lineHeight:17,color:"#C0CAD6",marginTop:5}}>Choose quantities below to see an indicative reference estimate. This is not a confirmed wholesale offer.</Text>
              </View>
              <View style={{minWidth:desktop?205:undefined,backgroundColor:"#F7F4EC",borderRadius:13,padding:14,justifyContent:"center"}}>
                <Text style={{fontSize:8,fontWeight:"900",letterSpacing:1,color:"#E3C77F"}}>INDICATIVE BASKET ESTIMATE</Text>
                <Text style={{fontSize:24,fontWeight:"900",color:"#FFFDF7",marginTop:5}}>{money(bulkEstimate)}</Text>
                <Text style={{fontSize:9,color:"#E1D1AB",marginTop:4}}>{bulkSelected.length} product types · {bulkCount} units</Text>
              </View>
            </View>
            <View style={{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:14}}>
              {[
                {range:"1–9 units",label:"Retail enquiry"},
                {range:"10–49 units",label:"Bulk quotation"},
                {range:"50+ units",label:"Volume quotation"}
              ].map(t=><View key={t.range} style={{flexGrow:1,flexBasis:105,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:10,padding:10}}>
                <Text style={{fontSize:10,fontWeight:"900",color:"#F7F4EC"}}>{t.range}</Text>
                <Text style={{fontSize:8,color:"#AAB4C2",marginTop:4}}>{t.label}</Text>
              </View>)}
            </View>
            <Text style={{fontSize:9,lineHeight:15,color:"#AAB4C2",marginTop:11}}>{bulkPricedLines === bulkSelected.length && bulkSelected.length > 0 ? "Estimate uses the catalogue's indicative online reference prices multiplied by your selected quantities. No bulk discount is applied." : "Some selected products do not have a usable reference price, so the estimate may be incomplete."} Final wholesale prices, minimum order quantities, taxes, freight and availability must be confirmed by PALAMANER HARIKRISHNA GROUP.</Text>
          </View>
          <View style={s.filters}>{CATEGORIES.map(cat=><Pressable key={cat.id} onPress={()=>setBulkCategory(cat.id)} style={[s.filter,bulkCategory===cat.id&&s.filterActive]}><Text style={[s.filterText,bulkCategory===cat.id&&s.filterTextActive]}>{cat.id}</Text></Pressable>)}</View>
          <View style={{gap:10}}>
            {bulkProducts.map(item=><View key={item.id} style={{flexDirection:"row",alignItems:"center",gap:12,padding:12,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:14}}>
              <Image source={{uri:item.image}} style={{width:desktop?82:66,height:desktop?82:66,borderRadius:10,backgroundColor:"#1C2A3D"}} resizeMode="cover"/>
              <View style={{flex:1,minWidth:0}}><Text style={{fontSize:8,fontWeight:"900",letterSpacing:.7,color:"#D8B56A"}}>{item.category.toUpperCase()} · {item.type.toUpperCase()}</Text>
                <Pressable onPress={()=>setProduct(item)}><Text style={{fontSize:11,fontWeight:"900",color:"#F7F4EC",marginTop:5}}>{item.name}</Text></Pressable>
                <Text style={{fontSize:9,color:"#AAB4C2",marginTop:4}}>{item.unit}</Text><Text style={{fontSize:9,fontWeight:"800",color:"#D8B56A",marginTop:4}}>Wholesale price: request a quote</Text>
              </View>
              <View style={{alignItems:"center",gap:5}}><Text style={{fontSize:8,fontWeight:"900",color:"#AAB4C2"}}>QTY</Text><View style={{flexDirection:"row",alignItems:"center",gap:6}}>
                <Pressable onPress={()=>setBulkQuantity(item.id,(bulkQuantities[item.id]||0)-1)} style={{width:27,height:27,borderRadius:14,backgroundColor:"#26364D",alignItems:"center",justifyContent:"center"}}><Text style={{fontSize:16,fontWeight:"900",color:"#F7F4EC"}}>−</Text></Pressable>
                <Text style={{minWidth:22,textAlign:"center",fontSize:11,fontWeight:"900",color:"#F7F4EC"}}>{bulkQuantities[item.id]||0}</Text>
                <Pressable onPress={()=>setBulkQuantity(item.id,(bulkQuantities[item.id]||0)+1)} style={{width:27,height:27,borderRadius:14,backgroundColor:"#26364D",alignItems:"center",justifyContent:"center"}}><Text style={{fontSize:16,fontWeight:"900",color:"#F7F4EC"}}>＋</Text></Pressable>
              </View></View>
            </View>)}
          </View>
          {bulkProducts.length===0?<Text style={s.emptyText}>No products in this category yet.</Text>:null}
          <View style={{backgroundColor:"#F7F4EC",borderRadius:16,padding:17,marginTop:18,borderWidth:1,borderColor:"#D8B56A",flexDirection:desktop?"row":"column",alignItems:desktop?"center":"stretch",gap:13}}>
            <View style={{flex:1}}><Text style={{fontSize:13,fontWeight:"900",color:"#FFFDF7"}}>Your wholesale enquiry basket</Text><Text style={{fontSize:10,lineHeight:17,color:"#E1D1AB",marginTop:5}}>{bulkSelected.length} product types · {bulkCount} total units · {bulkBuyerType}</Text></View>
            <Pressable disabled={!bulkSelected.length} onPress={()=>{setCart(old=>{const next={...old};bulkSelected.forEach(item=>{next[item.id]=(next[item.id]||0)+bulkQuantities[item.id];});return next;});setOrderNotes("Wholesale enquiry · Buyer type: "+bulkBuyerType+". Please provide a quotation for the selected quantities.");setBulkQuantities({});navigate("Cart");}} style={{backgroundColor:"#D8B56A",paddingHorizontal:18,paddingVertical:13,borderRadius:10,opacity:bulkSelected.length?1:.45,alignItems:"center"}}><Text style={{fontSize:10,fontWeight:"900",color:"#102544"}}>Continue to enquiry bag →</Text></Pressable>
          </View>
          <Text style={s.finePrint}>This is a wholesale enquiry builder, not a live supplier auction. No bulk discount, minimum order quantity, stock availability or delivery promise is assumed. The business confirms final pricing, pack sizes, freight and availability after reviewing your request.</Text>
        </> : null}


        {page === "Business Hub" && !product ? <>
          <View style={{backgroundColor:"#102544",borderRadius:24,padding:desktop?34:22,borderWidth:1,borderColor:"#D8B56A",marginBottom:22,overflow:"hidden"}}>
            <Text style={{fontSize:9,letterSpacing:2,fontWeight:"900",color:"#E3C77F"}}>PALAMANER HARIKRISHNA GROUP · TRADE CENTRE</Text>
            <Text style={{fontSize:desktop?36:29,lineHeight:desktop?43:36,fontWeight:"900",color:"#FFFDF7",marginTop:11}}>A better way to buy in bulk.</Text>
            <Text style={{fontSize:12,lineHeight:21,color:"#E1E6ED",marginTop:10,maxWidth:690}}>Post a buying requirement, invite supplier quotations and compare real offers before you commit. This frontend preview keeps all activity local until supplier and account services are connected.</Text>
            <View style={{flexDirection:"row",flexWrap:"wrap",gap:9,marginTop:20}}>
              {[["01","Bulk tenders"],["02","Supplier directory"],["03","Quote comparison"]].map(x=><View key={x[0]} style={{backgroundColor:"#263D5D",padding:12,borderRadius:12,minWidth:135}}><Text style={{fontSize:9,color:"#E3C77F",fontWeight:"900"}}>{x[0]}</Text><Text style={{fontSize:11,color:"#FFFDF7",fontWeight:"800",marginTop:5}}>{x[1]}</Text></View>)}
            </View>
          </View>

          <View style={{backgroundColor:"#111E30",borderWidth:1,borderColor:"#D8B56A",borderRadius:18,padding:18,marginBottom:18}}>
            <View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
              <View><Text style={s.kicker}>BULK DEAL MARKETPLACE</Text><Text style={{fontSize:22,fontWeight:"900",color:"#F7F4EC",marginTop:6}}>Source together. Compare before you buy.</Text></View>
              <View style={{backgroundColor:"#26364D",paddingHorizontal:11,paddingVertical:7,borderRadius:18}}><Text style={{fontSize:8,fontWeight:"900",color:"#715526"}}>BUYER PREVIEW</Text></View>
            </View>
            <Text style={{fontSize:10,lineHeight:18,color:"#C0CAD6",marginTop:8}}>Create one requirement for the quantity you need. Suppliers can eventually respond with price, pack size, lead time and delivery terms. You compare the offers side by side instead of relying on a single listing.</Text>
            <View style={{flexDirection:desktop?"row":"column",gap:9,marginTop:15}}>
              {[
                {n:"01",title:"Post your requirement",detail:"Specify product, quantity and delivery location."},
                {n:"02",title:"Receive supplier offers",detail:"Compare price, availability and delivery terms."},
                {n:"03",title:"Choose with confidence",detail:"Confirm specifications and final terms directly."}
              ].map(step=><View key={step.n} style={{flex:1,backgroundColor:"#F7F2E8",borderRadius:12,padding:13,borderWidth:1,borderColor:"#E8DDC9"}}><Text style={{fontSize:9,color:"#9A7738",fontWeight:"900"}}>{step.n}</Text><Text style={{fontSize:11,color:"#F7F4EC",fontWeight:"900",marginTop:6}}>{step.title}</Text><Text style={{fontSize:9,color:"#AAB4C2",lineHeight:15,marginTop:4}}>{step.detail}</Text></View>)}
            </View>
            <View style={{backgroundColor:"#102544",borderRadius:13,padding:14,marginTop:13,flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:10}}>
              <View style={{flex:1}}><Text style={{fontSize:11,color:"#FFFDF7",fontWeight:"900"}}>Ready to source in bulk?</Text><Text style={{fontSize:9,color:"#E1D1AB",marginTop:4}}>Build a requirement draft below. No offer is sent yet.</Text></View>
              <Pressable onPress={()=>{setHubTenderTitle("");setHubTenderQty("");setHubTenderLocation("");}} style={{backgroundColor:"#D8B56A",paddingHorizontal:13,paddingVertical:11,borderRadius:9}}><Text style={{fontSize:9,color:"#102544",fontWeight:"900"}}>Start request ↓</Text></Pressable>
            </View>
          </View>

          <View style={{backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:18,padding:18,marginBottom:18}}>
            <Text style={s.kicker}>BUYER WORKSPACE</Text><Text style={{fontSize:22,fontWeight:"900",color:"#F7F4EC",marginTop:6}}>Create a bulk requirement</Text>
            <Text style={{fontSize:10,lineHeight:17,color:"#AAB4C2",marginTop:5}}>Create a buying request with the details suppliers need to prepare a useful quotation. Your draft stays in this browser session and is not published or sent.</Text>
            <Text style={s.fieldLabel}>WHAT DO YOU NEED?</Text>
            <TextInput value={hubTenderTitle} onChangeText={setHubTenderTitle} placeholder="e.g. Layer feed for a poultry farm" style={[s.field, isPhone && s.phoneFormField]}/>
            <Text style={s.fieldLabel}>PRODUCT CATEGORY</Text>
            <View style={{flexDirection:"row",flexWrap:"wrap",gap:7}}>
              {CATEGORIES.slice(1).map(c=><Pressable key={c.id} onPress={()=>setHubTenderCategory(c.id)} style={{paddingHorizontal:11,paddingVertical:9,borderRadius:18,backgroundColor:hubTenderCategory===c.id?"#F7F4EC":"#17263B",borderWidth:1,borderColor:hubTenderCategory===c.id?"#F7F4EC":"#34445A"}}><Text style={{fontSize:9,fontWeight:"800",color:hubTenderCategory===c.id?"#F1D99E":"#C0CAD6"}}>{c.id}</Text></Pressable>)}
            </View>
            <View style={{flexDirection:desktop?"row":"column",gap:12,marginTop:5}}>
              <View style={{flex:1}}><Text style={s.fieldLabel}>QUANTITY / UNITS</Text><TextInput value={hubTenderQty} onChangeText={setHubTenderQty} placeholder="e.g. 250 bags" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/></View>
              <View style={{flex:1}}><Text style={s.fieldLabel}>DELIVERY LOCATION</Text><TextInput value={hubTenderLocation} onChangeText={setHubTenderLocation} placeholder="City, district or PIN code" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/></View>
              <View style={{flex:1}}><Text style={s.fieldLabel}>NEEDED BY (OPTIONAL)</Text><TextInput value={hubTenderDate} onChangeText={setHubTenderDate} placeholder="e.g. 20 Jan 2027" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/></View>
            </View>
            <Pressable disabled={!hubTenderTitle.trim()||!hubTenderQty.trim()||!hubTenderLocation.trim()} onPress={()=>{const tenderId=Date.now().toString();setHubTenders(old=>[{id:tenderId,title:hubTenderTitle.trim(),category:hubTenderCategory,qty:hubTenderQty.trim(),location:hubTenderLocation.trim(),date:hubTenderDate.trim(),status:"Local draft"},...old]);setHubQuoteTenderId(tenderId);setHubTenderTitle("");setHubTenderQty("");setHubTenderLocation("");setHubTenderDate("");Alert.alert("Draft created","Your requirement draft is saved in this browser session. It has not been published or sent to suppliers.");}} style={[s.primaryFull,{opacity:!hubTenderTitle.trim()||!hubTenderQty.trim()||!hubTenderLocation.trim() ? 0.45 : 1}]}><Text style={s.primaryButtonText}>＋ Save requirement draft</Text></Pressable>
            {hubTenders.length>0?<View style={{marginTop:20}}><Text style={{fontSize:13,fontWeight:"900",color:"#F7F4EC",marginBottom:10}}>Your draft requirements ({hubTenders.length})</Text>{hubTenders.map(t=><View key={t.id} style={{padding:13,borderWidth:1,borderColor:"#34445A",borderRadius:12,marginBottom:8,backgroundColor:"#17263B"}}><View style={{flexDirection:"row",justifyContent:"space-between",gap:8}}><Text style={{fontSize:11,fontWeight:"900",color:"#F7F4EC",flex:1}}>{t.title}</Text><Text style={{fontSize:8,fontWeight:"900",color:"#D8B56A"}}>LOCAL DRAFT</Text></View><Text style={{fontSize:9,color:"#C0CAD6",marginTop:5}}>{t.category} · {t.qty} · {t.location}{t.date?" · Needed by "+t.date:""}</Text></View>)}</View>:null}
          </View>

          <View style={{marginBottom:20}}>
            <Text style={s.kicker}>SUPPLIER NETWORK</Text><Text style={[s.sectionTitle, isPhone && s.phoneSectionTitle]}>Supplier directory preview</Text>
            <Text style={{fontSize:10,lineHeight:17,color:"#AAB4C2",marginTop:5,marginBottom:13}}>Profile cards show the planned marketplace experience. These are illustrative placeholders, not registered or verified suppliers.</Text>
            <View style={{flexDirection:"row",flexWrap:"wrap",gap:12}}>
              {[
                {icon:"◈",name:"Feed & Nutrition Partner",focus:"Poultry and cattle feed",area:"Service area to be confirmed"},
                {icon:"✚",name:"Animal Health Supplier",focus:"Veterinary and hygiene supplies",area:"Service area to be confirmed"},
                {icon:"⚙",name:"Farm Equipment Partner",focus:"Drinkers, feeders and farm tools",area:"Service area to be confirmed"}
              ].map((p,i)=><View key={p.name} style={{flexGrow:1,flexBasis:desktop?"30%":240,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:16,padding:17}}>
                <View style={{width:42,height:42,borderRadius:13,backgroundColor:"#26364D",alignItems:"center",justifyContent:"center"}}><Text style={{fontSize:20,color:"#F7F4EC"}}>{p.icon}</Text></View>
                <Text style={{fontSize:12,fontWeight:"900",color:"#F7F4EC",marginTop:13}}>{p.name}</Text>
                <Text style={{fontSize:9,color:"#C0CAD6",marginTop:5}}>{p.focus}</Text>
                <Text style={{fontSize:9,color:"#AAB4C2",marginTop:8}}>{p.area}</Text>
                <View style={{alignSelf:"flex-start",backgroundColor:"#17263B",paddingHorizontal:9,paddingVertical:6,borderRadius:15,marginTop:12}}><Text style={{fontSize:8,fontWeight:"900",color:"#D8B56A"}}>PROFILE PREVIEW</Text></View>
              </View>)}
            </View>
          </View>

          <View style={{backgroundColor:"#17263B",borderWidth:1,borderColor:"#3A4A60",borderRadius:18,padding:18}}>
            <Text style={s.kicker}>QUOTE WORKSPACE</Text><Text style={{fontSize:22,fontWeight:"900",color:"#F7F4EC",marginTop:6}}>Compare offers against one requirement</Text>
            <Text style={{fontSize:10,lineHeight:17,color:"#C0CAD6",marginTop:5}}>Every offer is attached to a specific buyer requirement. Compare like-for-like quantities using the total quoted amount, delivery estimate and offer validity. Enter only quotes you have actually received.</Text>
            <Text style={s.fieldLabel}>SELECT REQUIREMENT</Text>
            {hubTenders.length>0?<View style={{flexDirection:"row",flexWrap:"wrap",gap:7}}>
              {hubTenders.map(t=><Pressable key={t.id} onPress={()=>setHubQuoteTenderId(t.id)} style={{paddingHorizontal:11,paddingVertical:9,borderRadius:18,borderWidth:1,borderColor:hubQuoteTenderId===t.id?"#F7F4EC":"#3A4A60",backgroundColor:hubQuoteTenderId===t.id?"#F7F4EC":"#111E30"}}><Text style={{fontSize:9,fontWeight:"800",color:hubQuoteTenderId===t.id?"#F1D99E":"#C0CAD6"}}>{t.title}</Text></Pressable>)}
            </View>:<View style={{padding:13,backgroundColor:"#111E30",borderRadius:11}}><Text style={{fontSize:10,color:"#AAB4C2"}}>Create a requirement draft first. Supplier offers need a requirement to compare against.</Text></View>}
            {hubTenders.find(t=>t.id===hubQuoteTenderId)?<View style={{backgroundColor:"#111E30",borderWidth:1,borderColor:"#D8B56A",borderRadius:11,padding:12,marginTop:11}}>
              <Text style={{fontSize:10,fontWeight:"900",color:"#F7F4EC"}}>Comparing for: {hubTenders.find(t=>t.id===hubQuoteTenderId).title}</Text>
              <Text style={{fontSize:9,color:"#C0CAD6",marginTop:4}}>{hubTenders.find(t=>t.id===hubQuoteTenderId).category} · Required: {hubTenders.find(t=>t.id===hubQuoteTenderId).qty} · Delivery: {hubTenders.find(t=>t.id===hubQuoteTenderId).location}</Text>
            </View>:null}
            <Text style={s.fieldLabel}>SUPPLIER / BUSINESS NAME</Text><TextInput value={hubSupplierName} onChangeText={setHubSupplierName} placeholder="Enter supplier name" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/>
            <View style={{flexDirection:desktop?"row":"column",gap:12}}>
              <View style={{flex:1}}><Text style={s.fieldLabel}>QUOTED UNIT PRICE (₹)</Text><TextInput value={hubQuotePrice} onChangeText={setHubQuotePrice} keyboardType="decimal-pad" placeholder="e.g. 1250" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/></View>
              <View style={{flex:1}}><Text style={s.fieldLabel}>DELIVERY TIME (DAYS)</Text><TextInput value={hubQuoteDays} onChangeText={setHubQuoteDays} keyboardType="number-pad" placeholder="e.g. 4" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/></View>
              <View style={{flex:1}}><Text style={s.fieldLabel}>OFFER VALID UNTIL</Text><TextInput value={hubQuoteValidity} onChangeText={setHubQuoteValidity} placeholder="e.g. 20 Jan 2027" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/></View>
            </View>
            <Pressable disabled={!hubQuoteTenderId||!hubSupplierName.trim()||!Number.isFinite(Number(hubQuotePrice))||hubQuotePrice.trim()===""||Number(hubQuotePrice)<=0} onPress={()=>{setHubQuotes(old=>[...old,{id:Date.now().toString(),tenderId:hubQuoteTenderId,supplier:hubSupplierName.trim(),unitPrice:Number(hubQuotePrice),days:hubQuoteDays.trim(),validity:hubQuoteValidity.trim()}]);setHubSupplierName("");setHubQuotePrice("");setHubQuoteDays("");setHubQuoteValidity("");}} style={[s.primaryFull,{opacity:!hubQuoteTenderId||!hubSupplierName.trim()||!Number.isFinite(Number(hubQuotePrice))||hubQuotePrice.trim()===""||Number(hubQuotePrice)<=0 ? 0.45 : 1}]}><Text style={s.primaryButtonText}>＋ Add received quotation</Text></Pressable>
            {hubQuoteTenderId&&hubQuotes.filter(q=>q.tenderId===hubQuoteTenderId).length>0?<View style={{marginTop:18}}>
              <Text style={{fontSize:13,fontWeight:"900",color:"#F7F4EC",marginBottom:9}}>Like-for-like comparison ({hubQuotes.filter(q=>q.tenderId===hubQuoteTenderId).length} offers)</Text>
              {[...hubQuotes.filter(q=>q.tenderId===hubQuoteTenderId)].sort((a,b)=>a.unitPrice-b.unitPrice).map((q,i)=>{const tender=hubTenders.find(t=>t.id===q.tenderId);const quantityMatch=tender&&tender.qty.match(/[0-9]+(?:\.[0-9]+)?/);const quantity=quantityMatch?Number(quantityMatch[0]):null;const total=quantity?quantity*q.unitPrice:null;return <View key={q.id} style={{padding:13,backgroundColor:"#111E30",borderWidth:1,borderColor:i===0?"#D8B56A":"#34445A",borderRadius:11,marginBottom:8}}>
                <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:8}}><Text style={{fontSize:11,fontWeight:"900",color:"#F7F4EC",flex:1}}>{q.supplier}</Text><Text style={{fontSize:8,color:i===0?"#47734B":"#AAB4C2",fontWeight:"900"}}>{i===0?"LOWEST UNIT RATE":"RECEIVED OFFER"}</Text></View>
                <View style={{flexDirection:"row",flexWrap:"wrap",justifyContent:"space-between",gap:8,marginTop:9}}>
                  <View><Text style={{fontSize:8,color:"#AAB4C2"}}>UNIT PRICE</Text><Text style={{fontSize:12,fontWeight:"900",color:"#F7F4EC"}}>₹{q.unitPrice.toLocaleString("en-IN")}</Text></View>
                  <View><Text style={{fontSize:8,color:"#AAB4C2"}}>ESTIMATED TOTAL{quantity?" · "+quantity+" UNITS":""}</Text><Text style={{fontSize:12,fontWeight:"900",color:"#F7F4EC"}}>{total?"₹"+total.toLocaleString("en-IN"):"Quantity format unclear"}</Text></View>
                  <View><Text style={{fontSize:8,color:"#AAB4C2"}}>DELIVERY</Text><Text style={{fontSize:12,fontWeight:"900",color:"#F7F4EC"}}>{q.days?q.days+" days":"Not stated"}</Text></View>
                </View>
                <Text style={{fontSize:9,color:"#AAB4C2",marginTop:8}}>Offer valid until: {q.validity||"Not stated"} · Verify pack size, taxes, freight and stock before accepting</Text>
              </View>})}
              <Text style={{fontSize:9,lineHeight:15,color:"#AAB4C2",marginTop:4}}>Lowest unit rate is only a price comparison, not a recommendation. Total estimate multiplies the first number in your requirement quantity by the unit price; check units and pack sizes match before comparing.</Text>
            </View>:<View style={{padding:14,backgroundColor:"#111E30",borderRadius:11,marginTop:14}}><Text style={{fontSize:10,color:"#AAB4C2"}}>{hubQuoteTenderId?"No quotations recorded for this requirement yet.":"Select a requirement to start entering received offers."}</Text></View>}
          </View>
          <Text style={s.finePrint}>Frontend preview only: requirement drafts and quotation entries remain in the current app session. Supplier cards are placeholders. No supplier is verified, no tender is published and no quotation is transmitted or stored on the server.</Text>
        </> : null}

        {page === "Doctor Chat" && !product ? <>
          <View style={{backgroundColor:"#102544",borderRadius:23,padding:desktop?32:22,borderWidth:1,borderColor:"#D8B56A",marginBottom:20}}>
            <Text style={{fontSize:9,letterSpacing:2,fontWeight:"900",color:"#E3C77F"}}>PALAMANER HARIKRISHNA GROUP · VETERINARY CARE</Text>
            <Text style={{fontSize:desktop?34:28,lineHeight:desktop?41:35,fontWeight:"900",color:"#FFFDF7",marginTop:10}}>Doctor Chat</Text>
            <Text style={{fontSize:12,lineHeight:21,color:"#E1E6ED",marginTop:9,maxWidth:690}}>Prepare a consultation request for your animal and keep your questions organised. A registered veterinarian must review and respond before this becomes a real doctor chat service.</Text>
            <View style={{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:17}}>
              {["Animal-specific requests","Photo-ready case notes","Consultation planning"].map(x=><View key={x} style={{backgroundColor:"#263D5D",padding:10,borderRadius:10}}><Text style={{fontSize:9,color:"#F1D99E",fontWeight:"800"}}>{x}</Text></View>)}
            </View>
          </View>
          <View style={{flexDirection:desktop?"row":"column",alignItems:"flex-start",gap:16}}>
            <View style={{flex:1,width:"100%",backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:18,padding:18}}>
              <Text style={s.kicker}>NEW CONSULTATION REQUEST</Text>
              <Text style={{fontSize:21,fontWeight:"900",color:"#F7F4EC",marginTop:6}}>Tell us about the animal</Text>
              <Text style={s.fieldLabel}>ANIMAL TYPE</Text>
              <View style={{flexDirection:"row",flexWrap:"wrap",gap:7}}>
                {ANIMAL_OPTIONS.map(x=><Pressable key={x.id} onPress={()=>setVetAnimal(x.id)} style={{paddingHorizontal:12,paddingVertical:10,borderRadius:18,borderWidth:1,borderColor:vetAnimal===x.id?"#F7F4EC":"#3A4A60",backgroundColor:vetAnimal===x.id?"#F7F4EC":"#17263B"}}><Text style={{fontSize:10,fontWeight:"800",color:vetAnimal===x.id?"#F1D99E":"#C0CAD6"}}>{x.icon} {x.id}</Text></Pressable>)}
              </View>
              <Text style={s.fieldLabel}>WHAT WOULD YOU LIKE TO DISCUSS?</Text>
              <TextInput value={vetConcern} onChangeText={setVetConcern} placeholder="e.g. Reduced appetite, unusual behaviour, general care question..." multiline style={[s.field, isPhone && s.phoneFormField,{minHeight:105,textAlignVertical:"top"}]}/>
              <Text style={s.fieldLabel}>PREFERRED CONSULTATION DATE (OPTIONAL)</Text>
              <TextInput value={vetPreferredDate} onChangeText={setVetPreferredDate} placeholder="e.g. 12 December 2026" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]}/>
              <Pressable disabled={!vetConcern.trim()} onPress={()=>{setVetRequests(old=>[{id:Date.now().toString(),animal:vetAnimal,concern:vetConcern.trim(),date:vetPreferredDate.trim(),status:"Local draft"} ,...old]);setVetConcern("");setVetPreferredDate("");Alert.alert("Request draft saved","This is saved only in the current app session. It has not been sent to a veterinarian.");}} style={[s.primaryFull,{opacity:vetConcern.trim()?1:0.45}]}><Text style={s.primaryButtonText}>Save consultation request draft →</Text></Pressable>
              {vetRequests.length>0?<View style={{marginTop:18}}><Text style={{fontSize:13,fontWeight:"900",color:"#F7F4EC",marginBottom:9}}>Your saved drafts ({vetRequests.length})</Text>{vetRequests.map(x=><View key={x.id} style={{padding:12,borderWidth:1,borderColor:"#34445A",borderRadius:11,marginBottom:8,backgroundColor:"#17263B"}}><View style={{flexDirection:"row",justifyContent:"space-between",gap:8}}><Text style={{fontSize:11,fontWeight:"900",color:"#F7F4EC"}}>{x.animal} consultation</Text><Text style={{fontSize:8,fontWeight:"900",color:"#D8B56A"}}>LOCAL DRAFT</Text></View><Text style={{fontSize:10,color:"#C0CAD6",lineHeight:17,marginTop:5}}>{x.concern}</Text>{x.date?<Text style={{fontSize:9,color:"#AAB4C2",marginTop:5}}>Preferred date: {x.date}</Text>:null}</View>)}</View>:null}
            </View>
            <View style={{flex:1,width:"100%",backgroundColor:"#17263B",borderWidth:1,borderColor:"#3A4A60",borderRadius:18,padding:18}}>
              <Text style={s.kicker}>CHAT PREVIEW</Text><Text style={{fontSize:21,fontWeight:"900",color:"#F7F4EC",marginTop:6}}>Your question space</Text>
              <View style={{backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:12,padding:13,marginTop:13}}>
                <Text style={{fontSize:10,fontWeight:"900",color:"#F7F4EC"}}>Before you start</Text>
                <Text style={{fontSize:9,lineHeight:16,color:"#C0CAD6",marginTop:5}}>You can draft messages here, but no veterinarian is connected and no reply will be generated. Messages remain in this browser session.</Text>
              </View>
              <View style={{marginTop:12,minHeight:130,maxHeight:310}}>
                {vetMessages.length===0?<View style={{padding:16,backgroundColor:"#111E30",borderRadius:12}}><Text style={{fontSize:10,color:"#AAB4C2",lineHeight:17}}>No messages yet. Write your question below to add it to this local preview.</Text></View>:<ScrollView nestedScrollEnabled style={{maxHeight:280}}>{vetMessages.map(m=><View key={m.id} style={{alignSelf:"flex-end",maxWidth:"90%",backgroundColor:"#F7F4EC",padding:12,borderRadius:13,marginBottom:8}}><Text style={{fontSize:8,color:"#E3C77F",fontWeight:"900",marginBottom:4}}>YOUR MESSAGE · {m.animal}</Text><Text style={{fontSize:10,color:"#FFFDF7",lineHeight:17}}>{m.text}</Text></View>)}</ScrollView>}
              </View>
              <Text style={s.fieldLabel}>YOUR MESSAGE</Text>
              <TextInput value={vetMessage} onChangeText={setVetMessage} placeholder="Type your question or case notes..." multiline style={[s.field, isPhone && s.phoneFormField,{minHeight:82,textAlignVertical:"top"}]}/>
              <Pressable disabled={!vetMessage.trim()} onPress={()=>{setVetMessages(old=>[...old,{id:Date.now().toString(),animal:vetAnimal,text:vetMessage.trim()}]);setVetMessage("");}} style={[s.primaryFull,{opacity:vetMessage.trim()?1:0.45}]}><Text style={s.primaryButtonText}>＋ Add to chat draft</Text></Pressable>
              <Text style={s.finePrint}>Photo attachments, real-time messaging and veterinarian replies are not connected yet.</Text>
            </View>
          </View>
          <View style={{backgroundColor:"#FFF8E9",borderWidth:1,borderColor:"#3A4A60",borderRadius:15,padding:16,marginTop:17}}>
            <Text style={{fontSize:12,fontWeight:"900",color:"#715526"}}>Important animal-health notice</Text>
            <Text style={{fontSize:10,lineHeight:17,color:"#C0CAD6",marginTop:5}}>This feature is not an emergency service and does not provide diagnosis, prescriptions or treatment. For breathing difficulty, collapse, severe bleeding, suspected poisoning, inability to stand or rapidly worsening symptoms, contact a local veterinarian or emergency animal hospital immediately. Do not delay urgent care to use this app.</Text>
          </View>
          <Text style={s.finePrint}>Frontend preview only. Drafts are not transmitted, stored on the server or visible to a doctor. A production launch requires verified veterinarians, secure accounts, consent, protected messaging, file-upload controls and response-time arrangements.</Text>
        </> : null}

        {page === "Categories" && !product ? <>
          <Text style={s.kicker}>SHOP THE RANGE</Text><Text style={[s.pageTitle, isPhone && s.phonePageTitle]}>Browse categories</Text><Text style={[s.pageIntro, isPhone && s.phonePageIntro]}>A growing range for farms, livestock and companion animals.</Text>
          <View style={[s.categoryGrid, isPhone && s.phoneCategoryGrid]}>{CATEGORIES.slice(1).map(c =>
            <Pressable key={c.id} onPress={() => { setCategory(c.id); navigate("Shop"); }} style={s.categoryLarge}><Text style={s.categoryIcon}>{c.icon}</Text><Text style={s.categoryName}>{c.id}</Text><Text style={s.categoryNote}>{c.note}</Text><Text style={s.link}>Explore products →</Text></Pressable>
          )}</View>
        </> : null}

        {page === "Cart" && !product ? <>
          <Text style={s.kicker}>YOUR SELECTION</Text><Text style={[s.pageTitle, isPhone && s.phonePageTitle]}>Shopping bag</Text>
          {cartItems.length === 0 ? <View style={s.emptyCart}><Text style={s.emptyIcon}>🛍️</Text><Text style={[s.sectionTitle, isPhone && s.phoneSectionTitle]}>Your bag is empty</Text><Text style={[s.pageIntro, isPhone && s.phonePageIntro]}>Discover useful essentials for your animals.</Text><Pressable style={s.primaryButton} onPress={() => navigate("Shop")}><Text style={s.primaryButtonText}>Continue shopping →</Text></Pressable></View> :
            <View style={[s.cartLayout, desktop && s.cartDesktop, isPhone && s.phoneCartLayout]}>
              <View style={s.cartList}>{cartItems.map(p => <View key={p.id} style={[s.cartItem, isPhone && s.phoneCartItem]}><Image source={{ uri: p.image }} style={[s.cartImage, isPhone && s.phoneCartImage]} /><View style={s.cartItemInfo}><Text style={s.productName}>{p.name}</Text><Text style={s.unit}>{p.unit}</Text><Text style={s.price}>{money(p.price)} each</Text><Text style={s.finePrint}>Indicative online benchmark</Text></View><View style={s.quantity}><Pressable onPress={() => quantity(p.id,-1)} style={s.qtyButton}><Text>−</Text></Pressable><Text style={s.qtyValue}>{cart[p.id]}</Text><Pressable onPress={() => quantity(p.id,1)} style={s.qtyButton}><Text>＋</Text></Pressable></View></View>)}</View>
              <View style={[s.summary, isPhone && s.phoneSummary]}><Text style={s.summaryTitle}>Order summary</Text><View style={s.summaryLine}><Text style={s.muted}>Product subtotal</Text><Text style={s.summaryValue}>To be confirmed</Text></View><View style={s.summaryLine}><Text style={s.muted}>Delivery charges</Text><Text style={s.summaryValue}>To be confirmed</Text></View><View style={s.rule} /><View style={s.summaryLine}><Text style={s.summaryTotal}>Final total</Text><Text style={s.summaryTotal}>To be confirmed</Text></View>
                <Text style={s.fieldLabel}>NAME</Text><TextInput value={name} onChangeText={setName} placeholder="Your name" style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]} />
                <Text style={s.fieldLabel}>MOBILE NUMBER</Text><TextInput value={phone} onChangeText={setPhone} placeholder="10-digit number" keyboardType="phone-pad" maxLength={10} style={[s.field, isPhone && s.phoneFormField, isPhone && s.phoneFormField]} />
                {API_BASE ? <><Text style={s.fieldLabel}>DELIVERY ADDRESS</Text><TextInput value={address} onChangeText={setAddress} placeholder="Full address with area and pincode" multiline style={[s.field, isPhone && s.phoneFormField,{minHeight:76,textAlignVertical:"top"}]} /></> : null}
                <Text style={s.fieldLabel}>ORDER NOTES / WHOLESALE REQUIREMENTS (OPTIONAL)</Text><TextInput value={orderNotes} onChangeText={setOrderNotes} placeholder="Preferred pack sizes, delivery timeline or quotation details" multiline style={[s.field, isPhone && s.phoneFormField,{minHeight:64,textAlignVertical:"top"}]} />
                <Pressable style={s.primaryFull} disabled={sendingOrder} onPress={async () => {
                  if (!name.trim() || !/^\d{10}$/.test(phone)) { Alert.alert("Check your details", "Enter your name and a valid 10-digit mobile number."); return; }
                  if (!API_BASE) { Alert.alert("Demo order request", "Configure EXPO_PUBLIC_API_URL to save orders."); return; }
                  if (!address.trim()) { Alert.alert("Delivery address required", "Enter the full delivery address."); return; }
                  try {
                    setSendingOrder(true);
                    const response = await fetch(API_BASE + "/orders", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({customer_name:name.trim(),phone,address:address.trim(),notes:orderNotes.trim(),items:cartItems.map(p=>({product_id:p.id,quantity:cart[p.id]}))}) });
                    const result = await response.json();
                    if (!response.ok) throw new Error(result.detail || "Could not submit order");
                    Alert.alert("Order request received", "Your request #" + result.id + " has been saved. The team will contact you to confirm.");
                    setCart({}); setName(""); setPhone(""); setAddress(""); setOrderNotes("");
                  } catch (error) { Alert.alert("Order not submitted", error.message); }
                  finally { setSendingOrder(false); }
                }}><Text style={s.primaryButtonText}>{sendingOrder ? "Sending..." : API_BASE ? "Submit order request →" : "Request an order →"}</Text></Pressable>
                <Text style={s.finePrint}>{API_BASE ? "Order requests are saved. Payment and delivery are confirmed separately." : "Demo mode — configure the backend URL to save customer orders."}</Text></View>
            </View>
          }
        </> : null}

        {page === "Contact" && !product ? <>
          <Text style={s.kicker}>WE'RE HERE TO HELP</Text><Text style={[s.pageTitle, isPhone && s.phonePageTitle]}>Contact PALAMANER HARIKRISHNA GROUP</Text><Text style={[s.pageIntro, isPhone && s.phonePageIntro]}>For product questions, availability and bulk enquiries, reach out to the business team.</Text>
          <View style={[s.contactCard, isPhone && s.phoneContactCard]}><Text style={s.contactIcon}>✉</Text><Text style={s.contactTitle}>Product enquiries</Text><Text style={s.bannerText}>Ask about product specifications, pack sizes, availability and bulk requirements.</Text><Text style={s.contactPlaceholder}>Business email and phone number to be added by the owner.</Text></View>
          <View style={[s.contactCard, isPhone && s.phoneContactCard]}><Text style={s.contactIcon}>⌂</Text><Text style={s.contactTitle}>Business details</Text><Text style={s.bannerText}>PALAMANER HARIKRISHNA GROUP · Animal Care & Farm Supplies</Text><Text style={s.contactPlaceholder}>Principal business location: Palamaner, Chittoor, Andhra Pradesh – 517408.</Text><Text style={s.contactPlaceholder}>Trade name: PALAMANER HARIKRISHNA GROUP.</Text></View>
          <View style={[s.infoBanner, isPhone && s.phoneInfoBanner]}><Text style={s.bannerTitle}>Important</Text><Text style={s.bannerText}>This store helps customers discover products. It does not provide veterinary diagnosis or replace professional advice.</Text></View>
        </> : null}

        {product ? <View style={[s.detail, desktop && s.detailDesktop]}><Image source={{ uri: product.image }} style={[s.detailImage, isPhone && s.phoneDetailImage]} resizeMode="cover" /><View style={s.detailInfo}><Pressable onPress={() => setProduct(null)}><Text style={s.link}>← Back to products</Text></Pressable><Text style={[s.kicker,{marginTop:24}]}>{product.category.toUpperCase()} · {product.type.toUpperCase()}</Text><Text style={[s.detailTitle, isPhone && s.phoneDetailTitle]}>{product.name}</Text><Text style={s.rating}>Illustrative catalogue item</Text><Text style={s.detailPrice}>{money(product.price)}</Text><Text style={s.unit}>{product.unit}</Text><Text style={s.finePrint}>Indicative online benchmark · not the confirmed PALAMANER HARIKRISHNA GROUP price</Text><Text style={s.detailDescription}>{product.description}</Text><Pressable style={[s.primaryFull, isPhone && s.phonePrimaryButton]} onPress={() => { add(product.id); setProduct(null); navigate("Cart"); }}><Text style={s.primaryButtonText}>Add to bag →</Text></Pressable><Text style={s.finePrint}>Reference product photo and information: {product.imageSource}. This is not confirmation of stock or brand affiliation. Obtain supplier permission and replace with owner-approved product photos before commercial launch.</Text></View></View> : null}

        <View style={[s.footer, isPhone && s.phoneFooter]}><View><Text style={s.footerBrand}>PALAMANER HARIKRISHNA GROUP</Text><Text style={s.brandCaption}>ANIMAL CARE & FARM SUPPLIES</Text></View><Text style={s.footerTagline}>Care for every creature. Support for every caretaker.</Text><Text style={s.finePrint}>© {new Date().getFullYear()} PALAMANER HARIKRISHNA GROUP · Storefront preview</Text></View>
      </ScrollView>
      {!wideScreen ? <View style={s.phoneTabBar}>
        {[
          {label:"Home",icon:"⌂",target:"Shop"},
          {label:"Shop",icon:"▦",target:"Categories"},
          {label:"Wholesale",icon:"▤",target:"Wholesale"},
          {label:"Doctor",icon:"✚",target:"Doctor Chat"},
          {label:"Bag",icon:"▢",target:"Cart"}
        ].map(tab => <Pressable key={tab.label} onPress={() => navigate(tab.target)} style={s.phoneTab}>
          <Text style={[s.phoneTabIcon, (page === tab.target || (tab.label === "Home" && page === "Shop")) && s.phoneTabActive]}>{tab.icon}</Text>
          <Text style={[s.phoneTabLabel, (page === tab.target || (tab.label === "Home" && page === "Shop")) && s.phoneTabActive]}>{tab.label}{tab.label === "Bag" && cartCount ? " · "+cartCount : ""}</Text>
        </Pressable>)}
      </View> : null}
      {showBrandIntro ? (
        <Animated.View style={[s.brandIntro, { opacity: introOpacity }]}>
          <Image source={{ uri: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1800&q=90" }} style={s.introBackdrop} resizeMode="cover" />
          <View style={s.introShade} />
          <Animated.View style={[s.introContent, { transform: [{ scale: introScale }] }]}>
            <View style={s.introEmblemOuter}>
              <View style={s.introEmblem}>
                <Text style={s.introFeather}>🪶</Text>
                <Text style={s.introMonogram}>HK</Text>
                <View style={s.introGoldLine} />
                <Text style={s.introEmblemCaption}>PALAMANER</Text>
                <Text style={s.introEmblemGroup}>HARIKRISHNA GROUP</Text>
              </View>
            </View>
            <Animated.Text style={[s.introEyebrow, { opacity: introReveal }]}>A TRUSTED FARM & ANIMAL CARE DESTINATION</Animated.Text>
            <Text style={s.introTitle}>Care for every creature.</Text>
            <Text style={s.introSubtitle}>Support for every caretaker.</Text>
            <View style={s.introGallery}>
              <View style={s.introImageCard}><Image source={{uri:"https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=500&q=85"}} style={s.introGalleryImage}/><Text style={s.introImageLabel}>POULTRY</Text></View>
              <View style={s.introImageCard}><Image source={{uri:"https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=500&q=85"}} style={s.introGalleryImage}/><Text style={s.introImageLabel}>LIVESTOCK</Text></View>
              <View style={s.introImageCard}><Image source={{uri:"https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500&q=85"}} style={s.introGalleryImage}/><Text style={s.introImageLabel}>PET CARE</Text></View>
            </View>
            <View style={s.introLoadingTrack}><Animated.View style={[s.introLoadingBar,{transform:[{scaleX:introReveal}]}]}/></View>
            <Text style={s.introLoadingText}>WELCOME TO PALAMANER HARIKRISHNA GROUP</Text>
          </Animated.View>
          <Text style={s.introFooter}>ANIMAL CARE  ·  FARM SUPPLIES  ·  WHOLESALE</Text>
        </Animated.View>
      ) : null}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  orb:{position:"absolute",borderRadius:999,opacity:.22},orbOne:{width:250,height:250,backgroundColor:"#D8B56A",right:"28%",top:-125},orbTwo:{width:190,height:190,backgroundColor:"#34517D",right:-65,bottom:-100},
  brandIntro:{position:"absolute",left:0,right:0,top:0,bottom:0,zIndex:999,backgroundColor:"#061329",alignItems:"center",justifyContent:"center",overflow:"hidden"},introBackdrop:{position:"absolute",width:"100%",height:"100%",opacity:.42},introShade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(4,13,31,0.72)"},introContent:{width:"100%",maxWidth:650,alignItems:"center",paddingHorizontal:22},introEmblemOuter:{width:178,height:178,borderRadius:42,borderWidth:2,borderColor:"#D8B56A",padding:7,backgroundColor:"rgba(8,24,49,0.9)",shadowColor:"#D8B56A",shadowOpacity:.35,shadowRadius:28,shadowOffset:{width:0,height:0},elevation:12},introEmblem:{flex:1,borderRadius:34,borderWidth:1,borderColor:"#9D7B3D",alignItems:"center",justifyContent:"center",backgroundColor:"#102544"},introFeather:{fontSize:26,marginBottom:-4},introMonogram:{fontSize:68,lineHeight:75,fontWeight:"900",color:"#E8C36F",letterSpacing:-5,textShadowColor:"#6E4A18",textShadowOffset:{width:1,height:3},textShadowRadius:5},introGoldLine:{height:2,width:76,backgroundColor:"#D8B56A",marginTop:1,marginBottom:7},introEmblemCaption:{fontSize:10,fontWeight:"900",letterSpacing:2.1,color:"#F5E4B8"},introEmblemGroup:{fontSize:9,fontWeight:"800",letterSpacing:4,color:"#D8B56A",marginTop:2},introEyebrow:{fontSize:9,fontWeight:"900",letterSpacing:2.2,color:"#E6C77F",marginTop:26,textAlign:"center"},introTitle:{fontSize:30,fontWeight:"900",color:"#FFF9EA",textAlign:"center",marginTop:15,letterSpacing:-.7},introSubtitle:{fontSize:14,color:"#E1D1AB",marginTop:7,textAlign:"center"},introGallery:{flexDirection:"row",gap:10,marginTop:30,width:"100%",maxWidth:460},introImageCard:{flex:1,height:104,borderRadius:13,overflow:"hidden",borderWidth:1,borderColor:"#C8A45D",backgroundColor:"#172F50"},introGalleryImage:{width:"100%",height:"100%",opacity:.82},introImageLabel:{position:"absolute",bottom:0,left:0,right:0,textAlign:"center",paddingVertical:6,backgroundColor:"rgba(5,17,37,.78)",fontSize:8,fontWeight:"900",letterSpacing:1.4,color:"#F5D98F"},introLoadingTrack:{height:2,width:160,backgroundColor:"rgba(230,199,127,.25)",marginTop:29,overflow:"hidden"},introLoadingBar:{height:2,width:"100%",backgroundColor:"#E6C77F",transformOrigin:"left"},introLoadingText:{fontSize:8,color:"#D8C9A7",fontWeight:"800",letterSpacing:2,marginTop:12},introFooter:{position:"absolute",bottom:28,fontSize:8,color:"#D8C9A7",letterSpacing:2,fontWeight:"800",textAlign:"center"},
  safe:{flex:1,backgroundColor:"#17263B"}, announcement:{backgroundColor:"#D8B56A",paddingVertical:9,paddingHorizontal:22,alignItems:"center"},announcementText:{color:"#F7F4EC",fontSize:9,letterSpacing:1.5,fontWeight:"900"},
  header:{minHeight:78,backgroundColor:"#102544",borderBottomWidth:1,borderColor:"#293E5D",paddingHorizontal:22,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},brand:{flexDirection:"row",alignItems:"center",gap:11},logo:{width:44,height:44,borderRadius:14,backgroundColor:"#D8B56A",borderWidth:1,borderColor:"#F0D99F",alignItems:"center",justifyContent:"center"},logoText:{color:"#102544",fontWeight:"900",fontSize:15},brandName:{fontSize:16,fontWeight:"900",color:"#FFFDF7",letterSpacing:.2},brandCaption:{fontSize:8,letterSpacing:1.45,color:"#D8C9A7",fontWeight:"800",marginTop:4},nav:{flexDirection:"row",gap:25,alignItems:"center"},navLink:{paddingVertical:11,borderBottomWidth:2,borderColor:"transparent"},navSelected:{borderColor:"#D8B56A"},navText:{fontSize:12,color:"#D6DCE5",fontWeight:"700"},navTextSelected:{color:"#F1D99E"},bagButton:{backgroundColor:"#D8B56A",paddingHorizontal:18,paddingVertical:12,borderRadius:25},bagText:{color:"#102544",fontWeight:"900",fontSize:11},mobileNav:{flexDirection:"row",justifyContent:"space-around",paddingVertical:13,backgroundColor:"#172F50",borderBottomWidth:1,borderColor:"#344967"},mobileNavItemSelected:{borderWidth:1,borderColor:"#D8B56A",backgroundColor:"#1B2B43"},
  mobileNavText:{fontSize:10,color:"#D6DCE5",fontWeight:"800",textAlign:"center"},
  content:{width:"100%",maxWidth:1400,alignSelf:"center",paddingHorizontal:22,paddingTop:24,paddingBottom:46},hero:{backgroundColor:"#102544",borderRadius:26,padding:25,gap:20,overflow:"hidden",position:"relative",borderWidth:1,borderColor:"#C9A65E"},heroDesktop:{flexDirection:"row",padding:42,minHeight:390},heroCopy:{flex:1,justifyContent:"center",paddingVertical:8},kicker:{fontSize:9,color:"#D8B56A",letterSpacing:1.9,fontWeight:"900"},heroKicker:{fontSize:10,color:"#E3C77F",letterSpacing:2.1,fontWeight:"900"},heroTitle:{fontSize:43,lineHeight:49,fontWeight:"900",color:"#FFFDF7",letterSpacing:-1.5,marginTop:14,maxWidth:570},heroDescription:{fontSize:13,lineHeight:23,color:"#E1E6ED",maxWidth:460,marginTop:14},primaryButton:{alignSelf:"flex-start",backgroundColor:"#D8B56A",paddingHorizontal:22,paddingVertical:15,borderRadius:28,marginTop:22,shadowColor:"#000",shadowOpacity:.18,shadowRadius:12,shadowOffset:{width:0,height:5},elevation:3},primaryButtonText:{color:"#102544",fontWeight:"900",fontSize:11},heroFootnote:{color:"#EAF0F8",fontSize:10,fontWeight:"700",marginTop:20},heroCategoryLinks:{flexDirection:"row",flexWrap:"wrap",alignItems:"center",gap:9,marginTop:22},heroCategoryLink:{color:"#FFFDF7",fontSize:11,fontWeight:"800",textDecorationLine:"underline",textDecorationColor:"#D8B56A"},heroCategoryDot:{color:"#D8B56A",fontSize:14,fontWeight:"900"},heroVisual:{flex:1,minHeight:230,borderRadius:18,overflow:"hidden",borderWidth:1,borderColor:"#B99653"},heroImage:{width:"100%",height:"100%",minHeight:230},
  benefits:{paddingVertical:22,borderBottomWidth:1,borderColor:"#E4DCCB",flexDirection:"row",justifyContent:"space-around",flexWrap:"wrap",gap:18},benefit:{flexDirection:"row",alignItems:"center",gap:10,minWidth:190},benefitIcon:{fontSize:22,color:"#9A7738"},benefitText:{fontSize:11,color:"#F7F4EC",fontWeight:"900"},benefitDetail:{fontSize:9,color:"#AAB4C2",marginTop:3},
  sectionHeader:{marginTop:38,marginBottom:17,flexDirection:"row",alignItems:"flex-end",justifyContent:"space-between",gap:12},sectionTitle:{fontSize:26,fontWeight:"900",color:"#F7F4EC",letterSpacing:-.8,marginTop:6},link:{color:"#D8B56A",fontSize:11,fontWeight:"900"},countText:{fontSize:10,color:"#AAB4C2"},categoryGrid:{flexDirection:"row",flexWrap:"wrap",gap:13},categoryCard:{flexGrow:1,flexBasis:145,minHeight:132,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:17,padding:17,shadowColor:"#F7F4EC",shadowOpacity:.04,shadowRadius:9,shadowOffset:{width:0,height:3},elevation:1},categoryLarge:{flexGrow:1,flexBasis:220,minHeight:170,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:18,padding:20},categoryIcon:{fontSize:27,marginBottom:10},categoryName:{fontSize:14,fontWeight:"900",color:"#F7F4EC"},categoryNote:{fontSize:10,color:"#AAB4C2",marginTop:5},categoryArrow:{position:"absolute",right:15,top:15,color:"#9A7738"},
  searchBox:{height:50,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:13,flexDirection:"row",alignItems:"center",paddingHorizontal:14,gap:8},searchGlyph:{fontSize:22,color:"#9A7738"},searchInput:{flex:1,fontSize:12,color:"#F7F4EC"},filters:{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:14,marginBottom:17},filter:{borderWidth:1,borderColor:"#34445A",borderRadius:20,paddingHorizontal:14,paddingVertical:9,backgroundColor:"#111E30"},filterActive:{backgroundColor:"#F7F4EC",borderColor:"#F7F4EC"},filterText:{fontSize:10,color:"#AAB4C2",fontWeight:"800"},filterTextActive:{color:"#F1D99E"},products:{flexDirection:"row",flexWrap:"wrap",gap:13},productCard:{backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:17,overflow:"hidden",marginBottom:4,shadowColor:"#F7F4EC",shadowOpacity:.05,shadowRadius:10,shadowOffset:{width:0,height:4},elevation:2},productPhoto:{height:158,backgroundColor:"#1C2A3D"},image:{width:"100%",height:"100%"},tag:{position:"absolute",top:10,left:10,backgroundColor:"#F6EBD1",color:"#715526",fontSize:8,fontWeight:"900",paddingHorizontal:10,paddingVertical:6,borderRadius:15,overflow:"hidden"},productBody:{padding:13},productName:{fontSize:12,fontWeight:"900",color:"#F7F4EC",marginTop:7},rating:{fontSize:9,color:"#D8B56A",fontWeight:"800",marginTop:7},muted:{color:"#AAB4C2",fontWeight:"500"},priceRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:12},price:{fontSize:14,color:"#F7F4EC",fontWeight:"900"},unit:{fontSize:9,color:"#AAB4C2",marginTop:4},addButton:{backgroundColor:"#26364D",paddingHorizontal:11,paddingVertical:9,borderRadius:9,borderWidth:1,borderColor:"#D8B56A"},addText:{color:"#F7F4EC",fontSize:10,fontWeight:"900"},emptyText:{padding:22,color:"#AAB4C2"},
  infoBanner:{backgroundColor:"#17263B",borderWidth:1,borderColor:"#3A4A60",borderRadius:18,padding:23,marginTop:36},bannerTitle:{fontSize:20,fontWeight:"900",color:"#F7F4EC"},bannerText:{fontSize:12,lineHeight:20,color:"#C0CAD6",marginTop:8,maxWidth:680},secondaryButton:{alignSelf:"flex-start",borderWidth:1,borderColor:"#9A7738",borderRadius:22,paddingHorizontal:16,paddingVertical:11,marginTop:15},secondaryButtonText:{fontSize:10,fontWeight:"900",color:"#F7F4EC"},
  pageTitle:{fontSize:34,fontWeight:"900",color:"#F7F4EC",marginTop:9,letterSpacing:-.9},pageIntro:{fontSize:13,lineHeight:22,color:"#C0CAD6",marginTop:9,marginBottom:24,maxWidth:650},emptyCart:{alignItems:"center",paddingVertical:65},emptyIcon:{fontSize:42,marginBottom:14},cartLayout:{gap:18},cartDesktop:{flexDirection:"row",alignItems:"flex-start"},cartList:{flex:1},cartItem:{flexDirection:"row",alignItems:"center",gap:12,padding:13,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:15,marginBottom:11},cartImage:{width:74,height:74,borderRadius:10},cartItemInfo:{flex:1},quantity:{flexDirection:"row",alignItems:"center",gap:10},qtyButton:{width:29,height:29,borderWidth:1,borderColor:"#3A4A60",borderRadius:16,alignItems:"center",justifyContent:"center",backgroundColor:"#26364D"},qtyValue:{fontWeight:"900",color:"#F7F4EC"},summary:{width:"100%",maxWidth:380,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:17,padding:19},summaryTitle:{fontSize:18,fontWeight:"900",color:"#F7F4EC",marginBottom:18},summaryLine:{flexDirection:"row",justifyContent:"space-between",marginBottom:12},summaryValue:{fontSize:11,color:"#F7F4EC",fontWeight:"800"},rule:{height:1,backgroundColor:"#34445A",marginVertical:8},summaryTotal:{fontSize:15,fontWeight:"900",color:"#F7F4EC"},fieldLabel:{fontSize:9,color:"#C0CAD6",fontWeight:"900",letterSpacing:1,marginTop:14,marginBottom:6},field:{borderWidth:1,borderColor:"#34445A",borderRadius:9,padding:12,fontSize:12,color:"#F7F4EC",backgroundColor:"#111E30"},primaryFull:{backgroundColor:"#F7F4EC",padding:15,borderRadius:10,alignItems:"center",marginTop:18,borderWidth:1,borderColor:"#D8B56A"},finePrint:{fontSize:9,lineHeight:14,color:"#AAB4C2",marginTop:10},
  contactCard:{maxWidth:650,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:17,padding:21,marginBottom:14},contactIcon:{fontSize:24,color:"#9A7738"},contactTitle:{fontSize:17,fontWeight:"900",color:"#F7F4EC",marginTop:11,marginBottom:7},contactPlaceholder:{fontSize:10,color:"#D8B56A",fontWeight:"800",marginTop:13},detail:{gap:21},detailDesktop:{flexDirection:"row",alignItems:"flex-start"},detailImage:{width:"100%",maxWidth:500,height:340,borderRadius:18,backgroundColor:"#1C2A3D"},detailInfo:{flex:1,maxWidth:560},detailTitle:{fontSize:31,fontWeight:"900",color:"#F7F4EC",marginTop:11},detailPrice:{fontSize:26,fontWeight:"900",color:"#F7F4EC",marginTop:20},detailDescription:{fontSize:13,lineHeight:23,color:"#C0CAD6",marginTop:19},
  plannerPanel:{backgroundColor:"#17263B",borderWidth:1,borderColor:"#3A4A60",borderRadius:23,padding:22,marginTop:24},plannerHeading:{flexDirection:"row",alignItems:"center",gap:14,marginBottom:12},plannerIcon:{width:45,height:45,borderRadius:14,backgroundColor:"#F7F4EC",alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:"#D8B56A"},plannerIconText:{fontSize:22,color:"#E3C77F"},plannerEyebrow:{fontSize:9,letterSpacing:1.5,fontWeight:"900",color:"#D8B56A"},plannerTitle:{fontSize:23,fontWeight:"900",color:"#F7F4EC",marginTop:5},plannerDescription:{fontSize:11,lineHeight:18,color:"#C0CAD6",marginTop:5,maxWidth:650},plannerMeta:{flexDirection:"row",flexWrap:"wrap",gap:16,marginTop:10},plannerMetaField:{flex:1,minWidth:230},plannerAnimalRow:{flexDirection:"row",flexWrap:"wrap",gap:6},plannerAnimal:{paddingHorizontal:10,paddingVertical:9,borderRadius:18,borderWidth:1,borderColor:"#3A4A60",backgroundColor:"#111E30"},plannerAnimalActive:{backgroundColor:"#F7F4EC",borderColor:"#F7F4EC"},plannerAnimalText:{fontSize:9,fontWeight:"800",color:"#C0CAD6"},plannerAnimalTextActive:{color:"#F1D99E"},plannerInput:{height:39,borderWidth:1,borderColor:"#3A4A60",borderRadius:9,backgroundColor:"#111E30",paddingHorizontal:12,fontSize:12,color:"#F7F4EC"},plannerListHeader:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:12},plannerCount:{fontSize:10,fontWeight:"900",color:"#D8B56A"},plannerProductRow:{flexDirection:"row",alignItems:"center",gap:10,padding:10,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:12,marginBottom:8},plannerProductImage:{width:49,height:49,borderRadius:8,backgroundColor:"#1C2A3D"},plannerProductCopy:{flex:1},plannerProductName:{fontSize:10,fontWeight:"900",color:"#F7F4EC"},plannerProductType:{fontSize:8,color:"#AAB4C2",marginTop:4},plannerStepper:{flexDirection:"row",alignItems:"center",gap:7},plannerStepButton:{width:25,height:25,borderRadius:14,backgroundColor:"#26364D",borderWidth:1,borderColor:"#D8B56A",alignItems:"center",justifyContent:"center"},plannerStepText:{fontSize:14,fontWeight:"900",color:"#F7F4EC"},plannerStepValue:{minWidth:15,textAlign:"center",fontSize:11,fontWeight:"900",color:"#F7F4EC"},plannerSummary:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:"#F7F4EC",padding:15,borderRadius:13,marginTop:12},plannerSummaryTitle:{fontSize:12,fontWeight:"900",color:"#FFFDF7"},plannerSummaryText:{fontSize:9,color:"#E1D1AB",marginTop:4},plannerBuildButton:{backgroundColor:"#D8B56A",paddingHorizontal:14,paddingVertical:12,borderRadius:9},plannerBuildText:{fontSize:9,fontWeight:"900",color:"#F7F4EC"},
  finderPanel:{backgroundColor:"#111E30",borderWidth:1,borderColor:"#3A4A60",borderRadius:23,padding:22,marginTop:30,shadowColor:"#F7F4EC",shadowOpacity:.07,shadowRadius:18,shadowOffset:{width:0,height:8},elevation:2},
  finderIntro:{backgroundColor:"#F7F4EC",borderWidth:1,borderColor:"#B99653",borderRadius:17,padding:22,marginBottom:20},finderEyebrow:{fontSize:9,letterSpacing:1.7,fontWeight:"900",color:"#E3C77F"},finderTitle:{fontSize:25,lineHeight:31,fontWeight:"900",color:"#FFFDF7",marginTop:10,maxWidth:540},finderDescription:{fontSize:12,lineHeight:20,color:"#E1E6ED",marginTop:8,maxWidth:560},
  finderLabel:{fontSize:9,letterSpacing:1.3,fontWeight:"900",color:"#D8B56A",marginTop:16,marginBottom:11},finderChoices:{flexDirection:"row",flexWrap:"wrap",gap:10},finderChoice:{flexDirection:"row",alignItems:"center",gap:10,flexGrow:1,flexBasis:210,borderWidth:1,borderColor:"#34445A",borderRadius:13,padding:12,backgroundColor:"#17263B"},finderChoiceActive:{backgroundColor:"#F7F4EC",borderColor:"#F7F4EC"},finderChoiceIcon:{fontSize:23},finderChoiceCopy:{flex:1},finderChoiceName:{fontSize:12,fontWeight:"900",color:"#F7F4EC"},finderChoiceNameActive:{color:"#FFFDF7"},finderChoiceDetail:{fontSize:9,color:"#AAB4C2",marginTop:3},finderChoiceDetailActive:{color:"#E1E6ED"},finderTick:{color:"#E3C77F",fontWeight:"900"},
  finderNeeds:{flexDirection:"row",flexWrap:"wrap",gap:8},finderSearch:{height:46,flexDirection:"row",alignItems:"center",gap:8,paddingHorizontal:12,borderWidth:1,borderColor:"#34445A",borderRadius:11,backgroundColor:"#17263B"},finderSearchInput:{flex:1,fontSize:11,color:"#F7F4EC"},finderClear:{fontSize:10,fontWeight:"900",color:"#D8B56A"},finderNeed:{borderWidth:1,borderColor:"#34445A",borderRadius:20,paddingHorizontal:14,paddingVertical:10,backgroundColor:"#111E30"},finderNeedActive:{backgroundColor:"#26364D",borderColor:"#9A7738"},finderNeedText:{fontSize:10,color:"#C0CAD6",fontWeight:"800"},finderNeedTextActive:{color:"#F7F4EC"},
  finderResultHeader:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:17,marginBottom:11},finderResultCount:{fontSize:11,color:"#AAB4C2",marginTop:3},finderResults:{gap:9},finderResultCard:{flexDirection:"row",alignItems:"center",gap:11,padding:10,borderWidth:1,borderColor:"#2A3A50",borderRadius:13,backgroundColor:"#17263B"},finderProductTap:{flex:1,flexDirection:"row",alignItems:"center",gap:11},finderProductImage:{width:64,height:64,borderRadius:9,backgroundColor:"#1C2A3D"},finderProductCopy:{flex:1},finderProductType:{fontSize:8,color:"#D8B56A",fontWeight:"900",textTransform:"uppercase"},finderProductName:{fontSize:11,color:"#F7F4EC",fontWeight:"900",marginTop:4},finderProductPrice:{fontSize:9,color:"#AAB4C2",marginTop:4},finderAdd:{width:35,height:35,borderRadius:19,backgroundColor:"#D8B56A",alignItems:"center",justifyContent:"center"},finderAddText:{fontSize:19,fontWeight:"900",color:"#F7F4EC"},finderEmpty:{fontSize:11,color:"#AAB4C2",backgroundColor:"#17263B",padding:15,borderRadius:11},finderDisclaimer:{fontSize:9,lineHeight:15,color:"#AAB4C2",marginTop:13},
  footer:{backgroundColor:"#102544",borderRadius:18,marginTop:42,padding:23,gap:11},footerBrand:{fontSize:16,fontWeight:"900",color:"#FFFDF7"},footerTagline:{fontSize:10,color:"#E1D1AB"},

  /* Cinematic streaming-style storefront skin */
  safe:{flex:1,backgroundColor:"#070D18"},
  announcement:{backgroundColor:"#0A1424",paddingVertical:8,paddingHorizontal:22,alignItems:"center",borderBottomWidth:1,borderColor:"#26364D"},
  announcementText:{color:"#D8B56A",fontSize:9,letterSpacing:1.7,fontWeight:"900"},
  header:{minHeight:82,backgroundColor:"#070D18",borderBottomWidth:1,borderColor:"#25334A",paddingHorizontal:24,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  navText:{fontSize:12,color:"#C6CED9",fontWeight:"700"},navTextSelected:{color:"#E8C779"},
  bagButton:{backgroundColor:"#D8B56A",paddingHorizontal:18,paddingVertical:12,borderRadius:8},
  bagText:{color:"#091426",fontWeight:"900",fontSize:11},
  mobileNav:{flexDirection:"row",justifyContent:"space-around",paddingVertical:13,backgroundColor:"#0C1728",borderBottomWidth:1,borderColor:"#26364D"},
  mobileNavText:{fontSize:10,color:"#D6DCE5",fontWeight:"800"},
  content:{width:"100%",maxWidth:1500,alignSelf:"center",paddingHorizontal:22,paddingTop:22,paddingBottom:50},
  hero:{backgroundColor:"#101D31",borderRadius:20,padding:38,gap:20,overflow:"hidden",position:"relative",borderWidth:1,borderColor:"#35445B",minHeight:420},
  heroDesktop:{flexDirection:"row",padding:44,minHeight:450},
  heroTitle:{fontSize:46,lineHeight:54,fontWeight:"900",color:"#FFFDF7",letterSpacing:-1.8,marginTop:14,maxWidth:620},
  heroDescription:{fontSize:14,lineHeight:24,color:"#D3DBE6",maxWidth:480,marginTop:14},
  heroVisual:{flex:1,minHeight:280,borderRadius:14,overflow:"hidden",borderWidth:1,borderColor:"#A8874C"},
  heroImage:{width:"100%",height:"100%",minHeight:280},
  primaryButton:{alignSelf:"flex-start",backgroundColor:"#D8B56A",paddingHorizontal:23,paddingVertical:15,borderRadius:7,marginTop:22},
  primaryButtonText:{color:"#0B1729",fontWeight:"900",fontSize:11},
  sectionHeader:{marginTop:38,marginBottom:16,flexDirection:"row",alignItems:"flex-end",justifyContent:"space-between",gap:12},
  kicker:{fontSize:9,color:"#D8B56A",letterSpacing:1.9,fontWeight:"900"},
  sectionTitle:{fontSize:25,fontWeight:"900",color:"#F7F4EC",letterSpacing:-.8,marginTop:6},
  countText:{fontSize:10,color:"#A8B3C3"},
  categoryRail:{flexDirection:"row",gap:13,paddingBottom:5},
  categoryCard:{width:190,minHeight:145,backgroundColor:"#121F33",borderWidth:1,borderColor:"#2D3D54",borderRadius:12,padding:17},
  categoryName:{fontSize:14,fontWeight:"900",color:"#F8F5ED"},
  categoryNote:{fontSize:10,color:"#AAB4C2",marginTop:5},
  categoryIcon:{fontSize:27,marginBottom:10,color:"#E2C47C"},
  searchBox:{height:48,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:8,flexDirection:"row",alignItems:"center",paddingHorizontal:14,gap:8},
  searchGlyph:{fontSize:22,color:"#D8B56A"},
  searchInput:{flex:1,fontSize:12,color:"#F6F2E9"},
  filters:{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:14,marginBottom:17},
  filter:{borderWidth:1,borderColor:"#34445A",borderRadius:20,paddingHorizontal:14,paddingVertical:9,backgroundColor:"#111E30"},
  filterActive:{backgroundColor:"#D8B56A",borderColor:"#D8B56A"},
  filterText:{fontSize:10,color:"#D0D7E0",fontWeight:"800"},
  filterTextActive:{color:"#091426"},
  products:{flexDirection:"row",gap:14,paddingBottom:12},
  productCard:{backgroundColor:"#111E30",borderWidth:1,borderColor:"#2C3B51",borderRadius:11,overflow:"hidden",marginBottom:4},
  productPhoto:{height:174,backgroundColor:"#1C2A3D"},
  productBody:{padding:14},
  productName:{fontSize:13,fontWeight:"900",color:"#F7F4EC",marginTop:7,minHeight:36},
  rating:{fontSize:8,color:"#AEB8C5",fontWeight:"700",marginTop:7},
  price:{fontSize:15,color:"#F3D48A",fontWeight:"900"},
  unit:{fontSize:9,color:"#AAB4C2",marginTop:4},
  finePrint:{fontSize:8,lineHeight:12,color:"#8F9BAC",marginTop:5},
  addButton:{backgroundColor:"#D8B56A",paddingHorizontal:11,paddingVertical:9,borderRadius:7,borderWidth:1,borderColor:"#D8B56A"},
  addText:{color:"#0B1729",fontSize:10,fontWeight:"900"},
  tag:{position:"absolute",top:10,left:10,backgroundColor:"rgba(7,13,24,.88)",color:"#E8C779",fontSize:8,fontWeight:"900",paddingHorizontal:10,paddingVertical:6,borderRadius:5,overflow:"hidden"},
  benefits:{paddingVertical:21,borderBottomWidth:1,borderColor:"#25334A",flexDirection:"row",justifyContent:"space-around",flexWrap:"wrap",gap:18},
  benefitText:{fontSize:11,color:"#F2EEE5",fontWeight:"900"},
  benefitDetail:{fontSize:9,color:"#A8B3C3",marginTop:3},
  plannerPanel:{backgroundColor:"#101D31",borderWidth:1,borderColor:"#35445B",borderRadius:16,padding:22,marginTop:24},
  plannerTitle:{fontSize:23,fontWeight:"900",color:"#F7F4EC",marginTop:5},
  plannerDescription:{fontSize:11,lineHeight:18,color:"#B7C1CE",marginTop:5,maxWidth:650},
  finderLabel:{fontSize:9,letterSpacing:1.3,fontWeight:"900",color:"#D8B56A",marginTop:16,marginBottom:11},
  plannerAnimal:{paddingHorizontal:10,paddingVertical:9,borderRadius:18,borderWidth:1,borderColor:"#3A4A60",backgroundColor:"#17263B"},
  plannerAnimalText:{fontSize:9,fontWeight:"800",color:"#D6DDE6"},
  plannerAnimalActive:{backgroundColor:"#D8B56A",borderColor:"#D8B56A"},
  plannerAnimalTextActive:{color:"#091426"},
  plannerInput:{height:39,borderWidth:1,borderColor:"#3A4A60",borderRadius:8,backgroundColor:"#0C1728",paddingHorizontal:12,fontSize:12,color:"#F6F2E9"},
  plannerProductRow:{flexDirection:"row",alignItems:"center",gap:10,padding:10,backgroundColor:"#17263B",borderWidth:1,borderColor:"#34445A",borderRadius:10,marginBottom:8},
  plannerProductName:{fontSize:10,fontWeight:"900",color:"#F7F4EC"},
  plannerProductType:{fontSize:8,color:"#AAB4C2",marginTop:4},
  plannerSummary:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:"#071222",padding:15,borderRadius:10,marginTop:12,borderWidth:1,borderColor:"#D8B56A"},
  plannerSummaryTitle:{fontSize:12,fontWeight:"900",color:"#FFFDF7"},
  plannerSummaryText:{fontSize:9,color:"#D6C59F",marginTop:4},
  plannerBuildButton:{backgroundColor:"#D8B56A",paddingHorizontal:14,paddingVertical:12,borderRadius:7},
  plannerBuildText:{fontSize:9,fontWeight:"900",color:"#0B1729"},
  finderDisclaimer:{fontSize:9,lineHeight:15,color:"#9CA8B8",marginTop:13},
  infoBanner:{backgroundColor:"#101D31",borderWidth:1,borderColor:"#35445B",borderRadius:14,padding:23,marginTop:36},
  bannerTitle:{fontSize:20,fontWeight:"900",color:"#F7F4EC"},
  bannerText:{fontSize:12,lineHeight:20,color:"#B7C1CE",marginTop:8,maxWidth:680},
  footer:{backgroundColor:"#050B14",borderRadius:14,marginTop:42,padding:23,gap:11,borderWidth:1,borderColor:"#26364D"},
  footerBrand:{fontSize:16,fontWeight:"900",color:"#FFFDF7"},

  /* App-wide dark cinematic treatment for every destination */
  pageTitle:{fontSize:34,fontWeight:"900",color:"#F7F4EC",marginTop:9,letterSpacing:-.9},
  pageIntro:{fontSize:13,lineHeight:22,color:"#B7C1CE",marginTop:9,marginBottom:24,maxWidth:650},
  emptyCart:{alignItems:"center",paddingVertical:65,backgroundColor:"#101D31",borderRadius:18,borderWidth:1,borderColor:"#34445A",paddingHorizontal:20},
  emptyIcon:{fontSize:42,marginBottom:14},
  cartItem:{flexDirection:"row",alignItems:"center",gap:12,padding:13,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:12,marginBottom:11},
  cartImage:{width:74,height:74,borderRadius:9,backgroundColor:"#1C2A3D"},
  quantity:{flexDirection:"row",alignItems:"center",gap:10},
  qtyButton:{width:29,height:29,borderWidth:1,borderColor:"#D8B56A",borderRadius:16,alignItems:"center",justifyContent:"center",backgroundColor:"#26364D"},
  qtyValue:{fontWeight:"900",color:"#F7F4EC"},
  summary:{width:"100%",maxWidth:380,backgroundColor:"#111E30",borderWidth:1,borderColor:"#D8B56A",borderRadius:13,padding:19},
  summaryTitle:{fontSize:18,fontWeight:"900",color:"#F7F4EC",marginBottom:18},
  summaryLine:{flexDirection:"row",justifyContent:"space-between",marginBottom:12},
  summaryValue:{fontSize:11,color:"#D6DDE6",fontWeight:"800"},
  rule:{height:1,backgroundColor:"#34445A",marginVertical:8},
  summaryTotal:{fontSize:15,fontWeight:"900",color:"#F3D48A"},
  fieldLabel:{fontSize:9,color:"#D8B56A",fontWeight:"900",letterSpacing:1,marginTop:14,marginBottom:6},
  field:{borderWidth:1,borderColor:"#3A4A60",borderRadius:8,padding:12,fontSize:12,color:"#F7F4EC",backgroundColor:"#0C1728"},
  primaryFull:{backgroundColor:"#D8B56A",padding:15,borderRadius:8,alignItems:"center",marginTop:18,borderWidth:1,borderColor:"#D8B56A"},
  finePrint:{fontSize:9,lineHeight:14,color:"#9CA8B8",marginTop:10},
  contactCard:{maxWidth:650,backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:13,padding:21,marginBottom:14},
  contactIcon:{fontSize:24,color:"#D8B56A"},
  contactTitle:{fontSize:17,fontWeight:"900",color:"#F7F4EC",marginTop:11,marginBottom:7},
  contactPlaceholder:{fontSize:10,color:"#D8B56A",fontWeight:"800",marginTop:13},
  detail:{gap:21},
  detailDesktop:{flexDirection:"row",alignItems:"flex-start"},
  detailImage:{width:"100%",maxWidth:500,height:340,borderRadius:14,backgroundColor:"#1C2A3D"},
  detailInfo:{flex:1,maxWidth:560},
  detailTitle:{fontSize:31,fontWeight:"900",color:"#F7F4EC",marginTop:11},
  detailPrice:{fontSize:26,fontWeight:"900",color:"#F3D48A",marginTop:20},
  detailDescription:{fontSize:13,lineHeight:23,color:"#C0CAD6",marginTop:19},
  plannerPanel:{backgroundColor:"#101D31",borderWidth:1,borderColor:"#34445A",borderRadius:14,padding:22,marginTop:24},
  plannerTitle:{fontSize:23,fontWeight:"900",color:"#F7F4EC",marginTop:5},
  plannerDescription:{fontSize:11,lineHeight:18,color:"#B7C1CE",marginTop:5,maxWidth:650},
  plannerAnimal:{paddingHorizontal:10,paddingVertical:9,borderRadius:18,borderWidth:1,borderColor:"#3A4A60",backgroundColor:"#17263B"},
  plannerAnimalActive:{backgroundColor:"#D8B56A",borderColor:"#D8B56A"},
  plannerAnimalText:{fontSize:9,fontWeight:"800",color:"#D6DDE6"},
  plannerAnimalTextActive:{color:"#091426"},
  plannerInput:{height:39,borderWidth:1,borderColor:"#3A4A60",borderRadius:8,backgroundColor:"#0C1728",paddingHorizontal:12,fontSize:12,color:"#F6F2E9"},
  plannerProductRow:{flexDirection:"row",alignItems:"center",gap:10,padding:10,backgroundColor:"#17263B",borderWidth:1,borderColor:"#34445A",borderRadius:10,marginBottom:8},
  plannerProductName:{fontSize:10,fontWeight:"900",color:"#F7F4EC"},
  plannerProductType:{fontSize:8,color:"#AAB4C2",marginTop:4},
  plannerSummary:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:"#071222",padding:15,borderRadius:10,marginTop:12,borderWidth:1,borderColor:"#D8B56A"},
  plannerSummaryTitle:{fontSize:12,fontWeight:"900",color:"#FFFDF7"},
  plannerSummaryText:{fontSize:9,color:"#D6C59F",marginTop:4},
  finderPanel:{backgroundColor:"#111E30",borderWidth:1,borderColor:"#34445A",borderRadius:16,padding:22,marginTop:30},
  finderChoice:{flexDirection:"row",alignItems:"center",gap:10,flexGrow:1,flexBasis:210,borderWidth:1,borderColor:"#34445A",borderRadius:11,padding:12,backgroundColor:"#17263B"},
  finderChoiceActive:{backgroundColor:"#26364D",borderColor:"#D8B56A"},
  finderChoiceName:{fontSize:12,fontWeight:"900",color:"#F7F4EC"},
  finderChoiceDetail:{fontSize:9,color:"#AAB4C2",marginTop:3},
  finderSearch:{height:46,flexDirection:"row",alignItems:"center",gap:8,paddingHorizontal:12,borderWidth:1,borderColor:"#34445A",borderRadius:9,backgroundColor:"#0C1728"},
  finderSearchInput:{flex:1,fontSize:11,color:"#F7F4EC"},
  finderNeed:{borderWidth:1,borderColor:"#34445A",borderRadius:20,paddingHorizontal:14,paddingVertical:10,backgroundColor:"#17263B"},
  finderNeedActive:{backgroundColor:"#26364D",borderColor:"#D8B56A"},
  finderNeedText:{fontSize:10,color:"#D6DDE6",fontWeight:"800"},
  finderResultCard:{flexDirection:"row",alignItems:"center",gap:11,padding:10,borderWidth:1,borderColor:"#34445A",borderRadius:10,backgroundColor:"#17263B"},
  finderProductName:{fontSize:11,color:"#F7F4EC",fontWeight:"900",marginTop:4},
  finderProductPrice:{fontSize:9,color:"#B7C1CE",marginTop:4},
  finderEmpty:{fontSize:11,color:"#AAB4C2",backgroundColor:"#17263B",padding:15,borderRadius:10},
  footer:{backgroundColor:"#050B14",borderRadius:14,marginTop:42,padding:23,gap:11,borderWidth:1,borderColor:"#26364D"},
  footerBrand:{fontSize:16,fontWeight:"900",color:"#FFFDF7"},
  footerTagline:{fontSize:10,color:"#D6C59F"},

  /* Phone-first layout refinements */
  phoneAnnouncement:{paddingHorizontal:12,paddingVertical:7,minHeight:0},
  phoneAnnouncementText:{fontSize:7,lineHeight:11,letterSpacing:1.05,textAlign:"center"},
  phoneHeader:{minHeight:60,paddingHorizontal:10,paddingVertical:8,gap:8},
  phoneBrand:{flex:1,minWidth:0,gap:8},
  phoneBagButton:{paddingHorizontal:12,paddingVertical:10,borderRadius:12,flexShrink:0},
  phoneBagText:{fontSize:10},
  mobileNavScroll:{width:"100%",flexGrow:0,backgroundColor:"#0C1728",borderBottomWidth:1,borderColor:"#26364D",paddingHorizontal:9,paddingVertical:8},
  mobileNav:{flexDirection:"row",flexWrap:"nowrap",alignItems:"center",justifyContent:"flex-start",gap:7,paddingRight:10},
  mobileNavItem:{flexGrow:0,flexShrink:0,minWidth:76,paddingHorizontal:13,paddingVertical:10,borderRadius:20,backgroundColor:"#142238",minHeight:36,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:"#293A52"},
  mobileNavText:{fontSize:10,color:"#D6DCE5",fontWeight:"800",textAlign:"center",includeFontPadding:false},
  phoneTabBar:{position:"absolute",left:0,right:0,bottom:0,minHeight:68,backgroundColor:"#080F1C",borderTopWidth:1,borderColor:"#2A3B54",flexDirection:"row",alignItems:"center",justifyContent:"space-around",paddingHorizontal:4,paddingTop:7,paddingBottom:9,zIndex:20},
  phoneTab:{flex:1,minWidth:0,alignItems:"center",justifyContent:"center",gap:3,paddingVertical:3},
  phoneTabIcon:{fontSize:19,color:"#8793A4",fontWeight:"700"},
  phoneTabLabel:{fontSize:9,color:"#AAB4C2",fontWeight:"800"},
  phoneTabActive:{color:"#E8C779"},
  phoneContent:{paddingHorizontal:13,paddingTop:14,paddingBottom:118},
  phoneHero:{padding:14,borderRadius:16,minHeight:390,gap:14,width:"100%",alignSelf:"stretch",flexDirection:"row",alignItems:"center"},
  phoneHeroCopy:{width:"48%",minWidth:0,flexGrow:0,flexShrink:1,flexBasis:"48%",paddingVertical:8,justifyContent:"center"},
  phoneHeroTitle:{fontSize:18,lineHeight:22,letterSpacing:-.35,marginTop:9,maxWidth:"100%",width:"100%"},
  phoneHeroDescription:{fontSize:10,lineHeight:14,marginTop:8,maxWidth:"100%",width:"100%"},
  phoneHeroButton:{alignSelf:"stretch",alignItems:"center",marginTop:10,paddingHorizontal:5,paddingVertical:10,borderRadius:8},
  phoneDoctorButton:{alignSelf:"stretch",alignItems:"center",marginTop:7,paddingVertical:9,paddingHorizontal:5,borderRadius:8},
  phoneCategoryLinks:{marginTop:9,gap:4,flexDirection:"row",flexWrap:"wrap"},
  phoneHeroVisual:{width:"48%",flexGrow:0,flexShrink:1,flexBasis:"48%",height:300,minHeight:300,borderRadius:11,alignSelf:"center"},
  phoneHeroImage:{width:"100%",height:300,minHeight:300},
  phoneSectionTitle:{fontSize:20,lineHeight:26},
  phonePageIntro:{fontSize:12,lineHeight:19,marginBottom:18},
  phoneSectionHeader:{marginTop:26,marginBottom:12,alignItems:"flex-start",flexWrap:"wrap"},
  phoneCategoryGrid:{gap:10},
  phoneBenefits:{justifyContent:"flex-start",gap:12,paddingVertical:16},
  phoneContactCard:{padding:16},
  phoneInfoBanner:{padding:16,marginTop:22},
  phonePlannerProductRow:{alignItems:"center",gap:7,padding:8},
  phoneCartLayout:{gap:12},


  phonePlannerPanel:{padding:15,borderRadius:15,marginTop:18},
  phonePlannerHeading:{alignItems:"flex-start",gap:10},
  phonePlannerTitle:{fontSize:20,lineHeight:25},
  phonePlannerMeta:{flexDirection:"column",gap:8},
  phonePlannerMetaField:{width:"100%",minWidth:0},
  phonePlannerSummary:{flexDirection:"column",alignItems:"stretch",padding:13},
  phonePlannerBuildButton:{alignItems:"center",width:"100%"},
  phoneProductCard:{width:"100%",maxWidth:420},
  phoneProductBody:{padding:12},
  phoneProductPhoto:{height:190},
  phoneProductBody:{padding:13},
  phoneCartItem:{flexWrap:"wrap",alignItems:"flex-start"},
  phoneCartImage:{width:66,height:66},
  phoneSummary:{maxWidth:undefined},
  phoneDetailImage:{height:245,maxWidth:undefined},
  phoneDetailTitle:{fontSize:25,lineHeight:31},
  phonePageTitle:{fontSize:28,lineHeight:34},
  phoneFormField:{fontSize:16,minHeight:46},
  phonePrimaryButton:{alignSelf:"stretch",alignItems:"center"},
  phoneWholesaleHero:{padding:17,borderRadius:16},
  phoneWholesaleProduct:{alignItems:"flex-start",flexWrap:"wrap"},
  phoneWholesaleQuantity:{width:"100%",flexDirection:"row",justifyContent:"flex-end",alignItems:"center"},
  phoneSectionRail:{gap:10},
  phoneFooter:{padding:17,marginTop:28},

});
