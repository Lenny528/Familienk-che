const RECIPES=[
{id:"lachs",name:"Lachs mit Hartkäse-Kräuter-Walnuss-Kruste",minutes:45,base:4,url:"https://www.chefkoch.de/rezepte/2288881364998381/Lachs-mit-Hartkaese-Kraeuter-Walnuss-Kruste.html",ingredients:[["800","g","Lachsfilet mit Haut"],["1","Stück","Bio-Zitrone"],["1","Zehe","Knoblauch"],["1","Bund","Glatte Petersilie"],["1","Stängel","Salbei"],["60","g","Walnüsse"],["40","g","Italienischer Hartkäse"],["1","EL","Weiche Butter"],["250","g","Vollmilchjoghurt"],["","","Salz und Pfeffer"]],method:["Zitrone, Knoblauch, Kräuter, Walnüsse und Hartkäse vorbereiten und fein hacken.","Mit weicher Butter vermengen und die Mischung auf dem Lachs verteilen.","Den Lachs im Ofen garen und mit Vollmilchjoghurt servieren."]},
{id:"lasagne",name:"Lasagne – wie beim Italiener",minutes:100,base:4,url:"https://www.chefkoch.de/rezepte/745721177147257/Lasagne.html",ingredients:[["1","Stück","Zwiebel"],["2","Zehen","Knoblauch"],["1","Bund","Petersilie"],["2","EL","Olivenöl"],["500","g","Gemischtes Hackfleisch"],["1","EL","Tomatenmark"],["800","g","Geschälte Tomaten"],["50–100","ml","Rotwein, Brühe oder Balsamico"],["30","g","Butter"],["40","g","Mehl"],["500","ml","Milch"],["2","TL","Zitronensaft"],["300","g","Lasagneplatten"],["200","g","Geriebener Käse"],["20","g","Butterflocken"],["","","Salz, Pfeffer und Muskat"]],method:["Zwiebel, Knoblauch und Petersilie vorbereiten.","Hackfleisch in Olivenöl anbraten. Zwiebel, Knoblauch und Tomatenmark zugeben.","Tomaten und Flüssigkeit zugeben, würzen und die Sauce köcheln lassen.","Aus Butter, Mehl und Milch eine Béchamelsauce kochen. Mit Zitronensaft und Gewürzen abschmecken.","Lasagneplatten und Saucen abwechselnd in eine gefettete Form schichten.","Mit Käse und Butterflocken bestreuen, backen und vor dem Servieren ruhen lassen."]},
{id:"lachsrolle",name:"Lachs-Spinat-Rolle",minutes:40,base:1,url:"https://www.chefkoch.de/rezepte/175281076600733/Lachs-Spinat-Rolle.html",ingredients:[["125","g","TK-Blattspinat"],["4","Stück","Eier"],["50","g","Geriebener Käse"],["3","EL","Parmesan"],["200","g","Kräuterfrischkäse"],["250","g","Räucherlachs"],["","","Salz, Pfeffer und Zitronensaft"]],method:["Spinat auftauen und sehr gut ausdrücken.","Eier schaumig schlagen und Spinat, Käse und Gewürze unterheben.","Auf Parmesan-Backpapier verteilen und bei 200 °C etwa 10 Minuten backen.","Abkühlen lassen, wenden, mit Frischkäse bestreichen und Räucherlachs belegen.","Mit Zitronensaft beträufeln, fest aufrollen und mindestens 6 Stunden kühlen."]},
{id:"pizzateig",name:"Italienischer Pizzateig",minutes:15,base:6,url:"https://www.chefkoch.de/rezepte/716331174378295/Italienischer-Pizzateig.html",ingredients:[["500","ml","Lauwarmes Wasser"],["25","ml","Olivenöl"],["40","g","Frische Hefe"],["20","g","Salz"],["1","Prise","Zucker"],["925","g","Mehl"]],method:["Hefe und Zucker im lauwarmen Wasser auflösen.","Mehl, Salz und Olivenöl zugeben und zu einem glatten Teig kneten.","30 Minuten warm gehen lassen, portionieren und abgedeckt etwa 48 Stunden kühlen."]},
{id:"carbonara",name:"Spaghetti Carbonara",minutes:20,base:4,url:"https://www.chefkoch.de/rezepte/1491131254215808/Spaghetti-Carbonara.html",ingredients:[["400","g","Spaghetti oder Tortellini"],["200","g","Rohschinken"],["4","Stück","Eigelb"],["50","g","Butter"],["","","Salz, Pfeffer, Muskat und Parmesan"]],method:["Nudeln in Salzwasser kochen.","Schinken schneiden und in Butter anbraten.","Eigelb mit Parmesan und Gewürzen verrühren.","Nudeln abgießen, mit Schinken vermengen und vom Herd nehmen.","Eigelbmischung unterheben und sofort servieren."]},
{id:"nuggets",name:"Knusprig-leichte Chicken Nuggets",minutes:45,base:4,url:"https://www.chefkoch.de/rezepte/1402671245176617/Knusprig-leichte-Chicken-Nuggets.html",ingredients:[["1000","g","Hähnchenbrust"],["2","Stück","Eier"],["2","Tassen","Mehl"],["5","Tassen","Ungesüßte Cornflakes"],["","","Salz, Pfeffer oder Hähnchengewürz"],["","","Sonnenblumenöl"],["","","Optional: Parmesan"]],method:["Backofen vorheizen und Backblech vorbereiten.","Hähnchenbrust in Stücke schneiden.","Eier verquirlen. Cornflakes zerdrücken und würzen.","Hähnchen in Mehl, Ei und Cornflakes wenden.","Auf das Blech legen, mit wenig Öl beträufeln und vollständig durchgaren."]}
];
const $=id=>document.getElementById(id);let state={plan:[null,null,null,null,null],shopping:[],current:null};
function persist(){localStorage.setItem("familienkueche2",JSON.stringify(state))}
function restore(){try{Object.assign(state,JSON.parse(localStorage.getItem("familienkueche2")||"{}"))}catch(e){}}
function show(id){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id))}
document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>show(b.dataset.view));
function rating(id){return +(localStorage.getItem("rating-"+id)||0)}
function renderRecipes(){$("recipeCards").innerHTML="";RECIPES.forEach(r=>{let c=document.createElement("article");c.className="card";c.innerHTML=`<h3>${r.name}</h3><p>${r.minutes} Minuten · ${r.base} Basisportionen</p><p>${"★".repeat(rating(r.id))}${"☆".repeat(5-rating(r.id))}</p><button>Rezept öffnen</button>`;c.querySelector("button").onclick=()=>openRecipe(r.id);$("recipeCards").append(c)})}
function openRecipe(id){state.current=id;persist();let r=RECIPES.find(x=>x.id===id);$("detailHead").innerHTML=`<h2>${r.name}</h2><p>${r.minutes} Minuten · Basis ${r.base} Portionen</p><p><a href="${r.url}" target="_blank" rel="noopener">Originalrezept ansehen</a></p>`;$("detailPanel").innerHTML="Wählt Zutaten, Zubereitung oder Bewertung.";show("detail")}
$("showIngredients").onclick=()=>{let r=RECIPES.find(x=>x.id===state.current);$("detailPanel").innerHTML=`<h3>Zutaten</h3><label>Portionen <input id="portions" type="number" min="1" max="20" value="${r.base}"></label><ul id="ingredientList"></ul>`;let draw=()=>{$("ingredientList").innerHTML=r.ingredients.map(([q,u,n])=>{let v=Number(q),amount=q&&Number.isFinite(v)?new Intl.NumberFormat("de-DE",{maximumFractionDigits:2}).format(v*Number($("portions").value)/r.base):q;return `<li>${amount}${u?" "+u:""} ${n}</li>`}).join("")};$("portions").oninput=draw;draw();show("detail")};
$("showMethod").onclick=()=>{let r=RECIPES.find(x=>x.id===state.current);$("detailPanel").innerHTML="<h3>Zubereitung</h3><ol>"+r.method.map(s=>`<li>${s}</li>`).join("")+"</ol>";show("detail")};
$("showRating").onclick=()=>{let r=RECIPES.find(x=>x.id===state.current),v=rating(r.id);$("detailPanel").innerHTML=`<h3>Eure Bewertung</h3><div class="stars">${[1,2,3,4,5].map(n=>`<button data-n="${n}">${n<=v?"★":"☆"}</button>`).join("")}</div><p>5 Sterne = gerne häufig, 1 Stern = selten.</p>`;$("detailPanel").querySelectorAll("button").forEach(b=>b.onclick=()=>{localStorage.setItem("rating-"+r.id,b.dataset.n);openRecipe(r.id)})};
function renderPlan(){let days=["Montag","Dienstag","Mittwoch","Donnerstag","Freitag"];$("planDays").innerHTML=days.map((d,i)=>`<div class="day"><strong>${d}</strong><select data-i="${i}"><option value="">Bitte auswählen</option>${RECIPES.map(r=>`<option value="${r.id}" ${state.plan[i]===r.id?"selected":""}>${r.name}</option>`).join("")}</select></div>`).join("");$("planDays").querySelectorAll("select").forEach(s=>s.onchange=()=>{state.plan[+s.dataset.i]=s.value||null;persist();renderHome()})}
function generatePlan(){
  // Gewichtete Zufallsauswahl ohne doppelte Rezepte innerhalb einer Woche.
  // 1-Sterne-Rezepte werden ausgeschlossen; kürzlich gekochte Gerichte
  // und Gerichte aus dem unmittelbar vorherigen Zufallsplan werden abgewertet.
  const pool = RECIPES.filter(r => rating(r.id) !== 1);
  const recent = JSON.parse(localStorage.getItem("recentMeals") || "[]");
  const previousPlan = JSON.parse(localStorage.getItem("previousGeneratedPlan") || "[]");
  const chosen = [];

  function gewicht(r) {
    const stars = rating(r.id);
    let w = stars === 5 ? 5 : stars === 4 ? 3.5 : stars === 3 ? 2 : stars === 2 ? 1 : 1.5;
    if (recent.includes(r.id)) w *= 0.18;
    if (previousPlan.includes(r.id)) w *= 0.35;
    return Math.max(w, 0.05);
  }

  function zieheZufaellig(options) {
    const weights = options.map(gewicht);
    const total = weights.reduce((sum, w) => sum + w, 0);
    let ticket = Math.random() * total;
    for (let i = 0; i < options.length; i++) {
      ticket -= weights[i];
      if (ticket <= 0) return options[i];
    }
    return options[options.length - 1];
  }

  const anzahl = Math.min(5, pool.length);
  for (let i = 0; i < anzahl; i++) {
    const options = pool.filter(r => !chosen.includes(r.id));
    if (!options.length) break;
    chosen.push(zieheZufaellig(options).id);
  }

  state.plan = [...chosen, ...Array(5 - chosen.length).fill(null)];
  localStorage.setItem("previousGeneratedPlan", JSON.stringify(chosen));
  localStorage.setItem("recentMeals", JSON.stringify(
    [...chosen, ...recent].filter((id, i, a) => a.indexOf(id) === i).slice(0, 12)
  ));
  persist();
  renderPlan();
  renderHome();

  if (chosen.length < 5) {
    alert("Es sind aktuell nur " + chosen.length + " passende Rezepte verfügbar. Fügt weitere Rezepte hinzu oder ändert eine 1-Sterne-Bewertung, damit alle fünf Tage gefüllt werden können.");
  }
}
function renderHome(){$("homeSummary").textContent=state.plan.filter(Boolean).length+" von 5 Mittagessen sind geplant."}
function buildShopping(){let map={};state.plan.filter(Boolean).forEach(id=>{let r=RECIPES.find(x=>x.id===id);r.ingredients.forEach(([q,u,n])=>{let k=n+"|"+u,v=Number(q);if(q&&Number.isFinite(v))map[k]=(map[k]||0)+v*4/r.base;else map[k]=null})});state.shopping=Object.entries(map).map(([k,v])=>({name:k.split("|")[0],unit:k.split("|")[1],amount:v}));persist();renderShopping();show("shopping")}
function shoppingText(){return state.shopping.map(x=>(x.amount===null?"":x.amount+" "+x.unit+" ")+x.name).join("\n")}
function renderShopping(){$("shoppingList").innerHTML=state.shopping.map(x=>`<li><label><input type="checkbox"> ${(x.amount===null?"":x.amount+" "+x.unit+" ")+x.name}</label></li>`).join("")||"<li>Noch keine Einkaufsliste erstellt.</li>"}
$("generatePlan").onclick=generatePlan;$("clearPlan").onclick=()=>{state.plan=[null,null,null,null,null];persist();renderPlan();renderHome()};$("makeShopping").onclick=buildShopping;
$("copyShopping").onclick=()=>navigator.clipboard?.writeText(shoppingText());$("shareShopping").onclick=()=>navigator.share?navigator.share({title:"Einkaufsliste",text:shoppingText()}):navigator.clipboard?.writeText(shoppingText());$("bringText").onclick=()=>{navigator.clipboard?.writeText(shoppingText());alert("Text kopiert. Ihr könnt ihn über die Teilen-Funktion an Bring! weitergeben.")};
function download(name,data,type){let a=document.createElement("a"),u=URL.createObjectURL(new Blob([data],{type}));a.href=u;a.download=name;a.click();URL.revokeObjectURL(u)}
$("exportData").onclick=()=>download("familienkueche-sicherung.json",JSON.stringify({state,ratings:RECIPES.map(r=>[r.id,rating(r.id)])},null,2),"application/json");
$("importData").onchange=async e=>{try{let d=JSON.parse(await e.target.files[0].text());Object.assign(state,d.state||{});(d.ratings||[]).forEach(([id,v])=>localStorage.setItem("rating-"+id,v));persist();renderAll();alert("Sicherung wiederhergestellt.")}catch{alert("Sicherung konnte nicht gelesen werden.")}};
$("exportCalendar").onclick=()=>{let monday=new Date(),offset=(monday.getDay()+6)%7;monday.setDate(monday.getDate()-offset+7);monday.setHours(13,0,0,0);let fmt=d=>d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}Z$/,"Z"),events=state.plan.map((id,i)=>{if(!id)return "";let r=RECIPES.find(x=>x.id===id),s=new Date(monday);s.setDate(s.getDate()+i);let e=new Date(s);e.setHours(14);return `BEGIN:VEVENT\nUID:${Date.now()}-${i}@familienkueche\nDTSTAMP:${fmt(new Date())}\nDTSTART:${fmt(s)}\nDTEND:${fmt(e)}\nSUMMARY:Mittagessen: ${r.name}\nEND:VEVENT`}).filter(Boolean);if(!events.length){alert("Bitte zuerst den Wochenplan füllen.");return}download("familienkueche-wochenplan.ics","BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Familienkueche 2.0//DE\n"+events.join("\n")+"\nEND:VCALENDAR","text/calendar")};
function renderAll(){renderRecipes();renderPlan();renderHome();renderShopping()}
restore();renderAll();
