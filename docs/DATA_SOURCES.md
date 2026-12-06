# Catalogue data sources and usage rules

## Supplier product references
The initial import candidates are based on product names and category information visible in the public Hindustan Animal Feeds catalogue:
- https://hindustananimalfeeds.co.in/products/

The catalogue lists feed types such as layer chick feed, layer concentrates, broiler pre-starter feed, wheat straw, cattle feed, goat feed, sheep feed, pet food and rabbit feed. The supplier page also shows a minimum order quantity of 20 metric tonnes for the displayed listings. These are therefore supplier/wholesale leads, **not proof that Hare Krishna Group stocks these products or can retail them**.

Other manufacturer catalogues can be used as references for specifications and pack sizes after checking the actual product PDF/label and obtaining permission where needed:
- Forage Animal Health product catalogues: https://forageanimalhealth.com/products

## Images
The CSV uses Unsplash-hosted animal/farm photographs as illustrative category imagery. These are not photographs of the exact branded product packages. Before launch, replace them with:
1. Hare Krishna Group's own product photographs; or
2. Manufacturer/distributor images supplied with written permission; or
3. Images from Openverse/Wikimedia Commons after checking each image's specific licence and attribution requirements.

Openverse: https://openverse.org/
Wikimedia Commons animal-food category: https://commons.wikimedia.org/wiki/Category:Animal_food
Unsplash animal-feed search: https://unsplash.com/s/photos/animal-feed

## Import instructions
From the `backend` folder, after the API has created `store.db`:

```bash
python seed_catalogue.py
```

The importer adds candidates as unpublished drafts with price ₹0 and stock 0. The admin must verify the product, supplier, SKU, pack size, price, stock, image rights and description before publishing. It skips IDs already present and does not overwrite client edits.

## Do not copy blindly
Do not scrape another retailer's full catalogue, copy its product photography, reviews, ratings or customer data, or reuse its live prices/stock as if they belonged to Hare Krishna Group. Product names and general category facts are useful references; exact commercial details must be verified with the actual supplier/client.

## Expanded catalogue references
The expanded draft list also uses broad product/category references visible in:
- RVH Vet Mart: https://mart.rohitveterinary.com/ — species and department taxonomy such as poultry, cattle/buffalo, goat/sheep, dog/cat, pet accessories, feed and general equipment.
- Forage Animal Health: https://forageanimalhealth.com/products — species-specific cattle, poultry and pet nutrition catalogue references.

The additional feeder, drinker, nest-box, carrier, bowl, grooming, storage and handling-equipment entries are **generic product concepts**, not confirmed SKUs from those sites. Do not treat these reference sites as suppliers for Hare Krishna Group without a separate commercial agreement.

The expanded CSV currently contains 40 draft candidates. All remain unpublished with zero price and zero stock until the client confirms actual availability. The image URLs are illustrative animal/farm photos, not exact product-pack images; check each image's licence/terms and replace with client or manufacturer-approved images before public launch.
