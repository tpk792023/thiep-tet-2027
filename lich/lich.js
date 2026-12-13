const V=AmLich(7),$=i=>document.getElementById(i),{jd,duong}=V;
// màu theo tháng, giống lịch để bàn: [nền, chữ trên nền, màu nhấn]
const MAU=[null,['#2B5C5E','#EAF4F0','#B8235F'],['#A5152A','#FFE9B0','#A5152A'],['#BFE0EC','#4A1712','#B5301A'],['#3F7350','#F3F9E8','#2F6B45'],['#FFD56E','#5A1208','#C22A16'],['#1B5B50','#FFE7EF','#C2336B'],['#E6DCF5','#43205C','#7A35A3'],['#164A70','#E6F2FB','#5B34AD'],['#1F6A70','#FFF1B8','#17666B'],['#1E2A55','#FFF6D6','#2B3C7C'],['#D98A2B','#3A1D06','#9C5410'],['#DCE8DC','#22402F','#B5121F']];
const NEN_SANG=[3,5,7,11,12];
const THU=['Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy','Chủ nhật'],TAM=['','Giêng','Hai','Ba','Tư','Năm','Sáu','Bảy','Tám','Chín','Mười','Mười một','Chạp'];
const DAU=jd(1,1,1900),CUOI=jd(31,12,2100);
// ngày dương: [ngày, tháng, tên, là ngày nghỉ từ năm (0: không nghỉ), có từ năm]
const LD=[
[1,1,'Tết Dương lịch',1900,1900],[9,1,'Ngày Học sinh, Sinh viên Việt Nam',0,1950],[3,2,'Thành lập Đảng Cộng sản Việt Nam',0,1930],[27,2,'Ngày Thầy thuốc Việt Nam',0,1955],
[8,3,'Quốc tế Phụ nữ',0,1911],[14,3,'Ngày số Pi (3,14)',0,1988],[22,3,'Ngày Nước thế giới',0,1993],[26,3,'Thành lập Đoàn TNCS Hồ Chí Minh',0,1931],
[21,4,'Ngày Sách và Văn hoá đọc Việt Nam',0,2022],[22,4,'Ngày Trái Đất',0,1970],[30,4,'Ngày Giải phóng miền Nam',1975,1975],
[1,5,'Quốc tế Lao động',1946,1890],[7,5,'Chiến thắng Điện Biên Phủ',0,1954],[15,5,'Thành lập Đội TNTP Hồ Chí Minh',0,1941],[18,5,'Ngày Khoa học và Công nghệ Việt Nam',0,2014],[19,5,'Sinh nhật Bác Hồ',0,1890],
[1,6,'Quốc tế Thiếu nhi',0,1950],[5,6,'Ngày Môi trường thế giới',0,1973],[21,6,'Ngày Báo chí Cách mạng Việt Nam',0,1925],[28,6,'Ngày Gia đình Việt Nam',0,2001],
[27,7,'Ngày Thương binh, liệt sĩ',2027,1947],[19,8,'Cách mạng Tháng Tám',0,1945],[2,9,'Quốc khánh',1945,1945],[5,9,'Ngày Toàn dân đưa trẻ đến trường',0,2000],
[10,10,'Giải phóng Thủ đô',0,1954],[13,10,'Ngày Doanh nhân Việt Nam',0,2004],[20,10,'Ngày Phụ nữ Việt Nam',0,1930],[23,10,'Ngày Mol (6,02 × 10²³)',0,1991],
[9,11,'Ngày Pháp luật Việt Nam',0,2013],[20,11,'Ngày Nhà giáo Việt Nam',0,1982],[24,11,'Ngày Văn hoá Việt Nam',2026,2026],[22,12,'Thành lập Quân đội nhân dân Việt Nam',0,1944],[25,12,'Lễ Giáng sinh',0,0]];
// ngày âm: [ngày, tháng, tên, là ngày nghỉ từ năm]
const LA=[[1,1,'Mùng 1 Tết',1],[2,1,'Mùng 2 Tết',1],[3,1,'Mùng 3 Tết',1],[15,1,'Rằm tháng Giêng',0],[10,3,'Giỗ Tổ Hùng Vương',2007],[15,4,'Lễ Phật đản',0],[5,5,'Tết Đoan Ngọ',0],[15,7,'Lễ Vu Lan',0],[15,8,'Tết Trung thu',0],[23,12,'Ông Công, Ông Táo chầu trời',0]];

