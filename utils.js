function lsGet(key, def){try{const v=localStorage.getItem(key);return v?JSON.parse(v):def}catch(e){return def}}
function lsSet(key,val){localStorage.setItem(key,JSON.stringify(val))}
function nowTs(){return new Date().toISOString()}
function makeId(prefix){const d=new Date();const p=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}-${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}${String(d.getSeconds()).padStart(2,'0')}`;return `${prefix}-${p}-${Math.floor(Math.random()*1000)}`}
function toCurrency(n){return Number(n||0).toLocaleString('ar-MA')}
async function fileToWebP(file,quality){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);const data=canvas.toDataURL('image/webp',quality||0.7);resolve(data)};img.onerror=reject;const r=new FileReader();r.onload=e=>{img.src=e.target.result};r.onerror=reject;r.readAsDataURL(file)})}
function encodeWhatsAppText(t){return encodeURIComponent(t)}
function defaultConfig(){return{brandName:'فاست فود مكناس',brandSub:'طعم سريع ولذيذ',heroTitle:'اطلب الآن — التوصيل داخل مكناس — الدفع عند الاستلام',heroDesc:'قائمة متنوعة من الطاكوس والبرغر والباني́ني والبيتزا والفريت والمزيد',heroImage:'',whatsappDisplay:'0644100401',whatsappNumber:'212644100401',adminPassword:'admin123',codPolicyTitle:'الدفع عند الاستلام فقط',codPolicyDesc:'يمكنك إلغاء الطلب قبل الإرسال. المرتجعات حسب الحالة.'}}
function defaultMenu(){return[
{id:'tacos',name:'طاكوس',desc:'طاكوس لذيذ مع صوص خاص',price:35,image:'',sizes:['صغير','متوسط','كبير'],sauces:['مايونيز','كاتشب','حر'],addons:['جبن','بطاطس','هوت دوغ']},
{id:'burger',name:'برغر',desc:'برغر مشوي مع جبن',price:30,image:'',sizes:['عادي','مزدوج'],sauces:['مايونيز','كاتشب'],addons:['جبن إضافي','لحم إضافي']},
{id:'panini',name:'بانيني',desc:'بانيني مقرمش',price:28,image:'',sizes:['عادي'],sauces:['جبن','كاتشب'],addons:['زيتون','طماطم']},
{id:'pizza',name:'بيتزا',desc:'بيتزا إيطالية',price:50,image:'',sizes:['صغير','كبير'],sauces:['حار','بارد'],addons:['جبن','فطر']},
{id:'frite',name:'فريت',desc:'بطاطس مقلية',price:12,image:'',sizes:['صغير','كبير'],sauces:['كاتشب','مايونيز'],addons:['جبن']}
]}
function defaultOffers(){return[{id:'offer1',title:'خصم 10% على الطلبات فوق 120 درهم',discountPercent:10,active:true,threshold:120}]}
function defaultReviews(){return[
{id:'r1',name:'سارة',stars:5,text:'أكل رائع وخدمة سريعة',image:''},
{id:'r2',name:'يوسف',stars:4,text:'الطاكوس ممتاز',image:''}
]}

