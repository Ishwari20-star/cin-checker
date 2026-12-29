const states={MH:"Maharashtra",DL:"Delhi",KA:"Karnataka",TN:"Tamil Nadu",GJ:"Gujarat",UP:"Uttar Pradesh",WB:"West Bengal",RJ:"Rajasthan",MP:"Madhya Pradesh",AP:"Andhra Pradesh",TS:"Telangana",KL:"Kerala",PB:"Punjab",HR:"Haryana",BR:"Bihar",OR:"Odisha",AS:"Assam",GA:"Goa",HP:"Himachal Pradesh",JK:"Jammu and Kashmir",UT:"Uttarakhand",CT:"Chhattisgarh",JH:"Jharkhand",CH:"Chandigarh",PY:"Puducherry"};
const types={PTC:"Private limited",PLC:"Public limited",OPC:"One-person company",NPL:"Section 8 not-for-profit",GOI:"Government of India company",SGC:"State government company",FTC:"Foreign subsidiary private",ULL:"Public unlimited",ULT:"Private unlimited"};

function checkOne(raw){
  const s=raw.trim().toUpperCase();
  if(/^[A-Z]{3}-\d{4}$/.test(s)) return {ok:true,title:s,lines:["Valid LLPIN","Type: LLP","LLPIN does not contain state, year or listing information."]};
  if(/^[A-Z]{3}\d{4}$/.test(s)) return {ok:false,title:s,lines:["Invalid LLPIN: hyphen is missing. Correct format is AAA-1234."]};
  if(s.length!==21) return {ok:false,title:s,lines:["Invalid CIN: it has "+s.length+" characters. A CIN must have exactly 21 characters."]};
  const errors=[];
  if(!"LU".includes(s[0])) errors.push("First letter must be L for listed or U for unlisted.");
  if(!/^\d{5}$/.test(s.slice(1,6))) errors.push("Characters 2-6 must be a 5-digit industry code.");
  const state=s.slice(6,8);
  if(!states[state]) errors.push(state+" is not a known state code.");
  const year=Number(s.slice(8,12));
  if(year<1850||year>new Date().getFullYear()) errors.push("Year of incorporation is not possible.");
  const type=s.slice(12,15);
  if(!types[type]) errors.push(type+" is not a known company type code.");
  if(!/^\d{6}$/.test(s.slice(15))) errors.push("Last 6 characters must be digits.");
  if(errors.length) return {ok:false,title:s,lines:errors};
  return {ok:true,title:s,lines:["Valid CIN format","Type: Company",s[0]==="L"?"Listed company":"Unlisted company","State: "+states[state],"Year: "+year,"Company type: "+types[type]]};
}

function render(){
  const lines=document.getElementById("input").value.split("\n").map(x=>x.trim()).filter(Boolean);
  const box=document.getElementById("results");
  box.textContent="";
  if(!lines.length){box.textContent="Please paste at least one CIN or LLPIN.";return;}
  const results=lines.map(checkOne);
  const valid=results.filter(r=>r.ok).length;
  const summary=document.createElement("p");
  summary.textContent=lines.length+" checked, "+valid+" valid, "+(lines.length-valid)+" invalid";
  box.appendChild(summary);
  results.forEach(r=>{
    const div=document.createElement("div");div.className="result";
    const title=document.createElement("strong");title.textContent=r.title+" ";
    const status=document.createElement("span");status.className=r.ok?"valid":"invalid";status.textContent=r.ok?"Valid":"Invalid";
    div.append(title,status);
    const ul=document.createElement("ul");
    r.lines.forEach(x=>{const li=document.createElement("li");li.textContent=x;ul.appendChild(li);});
    div.appendChild(ul);box.appendChild(div);
  });
}
document.getElementById("check").onclick=render;
document.getElementById("example").onclick=()=>{document.getElementById("input").value="L17110MH1973PLC019786\nU62013MH2023PTC411571\nAAA-1234";render();};
document.getElementById("clear").onclick=()=>{document.getElementById("input").value="";document.getElementById("results").textContent="";};