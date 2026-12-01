import americanoHot from "../assets/Americano (Hot).jpg";
import americanoIced from "../assets/Americano (Iced).jpg";
import blueberrySoda from "../assets/Blueberry Soda.jpg";
import bakedMacaroni from "../assets/NEW FOOD/Baked Macaroni.jpg";
import chickenFilletWithRice from "../assets/NEW FOOD/Breaded Chicken Fillet with Rice.jpg";
import burgerSteakWithRice from "../assets/NEW FOOD/Burger Steak With Rice.jpg";
import caramelMacchiatoFrappe from "../assets/Caramel Macchiato Frappe.jpg";
import cheesyBeefBurger from "../assets/NEW FOOD/Cheesy Beef Burger.jpg";
import chickenAlfredoPasta from "../assets/NEW FOOD/Chicken Alfredo Pasta.jpg";
import chickenCordonBleuWithRice from "../assets/NEW FOOD/Chicken Cordon Bleu with Rice.jpg";
import chickenMacaroniSalad from "../assets/NEW FOOD/Chicken Macaroni Salad.jpg";
import chickenPopcorn from "../assets/NEW FOOD/Chicken Popcorn.jpg";
import chickenPoppers from "../assets/NEW FOOD/Chicken poppers with Rice.webp";
import chocoJavaChip from "../assets/Choco Java Chip Frappe.jpg";
import cloudAmericano from "../assets/ICED COFFEE/Cloud Americano.jpg";
import coffeeIcon from "../assets/coffee.png";
import creamyCarbonara from "../assets/Creamy Carbonara.jpg";
import creamyTunaPesto from "../assets/Creamy Tuna Pesto.jpg";
import fishAndFries from "../assets/sourced/Fish & Fries (good for sharing).jpg";
import fourSeasons from "../assets/Four Seasons.jpg";
import frappeIcon from "../assets/frappe.png";
import greenAppleSoda from "../assets/Green Apple Soda.jpg";
import grilledCheese from "../assets/Grilled Cheese Sandwich.jpg";
import hotChocolate from "../assets/Hot Chocolate.jpg";
import hotIcon from "../assets/hot.png";
import homemadePorkEmbotidoWithRice from "../assets/NEW FOOD/Homemade Pork Embotido With Rice.jpg";
import homemadePorkSiomai from "../assets/sourced/Homemade Pork Siomai (4pcs).jpg";
import homemadePorkSiomaiWithRice from "../assets/sourced/Homemade Pork Siomai (4pcs) with Rice.jpg";
import hungarianSausageWithRice from "../assets/sourced/Hungarian Sausage with Rice.jpg";
import huskyLogo from "../assets/husky-logo.jpg";
import icedChocoMilk from "../assets/Iced Choco Milk.jpg";
import icedCocoaTiramisu from "../assets/ICED COFFEE/Iced Cocoa Tiramisu.jpg";
import icedCoconutLatte from "../assets/ICED COFFEE/Iced Coconut Latte.webp";
import icedMatchaLatte from "../assets/ICED COFFEE/Iced matcha latte.webp";
import icedMochaLatte from "../assets/ICED COFFEE/Iced mocha latte.jpg";
import icedVanillaLatte from "../assets/ICED COFFEE/Iced Vanilla Latte.jpg";
import logo from "../assets/logo.png";
import matchaLatte from "../assets/HOT COFFEE/matcha latte.jpg";
import matchaFrappe from "../assets/Matcha Frappe.jpg";
import pattern from "../assets/pattern.png";
import pet1 from "../assets/pet1.jpg";
import pet2 from "../assets/pet2.jpg";
import pet3 from "../assets/pet3.jpg";
import profile from "../assets/profile.png";
import riceMealIcon from "../assets/ricemeal.png";
import sandwichesIcon from "../assets/sandwiches.png";
import sodaIcon from "../assets/soda.png";
import spanishLatteHot from "../assets/HOT COFFEE/Spanish Latte.jpg";
import spanishLatte from "../assets/ICED COFFEE/Spanish Latte.jpg";
import strawberryFrappe from "../assets/Strawberry Frappe.jpg";
import strawberryMilk from "../assets/Strawberry Milk.jpg";
import strawberrySoda from "../assets/Strawberry Soda.jpg";
import toastedHungarian from "../assets/Toasted Cheesy Hungarian Sandwich.jpg";
import toastedTunaSandwich from "../assets/NEW FOOD/Toasted Tuna Sandwich.webp";

import bdo from "../assets/BDO.webp";
import gcash from "../assets/GCASH.webp";
import maribank from "../assets/MARIBANK.webp";
import qrph from "../assets/QRPH.webp";