let cua=[];
try{const x=JSON.parse(localStorage.getItem('ngaynho'));if(Array.isArray(x))cua=x}catch(e){}
const luu=()=>{try{localStorage.setItem('ngaynho',JSON.stringify(cua));return true}catch(e){return false}};
const homNay=()=>{const d=new Date();return jd(d.getDate(),d.getMonth()+1,d.getFullYear())};
const soNgay=(m,y)=>jd(1,m%12+1,m===12?y+1:y)-jd(1,m,y);
const suKien=j=>{
 const[d,m,y]=duong(j),a=V.am(j),r=[];
 if(!a.nhuan)for(const[n,t,s,le]of LA)if(a.ngay===n&&a.thang===t)r.push({ten:t===1&&n===1?`${s} ${V.chiTiet(j).nam}`:s,le:!!le&&y>=le});
 if(a.ngay===a.so&&V.am(j+1).thang===1&&V.am(j+1).ngay===1)r.push({ten:'Giao thừa',le:true});
 for(const[n,t,s,le,tu]of LD)if(d===n&&m===t&&y>=tu)r.push({ten:s,le:!!le&&y>=le});
 cua.forEach((c,i)=>{const hop=c.l==='am'?!a.nhuan&&a.thang===c.m&&(a.ngay===c.d||a.ngay===a.so&&c.d>a.so):m===c.m&&(d===c.d||d===soNgay(m,y)&&c.d>d);if(hop)r.push({ten:c.t,rieng:i})});
 return r};
const tAm=a=>`tháng ${TAM[a.thang]}${a.nhuan?' nhuận':''}`,ng=j=>duong(j).join('/'),ngan=j=>duong(j).slice(0,2).join('/');
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
const muot=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth';

let nay=homNay(),chon=nay,[,th,nm]=duong(nay),hoaCu=0;
const mau=m=>{
 const s=document.documentElement.style,[a,b,c]=MAU[m];s.setProperty('--nen',a);s.setProperty('--chu',b);s.setProperty('--nhan',c);
 document.querySelector('meta[name=theme-color]').content=a;
 if(window.App)App.mau(a,NEN_SANG.includes(m));
 if(hoaCu!==m){g=7;$('hoa').innerHTML=VE[m]();hoaCu=m}};
const trang=t=>{
 const p=t/29.530588,k=Math.cos(2*Math.PI*p),R=46,tang=p<.5,e=(Math.abs(k)*R).toFixed(2);
 $('trang').innerHTML=`<circle r="${R}" fill="#39424F"/><path d="M0 ${-R}A${R} ${R} 0 0 ${tang?1:0} 0 ${R}A${e} ${R} 0 0 ${(tang?k>0:k<0)?0:1} 0 ${-R}Z" fill="#FFF3C4"/><circle r="${R}" fill="none" stroke="#FFF3C4" stroke-opacity=".5"/>`;
 const ten=t<1||t>28.6?'Trăng non':t<6.4?'Lưỡi liềm đầu tháng':t<8.4?'Bán nguyệt đầu tháng':t<13.8?'Trăng khuyết đầu tháng':t<15.8?'Trăng tròn':t<21.1?'Trăng khuyết cuối tháng':t<23.1?'Bán nguyệt cuối tháng':'Lưỡi liềm cuối tháng';
 $('trang').setAttribute('aria-label',ten);$('tentrang').textContent=`${ten}, sáng ${Math.round((1-k)*50)}%`};
const veNgay=()=>{
 const[d,m,y]=duong(chon),c=V.chiTiet(chon),a=c.am;mau(m);
 $('thu').textContent=THU[chon%7]+(chon===nay?', hôm nay':'');$('so').textContent=d;$('tn').textContent=`Tháng ${m}, ${y}`;
 $('amso').textContent=a.ngay;$('amth').textContent=`${tAm(a)} năm ${c.nam}`;trang(c.tuoiTrang);
 $('sk').replaceChildren(...suKien(chon).map(s=>el('li',s.ten)));
 const ct=$('ct');ct.replaceChildren();
 const dong=(t,x)=>{const e=el('dd');e.append(x);ct.append(el('dt',t),e)};
 dong('Can chi',`Ngày ${c.ngay}, tháng ${c.thang}, năm ${c.nam}`);
 dong('Tiết khí',`${c.tiet}. Từ ${ngan(c.tietSauTu)}: ${c.tietSau}`);
 dong('Ngày',`${c.hoangDao?'Hoàng đạo':'Hắc đạo'} (${c.than})`);
 const o=el('div',null,'gio');for(const[t,x,z]of c.gio){const s=el('span',t+' ');s.append(el('small',`${x}–${z}h`));o.append(s)}
 dong('Giờ tốt',o)};
