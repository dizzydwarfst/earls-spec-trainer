import { useState, useMemo } from "react";

const STATIONS = {
  PANFRY: [
    {
      name: "Fettuccine Alfredo",
      bill: "3-9 min",
      plate: "grey granite bowl (warm)",
      ingredients: [
        { amt: "6 fl oz", item: "Alfredo Sauce" },
        { amt: "9.75 oz", item: "Fettuccine Noodles" },
        { amt: "½ T", item: "Parsley (¼\" chopped)" },
        { amt: "#20 scoop", item: "Parmesan Cheese (microplaned)" },
      ],
      addOns: [
        { label: "w/ Chicken", items: [
          { amt: "1 ea", item: "Flapped Half Breast (skin off)" },
          { amt: "Medium", item: "Black Pepper + Coarse Salt" },
        ]},
        { label: "w/ Cajun Chicken", items: [
          { amt: "1 ea", item: "Flapped Half Breast (skin off)" },
          { amt: "Dredge", item: "Cajun Spice" },
          { amt: "½ t", item: "Confit Garlic Butter (cold)" },
        ]},
        { label: "w/ Prawns", items: [
          { amt: "1 T", item: "Vegetable Oil" },
          { amt: "3 oz", item: "26/30 Prawns (tail off)" },
        ]},
      ],
      tips: "DO NOT REDUCE THE SAUCE. Noodles 5 sec in boiling water. Side pasta = ⅓ of everything."
    },
    {
      name: "Hunan Kung Pao (Veg)",
      bill: "8 min",
      plate: "blue speckled bowl (warm)",
      ingredients: [
        { amt: "1 T", item: "Vegetable Oil" },
        { amt: "0-6", item: "Hunan Peppers" },
        { amt: "7 oz", item: "Hunan Vegetables" },
        { amt: "3 oz", item: "Bok Choy (1\"x2\")" },
        { amt: "3.5 fl oz", item: "Hunan Sauce" },
        { amt: "1½ fl oz", item: "Thickened Vegetable Stock" },
        { amt: "10 oz", item: "Blanched & Oiled Farkay Noodles" },
        { amt: "1 T", item: "Peanuts" },
        { amt: "½ t", item: "Sesame Seeds" },
        { amt: "1 T", item: "Green Onion (⅛\" sliced)" },
      ],
      tips: "High heat wok. Sauce should absorb into noodles. Showcase peppers on top."
    },
    {
      name: "Hunan Kung Pao (w/ Protein)",
      bill: "9 min",
      plate: "blue speckled bowl (warm)",
      ingredients: [
        { amt: "1 T", item: "Vegetable Oil" },
        { amt: "0-6", item: "Hunan Peppers" },
        { amt: "1 t", item: "Vegetable Oil (for veg)" },
        { amt: "7 oz", item: "Hunan Vegetables" },
        { amt: "3 oz", item: "Bok Choy" },
        { amt: "3.5 fl oz", item: "Hunan Sauce" },
        { amt: "1½ fl oz", item: "Thickened Vegetable Stock" },
        { amt: "10 oz", item: "Blanched & Oiled Farkay Noodles" },
        { amt: "1 T", item: "Peanuts" },
        { amt: "½ t", item: "Sesame Seeds" },
        { amt: "1 T", item: "Green Onion (⅛\" sliced)" },
      ],
      addOns: [
        { label: "Chicken", items: [{ amt: "4 oz", item: "Chicken Thigh Portion" }]},
        { label: "Prawns", items: [{ amt: "3 oz", item: "26/30 Prawns (tail off)" }]},
        { label: "Tofu", items: [
          { amt: "10 pcs", item: "Par Cooked Crispy Tofu" },
          { amt: "1 T", item: "Citrus Soy Sauce" },
        ]},
      ],
      tips: "Chicken: cook 70% then add veg. Prawns: add after veg 45sec. Tofu: fry 1m30s separately."
    },
    {
      name: "Hunan Kung Pao (Vegan)",
      bill: "8 min",
      plate: "blue speckled bowl (warm)",
      ingredients: [
        { amt: "8 oz (2x #6)", item: "Steamed Jasmine Rice" },
        { amt: "1 T", item: "Vegetable Oil" },
        { amt: "0-6", item: "Hunan Peppers" },
        { amt: "7 oz", item: "Hunan Vegetables" },
        { amt: "3 oz", item: "Bok Choy (2\" cut)" },
        { amt: "3 fl oz", item: "Hunan Sauce" },
        { amt: "1½ fl oz", item: "Thickened Vegetable Stock" },
        { amt: "1 T", item: "Peanuts" },
        { amt: "½ t", item: "Sesame Seeds" },
        { amt: "1 T", item: "Green Onion (⅛\" sliced)" },
      ],
      addOns: [
        { label: "w/ Tofu", items: [
          { amt: "10 pcs", item: "Par Cooked Crispy Tofu" },
          { amt: "Medium", item: "Fine Salt" },
          { amt: "1 T", item: "Citrus Soy Sauce" },
        ]},
      ],
      tips: "Rice version (no noodles). Sauce = 3 fl oz (not 3.5). Microwave rice 2 min to 180°F. VEGAN EQUIPMENT ONLY."
    },
    {
      name: "Truffle Tortellini",
      bill: "4-13 min",
      plate: "blue speckled bowl (warm)",
      ingredients: [
        { amt: "1 T", item: "Vegetable Oil" },
        { amt: "7 oz", item: "Lemon Ricotta Tortellini" },
        { amt: "3.8 oz", item: "Truffle Vegetable Portion" },
        { amt: "6 fl oz", item: "Truffle Cream Sauce (well stirred)" },
        { amt: "1 T", item: "Basil Leaves (1\" max)" },
        { amt: "½ t", item: "Fresh Squeezed Lemon Juice" },
        { amt: "1 t", item: "Chives (⅛\" sliced)" },
        { amt: "1 fl oz", item: "Parmesan Cheese (microplaned)" },
      ],
      addOns: [
        { label: "w/ Steak", items: [
          { amt: "1 ea", item: "Sirloin/Filet/Striploin/Ribeye" },
          { amt: "Medium", item: "Coarse Salt + Black Pepper" },
        ]},
        { label: "w/ Prawns", items: [
          { amt: "1 T", item: "Vegetable Oil" },
          { amt: "3 oz", item: "26/30 Prawns (tail off)" },
        ]},
        { label: "w/ Chicken", items: [
          { amt: "1 ea", item: "Butterflied Half Breast (skin off)" },
          { amt: "Medium", item: "Black Pepper + Coarse Salt" },
        ]},
      ],
      tips: "Tortellini: 1m30s in boiling water. Drain MAX 15 sec (keep wet). DO NOT REDUCE SAUCE."
    },
    {
      name: "Sautéed Salad Prawns",
      bill: "3 min",
      plate: "small round plate (warm)",
      ingredients: [
        { amt: "1 T", item: "White Wine" },
        { amt: "1 T", item: "Butter" },
        { amt: "3 oz", item: "26/30 Prawns (tail off)" },
        { amt: "1 ea", item: "Lemon Wedge" },
      ],
      addOns: [
        { label: "Cajun Style", items: [
          { amt: "1 T", item: "Vegetable Oil" },
          { amt: "3 oz", item: "26/30 Prawns (tail off)" },
          { amt: "1 T", item: "Blackening Spice" },
          { amt: "1 T (#60)", item: "Confit Garlic Butter" },
          { amt: "1 ea", item: "Lemon Wedge" },
        ]},
      ],
      tips: "Medium-low heat, lid on, 2 min. Bright orange, plump, juicy."
    },
    {
      name: "Steak w/ Blackening Spice",
      bill: "5-24 min",
      plate: "storm plate (warm)",
      ingredients: [
        { amt: "1 ea", item: "Sirloin/Filet/Striploin/Ribeye" },
        { amt: "Dredge", item: "Cajun Spice" },
        { amt: "1 fl oz", item: "Vegetable Oil" },
        { amt: "2 t (#100)", item: "Confit Garlic Butter (cold)" },
      ],
      tips: "Cast iron to smoking point. Sear 2 min/side. Butter last 30 sec."
    },
    {
      name: "Kids Buttered Noodles",
      bill: "3 min",
      plate: "side salad bowl + side plate",
      ingredients: [
        { amt: "#60 scoop (1T)", item: "Butter" },
        { amt: "4.75 oz", item: "Fettuccine Noodles" },
        { amt: "1 fl oz", item: "Parmesan Cheese (microplaned)" },
        { amt: "2 ea", item: "Steak Frites Bread" },
      ],
      tips: "5 sec in boiling water. Keep hand on basket handle!"
    },
    {
      name: "Kids Fettuccine Alfredo",
      bill: "3 min",
      plate: "side salad bowl + side plate",
      ingredients: [
        { amt: "3 fl oz", item: "Alfredo Sauce" },
        { amt: "4.75 oz", item: "Fettuccine Noodles" },
        { amt: "1 fl oz", item: "Parmesan Cheese (microplaned)" },
        { amt: "2 ea", item: "Steak Frites Bread" },
      ],
      tips: "DO NOT REDUCE SAUCE. 5 sec boiling water."
    },
  ],
  ENTREE: [
    {
      name: "Bigger Better Burger",
      bill: "8-9 min",
      plate: "textured oval (warm)",
      ingredients: [
        { amt: "1 ea", item: "Burger Patty (6 oz)" },
        { amt: "Heavy", item: "Black Pepper" },
        { amt: "Medium", item: "Coarse Salt" },
        { amt: "1 ea", item: "Burger Bun (toasted)" },
        { amt: "1 T", item: "Mayonnaise" },
        { amt: "1 T", item: "Prepared Yellow Mustard" },
        { amt: "1 ea", item: "Burger Top (lettuce, tomato, onion)" },
        { amt: "1 ea", item: "Pickle Slice" },
      ],
      addOns: [
        { label: "w/ Cheese", items: [{ amt: "1 ea", item: "American Cheese Slice" }]},
        { label: "w/ Bacon", items: [{ amt: "2 slices", item: "Dry Cured Bacon" }]},
        { label: "w/ Mushrooms", items: [
          { amt: "4 oz", item: "Sliced Mushrooms" },
          { amt: "1 T", item: "Butter" },
          { amt: "Medium", item: "Fine Salt + Black Pepper" },
        ]},
      ],
      tips: "400°F griddle. Score ½\" cross-hatch (max ¼\" deep). 4 min/side. Medium-well (160°F). Cut in half through pickle."
    },
    {
      name: "Deluxe Burger",
      bill: "8-9 min",
      plate: "textured oval (warm)",
      ingredients: [
        { amt: "1 ea", item: "Burger Patty" },
        { amt: "Heavy", item: "Coarse Black Pepper" },
        { amt: "Medium", item: "Coarse Salt" },
        { amt: "2 slices", item: "Dry Cured Bacon" },
        { amt: "1 t", item: "BBQ Sauce" },
        { amt: "1 ea", item: "American Cheese Slice" },
        { amt: "1 ea", item: "Burger Bun (toasted)" },
        { amt: "2x #40 scoop", item: "Caramelized Onion Mayonnaise" },
        { amt: "#20 scoop", item: "Crispy Onions" },
        { amt: "1 ea", item: "Burger Top (lettuce & tomato only)" },
        { amt: "1 ea", item: "Pickle Slice" },
      ],
      tips: "BBQ + cheese + bacon on patty. Caramelized onion mayo on both bun halves. Crispy onions on crown."
    },
    {
      name: "Garden Burger",
      bill: "5 min",
      plate: "textured oval (warm)",
      ingredients: [
        { amt: "1 ea", item: "Garden Burger Patty (thawed)" },
        { amt: "Medium", item: "Black Pepper" },
        { amt: "Medium", item: "Coarse Salt" },
        { amt: "1 ea", item: "Burger Bun or GA Bun (vegan)" },
        { amt: "1 T", item: "Mayonnaise / Vegan Mayo" },
        { amt: "1 T", item: "Prepared Yellow Mustard" },
        { amt: "1 ea", item: "Burger Top (lettuce, tomato, onion)" },
        { amt: "1 ea", item: "Pickle Slice" },
      ],
      tips: "Bottom ¼ of grill. 2 min/side until caramelized. VEGAN = vegan equipment."
    },
    {
      name: "Nashville Crispy Chicken",
      bill: "6 min",
      plate: "12\" white oval (warm)",
      ingredients: [
        { amt: "2x #30 scoop", item: "Fried Chicken Breading" },
        { amt: "1 ea", item: "Buttermilk Marinated Chicken Thigh (2pc)" },
        { amt: "1 T", item: "Chipotle Cayenne Oil (room temp)" },
        { amt: "1 t", item: "Nashville Hot Spice" },
        { amt: "1 ea", item: "Burger Bun" },
        { amt: "1.5 fl oz (2x#40)", item: "Honey Mustard Mayo" },
        { amt: "1 oz (6-7 ea)", item: "Bread & Butter Pickles" },
        { amt: "1 ea (2 oz)", item: "Nashville Vegetables" },
        { amt: "1 t", item: "Nashville Dressing (well stirred)" },
      ],
      tips: "Fry 350°F for 5 min (165°F internal). Drizzle oil + spice after frying. Change paper towel every order."
    },
    {
      name: "Carne Asada Tacos (2)",
      bill: "9 min",
      plate: "brown rimmed plate + black bowl + taco stand",
      ingredients: [
        { amt: "4 oz", item: "Sirloin Steak" },
        { amt: "Dredge", item: "Cajun Spice" },
        { amt: "½ t", item: "Confit Garlic Butter" },
        { amt: "Medium", item: "Chipotle Powder" },
        { amt: "2 ea", item: "Flour Tortillas (6\")" },
        { amt: "2x #60 scoop", item: "Avocado Dip" },
        { amt: "2 oz", item: "Green Cabbage (1/16\" sliced)" },
        { amt: "1 fl oz", item: "Chipotle Mayonnaise (zigzag)" },
        { amt: "1 T", item: "Pickled Red Onions (drained)" },
        { amt: "1 T", item: "Feta (crumbled)" },
        { amt: "1 T", item: "Charred Corn" },
        { amt: "2 ea", item: "Cilantro Sprig (6\")" },
        { amt: "3 fl oz", item: "Salsa Roja (well stirred)" },
        { amt: "1.75 oz", item: "Spiced Tortilla Chips (10-11 ea)" },
        { amt: "1 ea", item: "Lime Wedge" },
      ],
      tips: "Cook steak to medium. Slice ⅛\" across grain (~18-20 slices). Tortillas: 10 sec/side on grill."
    },
    {
      name: "Steak (Plain)",
      bill: "4-14 min",
      plate: "storm plate (warm)",
      ingredients: [
        { amt: "1 ea", item: "Sirloin/Filet/Striploin/Ribeye" },
        { amt: "Medium", item: "Coarse Salt" },
        { amt: "Medium", item: "Coarse Black Pepper" },
        { amt: "¼ t", item: "Chives (⅛\" sliced)" },
        { amt: "0.5 oz", item: "Crispy Potato Garnish" },
      ],
      tips: "Season all sides. Fat cap toward center of plate."
    },
    {
      name: "Steak Frites",
      bill: "5-17 min",
      plate: "storm plate (warm) + 2 oc's",
      ingredients: [
        { amt: "1 ea", item: "Sirloin/Filet/Striploin/Ribeye" },
        { amt: "Medium", item: "Coarse Salt + Black Pepper" },
        { amt: "8 oz", item: "French Fries" },
        { amt: "1 pc", item: "Sourdough/Pan Bread" },
        { amt: "1 t", item: "Confit Garlic Butter (softened, per side)" },
        { amt: "1 oz", item: "Earls Greens Mix" },
        { amt: "1 t", item: "Parmesan Vinaigrette (well stirred)" },
        { amt: "3 ea", item: "Watermelon Radish" },
        { amt: "#30 scoop", item: "Horseradish Cream" },
        { amt: "1 fl oz", item: "Ketchup" },
      ],
      tips: "Fries at 12 o'clock piled HIGH. Bread shingled up fries. Steak shingled up bread."
    },
    {
      name: "Steak w/ Lobster Tail",
      bill: "5-14 min",
      plate: "storm plate (warm)",
      ingredients: [
        { amt: "1 ea", item: "Sirloin/Filet/Striploin/Ribeye" },
        { amt: "Medium", item: "Coarse Salt + Black Pepper" },
        { amt: "1 portion", item: "Lobster Tail (5-6 oz)" },
        { amt: "½ t", item: "Confit Garlic Butter (brush before oven)" },
        { amt: "½ t", item: "Confit Garlic Butter (brush after oven)" },
        { amt: "Light", item: "Cajun Spice (on lobster flesh)" },
        { amt: "¼ t", item: "Chives (⅛\" sliced)" },
      ],
      tips: "Lobster: oven 7 min to 140°F. Butter before AND after oven."
    },
    {
      name: "Halibut + Chips",
      bill: "6 min",
      plate: "brown rimmed plate + soy dish + oc + cruet",
      ingredients: [
        { amt: "1-2 ea", item: "3 oz Halibut pieces" },
        { amt: "Dredge", item: "Seasoned Flour" },
        { amt: "2-4 fl oz", item: "Fish Beer Batter (cold)" },
        { amt: "Light", item: "Fine Salt" },
        { amt: "8 oz", item: "French Fries" },
        { amt: "1 ea (2.75 oz)", item: "Coleslaw Portion" },
        { amt: "#40 scoop", item: "Coleslaw Dressing" },
        { amt: "1 ea", item: "Lemon Wedge" },
        { amt: "1 ea", item: "Malt Vinegar Cruet" },
        { amt: "1 fl oz", item: "Remoulade" },
        { amt: "1 fl oz", item: "Ketchup" },
      ],
      tips: "Flour → batter → fry 350°F 3-4 min to 140°F. Max 2 orders per basket."
    },
    {
      name: "Sesame Citrus Noodle Bowl",
      bill: "3-9 min",
      plate: "grey granite bowl (chilled)",
      ingredients: [
        { amt: "1 fl oz", item: "Asian Pear Puree (squeeze bottle)" },
        { amt: "1 ea (6.5 oz)", item: "Cooked Ube Noodles" },
        { amt: "1 ea (1.95 oz)", item: "Sesame Citrus Greens Portion" },
        { amt: "4-5 ea (0.75 oz)", item: "Asian Pear (⅛\" half-moons)" },
        { amt: "#30 scoop", item: "Crushed Peanuts (¼\")" },
        { amt: "1 t", item: "Sesame Seeds (toasted)" },
        { amt: "1.5 fl oz", item: "Citrus Chili Dressing (well stirred)" },
        { amt: "#30 scoop", item: "Crispy Onions" },
        { amt: "#12 scoop (0.75 oz)", item: "Julienned Watermelon Radish" },
      ],
      addOns: [
        { label: "w/ Chicken", items: [
          { amt: "1 ea", item: "Half Breast (skin off, flapped)" },
          { amt: "2 t", item: "Poke Dressing (well stirred)" },
          { amt: "Medium", item: "Coarse Salt + Black Pepper" },
        ]},
        { label: "w/ Tuna", items: [
          { amt: "2.2 oz (7-8 slices)", item: "Citrus Ahi Tuna (¼\" sliced)" },
          { amt: "1 t", item: "Poke Dressing (well stirred)" },
        ]},
      ],
      tips: "Pear puree: 8 circles 2\" from edge. Twist noodles for height. CHILLED bowl."
    },
    {
      name: "Side: French Fries",
      bill: "3 min 15 sec",
      plate: "textured oval + soy dish + fry tin",
      ingredients: [
        { amt: "8 oz", item: "French Fries" },
        { amt: "Medium", item: "Fine Salt" },
        { amt: "1 fl oz", item: "Ketchup" },
      ],
      tips: "350°F, 3m15s from frozen. Serve within 3 min or discard."
    },
    {
      name: "Side: Mashed Potatoes",
      bill: "3 min",
      plate: "small round plate (warm)",
      ingredients: [
        { amt: "#6 scoop (6 oz)", item: "Mashed Potato Portion" },
        { amt: "¼ t", item: "Chives (⅛\" sliced)" },
        { amt: "0.5 oz", item: "Crispy Potato Garnish" },
      ],
      addOns: [
        { label: "Truffle Version", items: [
          { amt: "#30 scoop (1 oz)", item: "Truffle Butter" },
        ]},
      ],
      tips: "Microwave to 180°F ~2 min. Stir halfway. Truffle: mix butter fully in."
    },
  ],
  OVEN: [
    {
      name: "BBQ Pork Ribs (Half)",
      bill: "10 min",
      plate: "brown rimmed plate (warm)",
      ingredients: [
        { amt: "1 ea", item: "Half BBQ Pork Ribs (thawed, in package)" },
        { amt: "1 T", item: "BBQ Sauce (paint before oven)" },
        { amt: "1 T", item: "BBQ Sauce (brush after oven)" },
        { amt: "1 portion", item: "Warm Potato Salad" },
        { amt: "1 portion", item: "Coleslaw" },
        { amt: "1 T", item: "Kale Oil (well shaken) — omit ToGo" },
      ],
      tips: "Microwave to 80-85°F (~1m30s). Oven to 180°F (~8-9 min). Steps 1-2 can be done pre-shift. Keep in plastic wrap to prevent drying."
    },
    {
      name: "BBQ Pork Ribs (Full)",
      bill: "10 min",
      plate: "brown rimmed plate (warm)",
      ingredients: [
        { amt: "2 ea", item: "Half BBQ Pork Ribs (thawed, in package)" },
        { amt: "1 fl oz", item: "BBQ Sauce (paint before oven)" },
        { amt: "1 fl oz", item: "BBQ Sauce (brush after oven)" },
        { amt: "1 portion", item: "Warm Potato Salad" },
        { amt: "1 portion", item: "Coleslaw" },
        { amt: "1 T", item: "Kale Oil (well shaken) — omit ToGo" },
      ],
      tips: "Cut full rack in half. Microwave 1m30s + 1 min per extra rack. Oven to 180°F. Shingle second half over first."
    },
    {
      name: "Cajun Chicken",
      bill: "9 min",
      plate: "brown rimmed plate (warm)",
      ingredients: [
        { amt: "2 ea", item: "Half Breasts (skin on, flapped)" },
        { amt: "Dredge", item: "Cajun Spice" },
        { amt: "1 t", item: "Confit Garlic Butter (melted) — ½t/breast" },
        { amt: "1 portion", item: "Warm Potato Salad" },
        { amt: "1 portion", item: "Coleslaw" },
        { amt: "1 T", item: "Kale Oil (well shaken) — omit ToGo" },
      ],
      tips: "Skin side down, press with tongs. Oven 8 min (CAN) / 11 min (USA). NOT BLACKENED. 165°F internal. Toss cajun before each dip."
    },
    {
      name: "BBQ Combo (Half)",
      bill: "10 min",
      plate: "brown rimmed plate (warm)",
      ingredients: [
        { amt: "1 ea", item: "Half BBQ Pork Ribs (thawed)" },
        { amt: "1 T", item: "BBQ Sauce (ribs before oven)" },
        { amt: "½ Breast", item: "Cajun Chicken" },
        { amt: "Dredge", item: "Cajun Spice" },
        { amt: "½ t", item: "Confit Garlic Butter (melted)" },
        { amt: "1 T", item: "BBQ Sauce (ribs after oven)" },
        { amt: "1 portion", item: "Warm Potato Salad" },
        { amt: "1 portion", item: "Coleslaw" },
        { amt: "1 T", item: "Kale Oil (well shaken) — omit ToGo" },
      ],
      tips: "Cook ribs + chicken simultaneously. Shingle cajun breast over ribs to the right."
    },
    {
      name: "BBQ Combo (Full)",
      bill: "10 min",
      plate: "brown rimmed plate (warm)",
      ingredients: [
        { amt: "2 ea", item: "Half BBQ Pork Ribs (thawed)" },
        { amt: "1 fl oz", item: "BBQ Sauce (ribs before oven)" },
        { amt: "2x Half Breast", item: "Cajun Chicken" },
        { amt: "Dredge", item: "Cajun Spice" },
        { amt: "1 t", item: "Confit Garlic Butter (melted)" },
        { amt: "1 fl oz", item: "BBQ Sauce (ribs after oven)" },
        { amt: "1 portion", item: "Warm Potato Salad" },
        { amt: "1 portion", item: "Coleslaw" },
        { amt: "1 T", item: "Kale Oil (well shaken) — omit ToGo" },
      ],
      tips: "Two cajun breasts side by side for full combo."
    },
    {
      name: "Pizza Margherita",
      bill: "10 min (forno) / 8 min (doyon)",
      plate: "12\" pizza plate (warm) + stand if shared",
      ingredients: [
        { amt: "1 ea", item: "10 oz Pizza Dough" },
        { amt: "2 fl oz", item: "San Marzano Pizza Sauce" },
        { amt: "1 ea (3.5 oz)", item: "Fresh Mozzarella (1\"x¼\" slices)" },
        { amt: "Light", item: "Fine Salt" },
        { amt: "1 T (0.2 oz)", item: "Parmesan Cheese (microplaned)" },
        { amt: "1 fl oz (15-16 ea)", item: "Basil Leaves (1\"-2\" torn)" },
      ],
      tips: "Dough: thaw 24h min, discard after 72h. Stretch to 12.5\". Tilt test. Brush rim olive oil. Basil LAST before passthrough."
    },
    {
      name: "Pizza Margherita (GA)",
      bill: "9 min",
      plate: "12\" pizza plate (warm) + stand if shared",
      ingredients: [
        { amt: "1 portion", item: "Gluten Free Pizza Crust" },
        { amt: "2 fl oz", item: "San Marzano Pizza Sauce" },
        { amt: "3.5 oz", item: "Fresh Mozzarella (1\"x¼\" slices)" },
        { amt: "Light", item: "Fine Salt" },
        { amt: "1 T (0.2 oz)", item: "Parmesan Cheese (microplaned)" },
        { amt: "1 fl oz (15-16 ea)", item: "Basil Leaves (1\"-2\" torn)" },
      ],
      tips: "GF crust from freezer. Metal paddle to release from deck. Tilt test. Olive oil rim."
    },
    {
      name: "Pizza Kale + Mushroom",
      bill: "10 min (forno) / 8 min (doyon)",
      plate: "12\" pizza plate (warm) + stand if shared",
      ingredients: [
        { amt: "1 ea", item: "10 oz Pizza Dough" },
        { amt: "#16 scoop", item: "Vegan Mayonnaise" },
        { amt: "0.5 oz", item: "Green Kale (stemmed, 1\"-2\" leaves)" },
        { amt: "4 oz (#8 scoop)", item: "Soy Ginger Mushroom Mix" },
        { amt: "#30 scoop", item: "Caramelized Onions" },
        { amt: "2x #10 scoop (3 oz)", item: "Pizza Cheese" },
      ],
      tips: "Kale goes UNDER toppings (protected). DO NOT pinch/deflate dough. Max 1\" outer rim."
    },
    {
      name: "Pizza Kale + Mushroom (GA)",
      bill: "9 min",
      plate: "12\" pizza plate (warm) + stand if shared",
      ingredients: [
        { amt: "4 oz", item: "Sliced Mushrooms (¼\" sliced)" },
        { amt: "1 T", item: "Vegetable Oil" },
        { amt: "Medium", item: "Fine Salt" },
        { amt: "Medium", item: "Coarse Black Pepper" },
        { amt: "1 portion", item: "Gluten Free Pizza Crust" },
        { amt: "#16 scoop", item: "Vegan Mayonnaise" },
        { amt: "0.5 oz", item: "Green Kale (stemmed, 1\"-2\" leaves)" },
        { amt: "#30 scoop", item: "Caramelized Onions" },
        { amt: "2x #10 scoop (3 oz)", item: "Pizza Cheese" },
      ],
      tips: "Sauté mushrooms ~2 min to light gold. GF crust from freezer. Metal paddle to release."
    },
    {
      name: "Pizza Kale + Mushroom Vegan",
      bill: "10 min (forno) / 8 min (doyon)",
      plate: "12\" pizza plate (warm) + stand if shared",
      ingredients: [
        { amt: "1 ea", item: "10 oz Pizza Dough" },
        { amt: "#16 scoop", item: "Vegan Mayonnaise" },
        { amt: "0.5 oz", item: "Green Kale (stemmed, 1\"-2\" leaves)" },
        { amt: "4 oz (#8 scoop)", item: "Soy Ginger Mushroom Mix" },
        { amt: "#30 scoop", item: "Caramelized Onions" },
        { amt: "2x #10 scoop (3 oz)", item: "Vegan Cheese" },
      ],
      tips: "Same as regular K+M but VEGAN CHEESE. ALL VEGAN EQUIPMENT. No animal contact."
    },
    {
      name: "Pizza Prosciutto + Arugula",
      bill: "10 min (forno) / 8 min (doyon)",
      plate: "12\" pizza plate (warm) + stand if shared",
      ingredients: [
        { amt: "1 ea", item: "10 oz Pizza Dough" },
        { amt: "2 fl oz", item: "San Marzano Pizza Sauce" },
        { amt: "1 ea (3.5 oz)", item: "Fresh Mozzarella (1\"x¼\" slices)" },
        { amt: "Light", item: "Fine Salt" },
        { amt: "1 ea (2 oz)", item: "Prosciutto Portion" },
        { amt: "0.5 oz", item: "Arugula" },
        { amt: "½ t", item: "Olive Oil (dress arugula)" },
        { amt: "1 T (0.2 oz)", item: "Parmesan Cheese (microplaned)" },
      ],
      tips: "Prosciutto goes on AFTER cooking. Toss arugula w/ olive oil. Add arugula + parm after cutting."
    },
    {
      name: "Pizza Queen Bee",
      bill: "10 min (forno) / 8 min (doyon)",
      plate: "12\" pizza plate (warm) + stand if shared",
      ingredients: [
        { amt: "1 ea", item: "10 oz Pizza Dough" },
        { amt: "2 fl oz", item: "San Marzano Pizza Sauce" },
        { amt: "1 ea / 0.5 oz", item: "Red Onion (⅛\" ring, halved)" },
        { amt: "1 ea (2 oz)", item: "Sliced Capicola" },
        { amt: "#40 scoop (1 oz)", item: "Chorizo (raw ½\" chunks, 14-15 pcs)" },
        { amt: "1 ea (3.5 oz)", item: "Fresh Mozzarella (1\"x¼\" slices)" },
        { amt: "Light", item: "Fine Salt" },
        { amt: "1 T (0.2 oz)", item: "Parmesan Cheese (microplaned)" },
        { amt: "1 T", item: "Hot Honey (room temp, zigzag)" },
        { amt: "¼ t", item: "Chili Flakes" },
        { amt: "1 fl oz (14-16 ea)", item: "Basil Leaves (1\"-2\" torn)" },
      ],
      tips: "Leave capicola exposed for caramelization. Hot honey in 16 zigzag lines. Parm + honey + chili + basil after cutting."
    },
    {
      name: "Lobster Tail (Add-On)",
      bill: "7 min",
      plate: "small round plate (warm)",
      ingredients: [
        { amt: "1 portion", item: "Lobster Tail (5-6 oz)" },
        { amt: "½ t", item: "Confit Garlic Butter (before oven)" },
        { amt: "½ t", item: "Confit Garlic Butter (after oven)" },
        { amt: "Light", item: "Cajun Spice" },
        { amt: "¼ t", item: "Chives (⅛\" sliced)" },
      ],
      tips: "Fan tail on oven pan. Oven 7 min to 140°F. Butter + cajun + chives after. Add share plate for shell."
    },
    {
      name: "Salad Chicken (Plain)",
      bill: "9 min (CAN) / 12 min (ON)",
      plate: "n/a (on lifter for expeditor)",
      ingredients: [
        { amt: "1 ea", item: "Half Breast (skin on, flapped)" },
        { amt: "Medium", item: "Coarse Salt" },
        { amt: "Medium", item: "Black Pepper" },
      ],
      tips: "Remove skin. Presentation side up. Oven 8 min (CAN) / 11 min (USA). 165°F. Rest 1 min, ¼\" slices, lifter."
    },
    {
      name: "Salad Chicken (Cajun)",
      bill: "9 min (CAN) / 12 min (ON)",
      plate: "n/a (on lifter for expeditor)",
      ingredients: [
        { amt: "1 ea", item: "Half Breast (skin on, flapped)" },
        { amt: "Dredge", item: "Cajun Spice" },
        { amt: "½ t", item: "Confit Garlic Butter" },
      ],
      tips: "Remove skin, dredge both sides. Drizzle garlic butter before oven. 165°F. Rest 1 min, ¼\" slices."
    },
    {
      name: "Salad Chicken (Garlic)",
      bill: "9 min (CAN) / 12 min (ON/USA)",
      plate: "n/a (on lifter for expeditor)",
      ingredients: [
        { amt: "1 ea", item: "Half Breast (skin on, flapped)" },
        { amt: "Medium", item: "Coarse Salt" },
        { amt: "Medium", item: "Black Pepper" },
        { amt: "½ t", item: "Confit Garlic Butter" },
      ],
      tips: "Remove skin. Season + drizzle garlic butter. Oven 8 min (CAN) / 11 min (USA). 165°F."
    },
    {
      name: "Salmon w/ Blackening Spice",
      bill: "8 min",
      plate: "storm plate (warm)",
      ingredients: [
        { amt: "6 oz", item: "Salmon Filet" },
        { amt: "Dredge", item: "Cajun Spice" },
        { amt: "1 portion", item: "Asparagus or Broccolini" },
        { amt: "2x #8 scoop (6 oz)", item: "Steamed Jasmine Rice" },
        { amt: "#40 scoop", item: "Green Onion (⅛\" straight cut)" },
        { amt: "#40 scoop", item: "Crispy Onions" },
        { amt: "2 t (#100 scoop)", item: "Confit Garlic Butter (cold)" },
        { amt: "1 T", item: "Micro Greens" },
        { amt: "1 ea", item: "Lemon Wedge" },
      ],
      tips: "Oven 7 min to 120°F (carryover → 145°F). Rice: microwave 2 min 180°F, NO portion bag. Mix onions into rice, NO CLUMPS."
    },
    {
      name: "Salmon w/ Feta Caper Dill Aioli",
      bill: "8 min",
      plate: "storm plate (warm)",
      ingredients: [
        { amt: "6 oz", item: "Salmon Filet" },
        { amt: "Medium", item: "Coarse Salt" },
        { amt: "Medium", item: "Coarse Black Pepper" },
        { amt: "1 portion", item: "Asparagus or Broccolini" },
        { amt: "2x #8 scoop (6 oz)", item: "Steamed Jasmine Rice" },
        { amt: "#40 scoop", item: "Green Onion (⅛\" straight cut)" },
        { amt: "#40 scoop", item: "Crispy Onions" },
        { amt: "1 fl oz", item: "Feta Caper Dill Aioli (2 smears)" },
        { amt: "#30 scoop (0.5 oz)", item: "Shaved Fennel (1/16\" sliced)" },
        { amt: "½ t", item: "Lemon Vinaigrette (well stirred)" },
        { amt: "1 T", item: "Micro Greens" },
      ],
      tips: "Oven 7 min to 120°F. Aioli: 1T at 2 o'clock + 1T at 8 o'clock, smear with spoon. Fennel slaw on top."
    },
    {
      name: "Warm 3 Cheese + Spinach Dip",
      bill: "4 min",
      plate: "brown rimmed plate, large stacker (warm)",
      ingredients: [
        { amt: "2 ea", item: "Ciabatta Bread — OR 3.5 oz Nacho Chips" },
        { amt: "1½ t", item: "Olive Oil (divided)" },
        { amt: "7 oz", item: "Feta and Spinach Dip" },
        { amt: "1 T", item: "Feta Cheese (crumbled ¼\")" },
        { amt: "1 t", item: "Chives (⅛\" sliced)" },
      ],
      tips: "Ciabatta: cut 12 triangles, oven 3-4 min golden. Dip: microwave 40s + stir + 40s to 180°F. Nachos: 20-21 pcs."
    },
  ],
  SIDES: [
    {
      name: "Warm Potato Salad",
      bill: "7 min",
      plate: "small round plate (warm)",
      ingredients: [
        { amt: "6 oz", item: "Yukon Potatoes" },
        { amt: "#40 scoop (0.5 oz)", item: "Corn" },
        { amt: "#40 scoop (0.5 oz)", item: "Bacon (¼\"-½\", 90% cooked)" },
        { amt: "1 t", item: "Confit Garlic Butter" },
        { amt: "1½ fl oz", item: "Potato Salad Dressing" },
        { amt: "¼ t", item: "Chives (⅛\" sliced)" },
      ],
      tips: "Potatoes: oven 5-6 min golden. Add corn+bacon+butter 1 min. Fold with dressing."
    },
    {
      name: "Coleslaw",
      bill: "2 min",
      plate: "small round plate (chilled)",
      ingredients: [
        { amt: "2.75 oz", item: "Coleslaw" },
        { amt: "#40 scoop", item: "Coleslaw Dressing" },
      ],
      tips: "Toss fresh to order. Pile high. Change bowl every 20 min. Mix dressing in for ToGo."
    },
    {
      name: "Asparagus",
      bill: "2-5 min",
      plate: "small round plate (warm)",
      ingredients: [
        { amt: "4 oz", item: "Asparagus Portion (blanched)" },
        { amt: "½ T", item: "Butter" },
        { amt: "1 T", item: "Water" },
        { amt: "⅛ t", item: "Fine Salt" },
        { amt: "⅛ t", item: "Black Pepper" },
      ],
      tips: "Panfry: med heat+lid 2 min. Oven: 3 min. Grill: 2.5 min/side. NO browning."
    },
    {
      name: "Broccolini",
      bill: "5 min",
      plate: "share plate (warm)",
      ingredients: [
        { amt: "1 t", item: "Vegetable Oil (panfry only)" },
        { amt: "3.5 oz", item: "Blanched & Seasoned Broccolini" },
        { amt: "½ t", item: "Fresh Squeezed Lemon Juice" },
        { amt: "1 t", item: "Parmesan Cheese (microplaned)" },
      ],
      tips: "Panfry 1.5 min/side. Oven 4 min. Grill 1.5 min/side. Light caramelization only."
    },
    {
      name: "Green Beans",
      bill: "3-4 min",
      plate: "small round plate (warm)",
      ingredients: [
        { amt: "1 T", item: "Butter" },
        { amt: "1 T", item: "Water" },
        { amt: "5 oz", item: "Blanched Green Beans" },
        { amt: "Light", item: "Fine Salt" },
        { amt: "Light", item: "Black Pepper" },
      ],
      tips: "Panfry: med heat+lid 2 min. Oven: 3 min. Vibrant green, NO caramelization."
    },
    {
      name: "Spring Onion Rice",
      bill: "3 min",
      plate: "appropriate plate (warmed)",
      ingredients: [
        { amt: "6 oz (2x #8 scoop)", item: "Steamed Jasmine Rice" },
        { amt: "#40 scoop", item: "Green Onion (⅛\" straight cut)" },
        { amt: "#40 scoop", item: "Crispy Onions" },
      ],
      tips: "Microwave 2 min to 180°F — NO PORTION BAG. Mix with fork, NO CLUMPS. Poke Bowl: +1.5 fl oz Soy Ginger Vin."
    },
    {
      name: "Summer Medley",
      bill: "5 min",
      plate: "side plate (warm)",
      ingredients: [
        { amt: "1 t", item: "Vegetable Oil" },
        { amt: "4 oz", item: "Summer Squash/Carrot Portion" },
        { amt: "2 oz", item: "Beet Portion" },
        { amt: "Medium", item: "Fine Salt" },
        { amt: "1 t", item: "Lemon Vinaigrette (well stirred)" },
        { amt: "½ t", item: "Chives (⅛\" sliced)" },
        { amt: "½ t", item: "Parsley (¼\" chopped)" },
      ],
      tips: "Cut sides down. Oven 4 min or panfry 2+2 min. Toss in bowl. Plate caramelized side up."
    },
  ],
};