import { resolveMenuItemImageFile } from "./menuImageFiles.js";

const bundledUrls = new Map([
  ["Americano (Hot).jpg", americanoHot],
  ["Americano (Iced).jpg", americanoIced],
  ["Blueberry Soda.jpg", blueberrySoda],
  ["NEW FOOD/Baked Macaroni.jpg", bakedMacaroni],
  ["NEW FOOD/Breaded Chicken Fillet with Rice.jpg", chickenFilletWithRice],
  ["NEW FOOD/Burger Steak With Rice.jpg", burgerSteakWithRice],
  ["Caramel Macchiato Frappe.jpg", caramelMacchiatoFrappe],
  ["NEW FOOD/Cheesy Beef Burger.jpg", cheesyBeefBurger],
  ["NEW FOOD/Chicken Alfredo Pasta.jpg", chickenAlfredoPasta],
  ["NEW FOOD/Chicken Cordon Bleu with Rice.jpg", chickenCordonBleuWithRice],
  ["NEW FOOD/Chicken Macaroni Salad.jpg", chickenMacaroniSalad],
  ["NEW FOOD/Chicken Popcorn.jpg", chickenPopcorn],
  ["NEW FOOD/Chicken poppers with Rice.webp", chickenPoppers],
  ["Choco Java Chip Frappe.jpg", chocoJavaChip],
  ["ICED COFFEE/Cloud Americano.jpg", cloudAmericano],
  ["coffee.png", coffeeIcon],
  ["Creamy Carbonara.jpg", creamyCarbonara],
  ["Creamy Tuna Pesto.jpg", creamyTunaPesto],
  ["sourced/Fish & Fries (good for sharing).jpg", fishAndFries],
  ["Four Seasons.jpg", fourSeasons],
  ["frappe.png", frappeIcon],
  ["Green Apple Soda.jpg", greenAppleSoda],
  ["Grilled Cheese Sandwich.jpg", grilledCheese],
  ["Hot Chocolate.jpg", hotChocolate],
  ["hot.png", hotIcon],
  ["NEW FOOD/Homemade Pork Embotido With Rice.jpg", homemadePorkEmbotidoWithRice],
  ["sourced/Homemade Pork Siomai (4pcs).jpg", homemadePorkSiomai],
  ["sourced/Homemade Pork Siomai (4pcs) with Rice.jpg", homemadePorkSiomaiWithRice],
  ["sourced/Hungarian Sausage with Rice.jpg", hungarianSausageWithRice],
  ["husky-logo.jpg", huskyLogo],
  ["Iced Choco Milk.jpg", icedChocoMilk],
  ["ICED COFFEE/Iced Cocoa Tiramisu.jpg", icedCocoaTiramisu],
  ["ICED COFFEE/Iced Coconut Latte.webp", icedCoconutLatte],
  ["ICED COFFEE/Iced matcha latte.webp", icedMatchaLatte],
  ["ICED COFFEE/Iced mocha latte.jpg", icedMochaLatte],
  ["ICED COFFEE/Iced Vanilla Latte.jpg", icedVanillaLatte],
  ["logo.png", logo],
  ["HOT COFFEE/matcha latte.jpg", matchaLatte],
  ["Matcha Frappe.jpg", matchaFrappe],
  ["pattern.png", pattern],
  ["pet1.jpg", pet1],
  ["pet2.jpg", pet2],
  ["pet3.jpg", pet3],
  ["profile.png", profile],
  ["ricemeal.png", riceMealIcon],
  ["sandwiches.png", sandwichesIcon],
  ["soda.png", sodaIcon],
  ["HOT COFFEE/Spanish Latte.jpg", spanishLatteHot],
  ["ICED COFFEE/Spanish Latte.jpg", spanishLatte],
  ["Strawberry Frappe.jpg", strawberryFrappe],
  ["Strawberry Milk.jpg", strawberryMilk],
  ["Strawberry Soda.jpg", strawberrySoda],
  ["Toasted Cheesy Hungarian Sandwich.jpg", toastedHungarian],
  ["NEW FOOD/Toasted Tuna Sandwich.webp", toastedTunaSandwich],
  ["BDO.webp", bdo],
  ["GCASH.webp", gcash],
  ["MARIBANK.webp", maribank],
  ["QRPH.webp", qrph],
]);

export function resolveMenuItemImage(itemName, categoryName = "") {
  return bundledUrls.get(resolveMenuItemImageFile(itemName, categoryName)) ?? null;
}
