// Run with:  node test.js   (needs Node 16+, keep index.html in the same folder)
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const js=html.match(/<script>([\s\S]*)<\/script>/)[1];
const core=js.slice(0,js.indexOf('function mk('));
global.document={};
const {analyze,SAMPLES}=new Function(core+';return {analyze,SAMPLES}')();
const cases=[
 ['One-line request',SAMPLES[0],[['deliverable','c','website'],['time','u','quickly'],['design','u','modern'],['pages','m'],['budget','m']]],
 ['Bakery request',SAMPLES[1],[['pages','c','menu page'],['budget','c','25,000'],['content','c','I will send photos'],['time','u','ASAP'],['ref','u','Something like Zomato'],['design','u','clean'],['done','m']]],
 ['Clinic request',SAMPLES[2],[['pages','c','5-page'],['tech','c','WordPress'],['budget','c','$1,200'],['time','c','1 March 2027'],['rev','c','review each page']]],
 ['App request','Make me an app like Uber. Needs login, payments and maps by 5th January. Budget around $3000.',[['deliverable','c','app'],['features','c','login'],['time','c','by 5th January'],['budget','c','$3000'],['ref','u','like Uber']]],
 ['Shop request','We need a simple e-commerce site with a product catalogue and cart. You will design it, we will provide product photos. Launch before Black Friday.',[['content','c','we will provide product photos'],['design','u','simple'],['time','m']]],
 ['Fix request',"Hey can u fix my website, it's slow and ugly. Pls do it soon",[['time','u','soon'],['pages','m'],['budget','m']]],
 ['Deadline keyword','Redesign our landing page in Figma. Brand colours attached. 2 revisions included. Deadline 12/03/2027. Budget \u20b940k.',[['time','c','12/03/2027'],['budget','c','40k'],['rev','c','revisions']]],
 ['Relative date','Looking for someone to build a portfolio site, 4 pages, using Next.js, by end of next month. I\'ll pay 800 USD.',[['time','c','end of next month'],['pages','c','4 pages'],['tech','c','Next.js'],['budget','c','800 USD']]],
 ['No false feature from "review"','We will review each page and approve before launch.',[['features','m']]],
 ['Date inside a responsibility is not the deadline','I will send photos by Friday.',[['time','m'],['content','c','I will send photos']]],
];
let fail=0;
for(const [name,text,exp] of cases){
 const items=analyze(text).items;
 for(const [key,st,q] of exp){
  const ok=items.some(i=>(i.key===key||i.area===key)&&i.st===st&&(!q||i.quote.toLowerCase().includes(q.toLowerCase())));
  if(!ok){fail++;console.log('FAIL',name,'->',key,st,q||'')}
 }
 // every quote must be an exact piece of the original text
 for(const i of items)if(i.quote&&!text.includes(i.quote)){fail++;console.log('FAIL quote not in original:',name,i.quote)}
}
console.log(fail?fail+' check(s) failed':'All '+cases.length+' cases passed');
process.exit(fail?1:0);