const amtColor = (amt) => {
  const a = amt.toLowerCase();
  if (a.includes("heavy")) return "#ef4444";
  if (a.includes("medium")) return "#f0b429";
  if (a.includes("light")) return "#22c55e";
  if (a.includes("dredge")) return "#c084fc";
  return "#e8dcc8";
};

const T = {
  navy: "#1e3a5f",
  navyDk: "#0f2440",
  gold: "#c9a84c",
  bg: "linear-gradient(160deg, #0b1929 0%, #132a44 50%, #0f2440 100%)",
  header: "linear-gradient(90deg, #1e3a5f 0%, #163352 100%)",
};

export default function App() {
  const [station, setStation] = useState("PANFRY");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);
  const [mode, setMode] = useState("study");
  const [quizDish, setQuizDish] = useState(null);
  const [showAnswers, setShowAnswers] = useState(false);

  const dishes = useMemo(() => {
    const list = STATIONS[station] || [];
    if (!search.trim()) return list;
    const q = search.toLowerCase();
    return list.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.ingredients.some(i => i.item.toLowerCase().includes(q))
    );
  }, [station, search]);

  const startQuiz = (dish) => { setQuizDish(dish); setShowAnswers(false); setMode("quiz"); };
  const backToStudy = () => { setMode("study"); setQuizDish(null); setShowAnswers(false); };

  return (
    <div style={{ minHeight: "100vh", background: T.bg, color: "#e2e8f0", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      {/* Header */}
      <div style={{
        background: T.header, padding: "16px 20px", position: "sticky", top: 0, zIndex: 100,
        boxShadow: "0 4px 24px rgba(0,0,0,0.5)", borderBottom: `2px solid ${T.gold}`,
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
          <div>
            <div style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px", color: T.gold }}>
              🍳 Earls Spec Trainer
            </div>
            <div style={{ fontSize: "12px", color: "rgba(201,168,76,0.7)", marginTop: "2px" }}>
              {mode === "study" ? `${dishes.length} dishes · ${station}` : "Quiz Mode"}
            </div>
          </div>
          {mode === "quiz" && (
            <button onClick={backToStudy} style={{
              background: "rgba(201,168,76,0.2)", border: `1px solid ${T.gold}`, color: T.gold,
              padding: "8px 16px", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: "pointer",
            }}>← Back</button>
          )}
        </div>
        {mode === "study" && (<>
          <div style={{ display: "flex", gap: "5px", marginBottom: "10px", flexWrap: "wrap" }}>
            {Object.keys(STATIONS).map(s => (
              <button key={s} onClick={() => { setStation(s); setExpanded(null); setSearch(""); }} style={{
                flex: 1, minWidth: "60px", padding: "8px 4px", borderRadius: "8px",
                border: station === s ? `2px solid ${T.gold}` : "1px solid rgba(255,255,255,0.12)",
                fontSize: "12px", fontWeight: 700, cursor: "pointer", letterSpacing: "0.5px",
                background: station === s ? T.gold : "rgba(255,255,255,0.06)",
                color: station === s ? T.navyDk : "rgba(201,168,76,0.8)", transition: "all 0.2s",
              }}>{s}</button>
            ))}
          </div>
          <input type="text" placeholder="🔍 Search dish or ingredient..." value={search}
            onChange={e => setSearch(e.target.value)} style={{
              width: "100%", padding: "10px 14px", borderRadius: "10px",
              border: "1px solid rgba(201,168,76,0.25)", fontSize: "14px",
              background: "rgba(255,255,255,0.08)", color: "#fff", outline: "none", boxSizing: "border-box",
            }} />
        </>)}
      </div>

      {/* Content */}
      <div style={{ padding: "12px 14px 80px", maxWidth: "600px", margin: "0 auto" }}>
        {mode === "study" ? (
          dishes.map((dish, i) => {
            const isOpen = expanded === i;
            return (
              <div key={i} style={{
                background: isOpen ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.04)",
                borderRadius: "14px", marginBottom: "8px", overflow: "hidden", transition: "all 0.2s",
                border: isOpen ? `1px solid rgba(201,168,76,0.35)` : "1px solid rgba(255,255,255,0.06)",
              }}>
                <div onClick={() => setExpanded(isOpen ? null : i)} style={{
                  padding: "14px 16px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 700, color: "#fff" }}>{dish.name}</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "3px" }}>⏱ {dish.bill} · {dish.ingredients.length} items</div>
                  </div>
                  <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                    <button onClick={(e) => { e.stopPropagation(); startQuiz(dish); }} style={{
                      background: T.gold, border: "none", color: T.navyDk, padding: "5px 10px",
                      borderRadius: "6px", fontSize: "11px", fontWeight: 700, cursor: "pointer",
                    }}>QUIZ</button>
                    <span style={{ fontSize: "18px", color: "#94a3b8", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▾</span>
                  </div>
                </div>
                {isOpen && (
                  <div style={{ padding: "0 16px 16px" }}>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "1px" }}>🍽 {dish.plate}</div>
                    <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: "10px", overflow: "hidden" }}>
                      {dish.ingredients.map((ing, j) => (
                        <div key={j} style={{
                          display: "flex", padding: "10px 12px", alignItems: "center",
                          borderBottom: j < dish.ingredients.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                        }}>
                          <span style={{ minWidth: "90px", fontSize: "14px", fontWeight: 800, color: amtColor(ing.amt), fontFamily: "'Courier New', monospace" }}>{ing.amt}</span>
                          <span style={{ fontSize: "13px", color: "#cbd5e1" }}>{ing.item}</span>
                        </div>
                      ))}
                    </div>
                    {dish.addOns && dish.addOns.map((addon, k) => (
                      <div key={k} style={{ marginTop: "10px" }}>
                        <div style={{ fontSize: "11px", fontWeight: 700, color: T.gold, marginBottom: "6px", textTransform: "uppercase" }}>＋ {addon.label}</div>
                        <div style={{ background: "rgba(201,168,76,0.06)", borderRadius: "8px", border: "1px solid rgba(201,168,76,0.15)" }}>
                          {addon.items.map((ai, l) => (
                            <div key={l} style={{
                              display: "flex", padding: "8px 12px",
                              borderBottom: l < addon.items.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                            }}>
                              <span style={{ minWidth: "90px", fontSize: "13px", fontWeight: 800, fontFamily: "'Courier New', monospace", color: amtColor(ai.amt) }}>{ai.amt}</span>
                              <span style={{ fontSize: "12px", color: "#cbd5e1" }}>{ai.item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    {dish.tips && (
                      <div style={{
                        marginTop: "12px", padding: "10px 12px", background: "rgba(34,197,94,0.08)",
                        borderRadius: "8px", border: "1px solid rgba(34,197,94,0.15)",
                        fontSize: "12px", color: "#86efac", lineHeight: 1.5,
                      }}>💡 {dish.tips}</div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        ) : quizDish && (
          <div>
            <div style={{
              textAlign: "center", padding: "20px", background: "rgba(201,168,76,0.06)",
              borderRadius: "16px", marginBottom: "16px", border: "1px solid rgba(201,168,76,0.2)",
            }}>
              <div style={{ fontSize: "24px", fontWeight: 800, color: "#fff" }}>{quizDish.name}</div>
              <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "6px" }}>How many ingredients? What are the amounts?</div>
              <div style={{ fontSize: "40px", marginTop: "12px" }}>🧠</div>
            </div>
            <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: "12px", overflow: "hidden", marginBottom: "12px" }}>
              {quizDish.ingredients.map((ing, j) => (
                <div key={j} style={{
                  display: "flex", padding: "12px 14px", alignItems: "center",
                  borderBottom: j < quizDish.ingredients.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}>
                  <span style={{
                    minWidth: "90px", fontSize: "14px", fontWeight: 800, fontFamily: "'Courier New', monospace",
                    color: showAnswers ? amtColor(ing.amt) : "#475569",
                    background: showAnswers ? "none" : "rgba(255,255,255,0.06)",
                    borderRadius: "4px", padding: showAnswers ? "0" : "2px 6px", transition: "all 0.3s",
                  }}>{showAnswers ? ing.amt : "???"}</span>
                  <span style={{ fontSize: "14px", color: "#e2e8f0" }}>{ing.item}</span>
                </div>
              ))}
            </div>
            {quizDish.addOns && showAnswers && quizDish.addOns.map((addon, k) => (
              <div key={k} style={{ marginBottom: "8px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: T.gold, marginBottom: "4px" }}>＋ {addon.label}</div>
                <div style={{ background: "rgba(201,168,76,0.06)", borderRadius: "8px" }}>
                  {addon.items.map((ai, l) => (
                    <div key={l} style={{ display: "flex", padding: "8px 12px" }}>
                      <span style={{ minWidth: "90px", fontWeight: 800, fontFamily: "monospace", fontSize: "13px", color: amtColor(ai.amt) }}>{ai.amt}</span>
                      <span style={{ fontSize: "12px", color: "#cbd5e1" }}>{ai.item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {showAnswers && quizDish.tips && (
              <div style={{ padding: "10px 12px", background: "rgba(34,197,94,0.08)", borderRadius: "8px", fontSize: "12px", color: "#86efac", marginBottom: "12px" }}>💡 {quizDish.tips}</div>
            )}
            <button onClick={() => setShowAnswers(!showAnswers)} style={{
              width: "100%", padding: "16px", borderRadius: "12px", border: "none", fontSize: "16px", fontWeight: 800,
              cursor: "pointer", background: showAnswers ? "#166534" : T.gold,
              color: showAnswers ? "#fff" : T.navyDk, marginBottom: "8px", transition: "all 0.2s",
            }}>{showAnswers ? "✅ Hide Answers" : "👀 Show Answers"}</button>
            <button onClick={() => {
              const allDishes = STATIONS[station];
              const next = allDishes[(allDishes.indexOf(quizDish) + 1) % allDishes.length];
              setQuizDish(next); setShowAnswers(false);
            }} style={{
              width: "100%", padding: "14px", borderRadius: "12px", border: "1px solid rgba(201,168,76,0.3)",
              fontSize: "14px", fontWeight: 600, cursor: "pointer", background: "transparent", color: T.gold,
            }}>Next Dish →</button>
          </div>
        )}
      </div>
    </div>
  );
}