const veThang=()=>{
 $('tieude').textContent=`Tháng ${th}, ${nm}`;const j0=jd(1,th,nm),n=soNgay(th,nm),L=$('luoi'),ds=[];L.replaceChildren();
 for(let j=j0;j<j0+n;j++){
  const a=V.am(j),s=suKien(j),b=el('button');b.type='button';if(j===j0)b.style.gridColumnStart=j0%7+1;
  b.className=[j%7===6&&'cn',(a.ngay===1||a.ngay===15)&&'tuan',s.some(x=>x.le)&&'le',s.some(x=>!x.le)&&'co',j===nay&&'nay'].filter(Boolean).join(' ');
  b.setAttribute('aria-pressed',j===chon);
  b.setAttribute('aria-label',`${THU[j%7]} ${j-j0+1} tháng ${th}, âm lịch ${a.ngay} ${tAm(a)}${s.length?', '+s.map(x=>x.ten).join(', '):''}`);
  b.append(el('b',j-j0+1),el('small',a.ngay===1||j===j0?`${a.ngay}/${a.thang}${a.nhuan?'N':''}`:a.ngay));
  b.onclick=()=>{chon=j;L.querySelectorAll('[aria-pressed=true]').forEach(x=>x.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',true);veNgay();if(innerWidth<880)scrollTo({top:0,behavior:muot()})};
  L.append(b);for(const x of s)ds.push([j,x])}
 $('tdth').textContent=ds.length?`Ngày đáng nhớ trong tháng ${th}`:'';
 $('skth').replaceChildren(...ds.map(([j,x])=>{const l=el('li',null,x.le?'l':'');l.append(el('b',ngan(j)),el('span',x.ten));return l}))};
const toi=(m,y,j)=>{
 if(m<1){m=12;y--}if(m>12){m=1;y++}if(y<1900||y>2100)return;
 const j0=jd(1,m,y),n=soNgay(m,y);th=m;nm=y;chon=j??(nay>=j0&&nay<j0+n?nay:j0+Math.min(duong(chon)[0],n)-1);veNgay();veThang()};
const veNay=()=>{nay=homNay();const[,m,y]=duong(nay);moChon(false);toi(m,y,nay)};
const moChon=b=>{$('chon').hidden=!b;$('tieude').setAttribute('aria-expanded',b);if(b){$('cth').value=th;$('cn').value=nm}};
$('truoc').onclick=()=>toi(th-1,nm);$('sau').onclick=()=>toi(th+1,nm);$('nay').onclick=veNay;
for(let i=1;i<13;i++)$('cth').append(new Option(i,i));
$('tieude').onclick=()=>moChon($('chon').hidden);
$('chon').onsubmit=e=>{e.preventDefault();moChon(false);toi(+$('cth').value,+$('cn').value)};
// vuốt ngang trên bảng để đổi tháng
{let x0=null,y0=0;$('luoi').addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});addEventListener('pointercancel',()=>x0=null);
 addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0,k=e.clientY-y0;x0=null;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(k)*1.5)toi(th+(d<0?1:-1),nm)})}

// đổi ngày
const so=(f,n)=>+f.elements[n].value;
const kq=(f,manh,them,j)=>{const k=f.querySelector('.kq');k.replaceChildren();if(manh)k.append(el('strong',manh));k.append(el('span',them));
 if(j!=null){const b=el('button','Xem trên lịch');b.type='button';b.onclick=()=>{const[,m,y]=duong(j);muc('lich');toi(m,y,j)};k.append(el('br'),b)}};
$('d1').onsubmit=e=>{e.preventDefault();const f=e.target,d=so(f,'d'),m=so(f,'m'),y=so(f,'y');
 if(d>soNgay(m,y))return kq(f,'',`Tháng ${m} năm ${y} chỉ có ${soNgay(m,y)} ngày. Nhập lại ngày rồi đổi.`);
 const j=jd(d,m,y),c=V.chiTiet(j);kq(f,`${c.am.ngay} ${tAm(c.am)} năm ${c.nam}`,`${THU[j%7]}, ngày ${c.ngay}, tháng ${c.thang}.`,j)};
