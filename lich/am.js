// Âm lịch Việt Nam: tính thời điểm Sóc (trăng non) và kinh độ Mặt Trời theo Jean Meeus, múi giờ 7.
const AmLich=((MUI)=>{
const D=Math.PI/180,F=Math.floor,s=x=>Math.sin(x*D);
const jd=(d,m,y)=>{const a=F((14-m)/12),Y=y+4800-a,M=m+12*a-3;return d+F((153*M+2)/5)+365*Y+F(Y/4)-F(Y/100)+F(Y/400)-32045};
const duong=j=>{const a=j+32044,b=F((4*a+3)/146097),c=a-F(146097*b/4),d=F((4*c+3)/1461),e=c-F(1461*d/4),m=F((5*e+2)/153);return[e-F((153*m+2)/5)+1,m+3-12*F(m/10),100*b+d-4800+F(m/10)]};
// chênh lệch giờ lực học và giờ quốc tế (giây)
const dT=y=>{const t=y-2000;if(y<1920){const u=y-1900;return-2.79+1.494119*u-.0598939*u*u+.0061966*u**3-.000197*u**4}if(y<1941){const u=y-1920;return 21.2+.84493*u-.0761*u*u+.0020936*u**3}if(y<1961){const u=y-1950;return 29.07+.407*u-u*u/233+u**3/2547}if(y<1986){const u=y-1975;return 45.45+1.067*u-u*u/260-u**3/718}if(y<2005)return 63.86+.3345*t-.060374*t*t+.0017275*t**3+.000651814*t**4+.00002373599*t**5;if(y<2050)return 62.92+.32217*t+.005589*t*t;return-20+32*((y-1820)/100)**2-.5628*(2150-y)};
const soc=k=>{ // thời điểm trăng non thứ k kể từ 6/1/2000, giờ quốc tế
 const T=k/1236.85,T2=T*T,T3=T2*T,T4=T3*T,E=1-.002516*T-.0000074*T2;
 const M=2.5534+29.1053567*k-.0000014*T2-.00000011*T3,N=201.5643+385.81693528*k+.0107582*T2+.00001238*T3-.000000058*T4,G=160.7108+390.67050284*k-.0016118*T2-.00000227*T3+.000000011*T4,O=124.7746-1.56375588*k+.0020672*T2+.00000215*T3;
 let j=2451550.09766+29.530588861*k+.00015437*T2-.00000015*T3+.00000000073*T4;
 j+=-.4072*s(N)+.17241*E*s(M)+.01608*s(2*N)+.01039*s(2*G)+.00739*E*s(N-M)-.00514*E*s(N+M)+.00208*E*E*s(2*M)-.00111*s(N-2*G)-.00057*s(N+2*G)+.00056*E*s(2*N+M)-.00042*s(3*N)+.00042*E*s(M+2*G)+.00038*E*s(M-2*G)-.00024*E*s(2*N-M)-.00017*s(O)-.00007*s(N+2*M)+.00004*s(2*N-2*G)+.00004*s(3*M)+.00003*s(N+M-2*G)+.00003*s(2*N+2*G)-.00003*s(N+M+2*G)+.00003*s(N-M+2*G)-.00002*s(N-M-2*G)-.00002*s(3*N+M)+.00002*s(4*N);
 [[299.77,.107408,325,-.009173],[251.88,.016321,165],[251.83,26.651886,164],[349.42,36.412478,126],[84.66,18.206239,110],[141.74,53.303771,62],[207.14,2.453732,60],[154.84,7.30686,56],[34.52,27.261239,47],[207.19,.121824,42],[291.34,1.844379,40],[161.72,24.198154,37],[239.56,25.513099,35],[331.55,3.592518,23]].forEach(([a,b,c,d=0])=>j+=c*1e-6*s(a+b*k+d*T2));
 return j-dT(2000+k/12.3685)/86400};
const KD=[[403406,270.54861,.9287892],[195207,340.19128,35999.1376958],[119433,63.91854,35999.4089666],[112392,331.2622,35998.7287385],[3891,317.843,71998.20261],[2819,86.631,71998.4403],[1721,240.052,36000.35726],[660,310.26,71997.4812],[350,247.23,32964.4678],[334,260.87,-19.441],[314,297.82,445267.1117],[268,343.14,45036.884],[242,166.79,3.1008],[234,81.53,22518.4434],[158,3.5,-19.9739],[132,132.75,65928.9345],[129,182.95,9038.0293],[114,162.03,3034.7684],[99,29.8,33718.148],[93,266.4,3034.448],[86,249.2,-2280.773],[78,157.6,29929.992],[72,257.8,31556.493],[68,185.1,149.588],[64,69.9,9037.75],[46,8,107997.405],[38,197.1,-4444.176],[37,250.4,151.771],[32,65.3,67555.316],[29,162.7,31556.08],[28,341.5,-4561.54],[27,291.6,107996.706],[27,98.5,1221.655],[25,146.7,62894.167],[24,110,31437.369],[21,5.2,14578.298],[21,342.6,-31931.757],[20,230.9,34777.243],[18,256.1,1221.999],[17,45.3,62894.511],[14,242.9,-4442.039],[13,115.2,107997.909],[13,151.8,119.066],[13,285.3,16859.071],[12,53.3,-4.578],[10,126.6,26895.292],[10,205.7,-39.127],[10,85.9,12297.536],[10,146.1,90073.778]];
const matTroi=j=>{ // kinh độ biểu kiến của Mặt Trời (độ), chuỗi của Bretagnon và Simon
 const c=(j+dT(2000+(j-2451545)/365.25)/86400-2451545)/36525;let t=0;for(const[a,b,e]of KD)t+=a*s(b+e*c);
 const L=282.7771834+36000.76953744*c+5729577951308232e-21*t+(.0000974*Math.cos((177.63+35999.01848*c)*D)-.005575)-.004778*s(125.04-1934.136*c)-.0003667*s(200.93+72001.54*c);return((L%360)+360)%360};
const ngaySoc=k=>F(soc(k)+.5+MUI/24),dauNgay=j=>j-.5-MUI/24;
const cung=j=>F(matTroi(dauNgay(j+1)-1e-5)/30); // cung Mặt Trời cuối ngày j
const chi={},dong=y=>{ // k của tháng 11 âm năm y: tháng chứa Đông chí
 if(chi[y])return chi[y];let j=jd(18,12,y);while(matTroi(dauNgay(j+1))<270)j++;let k=F((j-2451550)/29.530588861)+1;while(ngaySoc(k)>j)k--;return chi[y]=k};
const nho={},nam=y=>{ // các tháng từ tháng 11 năm y-1 đến tháng 10 năm y
 if(nho[y])return nho[y];const a=dong(y-1),b=dong(y),n=b-a,r=[];let t=11,co=n===13;
 for(let i=0;i<n;i++){const u=ngaySoc(a+i),v=ngaySoc(a+i+1);let nh=false;if(co&&i>0&&cung(u-1)===cung(v-1)){nh=true;co=false}if(i>0&&!nh)t=t%12+1;r.push({thang:t,nhuan:nh,nam:t>=11&&i<3?y-1:y,dau:u,so:v-u})}return nho[y]=r};
const am=j=>{const y=duong(j)[2];for(const Y of[y,y+1])for(const t of nam(Y))if(j>=t.dau&&j<t.dau+t.so)return{...t,ngay:j-t.dau+1}};
const thangCua=y=>[...nam(y).filter(t=>t.nam===y),...nam(y+1).filter(t=>t.nam===y)];
const tuAm=(d,m,y,nh=false)=>{const t=thangCua(y).find(t=>t.thang===m&&t.nhuan===nh);return!t?null:d>t.so?null:t.dau+d-1};
const CAN='Giáp Ất Bính Đinh Mậu Kỷ Canh Tân Nhâm Quý'.split(' '),CHI='Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi'.split(' ');
const TIET='Xuân phân,Thanh minh,Cốc vũ,Lập hạ,Tiểu mãn,Mang chủng,Hạ chí,Tiểu thử,Đại thử,Lập thu,Xử thử,Bạch lộ,Thu phân,Hàn lộ,Sương giáng,Lập đông,Tiểu tuyết,Đại tuyết,Đông chí,Tiểu hàn,Đại hàn,Lập xuân,Vũ thuỷ,Kinh trập'.split(',');
const THAN='Thanh long,Minh đường,Thiên hình,Chu tước,Kim quỹ,Bảo quang,Bạch hổ,Ngọc đường,Thiên lao,Huyền vũ,Tư mệnh,Câu trần'.split(','),GIO=['110100101100','001101001011','110011010010','101100110100','001011001101','010010110011'];
const tiet=j=>F(matTroi(dauNgay(j+1)-1e-5)/15);
const chiTiet=j=>{const a=am(j),c=(j+1)%12,q=(c-2*((a.thang-1)%6)+12)%12,t=tiet(j);let m=j;while(tiet(m-1)===t)m--;let n=j;while(tiet(n)===t)n++;
 let g=0;for(const k=F((j-2451550)/29.530588861);g<3;g++)if(soc(k+g)>dauNgay(j)+.8)break;const tuoi=dauNgay(j)+.8-soc(F((j-2451550)/29.530588861)+g-1);
 return{am:a,ngay:CAN[(j+9)%10]+' '+CHI[c],thang:CAN[(a.nam*12+a.thang+3)%10]+' '+CHI[(a.thang+1)%12],nam:CAN[(a.nam+6)%10]+' '+CHI[(a.nam+8)%12],hoangDao:[0,1,4,5,7,10].includes(q),than:THAN[q],gio:[...GIO[c%6]].flatMap((x,i)=>x==='1'?[[CHI[i],(i*2+23)%24,(i*2+1)%24]]:[]),tiet:TIET[t],tietTu:m,tietSau:TIET[(t+1)%24],tietSauTu:n,tuoiTrang:tuoi}};
return{jd,duong,am,tuAm,thangCua,chiTiet,soc,matTroi}});
if(typeof module!=='undefined')module.exports=AmLich;
