// Confirmed mappings only. The creator must supply the remaining alphabet.
const confirmed = {
  A:"1", B:"2", C:"3", D:"4", E:"5", F:"6", G:"7", H:"8", I:"9",
  J:"1+X", K:"1+1", L:"1+2", M:"1+3"
};
const reverse = Object.fromEntries(Object.entries(confirmed).map(([letter,code])=>[code,letter]));
const source = document.querySelector("#source");
const direction = document.querySelector("#direction");
const result = document.querySelector("#result");
const notice = document.querySelector("#notice");
const copy = document.querySelector("#copy");
const counter = document.querySelector("#counter");
const alphabet = document.querySelector("#alphabet");

Object.entries(confirmed).forEach(([letter,code])=>{
  const item=document.createElement("div");
  item.className="letter";
  const a=document.createElement("b"); a.textContent=letter;
  const b=document.createElement("code"); b.textContent=code;
  item.append(a,b); alphabet.append(item);
});
source.addEventListener("input",()=>counter.textContent=source.value.length+" characters");
document.querySelector("#translate").addEventListener("click",()=>{
  const text=source.value.trim();
  if(!text){result.textContent="Type something first.";copy.disabled=true;return;}
  if(direction.value==="to-code"){
    const unknown=[...new Set([...text.toUpperCase()].filter(ch=>/[A-Z]/.test(ch)&&!(ch in confirmed)))];
    if(unknown.length){
      result.textContent="Cannot translate yet. These letters have no confirmed mapping: "+unknown.join(", ");
      notice.textContent="No mappings were invented. Ask the creator to define the missing letters.";
      copy.disabled=true;return;
    }
    const words=text.toUpperCase().split(/\s+/);
    const encoded=words.map(word=>[...word].map(ch=>confirmed[ch]??ch).join(" "));
    result.textContent=encoded.join("\n")+" (b)";
    notice.textContent="Translated using confirmed A–M mappings. Word breaks are displayed on separate lines in this prototype.";
  }else{
    const clean=text.replace(/\s*\(b\)\s*$/i,"").trim();
    const tokens=clean.split(/\s+/);
    const unknown=tokens.filter(token=>/^[0-9X+]+$/i.test(token)&&!(token in reverse));
    if(unknown.length){
      result.textContent="Cannot decode these unconfirmed code groups: "+[...new Set(unknown)].join(", ");
      notice.textContent="The code format or mapping for these groups has not been confirmed.";
      copy.disabled=true;return;
    }
    result.textContent=tokens.map(token=>reverse[token]??token).join("");
    notice.textContent="Decoded using confirmed mappings only. This reverse mode is a limited prototype.";
  }
  copy.disabled=false;
});
copy.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(result.textContent);copy.textContent="Copied!";setTimeout(()=>copy.textContent="Copy result",1300);}
  catch{notice.textContent="Clipboard access isn't available here. Select and copy the result manually.";}
});
