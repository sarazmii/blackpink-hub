// BLACKPINK HUB — search index
// Shared across all pages. Each entry: title, category, url, keywords (for matching)

const SEARCH_INDEX = [
  // Members
  { title:"Jisoo", category:"Member", url:"members.html#jisoo", badge:"J", keywords:"jisoo vocalist visual actress eldest" },
  { title:"Jennie", category:"Member", url:"members.html#jennie", badge:"J", keywords:"jennie rapper main rapper vocalist fashion" },
  { title:"Rosé", category:"Member", url:"members.html#rose", badge:"R", keywords:"rose rosé main vocalist guitarist melbourne australia" },
  { title:"Lisa", category:"Member", url:"members.html#lisa", badge:"L", keywords:"lisa main dancer rapper bangkok thailand" },

  // Albums
  { title:"Born Pink", category:"Album · 2022", url:"discography.html", badge:"BP", keywords:"born pink studio album pink venom shut down typa girl yeah yeah yeah" },
  { title:"The Album", category:"Album · 2020", url:"discography.html", badge:"TA", keywords:"the album how you like that lovesick girls ice cream bet you wanna" },
  { title:"Kill This Love", category:"Album · 2019", url:"discography.html", badge:"KTL", keywords:"kill this love dont know what to do kick it" },
  { title:"Square Up", category:"Album · 2018", url:"discography.html", badge:"SU", keywords:"square up ddu-du ddu-du forever young" },
  { title:"Square One", category:"Album · 2016", url:"discography.html", badge:"S1", keywords:"square one whistle boombayah debut" },
  { title:"Square Two", category:"Album · 2016", url:"discography.html", badge:"S2", keywords:"square two playing with fire stay" },

  // Solo
  { title:"Jisoo — ME", category:"Solo Release", url:"discography.html", badge:"J", keywords:"jisoo me solo" },
  { title:"Jennie — SOLO", category:"Solo Release", url:"discography.html", badge:"J", keywords:"jennie solo" },
  { title:"Rosé — R", category:"Solo Release", url:"discography.html", badge:"R", keywords:"rose r on the ground solo" },
  { title:"Lisa — LALISA", category:"Solo Release", url:"discography.html", badge:"L", keywords:"lisa lalisa solo" },

  // Gallery
  { title:"Gallery — Stage", category:"Gallery", url:"gallery.html", badge:"◱", keywords:"gallery stage performance photos" },
  { title:"Gallery — Editorial", category:"Gallery", url:"gallery.html", badge:"◱", keywords:"gallery editorial magazine shoot photos" },
  { title:"Gallery — Fashion", category:"Gallery", url:"gallery.html", badge:"◱", keywords:"gallery fashion runway style photos" },

  // Magazine
  { title:"Born Pink — The Album That Redefined The Sound", category:"Magazine · Discography", url:"magazine.html#0", badge:"01", keywords:"magazine born pink album essay discography article" },
  { title:"On Stage, Off Stage: The Fashion Notebook", category:"Magazine · Style", url:"magazine.html#1", badge:"02", keywords:"magazine fashion style essay article notebook" },
  { title:"Inside The World Tour Production", category:"Magazine · Tour", url:"magazine.html#2", badge:"03", keywords:"magazine tour production staging essay article" },
  { title:"Four Solo Journeys, One Shared Story", category:"Magazine · Solo", url:"magazine.html#3", badge:"04", keywords:"magazine solo essay article journeys" },
  { title:"The Evolution Of A Global Stage Show", category:"Magazine · Tour", url:"magazine.html#4", badge:"05", keywords:"magazine tour stage show evolution essay article" },
  { title:"Deconstructing The Group's Visual Identity", category:"Magazine · Style", url:"magazine.html#5", badge:"06", keywords:"magazine visual identity style essay article colour" },

  // Pages
  { title:"About BLACKPINK HUB", category:"Page", url:"about.html", badge:"◈", keywords:"about hub story info" },
  { title:"Sign In / Create Account", category:"Page", url:"signin.html", badge:"◈", keywords:"sign in login account register create" },
  { title:"Home", category:"Page", url:"index.html", badge:"◈", keywords:"home main landing" },
];
