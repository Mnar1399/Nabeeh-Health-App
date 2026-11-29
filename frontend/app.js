const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];let items=[],me=null,mode="login",savedIds=new Set(),visibleCount=3,articlesLoading=true,articleLoadFailed=false;
const updateHeaderScrollState=()=>$("header").classList.toggle("is-scrolled",window.scrollY>2);
window.addEventListener("scroll",updateHeaderScrollState,{passive:true});
updateHeaderScrollState();
function go(id){$$(".page").forEach(p=>p.classList.toggle("active",p.id===id));$$("nav button").forEach(b=>b.classList.toggle("active",b.dataset.page===id));$("#account-control").open=false;if(id==="saved")loadSaved();if(id==="claims")loadMyClaims();if(id==="account")loadProfile();}
function closeMobileDrawer(restoreFocus=false){
document.body.classList.remove("drawer-open");
$("#drawer-toggle").setAttribute("aria-expanded","false");
$("#drawer-backdrop").setAttribute("aria-hidden","true");
if(restoreFocus)$("#drawer-toggle").focus();
}
function openMobileDrawer(){
document.body.classList.add("drawer-open");
$("#drawer-toggle").setAttribute("aria-expanded","true");
$("#drawer-backdrop").setAttribute("aria-hidden","false");
$("#drawer-close").focus();
}
$$("[data-page]").forEach(b=>b.onclick=()=>{
go(b.dataset.page);
if(b.closest("#mobile-drawer"))closeMobileDrawer();
});
$("#drawer-toggle").onclick=openMobileDrawer;
$("#drawer-close").onclick=()=>closeMobileDrawer(true);
$("#drawer-backdrop").onclick=e=>{if(e.target===e.currentTarget)closeMobileDrawer(true);};
document.addEventListener("keydown",e=>{
if(e.key==="Escape"&&document.body.classList.contains("drawer-open"))closeMobileDrawer(true);
});
let footerAccordionMobileMode=null;
function syncFooterAccordions(){
const mobile=window.matchMedia("(max-width: 639px)").matches;
if(mobile===footerAccordionMobileMode)return;
footerAccordionMobileMode=mobile;
$$(".footer-accordion").forEach(accordion=>accordion.open=!mobile);
}
window.addEventListener("resize",()=>{
syncFooterAccordions();
if(window.innerWidth>=640)closeMobileDrawer();
},{passive:true});
syncFooterAccordions();
const updateNavigationLanguage=()=>{
const isArabic=document.documentElement.lang==="ar";
const labels={home:["الرئيسية","Home"],verify:["تحقق من المعلومة","Fact-check"],submit:["إرسال ادعاء","Submit a claim"],saved:["المحفوظات","Saved articles"],subscriptions:["الاشتراكات","Subscriptions"]};
$$("[data-nav-key]").forEach(button=>button.textContent=labels[button.dataset.navKey][isArabic?0:1]);
const languageLabel=isArabic?"EN":"عربي";
$("#lang").textContent=languageLabel;
$("#drawer-lang").textContent=languageLabel;
$("#drawer-toggle").setAttribute("aria-label",isArabic?"فتح القائمة":"Open menu");
$("#drawer-close").setAttribute("aria-label",isArabic?"إغلاق القائمة":"Close menu");
$("#mobile-drawer").setAttribute("aria-label",isArabic?"قائمة التنقل":"Navigation menu");
};
const updateAccountMenuLanguage=()=>{
const isArabic=document.documentElement.lang==="ar";
$("#menu-account").textContent=isArabic?"حسابي":"My account";
$("#menu-saved").textContent=isArabic?"المحفوظات":"Saved articles";
$("#menu-claims").textContent=isArabic?"تتبّع ادعاءاتي":"Track my claims";
$("#headerlogout").textContent=isArabic?"تسجيل الخروج":"Sign out";
$("#useremail").setAttribute("aria-label",isArabic?"قائمة الحساب":"Account menu");
$("#useremail").title=isArabic?"قائمة الحساب":"Account menu";
$("#full-name-label").textContent=isArabic?"الاسم الكامل":"Full name";
$("#full-name").placeholder=isArabic?"أدخل اسمك الكامل":"Enter your full name";
$("#fullname-save").textContent=isArabic?"حفظ الاسم":"Save name";
};
const updateHeroLanguage=()=>{
const isArabic=document.documentElement.lang==="ar";
$("#hero-title").textContent=isArabic?"أحدث المعلومات التي تحققنا منها":"Latest fact-checked information";
$("#home-intro").textContent=isArabic?"تابع المعلومات الصحية وتعرّف على ما تم التحقق منه.":"Explore health information and see what has been fact-checked.";
$("#verify-title").textContent=isArabic?"تحقق من المعلومة":"Fact-check a claim";
$("#verify-description").textContent=isArabic?"اسأل نبيه عن معلومة صحية.":"Ask Nabeeh about a health claim.";
$("#chat-heading").textContent=isArabic?"مساعد نبيه":"Nabeeh Assistant";
$("#chat-welcome").textContent=isArabic?"مرحبًا! اكتب المعلومة الصحية التي تريد التحقق منها.":"Hello! Enter the health information you want to verify.";
$("#chattext").placeholder=isArabic?"اكتب سؤالك هنا...":"Type your question here...";
$("#chat-send").textContent=isArabic?"إرسال":"Send";
$("#saved-title").textContent=isArabic?"المحفوظات":"Saved articles";
$("#saved-empty").textContent=isArabic?"سجّل الدخول لعرض محفوظاتك.":"Sign in to view your saved articles.";
$("#claims-title").textContent=isArabic?"تتبّع ادعاءاتي":"Track my claims";
$("#claims-empty").textContent=isArabic?"سجّل الدخول لعرض الادعاءات التي أرسلتها.":"Sign in to view the claims you submitted.";
$("#back-home").textContent=isArabic?"← العودة للأخبار":"← Back to articles";
$("#hero-query").placeholder=isArabic?"ابحث عن معلومة صحية...":"Search for health information...";
$("#hero-query").setAttribute("aria-label",$("#hero-query").placeholder);
$("#hero-query").dir=isArabic?"rtl":"ltr";
$("#hero-check").textContent=isArabic?"تحقق من معلومة":"Check a fact";
$("#load-more-label").textContent=isArabic?"عرض المزيد":"Load more";
const filters={all:["الكل","All"],general:["الصحة العامة","General health"],nutrition:["التغذية","Nutrition"],medicines:["الأدوية","Medication"],fitness:["النشاط البدني","Physical activity"]};
$("[data-filter]").forEach(button=>{const labels=filters[button.dataset.filter];if(labels)button.textContent=labels[isArabic?0:1];});
$("#submit-title").textContent=isArabic?"أرسل ادعاءً للتحقق":"Submit a claim for fact-checking";
$("#submit-description").textContent=isArabic?"شاهدت معلومة صحية وتريد معرفة مدى صحتها؟ أرسلها لفريق نبيه.":"Have you seen a health claim and want to know if it is accurate? Send it to the Nabeeh team.";
const report=$("#report"),labels=report.querySelectorAll(":scope > label");
if(labels[0])labels[0].textContent=isArabic?"نص الادعاء *":"Claim text *";
if(labels[1])labels[1].textContent=isArabic?"أين رأيت هذا الادعاء؟ *":"Where did you see this claim? *";
if(labels[2])labels[2].textContent=isArabic?"رابط المصدر (اختياري)":"Source link (optional)";
report.querySelector('textarea[name="claim"]').placeholder=isArabic?"اكتب الادعاء الذي تريد التحقق منه...":"Enter the claim you would like Nabeeh to fact-check...";
report.querySelector('input[name="source_url"]').placeholder="https://...";
const platforms=isArabic?["TikTok","Instagram","WhatsApp","X","YouTube","موقع إلكتروني"]:["TikTok","Instagram","WhatsApp","X","YouTube","Website"];
report.querySelectorAll(".platforms span").forEach((span,i)=>{span.textContent=platforms[i];});
report.querySelector("button.primary").textContent=isArabic?"إرسال الادعاء":"Submit claim";
};
const updateSubscriptionsLanguage=()=>{
const isArabic=document.documentElement.lang==="ar";
const text={
"subscriptions-title":isArabic?"اشتراكات نبيه":"Nabeeh subscriptions",
"subscriptions-description":isArabic?"اختر الخطة التي تناسب احتياجاتك الصحية.":"Choose the plan that fits your health information needs.",
"plan-free-kicker":isArabic?"الخطة الأساسية":"Basic plan",
"plan-free-pill":isArabic?"مجاني":"Free",
"plan-free-title":"Free",
"plan-free-period":isArabic?"ريال / شهريًا":"SAR / month",
"plan-free-chat":isArabic?"3 محادثات مع الشات بوت يوميًا":"3 daily chatbot conversations",
"plan-free-check":isArabic?"طلبا تحقق من المعلومات يوميًا":"2 fact-check requests per day",
"plan-free-browse":isArabic?"تصفح المقالات والمصادر الصحية":"Browse health articles and sources",
"plan-free-save":isArabic?"حفظ المقالات":"Save articles",
"plan-free-action":isArabic?"الخطة المجانية":"Free plan",
"plan-plus-kicker":isArabic?"مزايا موسعة":"More flexibility",
"plan-plus-pill":isArabic?"مدفوع":"Paid",
"plan-plus-title":"Nabeeh Plus",
"plan-plus-period":isArabic?"ريال / شهريًا":"SAR / month",
"plan-plus-chat":isArabic?"استخدام غير محدود للشات بوت وفق سياسة الاستخدام العادل":"Unlimited chatbot use, subject to fair-use policy",
"plan-plus-check":isArabic?"طلبات تحقق غير محدودة وفق سياسة الاستخدام العادل":"Unlimited fact-check requests, subject to fair-use policy",
"plan-plus-history":isArabic?"سجل الاستفسارات السابقة":"Previous query history",
"plan-plus-save":isArabic?"حفظ وتنظيم نتائج التحقق":"Save and organize fact-check results",
"plan-plus-action":isArabic?"قريبًا":"Coming soon",
"plan-family-kicker":isArabic?"للعائلة":"For the family",
"plan-family-pill":isArabic?"مدفوع":"Paid",
"plan-family-title":"Nabeeh Family",
"plan-family-period":isArabic?"ريال / شهريًا":"SAR / month",
"plan-family-members":isArabic?"إضافة حتى 5 أفراد":"Add up to 5 family members",
"plan-family-access":isArabic?"مزايا Plus لجميع أفراد العائلة":"Plus benefits for all family members",
"plan-family-profiles":isArabic?"ملف مستقل لكل فرد":"A separate profile for each member",
"plan-family-history":isArabic?"سجل استفسارات لكل مستخدم":"A query history for each member",
"plan-family-action":isArabic?"قريبًا":"Coming soon",
"future-pill":isArabic?"قريبًا":"Coming soon",
"future-title":isArabic?"خدمات نبيه المستقبلية":"Nabeeh future services",
"future-description":isArabic?"خدمات نعمل على تطويرها ضمن رؤية نبيه المستقبلية.":"Services planned as part of Nabeeh's future vision.",
"future-medical-title":isArabic?"الاستشارات الطبية":"Medical consultations",
"future-medical-description":isArabic?"التواصل مع أطباء من تخصصات مختلفة للحصول على استشارات موثوقة عن بُعد، وفهم نتائج الفحوصات وتحديد الاحتياجات الصحية.":"Connect remotely with physicians across specialties for reliable consultations, help understanding lab results, and guidance on healthcare needs.",
"future-labs-title":isArabic?"التعاون مع المختبرات":"Laboratory partnerships",
"future-labs-description":isArabic?"شراكات مستقبلية مع المختبرات لتسهيل الوصول إلى خدمات الفحوصات المخبرية.":"Future partnerships with laboratories to help users access lab testing services.",
"future-products-title":isArabic?"المنتجات الصحية":"Healthcare products",
"future-products-description":isArabic?"شراكات مستقبلية مع جهات موثوقة لتسهيل الوصول إلى المنتجات الصحية المناسبة.":"Future partnerships with trusted providers to help users access suitable healthcare products.",
"future-note":isArabic?"هذه الخدمات ضمن خطط نبيه المستقبلية، وليست متاحة حاليًا.":"These services are part of Nabeeh's future plans and are not currently available."
};
for(const [id,value] of Object.entries(text)){const element=document.getElementById(id);if(element)element.textContent=value;}
};
const updateFooterLanguage=()=>{
const isArabic=document.documentElement.lang==="ar";
const text={
"footer-brand-name":isArabic?"نبيه":"Nabeeh",
"footer-tagline":isArabic?"صحتك تبدأ من المعلومة":"Your health starts with information",
"footer-description":isArabic?"نتحقق من المعلومات الصحية المنتشرة بالاعتماد على مصادر علمية موثوقة.":"We verify circulating health information using trusted scientific sources.",
"footer-browse-title":isArabic?"تصفّح":"Explore",
"footer-home":isArabic?"الرئيسية":"Home",
"footer-verify":isArabic?"تحقق من معلومة":"Fact-check",
"footer-submit":isArabic?"إرسال ادعاء":"Submit a claim",
"footer-saved":isArabic?"المحفوظات":"Saved articles",
"footer-about-title":isArabic?"عن نبيه":"About Nabeeh",
"footer-about":isArabic?"من نحن":"About us",
"footer-methodology":isArabic?"منهجية التحقق":"Verification methodology",
"footer-sources":isArabic?"مصادرنا":"Our sources",
"footer-faq":isArabic?"الأسئلة الشائعة":"FAQ",
"footer-contact-title":isArabic?"تواصل معنا":"Contact us",
"footer-email-label":isArabic?"البريد الإلكتروني:":"Email:",
"footer-phone-label":isArabic?"الهاتف / واتساب:":"Phone / WhatsApp:",
"footer-location-label":isArabic?"الموقع:":"Location:",
"footer-location":isArabic?"الخبر، المملكة العربية السعودية":"Khobar, Saudi Arabia",
"footer-report-error":isArabic?"أبلغ عن خطأ في معلومة":"Report an information error",
"footer-disclaimer":isArabic?"المحتوى المنشور لأغراض التوعية فقط ولا يُغني عن استشارة الطبيب المختص. في الحالات الطارئة اتصل بالإسعاف على 997.":"Content is for educational purposes only and does not replace professional medical advice. In emergencies, call 997.",
"footer-privacy":isArabic?"سياسة الخصوصية":"Privacy policy",
"footer-terms":isArabic?"الشروط والأحكام":"Terms and conditions"
};
for(const [id,value] of Object.entries(text))$(`#${id}`).textContent=value;
$("#footer-copyright").textContent=isArabic?`© ${new Date().getFullYear()} نبيه. جميع الحقوق محفوظة.`:`© ${new Date().getFullYear()} Nabeeh. All rights reserved.`;
$("#footer-report-error").href=`mailto:nabeeh.2026.sa@gmail.com?subject=${encodeURIComponent(isArabic?"الإبلاغ عن خطأ في معلومة":"Report an information error")}`;
$("#footer-privacy").setAttribute("aria-label",isArabic?"سياسة الخصوصية":"Privacy policy");
$("#footer-terms").setAttribute("aria-label",isArabic?"الشروط والأحكام":"Terms and conditions");
$("#footer-social-x").setAttribute("aria-label",isArabic?"نبيه على X":"Nabeeh on X");
$("#footer-social-instagram").setAttribute("aria-label",isArabic?"نبيه على إنستغرام":"Nabeeh on Instagram");
$("#footer-social-linkedin").setAttribute("aria-label",isArabic?"نبيه على لينكدإن":"Nabeeh on LinkedIn");
};
$("#hero-search").onsubmit=e=>{
e.preventDefault();
const query=$("#hero-query").value.trim();
$("#chattext").value=query;
go("verify");
if(query)$("#chattext").focus();
};
async function init(){
if(!sessionStorage.getItem("nabeeh_tab_session")){
await fetch("/api/logout",{method:"POST"});
sessionStorage.setItem("nabeeh_tab_session","1");
}
me=(await(await fetch("/api/me")).json()).user;
savedIds=new Set();
if(me){
const saved=await(await fetch("/api/saved")).json();
savedIds=new Set(saved.map(article=>article.id));
}
$("#authopen").classList.toggle("hide",!!me);
$("#account-control").classList.toggle("hide",!me);
$("#account-control").open=false;
const avatarText=me&&(me.full_name||me.email);
$("#useremail").textContent=avatarText?Array.from(String(avatarText).trim())[0].toLocaleUpperCase():"";
updateAccountMenuLanguage();
$("#emailshow").textContent=me?.email||"سجّل الدخول لعرض بريدك.";
$("#logout").classList.toggle("hide",!me);
await loadArticles();
}
function renderSkeletons(count=3){
articlesLoading=true;
$("#news").innerHTML=Array.from({length:count},()=>`<article class="card skeleton-card" aria-hidden="true"><div class="skeleton-cover skeleton-shimmer"></div><div class="skeleton-body"><span class="skeleton-line skeleton-chip skeleton-shimmer"></span><span class="skeleton-line skeleton-title skeleton-shimmer"></span><span class="skeleton-line skeleton-shimmer"></span><span class="skeleton-line short skeleton-shimmer"></span><span class="skeleton-line skeleton-meta skeleton-shimmer"></span></div></article>`).join("");
$("#load-more").classList.add("hide");
}
async function loadArticles(){
renderSkeletons();
articleLoadFailed=false;
try{
const response=await fetch("/api/articles");
if(!response.ok)throw new Error(`Article request failed (${response.status})`);
const data=await response.json();
if(!Array.isArray(data))throw new Error("Article response was not a list");
items=data;
articlesLoading=false;
render();
}catch(error){
console.error("Could not load articles",error);
articlesLoading=false;
articleLoadFailed=true;
renderArticleLoadError();
}
}
function renderArticleLoadError(){
const isArabic=document.documentElement.lang==="ar";
$("#news").innerHTML=`<div class="article-load-error" role="alert"><p>${isArabic?"تعذر تحميل المقالات. يرجى المحاولة مرة أخرى.":"Could not load articles. Please try again."}</p><button id="retry-articles" class="secondary" type="button">${isArabic?"إعادة المحاولة":"Retry"}</button></div>`;
$("#load-more").classList.add("hide");
$("#retry-articles").onclick=loadArticles;
}
const arabicDigits=value=>String(value).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[Number(d)]);
const ARTICLE_EN={
"tayyibat":{label:"General health",title:"Tayyibat diet: Can it really treat diseases?",claim:"The Tayyibat diet is promoted as a way to treat diseases and eliminate the need for medication. However, there is no reliable scientific evidence that it can cure diseases. Stopping prescribed medication and relying on unproven diets may lead to serious health complications.",truth:"A healthy diet supports overall health, but it does not replace medical treatment. Never stop prescribed medication without consulting your doctor."},
"detox":{label:"Nutrition",title:"Detox drinks: Do they really remove toxins?",claim:"Detox drinks and green juices are often promoted as ways to cleanse the body of accumulated toxins and help people lose weight quickly. However, there is no strong scientific evidence that detox programs remove toxins or lead to sustainable weight loss.",truth:"The liver and kidneys process and eliminate waste. Detox drinks are not proven to be necessary for these functions. Some restrictive cleansing programs may cause dehydration and nutrient deficiencies."},
"apple-vinegar":{label:"Nutrition",title:"Apple cider vinegar: Does it really help burn fat?",claim:"Apple cider vinegar is promoted as a natural way to burn fat, speed up metabolism, and lose weight, especially when taken daily before meals. However, available scientific evidence does not show that it causes significant, lasting weight loss or directly burns fat.",truth:"Apple cider vinegar is not a treatment for obesity or a substitute for healthy habits. Excessive consumption may irritate the digestive system and erode tooth enamel."},
"diabetes-meds":{label:"Medication",title:"Diabetes medication: Can it really help with weight loss?",claim:"Information circulates about using diabetes medications, such as semaglutide, to help with weight loss, leading some people to assume that all diabetes medicines have the same effect. In fact, some medicines, particularly GLP-1 medications, can reduce appetite and increase feelings of fullness, which may lead to weight loss. Other diabetes medicines may have a neutral effect on weight or may even cause weight gain.",truth:"Some diabetes medications affect body weight, but not all of them do. Certain medicines are approved for weight management and should only be used following medical assessment and supervision."}
};
const localizedArticle=article=>{
if(!article)return article;
const language=(document.documentElement.lang||"ar").toLowerCase();
if(!language.startsWith("en"))return article;
const id=String(article.id||"").trim();
const title=String(article.title||"").trim();
const translation=ARTICLE_EN[id]||(
title==="نظام الطيبات: هل يعالج الأمراض فعلًا؟"?ARTICLE_EN.tayyibat:
title==="مشروبات الديتوكس: هل تخلّص الجسم من السموم؟"?ARTICLE_EN.detox:
title==="خل التفاح: هل يساعد فعلًا على حرق الدهون؟"?ARTICLE_EN["apple-vinegar"]:
title==="أدوية السكري: هل تساعد فعلًا على نزول الوزن؟"?ARTICLE_EN["diabetes-meds"]:null
);
return translation?{...article,...translation}:article;
};
const cardMeta=(article)=>{
const isArabic=document.documentElement.lang==="ar";
const date=new Date(`${article.published_at||"2026-11-12"}T00:00:00`);
const locale=isArabic?"ar-SA":"en-US";
const formatted=new Intl.DateTimeFormat(locale,{year:"numeric",month:"long",day:"numeric",calendar:"gregory"}).format(date);
const minutes=article.reading_minutes||4;
const reading=isArabic?`${arabicDigits(minutes)} دقائق قراءة`:`${minutes} min read`;
const direction=isArabic?"rtl":"ltr";
return `<span class="card-date" dir="${direction}">${formatted}</span><span class="card-meta-divider" aria-hidden="true">•</span><span class="card-reading-time" dir="${direction}">${reading}</span>`;
};
const VERDICTS={
false:{icon:"✗",ar:"خاطئ",en:"False"},
misleading:{icon:"⚠",ar:"مضلل",en:"Misleading"},
unproven:{icon:"⚠",ar:"غير مثبت علميًا",en:"Unproven"},
true:{icon:"✓",ar:"صحيح",en:"True"}
};
const verdictBadge=(verdict)=>{
const isArabic=document.documentElement.lang==="ar";
const state=VERDICTS[verdict]||VERDICTS.unproven;
const stateKey=VERDICTS[verdict]?verdict:"unproven";
return `<span class="verdict-badge verdict-${stateKey}" role="status"><span aria-hidden="true">${state.icon}</span>${isArabic?state.ar:state.en}</span>`;
};
const verdictHeader=(verdict)=>{
const isArabic=document.documentElement.lang==="ar";
const state=VERDICTS[verdict]||VERDICTS.unproven;
const stateKey=VERDICTS[verdict]?verdict:"unproven";
return `<div class="verdict-header verdict-header-${stateKey}" role="status"><span class="verdict-header-icon" aria-hidden="true">${state.icon}</span><strong>${isArabic?state.ar:state.en}</strong></div>`;
};
function card(original){
const a=localizedArticle(original);
let summary=a.claim.length>145?a.claim.slice(0,145).trim()+"…":a.claim;
const isArabic=document.documentElement.lang==="ar";
const saved=savedIds.has(a.id);
const saveLabel=saved?(isArabic?"إزالة المقال من المحفوظات":"Remove saved article"):(isArabic?"حفظ المقال":"Save article");
const detailsLabel=isArabic?"اقرأ التفاصيل ←":"Read details ←";
return `<article class="card"><div class="cover verdict-cover">${verdictHeader(a.verdict)}</div><div class="cardbody"><div class="card-topline"><span class="tag">${a.label}</span><button class="save ${saved?"is-saved":""}" data-save="${a.id}" type="button" aria-label="${saveLabel}" aria-pressed="${saved}" title="${saveLabel}">${saved?"♥":"♡"}</button></div><h3><a class="card-title-link" href="#detail" data-open="${a.id}">${a.title}</a></h3><p>${summary}</p><div class="cardfoot"><div class="card-meta">${cardMeta(a)}</div><button class="textbtn" data-open="${a.id}" type="button">${detailsLabel}</button></div></div></article>`;
}
function render(){
if(articlesLoading)return;
if(articleLoadFailed){renderArticleLoadError();return;}
let f=$(".filters .on")?.dataset.filter||"all";
const filtered=items.filter(a=>f==="all"||a.category===f);
$("#news").innerHTML=filtered.slice(0,visibleCount).map(card).join("");
$("#load-more").classList.toggle("hide",filtered.length<=visibleCount);
bind();
}
function bind(){$$("[data-open]").forEach(b=>b.onclick=e=>{e.preventDefault();detail(b.dataset.open);});$$("[data-save]").forEach(b=>b.onclick=()=>save(b.dataset.save));}
$$("[data-filter]").forEach(b=>b.onclick=()=>{$$(".filters button").forEach(x=>x.classList.toggle("on",x===b));visibleCount=3;render();});
$("#load-more").onclick=async()=>{
const button=$("#load-more");
button.disabled=true;
button.setAttribute("aria-busy","true");
button.classList.add("is-loading");
await new Promise(resolve=>setTimeout(resolve,220));
visibleCount+=3;
render();
button.classList.remove("is-loading");
button.disabled=false;
button.setAttribute("aria-busy","false");
};
let currentDetailId=null;
function detail(id){currentDetailId=id;let a=localizedArticle(items.find(x=>x.id===id));const saved=savedIds.has(id);const isArabic=document.documentElement.lang==="ar";const saveLabel=saved?(isArabic?"إزالة المقال من المحفوظات":"Remove saved article"):(isArabic?"حفظ المقال":"Save article");$("#detailbox").innerHTML=`<article class="detail"><div class="detailcover">${a.icon}${verdictBadge(a.verdict)}</div><div class="detailbody"><h1>${a.title}</h1><h3>${isArabic?"ما الذي يُتداول؟":"What is being claimed?"}</h3><p>${a.claim}</p><h3>${isArabic?"الحقيقة":"The facts"}</h3><p>${a.truth}</p><p class="medical-note">${isArabic?"تنويه طبي: هذه المقالات لأغراض التوعية والتحقق من المعلومات، ولا تُعد بديلًا عن الاستشارة الطبية أو التشخيص والعلاج.":"Medical disclaimer: These articles are for health awareness and fact-checking purposes only. They are not a substitute for medical advice, diagnosis, or treatment."}</p><div class="detailactions"><button class="secondary ${saved?"is-saved":""}" id="dsave" type="button" aria-label="${saveLabel}" aria-pressed="${saved}">${saved?"♥":"♡"} ${isArabic?(saved?"محفوظ":"حفظ"):(saved?"Saved":"Save")}</button><button class="secondary" id="share">↗ ${isArabic?"مشاركة":"Share"}</button></div></div></article>`;go("detail");$("#dsave").onclick=()=>save(id);$("#share").onclick=()=>{navigator.clipboard?.writeText(location.origin+"/#"+id);alert(document.documentElement.lang==="ar"?"تم نسخ الرابط":"Link copied");};}
let toastTimer=null;
function showToast(message){
const toast=$("#toast");
toast.textContent=`✓ ${message}`;
toast.classList.remove("hide");
clearTimeout(toastTimer);
toastTimer=setTimeout(()=>toast.classList.add("hide"),3000);
}
async function save(id){
if(!me){$("#modal").classList.remove("hide");return;}
const saved=savedIds.has(id);
const r=await fetch("/api/saved/"+id,{method:saved?"DELETE":"POST"});
if(r.ok){
if(saved)savedIds.delete(id);else savedIds.add(id);
render();
if($("#detail").classList.contains("active")&&currentDetailId===id)detail(id);
showToast(document.documentElement.lang==="ar"?(saved?"تمت إزالة المقال":"تم حفظ المقال"):(saved?"Article removed":"Article saved"));
}
}
async function loadSaved(){if(!me){$("#savedgrid").innerHTML="سجّل الدخول لعرض محفوظاتك.";return;}let a=await(await fetch("/api/saved")).json();$("#savedgrid").innerHTML=a.map(card).join("");bind();}
async function loadMyClaims(){
 const list=$("#claims-list"),empty=$("#claims-empty");
 if(!me){list.innerHTML="";empty.textContent=document.documentElement.lang==="ar"?"سجّل الدخول لعرض ادعاءاتك.":"Sign in to view your claims.";return;}
 empty.textContent=document.documentElement.lang==="ar"?"جاري تحميل ادعاءاتك...":"Loading your claims...";
 try{
  const response=await fetch("/api/submissions/mine");if(!response.ok)throw new Error("Could not load claims");
  const claims=await response.json(),ar=document.documentElement.lang==="ar";
  list.innerHTML=claims.map(item=>{const status=item.status==="pending"?(ar?"قيد المراجعة":"Under review"):(item.status==="completed"?(ar?"تم التحقق":"Verified"):(ar?"تم تحديث الحالة":"Status updated"));const date=item.created_at?new Date(item.created_at.replace(" ","T")+"Z").toLocaleString(ar?"ar-SA":"en-US"):"";return `<article class="claim-track-card"><div class="claim-track-top"><strong>${ar?"رقم الادعاء":"Claim #"}${item.id}</strong><span class="claim-track-status">${status}</span></div><p class="claim-track-text"></p><div class="claim-track-meta">${ar?"تاريخ الإرسال":"Submitted"}: ${date}</div><div class="claim-track-meta">${ar?"مكان النشر":"Platform"}: ${item.platform||"—"}</div></article>`;}).join("");
  claims.forEach((item,index)=>{const node=list.children[index]?.querySelector(".claim-track-text");if(node)node.textContent=item.claim;});
  empty.textContent=claims.length?"":(ar?"لم ترسل أي ادعاءات حتى الآن.":"You have not submitted any claims yet.");
 }catch(error){empty.textContent=document.documentElement.lang==="ar"?"تعذر تحميل ادعاءاتك. حاولي مرة أخرى.":"Could not load your claims. Please try again.";}
}
$("#authopen").onclick=()=>$("#modal").classList.remove("hide");$("#close").onclick=()=>$("#modal").classList.add("hide");$$("[data-mode]").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;$$("[data-mode]").forEach(x=>x.classList.toggle("selected",x===b));$("#authtitle").textContent=mode==="login"?"تسجيل الدخول":"إنشاء حساب";$("#authsubmit").textContent=$("#authtitle").textContent;});
$("#auth").onsubmit=async e=>{e.preventDefault();let f=new FormData(e.target),r=await fetch("/api/"+(mode==="login"?"login":"register"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:f.get("email"),password:f.get("password")})}),d=await r.json();if(!r.ok){$("#authstatus").textContent=d.detail;return;}$("#modal").classList.add("hide");init();};
async function signOut(){
await fetch("/api/logout",{method:"POST"});
me=null;
savedIds.clear();
$("#account-control").classList.add("hide");
$("#account-control").open=false;
$("#authopen").classList.remove("hide");
$("#emailshow").textContent="سجّل الدخول لعرض بريدك.";
$("#logout").classList.add("hide");
$("#health").reset();
render();
}
$("#logout").onclick=signOut;
$("#account-control").addEventListener("toggle",()=>$("#useremail").setAttribute("aria-expanded",String($("#account-control").open)));
$("#headerlogout").onclick=signOut;
document.addEventListener("click",e=>{
if(!e.target.closest("#account-control"))$("#account-control").open=false;
});
$("#report").onsubmit=async e=>{
e.preventDefault();
const isArabic=document.documentElement.lang==="ar";
if(!me){$("#reportstatus").textContent=isArabic?"سجّل الدخول أولًا حتى نربط الادعاء بحسابك وتتمكن من تتبعه.":"Please sign in first so we can link this claim to your account and let you track it.";$("#modal").classList.remove("hide");return;}
const r=await fetch("/api/submissions",{method:"POST",body:new FormData(e.target)});
const d=await r.json();
$("#reportstatus").textContent=r.ok?(isArabic?`تم استلام ادعائك بنجاح. رقم الادعاء: ${d.id}. يمكنك متابعة حالته من حسابك.`:`Your claim was submitted. Claim number: ${d.id}. Track it from your account.`):(d.detail||(isArabic?"تعذر إرسال الادعاء.":"Could not submit the claim."));
if(r.ok)e.target.reset();
};
function displayChatAnswer(node, raw){
  const text=String(raw||"").replace(/\\n/g,"\n").replace(/\r\n/g,"\n").replace(/\[(https?:\/\/[^\]]+)\]\((https?:\/\/[^)]+)\)/g,"$1");
  node.replaceChildren();
  const urlPattern=/https?:\/\/[^\s<>"')\]]+/g;
  let last=0,match;
  while((match=urlPattern.exec(text))!==null){
    node.append(document.createTextNode(text.slice(last,match.index)));
    const link=document.createElement("a");
    link.href=match[0];
    link.textContent=match[0];
    link.target="_blank";
    link.rel="noopener noreferrer";
    node.append(link);
    last=urlPattern.lastIndex;
  }
  node.append(document.createTextNode(text.slice(last)));
}
$("#chatform").onsubmit=async e=>{e.preventDefault();let m=$("#chattext").value.trim();if(!m)return;let p=document.createElement("p");p.className="you";p.textContent=m;$("#messages").append(p);$("#chattext").value="";let q=document.createElement("p");q.className="bot";q.textContent=document.documentElement.lang==="ar"?"نبيه يراجع المعلومات...":"Nabeeh is checking the information...";$("#messages").append(q);let r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:m})}),d=await r.json();displayChatAnswer(q,d.answer||d.detail);};
async function loadProfile(){
if(!me)return;
let d=await(await fetch("/api/profile")).json();
$("#full-name").value=d.full_name||"";
for(let [k,v] of Object.entries(d.health||{}))if($("#health").elements[k])$("#health").elements[k].value=v??"";
}
$("#personal-info").onsubmit=async e=>{
e.preventDefault();
const fullName=$("#full-name").value.trim();
const r=await fetch("/api/profile/name",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({full_name:fullName})});
const d=await r.json();
if(!r.ok){
$("#personalstatus").textContent=d.detail||(document.documentElement.lang==="ar"?"تعذر حفظ الاسم.":"Could not save your name.");
return;
}
me.full_name=d.full_name;
const avatarText=me.full_name||me.email;
$("#useremail").textContent=Array.from(String(avatarText).trim())[0].toLocaleUpperCase();
$("#personalstatus").textContent=document.documentElement.lang==="ar"?"تم حفظ الاسم":"Name saved";
};
$("#health").onsubmit=async e=>{e.preventDefault();let f=new FormData(e.target),q=new URLSearchParams(f);let r=await fetch("/api/profile?"+q,{method:"PUT"});$("#healthstatus").textContent=r.ok?"تم الحفظ":"سجّل الدخول أولًا";};
function toggleLanguage(){
document.documentElement.lang=document.documentElement.lang==="ar"?"en":"ar";
document.documentElement.dir=document.documentElement.lang==="ar"?"rtl":"ltr";
updateNavigationLanguage();
updateHeroLanguage();
updateAccountMenuLanguage();
updateFooterLanguage();
updateSubscriptionsLanguage();
render();
if(currentDetailId&&$("#detail").classList.contains("active"))detail(currentDetailId);
}
const subscriptionMessages={
free:{ar:"هذه خطتك الحالية",en:"This is your current plan"},
soon:{ar:"قريبًا ستتوفر",en:"Coming soon"}
};
$("#plan-free-action").onclick=()=>{$("#plan-free-feedback").textContent=subscriptionMessages[document.documentElement.lang==="ar"?"ar":"en"].free;};
["plan-plus-action","plan-family-action"].forEach(id=>{$("#"+id).onclick=()=>{$("#"+id.replace("-action","-feedback")).textContent=subscriptionMessages[document.documentElement.lang==="ar"?"ar":"en"].soon;};});
$("#lang").onclick=toggleLanguage;
$("#drawer-lang").onclick=toggleLanguage;
$("#contactopen").onclick=()=>{$("#contactmodal").classList.remove("hide");$("#contactstatus").textContent="";};
$("#contactclose").onclick=()=>$("#contactmodal").classList.add("hide");
$("#contactmodal").onclick=e=>{if(e.target===e.currentTarget)$("#contactmodal").classList.add("hide");};
$("#contactform").onsubmit=e=>{
e.preventDefault();
let f=new FormData(e.target);
let name=String(f.get("name")).trim();
let email=String(f.get("email")).trim();
let subject=String(f.get("subject")).trim();
let message=String(f.get("message")).trim();
let body=`الاسم: ${name}\nالبريد الإلكتروني: ${email}\n\n${message}`;
let mailto=`mailto:nabeeh.2026.sa@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
$("#contactstatus").textContent="تم فتح تطبيق البريد؛ اضغط إرسال لإتمام الرسالة.";
window.location.href=mailto;
};
updateHeroLanguage();
updateNavigationLanguage();
updateAccountMenuLanguage();
updateFooterLanguage();
updateSubscriptionsLanguage();
renderSkeletons();
init();