const nhuanNam=()=>{const f=$('d2'),y=so(f,'y'),t=y>=1900&&y<=2100?V.thangCua(y).find(t=>t.nhuan):null,l=f.querySelector('.tick'),co=!!t&&t.thang===so(f,'m');l.hidden=!co;if(co)l.querySelector('span').textContent=`Tháng ${TAM[t.thang]} nhuận`;else f.elements.n.checked=false};
$('d2').oninput=nhuanNam;
$('d2').onsubmit=e=>{e.preventDefault();const f=e.target,d=so(f,'d'),m=so(f,'m'),y=so(f,'y'),n=f.elements.n.checked,j=V.tuAm(d,m,y,n);
 if(j===null)return kq(f,'',`Tháng ${TAM[m]}${n?' nhuận':''} năm ${y} chỉ có 29 ngày. Nhập lại ngày rồi đổi.`);
 const c=V.chiTiet(j);kq(f,`${THU[j%7]}, ${ng(j)}`,`Ngày ${c.ngay}, tháng ${c.thang}, năm ${c.nam}.`,j>=DAU&&j<=CUOI?j:null)};

// ngày nhớ
const veNho=()=>{
 const co=new Set(),r=[];
 for(let j=nay;j<nay+400&&j<=CUOI;j++)for(const s of suKien(j)){const k=s.rieng!=null?'r'+s.rieng:s.ten.startsWith('Mùng 1')?'tet':s.ten;if(co.has(k)||/^Mùng [23]/.test(s.ten))continue;if(s.rieng!=null||s.le||/Trung thu|Rằm|Vu Lan|Đoan|Nhà giáo|Táo/.test(s.ten)){co.add(k);r.push([j,s])}}
 $('sap').replaceChildren(...r.map(([j,s])=>{const l=el('li',null,s.le?'l':''),a=V.am(j),c=j-nay;l.append(el('b',ngan(j)),el('span',s.ten));
  if(s.rieng!=null){const b=el('button','Xoá');b.type='button';b.setAttribute('aria-label','Xoá '+s.ten);b.onclick=()=>{if(confirm(`Xoá “${s.ten}” khỏi danh sách?`)){cua.splice(s.rieng,1);luu();veNho();veThang();veNgay()}};l.append(b)}
  l.append(el('small',`${c===0?'Hôm nay':c===1?'Ngày mai':`Còn ${c} ngày`} · ${THU[j%7]} · ${a.ngay} ${tAm(a)} âm lịch`));return l}))};
$('them').onsubmit=e=>{e.preventDefault();const f=e.target,l=f.elements.l.value,d=so(f,'d'),m=so(f,'m'),t=f.elements.t.value.trim();if(!t)return;
 if(l==='am'&&d>30)return kq(f,'','Tháng âm lịch chỉ có 29 hoặc 30 ngày. Nhập lại ngày rồi lưu.');
 if(l==='duong'&&d>soNgay(m,2024))return kq(f,'',`Tháng ${m} không có ngày ${d}. Nhập lại ngày rồi lưu.`);
 cua.push({t,l,d,m});kq(f,'',luu()?`Đã lưu “${t}”.`:'Máy không cho lưu. Danh sách sẽ mất khi đóng trang.');
 for(const k of['t','d','m'])f.elements[k].value='';veNho();veThang();veNgay()};

const muc=m=>{for(const s of['lich','doi','nho'])$(s).hidden=s!==m;document.querySelectorAll('nav button').forEach(b=>b.dataset.muc===m?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));if(m==='nho')veNho();scrollTo(0,0)};
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>muc(b.dataset.muc));
// nút lùi của điện thoại: về tờ lịch hôm nay trước khi thoát
window.lui=()=>{if($('lich').hidden){muc('lich');return true}if(!$('chon').hidden){moChon(false);return true}if(chon!==nay){veNay();return true}return false};
{const[d,m,y]=duong(nay),a=V.am(nay);for(const[f,v]of[['d1',[d,m,y]],['d2',[a.ngay,a.thang,a.nam]]])['d','m','y'].forEach((k,i)=>$(f).elements[k].value=v[i]);nhuanNam()}
// để qua đêm thì tự sang ngày mới
document.addEventListener('visibilitychange',()=>{const h=homNay();if(!document.hidden&&h!==nay){if(chon===nay)veNay();else{nay=h;veThang()}}});
muc('lich');toi(th,nm,nay);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
