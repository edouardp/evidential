var Ai=Object.create;var qn=Object.defineProperty;var $i=Object.getOwnPropertyDescriptor;var Ni=Object.getOwnPropertyNames;var Ei=Object.getPrototypeOf,Li=Object.prototype.hasOwnProperty;var Ti=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var Pi=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ni(e))!Li.call(t,s)&&s!==r&&qn(t,s,{get:()=>e[s],enumerable:!(n=$i(e,s))||n.enumerable});return t};var Oi=(t,e,r)=>(r=t!=null?Ai(Ei(t)):{},Pi(e||!t||!t.__esModule?qn(r,"default",{value:t,enumerable:!0}):r,t));var Yn=Ti((Dc,Wr)=>{var Wn={},Di=function(e){e.version="0.11.2";function r(x){for(var _="",k=x.length-1;k>=0;)_+=x.charAt(k--);return _}function n(x,_){for(var k="";k.length<_;)k+=x;return k}function s(x,_){var k=""+x;return k.length>=_?k:n("0",_-k.length)+k}function o(x,_){var k=""+x;return k.length>=_?k:n(" ",_-k.length)+k}function i(x,_){var k=""+x;return k.length>=_?k:k+n(" ",_-k.length)}function a(x,_){var k=""+Math.round(x);return k.length>=_?k:n("0",_-k.length)+k}function l(x,_){var k=""+x;return k.length>=_?k:n("0",_-k.length)+k}var c=Math.pow(2,32);function f(x,_){if(x>c||x<-c)return a(x,_);var k=Math.round(x);return l(k,_)}function u(x,_){return _=_||0,x.length>=7+_&&(x.charCodeAt(_)|32)===103&&(x.charCodeAt(_+1)|32)===101&&(x.charCodeAt(_+2)|32)===110&&(x.charCodeAt(_+3)|32)===101&&(x.charCodeAt(_+4)|32)===114&&(x.charCodeAt(_+5)|32)===97&&(x.charCodeAt(_+6)|32)===108}var p=[["Sun","Sunday"],["Mon","Monday"],["Tue","Tuesday"],["Wed","Wednesday"],["Thu","Thursday"],["Fri","Friday"],["Sat","Saturday"]],d=[["J","Jan","January"],["F","Feb","February"],["M","Mar","March"],["A","Apr","April"],["M","May","May"],["J","Jun","June"],["J","Jul","July"],["A","Aug","August"],["S","Sep","September"],["O","Oct","October"],["N","Nov","November"],["D","Dec","December"]];function h(x){x[0]="General",x[1]="0",x[2]="0.00",x[3]="#,##0",x[4]="#,##0.00",x[9]="0%",x[10]="0.00%",x[11]="0.00E+00",x[12]="# ?/?",x[13]="# ??/??",x[14]="m/d/yy",x[15]="d-mmm-yy",x[16]="d-mmm",x[17]="mmm-yy",x[18]="h:mm AM/PM",x[19]="h:mm:ss AM/PM",x[20]="h:mm",x[21]="h:mm:ss",x[22]="m/d/yy h:mm",x[37]="#,##0 ;(#,##0)",x[38]="#,##0 ;[Red](#,##0)",x[39]="#,##0.00;(#,##0.00)",x[40]="#,##0.00;[Red](#,##0.00)",x[45]="mm:ss",x[46]="[h]:mm:ss",x[47]="mmss.0",x[48]="##0.0E+0",x[49]="@",x[56]='"\u4E0A\u5348/\u4E0B\u5348 "hh"\u6642"mm"\u5206"ss"\u79D2 "'}var m={};h(m);var b=[],g=0;for(g=5;g<=8;++g)b[g]=32+g;for(g=23;g<=26;++g)b[g]=0;for(g=27;g<=31;++g)b[g]=14;for(g=50;g<=58;++g)b[g]=14;for(g=59;g<=62;++g)b[g]=g-58;for(g=67;g<=68;++g)b[g]=g-58;for(g=72;g<=75;++g)b[g]=g-58;for(g=67;g<=68;++g)b[g]=g-57;for(g=76;g<=78;++g)b[g]=g-56;for(g=79;g<=81;++g)b[g]=g-34;var w=[];w[5]=w[63]='"$"#,##0_);\\("$"#,##0\\)',w[6]=w[64]='"$"#,##0_);[Red]\\("$"#,##0\\)',w[7]=w[65]='"$"#,##0.00_);\\("$"#,##0.00\\)',w[8]=w[66]='"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',w[41]='_(* #,##0_);_(* \\(#,##0\\);_(* "-"_);_(@_)',w[42]='_("$"* #,##0_);_("$"* \\(#,##0\\);_("$"* "-"_);_(@_)',w[43]='_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',w[44]='_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)';function L(x,_,k){for(var H=x<0?-1:1,M=x*H,V=0,v=1,z=0,tt=1,I=0,et=0,st=Math.floor(M);I<_&&(st=Math.floor(M),z=st*v+V,et=st*I+tt,!(M-st<5e-8));)M=1/(M-st),V=v,v=z,tt=I,I=et;if(et>_&&(I>_?(et=tt,z=V):(et=I,z=v)),!k)return[0,H*z,et];var Dt=Math.floor(H*z/et);return[Dt,H*z-Dt*et,et]}function E(x,_,k){if(x>2958465||x<0)return null;var H=x|0,M=Math.floor(86400*(x-H)),V=0,v=[],z={D:H,T:M,u:86400*(x-H)-M,y:0,m:0,d:0,H:0,M:0,S:0,q:0};if(Math.abs(z.u)<1e-6&&(z.u=0),_&&_.date1904&&(H+=1462),z.u>.9999&&(z.u=0,++M==86400&&(z.T=M=0,++H,++z.D)),H===60)v=k?[1317,10,29]:[1900,2,29],V=3;else if(H===0)v=k?[1317,8,29]:[1900,1,0],V=6;else{H>60&&--H;var tt=new Date(1900,0,1);tt.setDate(tt.getDate()+H-1),v=[tt.getFullYear(),tt.getMonth()+1,tt.getDate()],V=tt.getDay(),H<60&&(V=(V+6)%7),k&&(V=W(tt,v))}return z.y=v[0],z.m=v[1],z.d=v[2],z.S=M%60,M=Math.floor(M/60),z.M=M%60,M=Math.floor(M/60),z.H=M,z.q=V,z}e.parse_date_code=E;var N=new Date(1899,11,31,0,0,0),R=N.getTime(),C=new Date(1900,2,1,0,0,0);function D(x,_){var k=x.getTime();return _?k-=1262304e5:x>=C&&(k+=864e5),(k-(R+(x.getTimezoneOffset()-N.getTimezoneOffset())*6e4))/864e5}function F(x){return x.toString(10)}e._general_int=F;var B=(function(){var _=/(?:\.0*|(\.\d*[1-9])0+)$/;function k(I){return I.indexOf(".")==-1?I:I.replace(_,"$1")}var H=/(?:\.0*|(\.\d*[1-9])0+)[Ee]/,M=/(E[+-])(\d)$/;function V(I){return I.indexOf("E")==-1?I:I.replace(H,"$1E").replace(M,"$10$2")}function v(I){var et=I<0?12:11,st=k(I.toFixed(12));return st.length<=et||(st=I.toPrecision(10),st.length<=et)?st:I.toExponential(5)}function z(I){var et=k(I.toFixed(11));return et.length>(I<0?12:11)||et==="0"||et==="-0"?I.toPrecision(6):et}function tt(I){var et=Math.floor(Math.log(Math.abs(I))*Math.LOG10E),st;return et>=-4&&et<=-1?st=I.toPrecision(10+et):Math.abs(et)<=9?st=v(I):et===10?st=I.toFixed(10).substr(0,12):st=z(I),k(V(st.toUpperCase()))}return tt})();e._general_num=B;function J(x,_){switch(typeof x){case"string":return x;case"boolean":return x?"TRUE":"FALSE";case"number":return(x|0)===x?x.toString(10):B(x);case"undefined":return"";case"object":if(x==null)return"";if(x instanceof Date)return pt(14,D(x,_&&_.date1904),_)}throw new Error("unsupported value in General format: "+x)}e._general=J;function W(x,_){_[0]-=581;var k=x.getDay();return x<60&&(k=(k+6)%7),k}var X="\u0E50\u0E51\u0E52\u0E53\u0E54\u0E55\u0E56\u0E57\u0E58\u0E59".split("");function ct(x,_,k,H){var M="",V=0,v=0,z=k.y,tt,I=0;switch(x){case 98:z=k.y+543;case 121:switch(_.length){case 1:case 2:tt=z%100,I=2;break;default:tt=z%1e4,I=4;break}break;case 109:switch(_.length){case 1:case 2:tt=k.m,I=_.length;break;case 3:return d[k.m-1][1];case 5:return d[k.m-1][0];default:return d[k.m-1][2]}break;case 100:switch(_.length){case 1:case 2:tt=k.d,I=_.length;break;case 3:return p[k.q][0];default:return p[k.q][1]}break;case 104:switch(_.length){case 1:case 2:tt=1+(k.H+11)%12,I=_.length;break;default:throw"bad hour format: "+_}break;case 72:switch(_.length){case 1:case 2:tt=k.H,I=_.length;break;default:throw"bad hour format: "+_}break;case 77:switch(_.length){case 1:case 2:tt=k.M,I=_.length;break;default:throw"bad minute format: "+_}break;case 115:if(_!="s"&&_!="ss"&&_!=".0"&&_!=".00"&&_!=".000")throw"bad second format: "+_;return k.u===0&&(_=="s"||_=="ss")?s(k.S,_.length):(H>=2?v=H===3?1e3:100:v=H===1?10:1,V=Math.round(v*(k.S+k.u)),V>=60*v&&(V=0),_==="s"?V===0?"0":""+V/v:(M=s(V,2+H),_==="ss"?M.substr(0,2):"."+M.substr(2,_.length-1)));case 90:switch(_){case"[h]":case"[hh]":tt=k.D*24+k.H;break;case"[m]":case"[mm]":tt=(k.D*24+k.H)*60+k.M;break;case"[s]":case"[ss]":tt=((k.D*24+k.H)*60+k.M)*60+Math.round(k.S+k.u);break;default:throw"bad abstime format: "+_}I=_.length===3?1:2;break;case 101:tt=z,I=1;break}var et=I>0?s(tt,I):"";return et}function ut(x){var _=3;if(x.length<=_)return x;for(var k=x.length%_,H=x.substr(0,k);k!=x.length;k+=_)H+=(H.length>0?",":"")+x.substr(k,_);return H}var at=(function(){var _=/%/g;function k(O,S,A){var Z=S.replace(_,""),T=S.length-Z.length;return at(O,Z,A*Math.pow(10,2*T))+n("%",T)}function H(O,S,A){for(var Z=S.length-1;S.charCodeAt(Z-1)===44;)--Z;return at(O,S.substr(0,Z),A/Math.pow(10,3*(S.length-Z)))}function M(O,S){var A,Z=O.indexOf("E")-O.indexOf(".")-1;if(O.match(/^#+0.0E\+0$/)){if(S==0)return"0.0E+0";if(S<0)return"-"+M(O,-S);var T=O.indexOf(".");T===-1&&(T=O.indexOf("E"));var P=Math.floor(Math.log(S)*Math.LOG10E)%T;if(P<0&&(P+=T),A=(S/Math.pow(10,P)).toPrecision(Z+1+(T+P)%T),A.indexOf("e")===-1){var nt=Math.floor(Math.log(S)*Math.LOG10E);for(A.indexOf(".")===-1?A=A.charAt(0)+"."+A.substr(1)+"E+"+(nt-A.length+P):A+="E+"+(nt-P);A.substr(0,2)==="0.";)A=A.charAt(0)+A.substr(2,T)+"."+A.substr(2+T),A=A.replace(/^0+([1-9])/,"$1").replace(/^0+\./,"0.");A=A.replace(/\+-/,"-")}A=A.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/,function(mt,_t,xt,it){return _t+xt+it.substr(0,(T+P)%T)+"."+it.substr(P)+"E"})}else A=S.toExponential(Z);return O.match(/E\+00$/)&&A.match(/e[+-]\d$/)&&(A=A.substr(0,A.length-1)+"0"+A.charAt(A.length-1)),O.match(/E\-/)&&A.match(/e\+/)&&(A=A.replace(/e\+/,"e")),A.replace("e","E")}var V=/# (\?+)( ?)\/( ?)(\d+)/;function v(O,S,A){var Z=parseInt(O[4],10),T=Math.round(S*Z),P=Math.floor(T/Z),nt=T-P*Z,mt=Z;return A+(P===0?"":""+P)+" "+(nt===0?n(" ",O[1].length+1+O[4].length):o(nt,O[1].length)+O[2]+"/"+O[3]+s(mt,O[4].length))}function z(O,S,A){return A+(S===0?"":""+S)+n(" ",O[1].length+2+O[4].length)}var tt=/^#*0*\.([0#]+)/,I=/\).*[0#]/,et=/\(###\) ###\\?-####/;function st(O){for(var S="",A,Z=0;Z!=O.length;++Z)switch(A=O.charCodeAt(Z)){case 35:break;case 63:S+=" ";break;case 48:S+="0";break;default:S+=String.fromCharCode(A)}return S}function Dt(O,S){var A=Math.pow(10,S);return""+Math.round(O*A)/A}function ie(O,S){var A=O-Math.floor(O),Z=Math.pow(10,S);return S<(""+Math.round(A*Z)).length?0:Math.round(A*Z)}function Vr(O,S){return S<(""+Math.round((O-Math.floor(O))*Math.pow(10,S))).length?1:0}function Bt(O){return O<2147483647&&O>-2147483648?""+(O>=0?O|0:O-1|0):""+Math.floor(O)}function ft(O,S,A){if(O.charCodeAt(0)===40&&!S.match(I)){var Z=S.replace(/\( */,"").replace(/ \)/,"").replace(/\)/,"");return A>=0?ft("n",Z,A):"("+ft("n",Z,-A)+")"}if(S.charCodeAt(S.length-1)===44)return H(O,S,A);if(S.indexOf("%")!==-1)return k(O,S,A);if(S.indexOf("E")!==-1)return M(S,A);if(S.charCodeAt(0)===36)return"$"+ft(O,S.substr(S.charAt(1)==" "?2:1),A);var T,P,nt,mt,_t=Math.abs(A),xt=A<0?"-":"";if(S.match(/^00+$/))return xt+f(_t,S.length);if(S.match(/^[#?]+$/))return T=f(A,0),T==="0"&&(T=""),T.length>S.length?T:st(S.substr(0,S.length-T.length))+T;if(P=S.match(V))return v(P,_t,xt);if(S.match(/^#+0+$/))return xt+f(_t,S.length-S.indexOf("0"));if(P=S.match(tt))return T=Dt(A,P[1].length).replace(/^([^\.]+)$/,"$1."+st(P[1])).replace(/\.$/,"."+st(P[1])).replace(/\.(\d*)$/,function(Lt,Ne){return"."+Ne+n("0",st(P[1]).length-Ne.length)}),S.indexOf("0.")!==-1?T:T.replace(/^0\./,".");if(S=S.replace(/^#+([0.])/,"$1"),P=S.match(/^(0*)\.(#*)$/))return xt+Dt(_t,P[2].length).replace(/\.(\d*[1-9])0*$/,".$1").replace(/^(-?\d*)$/,"$1.").replace(/^0\./,P[1].length?"0.":".");if(P=S.match(/^#{1,3},##0(\.?)$/))return xt+ut(f(_t,0));if(P=S.match(/^#,##0\.([#0]*0)$/))return A<0?"-"+ft(O,S,-A):ut(""+(Math.floor(A)+Vr(A,P[1].length)))+"."+s(ie(A,P[1].length),P[1].length);if(P=S.match(/^#,#*,#0/))return ft(O,S.replace(/^#,#*,/,""),A);if(P=S.match(/^([0#]+)(\\?-([0#]+))+$/))return T=r(ft(O,S.replace(/[\\-]/g,""),A)),nt=0,r(r(S.replace(/\\/g,"")).replace(/[0#]/g,function(Lt){return nt<T.length?T.charAt(nt++):Lt==="0"?"0":""}));if(S.match(et))return T=ft(O,"##########",A),"("+T.substr(0,3)+") "+T.substr(3,3)+"-"+T.substr(6);var it="";if(P=S.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))return nt=Math.min(P[4].length,7),mt=L(_t,Math.pow(10,nt)-1,!1),T=""+xt,it=at("n",P[1],mt[1]),it.charAt(it.length-1)==" "&&(it=it.substr(0,it.length-1)+"0"),T+=it+P[2]+"/"+P[3],it=i(mt[2],nt),it.length<P[4].length&&(it=st(P[4].substr(P[4].length-it.length))+it),T+=it,T;if(P=S.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))return nt=Math.min(Math.max(P[1].length,P[4].length),7),mt=L(_t,Math.pow(10,nt)-1,!0),xt+(mt[0]||(mt[1]?"":"0"))+" "+(mt[1]?o(mt[1],nt)+P[2]+"/"+P[3]+i(mt[2],nt):n(" ",2*nt+1+P[2].length+P[3].length));if(P=S.match(/^[#0?]+$/))return T=f(A,0),S.length<=T.length?T:st(S.substr(0,S.length-T.length))+T;if(P=S.match(/^([#0?]+)\.([#0]+)$/)){T=""+A.toFixed(Math.min(P[2].length,10)).replace(/([^0])0+$/,"$1"),nt=T.indexOf(".");var Ae=S.indexOf(".")-nt,qr=S.length-T.length-Ae;return st(S.substr(0,Ae)+T+S.substr(S.length-qr))}if(P=S.match(/^00,000\.([#0]*0)$/))return nt=ie(A,P[1].length),A<0?"-"+ft(O,S,-A):ut(Bt(A)).replace(/^\d,\d{3}$/,"0$&").replace(/^\d*$/,function(Lt){return"00,"+(Lt.length<3?s(0,3-Lt.length):"")+Lt})+"."+s(nt,P[1].length);switch(S){case"###,##0.00":return ft(O,"#,##0.00",A);case"###,###":case"##,###":case"#,###":var $e=ut(f(_t,0));return $e!=="0"?xt+$e:"";case"###,###.00":return ft(O,"###,##0.00",A).replace(/^0\./,".");case"#,###.00":return ft(O,"#,##0.00",A).replace(/^0\./,".");default:}throw new Error("unsupported format |"+S+"|")}function Ce(O,S,A){for(var Z=S.length-1;S.charCodeAt(Z-1)===44;)--Z;return at(O,S.substr(0,Z),A/Math.pow(10,3*(S.length-Z)))}function He(O,S,A){var Z=S.replace(_,""),T=S.length-Z.length;return at(O,Z,A*Math.pow(10,2*T))+n("%",T)}function qt(O,S){var A,Z=O.indexOf("E")-O.indexOf(".")-1;if(O.match(/^#+0.0E\+0$/)){if(S==0)return"0.0E+0";if(S<0)return"-"+qt(O,-S);var T=O.indexOf(".");T===-1&&(T=O.indexOf("E"));var P=Math.floor(Math.log(S)*Math.LOG10E)%T;if(P<0&&(P+=T),A=(S/Math.pow(10,P)).toPrecision(Z+1+(T+P)%T),!A.match(/[Ee]/)){var nt=Math.floor(Math.log(S)*Math.LOG10E);A.indexOf(".")===-1?A=A.charAt(0)+"."+A.substr(1)+"E+"+(nt-A.length+P):A+="E+"+(nt-P),A=A.replace(/\+-/,"-")}A=A.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/,function(mt,_t,xt,it){return _t+xt+it.substr(0,(T+P)%T)+"."+it.substr(P)+"E"})}else A=S.toExponential(Z);return O.match(/E\+00$/)&&A.match(/e[+-]\d$/)&&(A=A.substr(0,A.length-1)+"0"+A.charAt(A.length-1)),O.match(/E\-/)&&A.match(/e\+/)&&(A=A.replace(/e\+/,"e")),A.replace("e","E")}function Q(O,S,A){if(O.charCodeAt(0)===40&&!S.match(I)){var Z=S.replace(/\( */,"").replace(/ \)/,"").replace(/\)/,"");return A>=0?Q("n",Z,A):"("+Q("n",Z,-A)+")"}if(S.charCodeAt(S.length-1)===44)return Ce(O,S,A);if(S.indexOf("%")!==-1)return He(O,S,A);if(S.indexOf("E")!==-1)return qt(S,A);if(S.charCodeAt(0)===36)return"$"+Q(O,S.substr(S.charAt(1)==" "?2:1),A);var T,P,nt,mt,_t=Math.abs(A),xt=A<0?"-":"";if(S.match(/^00+$/))return xt+s(_t,S.length);if(S.match(/^[#?]+$/))return T=""+A,A===0&&(T=""),T.length>S.length?T:st(S.substr(0,S.length-T.length))+T;if(P=S.match(V))return z(P,_t,xt);if(S.match(/^#+0+$/))return xt+s(_t,S.length-S.indexOf("0"));if(P=S.match(tt))return T=(""+A).replace(/^([^\.]+)$/,"$1."+st(P[1])).replace(/\.$/,"."+st(P[1])),T=T.replace(/\.(\d*)$/,function(Lt,Ne){return"."+Ne+n("0",st(P[1]).length-Ne.length)}),S.indexOf("0.")!==-1?T:T.replace(/^0\./,".");if(S=S.replace(/^#+([0.])/,"$1"),P=S.match(/^(0*)\.(#*)$/))return xt+(""+_t).replace(/\.(\d*[1-9])0*$/,".$1").replace(/^(-?\d*)$/,"$1.").replace(/^0\./,P[1].length?"0.":".");if(P=S.match(/^#{1,3},##0(\.?)$/))return xt+ut(""+_t);if(P=S.match(/^#,##0\.([#0]*0)$/))return A<0?"-"+Q(O,S,-A):ut(""+A)+"."+n("0",P[1].length);if(P=S.match(/^#,#*,#0/))return Q(O,S.replace(/^#,#*,/,""),A);if(P=S.match(/^([0#]+)(\\?-([0#]+))+$/))return T=r(Q(O,S.replace(/[\\-]/g,""),A)),nt=0,r(r(S.replace(/\\/g,"")).replace(/[0#]/g,function(Lt){return nt<T.length?T.charAt(nt++):Lt==="0"?"0":""}));if(S.match(et))return T=Q(O,"##########",A),"("+T.substr(0,3)+") "+T.substr(3,3)+"-"+T.substr(6);var it="";if(P=S.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))return nt=Math.min(P[4].length,7),mt=L(_t,Math.pow(10,nt)-1,!1),T=""+xt,it=at("n",P[1],mt[1]),it.charAt(it.length-1)==" "&&(it=it.substr(0,it.length-1)+"0"),T+=it+P[2]+"/"+P[3],it=i(mt[2],nt),it.length<P[4].length&&(it=st(P[4].substr(P[4].length-it.length))+it),T+=it,T;if(P=S.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))return nt=Math.min(Math.max(P[1].length,P[4].length),7),mt=L(_t,Math.pow(10,nt)-1,!0),xt+(mt[0]||(mt[1]?"":"0"))+" "+(mt[1]?o(mt[1],nt)+P[2]+"/"+P[3]+i(mt[2],nt):n(" ",2*nt+1+P[2].length+P[3].length));if(P=S.match(/^[#0?]+$/))return T=""+A,S.length<=T.length?T:st(S.substr(0,S.length-T.length))+T;if(P=S.match(/^([#0]+)\.([#0]+)$/)){T=""+A.toFixed(Math.min(P[2].length,10)).replace(/([^0])0+$/,"$1"),nt=T.indexOf(".");var Ae=S.indexOf(".")-nt,qr=S.length-T.length-Ae;return st(S.substr(0,Ae)+T+S.substr(S.length-qr))}if(P=S.match(/^00,000\.([#0]*0)$/))return A<0?"-"+Q(O,S,-A):ut(""+A).replace(/^\d,\d{3}$/,"0$&").replace(/^\d*$/,function(Lt){return"00,"+(Lt.length<3?s(0,3-Lt.length):"")+Lt})+"."+s(0,P[1].length);switch(S){case"###,###":case"##,###":case"#,###":var $e=ut(""+_t);return $e!=="0"?xt+$e:"";default:if(S.match(/\.[0#?]*$/))return Q(O,S.slice(0,S.lastIndexOf(".")),A)+st(S.slice(S.lastIndexOf(".")))}throw new Error("unsupported format |"+S+"|")}return function(S,A,Z){return(Z|0)===Z?Q(S,A,Z):ft(S,A,Z)}})();function rt(x){for(var _=[],k=!1,H=0,M=0;H<x.length;++H)switch(x.charCodeAt(H)){case 34:k=!k;break;case 95:case 42:case 92:++H;break;case 59:_[_.length]=x.substr(M,H-M),M=H+1}if(_[_.length]=x.substr(M),k===!0)throw new Error("Format |"+x+"| unterminated string ");return _}e._split=rt;var gt=/\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;function wt(x){for(var _=0,k="",H="";_<x.length;)switch(k=x.charAt(_)){case"G":u(x,_)&&(_+=6),_++;break;case'"':for(;x.charCodeAt(++_)!==34&&_<x.length;);++_;break;case"\\":_+=2;break;case"_":_+=2;break;case"@":++_;break;case"B":case"b":if(x.charAt(_+1)==="1"||x.charAt(_+1)==="2")return!0;case"M":case"D":case"Y":case"H":case"S":case"E":case"m":case"d":case"y":case"h":case"s":case"e":case"g":return!0;case"A":case"a":case"\u4E0A":if(x.substr(_,3).toUpperCase()==="A/P"||x.substr(_,5).toUpperCase()==="AM/PM"||x.substr(_,5).toUpperCase()==="\u4E0A\u5348/\u4E0B\u5348")return!0;++_;break;case"[":for(H=k;x.charAt(_++)!=="]"&&_<x.length;)H+=x.charAt(_);if(H.match(gt))return!0;break;case".":case"0":case"#":for(;_<x.length&&("0#?.,E+-%".indexOf(k=x.charAt(++_))>-1||k=="\\"&&x.charAt(_+1)=="-"&&"0#".indexOf(x.charAt(_+2))>-1););break;case"?":for(;x.charAt(++_)===k;);break;case"*":++_,(x.charAt(_)==" "||x.charAt(_)=="*")&&++_;break;case"(":case")":++_;break;case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;_<x.length&&"0123456789".indexOf(x.charAt(++_))>-1;);break;case" ":++_;break;default:++_;break}return!1}e.is_date=wt;function Et(x,_,k,H){for(var M=[],V="",v=0,z="",tt="t",I,et,st,Dt="H";v<x.length;)switch(z=x.charAt(v)){case"G":if(!u(x,v))throw new Error("unrecognized character "+z+" in "+x);M[M.length]={t:"G",v:"General"},v+=7;break;case'"':for(V="";(st=x.charCodeAt(++v))!==34&&v<x.length;)V+=String.fromCharCode(st);M[M.length]={t:"t",v:V},++v;break;case"\\":var ie=x.charAt(++v),Vr=ie==="("||ie===")"?ie:"t";M[M.length]={t:Vr,v:ie},++v;break;case"_":M[M.length]={t:"t",v:" "},v+=2;break;case"@":M[M.length]={t:"T",v:_},++v;break;case"B":case"b":if(x.charAt(v+1)==="1"||x.charAt(v+1)==="2"){if(I==null&&(I=E(_,k,x.charAt(v+1)==="2"),I==null))return"";M[M.length]={t:"X",v:x.substr(v,2)},tt=z,v+=2;break}case"M":case"D":case"Y":case"H":case"S":case"E":z=z.toLowerCase();case"m":case"d":case"y":case"h":case"s":case"e":case"g":if(_<0||I==null&&(I=E(_,k),I==null))return"";for(V=z;++v<x.length&&x.charAt(v).toLowerCase()===z;)V+=z;z==="m"&&tt.toLowerCase()==="h"&&(z="M"),z==="h"&&(z=Dt),M[M.length]={t:z,v:V},tt=z;break;case"A":case"a":case"\u4E0A":var Bt={t:z,v:z};if(I==null&&(I=E(_,k)),x.substr(v,3).toUpperCase()==="A/P"?(I!=null&&(Bt.v=I.H>=12?"P":"A"),Bt.t="T",Dt="h",v+=3):x.substr(v,5).toUpperCase()==="AM/PM"?(I!=null&&(Bt.v=I.H>=12?"PM":"AM"),Bt.t="T",v+=5,Dt="h"):x.substr(v,5).toUpperCase()==="\u4E0A\u5348/\u4E0B\u5348"?(I!=null&&(Bt.v=I.H>=12?"\u4E0B\u5348":"\u4E0A\u5348"),Bt.t="T",v+=5,Dt="h"):(Bt.t="t",++v),I==null&&Bt.t==="T")return"";M[M.length]=Bt,tt=z;break;case"[":for(V=z;x.charAt(v++)!=="]"&&v<x.length;)V+=x.charAt(v);if(V.slice(-1)!=="]")throw'unterminated "[" block: |'+V+"|";if(V.match(gt)){if(I==null&&(I=E(_,k),I==null))return"";M[M.length]={t:"Z",v:V.toLowerCase()},tt=V.charAt(1)}else V.indexOf("$")>-1&&(V=(V.match(/\$([^-\[\]]*)/)||[])[1]||"$",wt(x)||(M[M.length]={t:"t",v:V}));break;case".":if(I!=null){for(V=z;++v<x.length&&(z=x.charAt(v))==="0";)V+=z;M[M.length]={t:"s",v:V};break}case"0":case"#":for(V=z;++v<x.length&&"0#?.,E+-%".indexOf(z=x.charAt(v))>-1;)V+=z;M[M.length]={t:"n",v:V};break;case"?":for(V=z;x.charAt(++v)===z;)V+=z;M[M.length]={t:z,v:V},tt=z;break;case"*":++v,(x.charAt(v)==" "||x.charAt(v)=="*")&&++v;break;case"(":case")":M[M.length]={t:H===1?"t":z,v:z},++v;break;case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(V=z;v<x.length&&"0123456789".indexOf(x.charAt(++v))>-1;)V+=x.charAt(v);M[M.length]={t:"D",v:V};break;case" ":M[M.length]={t:z,v:z},++v;break;case"$":M[M.length]={t:"t",v:"$"},++v;break;default:if(",$-+/():!^&'~{}<>=\u20ACacfijklopqrtuvwxzP".indexOf(z)===-1)throw new Error("unrecognized character "+z+" in "+x);M[M.length]={t:"t",v:z},++v;break}var ft=0,Ce=0,He;for(v=M.length-1,tt="t";v>=0;--v)switch(M[v].t){case"h":case"H":M[v].t=Dt,tt="h",ft<1&&(ft=1);break;case"s":(He=M[v].v.match(/\.0+$/))&&(Ce=Math.max(Ce,He[0].length-1)),ft<3&&(ft=3);case"d":case"y":case"M":case"e":tt=M[v].t;break;case"m":tt==="s"&&(M[v].t="M",ft<2&&(ft=2));break;case"X":break;case"Z":ft<1&&M[v].v.match(/[Hh]/)&&(ft=1),ft<2&&M[v].v.match(/[Mm]/)&&(ft=2),ft<3&&M[v].v.match(/[Ss]/)&&(ft=3)}switch(ft){case 0:break;case 1:I.u>=.5&&(I.u=0,++I.S),I.S>=60&&(I.S=0,++I.M),I.M>=60&&(I.M=0,++I.H);break;case 2:I.u>=.5&&(I.u=0,++I.S),I.S>=60&&(I.S=0,++I.M);break}var qt="",Q;for(v=0;v<M.length;++v)switch(M[v].t){case"t":case"T":case" ":case"D":break;case"X":M[v].v="",M[v].t=";";break;case"d":case"m":case"y":case"h":case"H":case"M":case"s":case"e":case"b":case"Z":M[v].v=ct(M[v].t.charCodeAt(0),M[v].v,I,Ce),M[v].t="t";break;case"n":case"?":for(Q=v+1;M[Q]!=null&&((z=M[Q].t)==="?"||z==="D"||(z===" "||z==="t")&&M[Q+1]!=null&&(M[Q+1].t==="?"||M[Q+1].t==="t"&&M[Q+1].v==="/")||M[v].t==="("&&(z===" "||z==="n"||z===")")||z==="t"&&(M[Q].v==="/"||M[Q].v===" "&&M[Q+1]!=null&&M[Q+1].t=="?"));)M[v].v+=M[Q].v,M[Q]={v:"",t:";"},++Q;qt+=M[v].v,v=Q-1;break;case"G":M[v].t="t",M[v].v=J(_,k);break}var O="",S,A;if(qt.length>0){qt.charCodeAt(0)==40?(S=_<0&&qt.charCodeAt(0)===45?-_:_,A=at("n",qt,S)):(S=_<0&&H>1?-_:_,A=at("n",qt,S),S<0&&M[0]&&M[0].t=="t"&&(A=A.substr(1),M[0].v="-"+M[0].v)),Q=A.length-1;var Z=M.length;for(v=0;v<M.length;++v)if(M[v]!=null&&M[v].t!="t"&&M[v].v.indexOf(".")>-1){Z=v;break}var T=M.length;if(Z===M.length&&A.indexOf("E")===-1){for(v=M.length-1;v>=0;--v)M[v]==null||"n?".indexOf(M[v].t)===-1||(Q>=M[v].v.length-1?(Q-=M[v].v.length,M[v].v=A.substr(Q+1,M[v].v.length)):Q<0?M[v].v="":(M[v].v=A.substr(0,Q+1),Q=-1),M[v].t="t",T=v);Q>=0&&T<M.length&&(M[T].v=A.substr(0,Q+1)+M[T].v)}else if(Z!==M.length&&A.indexOf("E")===-1){for(Q=A.indexOf(".")-1,v=Z;v>=0;--v)if(!(M[v]==null||"n?".indexOf(M[v].t)===-1)){for(et=M[v].v.indexOf(".")>-1&&v===Z?M[v].v.indexOf(".")-1:M[v].v.length-1,O=M[v].v.substr(et+1);et>=0;--et)Q>=0&&(M[v].v.charAt(et)==="0"||M[v].v.charAt(et)==="#")&&(O=A.charAt(Q--)+O);M[v].v=O,M[v].t="t",T=v}for(Q>=0&&T<M.length&&(M[T].v=A.substr(0,Q+1)+M[T].v),Q=A.indexOf(".")+1,v=Z;v<M.length;++v)if(!(M[v]==null||"n?(".indexOf(M[v].t)===-1&&v!==Z)){for(et=M[v].v.indexOf(".")>-1&&v===Z?M[v].v.indexOf(".")+1:0,O=M[v].v.substr(0,et);et<M[v].v.length;++et)Q<A.length&&(O+=A.charAt(Q++));M[v].v=O,M[v].t="t",T=v}}}for(v=0;v<M.length;++v)M[v]!=null&&"n?".indexOf(M[v].t)>-1&&(S=H>1&&_<0&&v>0&&M[v-1].v==="-"?-_:_,M[v].v=at(M[v].t,M[v].v,S),M[v].t="t");var P="";for(v=0;v!==M.length;++v)M[v]!=null&&(P+=M[v].v);return P}e._eval=Et;var Gt=/\[[=<>]/,pe=/\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;function G(x,_){if(_==null)return!1;var k=parseFloat(_[2]);switch(_[1]){case"=":if(x==k)return!0;break;case">":if(x>k)return!0;break;case"<":if(x<k)return!0;break;case"<>":if(x!=k)return!0;break;case">=":if(x>=k)return!0;break;case"<=":if(x<=k)return!0;break}return!1}function ht(x,_){var k=rt(x),H=k.length,M=k[H-1].indexOf("@");if(H<4&&M>-1&&--H,k.length>4)throw new Error("cannot find right format for |"+k.join("|")+"|");if(typeof _!="number")return[4,k.length===4||M>-1?k[k.length-1]:"@"];switch(k.length){case 1:k=M>-1?["General","General","General",k[0]]:[k[0],k[0],k[0],"@"];break;case 2:k=M>-1?[k[0],k[0],k[0],k[1]]:[k[0],k[1],k[0],"@"];break;case 3:k=M>-1?[k[0],k[1],k[0],k[2]]:[k[0],k[1],k[2],"@"];break;case 4:break}var V=_>0?k[0]:_<0?k[1]:k[2];if(k[0].indexOf("[")===-1&&k[1].indexOf("[")===-1)return[H,V];if(k[0].match(Gt)!=null||k[1].match(Gt)!=null){var v=k[0].match(pe),z=k[1].match(pe);return G(_,v)?[H,k[0]]:G(_,z)?[H,k[1]]:[H,k[v!=null&&z!=null?2:1]]}return[H,V]}function pt(x,_,k){k==null&&(k={});var H="";switch(typeof x){case"string":x=="m/d/yy"&&k.dateNF?H=k.dateNF:H=x;break;case"number":x==14&&k.dateNF?H=k.dateNF:H=(k.table!=null?k.table:m)[x],H==null&&(H=k.table&&k.table[b[x]]||m[b[x]]),H==null&&(H=w[x]||"General");break}if(u(H,0))return J(_,k);_ instanceof Date&&(_=D(_,k.date1904));var M=ht(H,_);if(u(M[1]))return J(_,k);if(_===!0)_="TRUE";else if(_===!1)_="FALSE";else if(_===""||_==null)return"";return Et(M[1],_,k,M[0])}function yt(x,_){if(typeof _!="number"){_=+_||-1;for(var k=0;k<392;++k){if(m[k]==null){_<0&&(_=k);continue}if(m[k]==x){_=k;break}}_<0&&(_=391)}return m[_]=x,_}e.load=yt,e._table=m,e.get_table=function(){return m},e.load_table=function(_){for(var k=0;k!=392;++k)_[k]!==void 0&&yt(_[k],k)},e.init_table=h,e.format=pt};Di(Wn);typeof Wr<"u"&&typeof DO_NOT_EXPORT_SSF>"u"&&(Wr.exports=Wn)});var he=["*","\u2020","\u2021","\xA7","\xB6","#","+","\u25C6","\u25C7","\u25B3"];function Ur(t,e={},r=t){let n=e.footnote_marks||"symbols";if(n==="letters")return String.fromCharCode(96+(t-1)%26+1);if(n==="numbers")return String(t);let s=Math.min(he.length,Math.max(0,r-he.length));return t<=s*2?he[Math.floor((t-1)/2)].repeat((t-1)%2+1):t<=he.length+s?he[t-s-1]:String(t-he.length-s)}function Un(t,e,r){for(let n of t.querySelectorAll("sup[data-footnote-index]"))n.textContent=Ur(Number(n.dataset.footnoteIndex),r,e)}function y(t,e={},r=[]){let n=document.createElement(t);for(let[o,i]of Object.entries(e))i==null||i===!1||(o==="class"?n.className=i:o==="dataset"?Object.assign(n.dataset,i):o==="style"&&typeof i=="object"?Object.assign(n.style,i):o.startsWith("on")&&typeof i=="function"?n.addEventListener(o.slice(2),i):o==="html"?n.innerHTML=i:n.setAttribute(o,i));let s=Array.isArray(r)?r:[r];for(let o of s)o==null||o===!1||n.append(o instanceof Node?o:document.createTextNode(String(o)));return n}function Kr(t){return typeof t=="object"?JSON.stringify(t):String(t)}function $t(t,e){let r=t.stub;return r==null||!e?!1:Array.isArray(r)?r.includes(e.name):r===e.name}function me(t){let e=document.createDocumentFragment(),r=String(t??""),n=/\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_|`([^`]+)`/g,s=0;for(let o of r.matchAll(n)){o.index>s&&e.append(document.createTextNode(r.slice(s,o.index)));let[i,a,l,c,f,u]=o,p=a??l??c??f??u??i;u!=null?e.append(y("code",{},p)):a!=null||l!=null?e.append(y("strong",{},p)):e.append(y("em",{},p)),s=o.index+i.length}return s<r.length&&e.append(document.createTextNode(r.slice(s))),e}function Ri(t){switch(t){case"oldstyle":case"oldstyle-tabular":return"oldstyle-nums tabular-nums";case"proportional":case"lining-proportional":return"lining-nums proportional-nums";case"oldstyle-proportional":return"oldstyle-nums proportional-nums";case"lining":case"tabular":case"lining-tabular":return"lining-nums tabular-nums";case"default":case"auto":case"none":return"normal";default:return null}}function Zt(t,e,r){let n={...t},s=Ri(e.figure_style??r.figure_style);return s&&(n.fontVariantNumeric=s),e.font&&(n.fontFamily=e.font),n}function Kn(t){if(!t.length)return"";let e=[],r=t[0],n=t[0];for(let s=1;s<=t.length;s++){let o=t[s];if(o===n+1){n=o;continue}e.push(r===n?String(r):`${r}\u2013${n}`),r=o,n=o}return e.join(", ")}function ge(t){let e=t.type==="number"?"right":"left";return{textAlign:t.align||(t.viz==="chip"?"center":e)}}var so=Oi(Yn(),1);var Zn="0123456789-",Jn="\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079\u207B";function Xn(t){let e=/^(-?\d+(?:\.\d+)?)E([+-]?\d+)$/.exec(t);if(!e)return t;let r=String(Number(e[2])).replace(/[\d-]/g,n=>Jn[Zn.indexOf(n)]);return`${e[1]} \xD7 10${r}`}function Qn(t){return[...t.matchAll(/(-?\d+(?:\.\d+)?) × 10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)].map(e=>({index:e.index,length:e[0].length,mantissa:e[1],exponent:e[2].replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g,r=>Zn[Jn.indexOf(r)])}))}var io={usd:"$",eur:"\u20AC",gbp:"\xA3",aud:'"A$"',cad:'"C$"',cny:'"\xA5"',jpy:'"\xA5"',inr:'"\u20B9"',krw:'"\u20A9"',ngn:'"\u20A6"',sek:'"kr"'};function ao(t){return io[t]?.replaceAll('"',"")??null}var to=["num","usd","eur","gbp","aud","cad","cny","jpy","inr","krw","ngn","sek","pct"],eo={k:',"k"',m:',,"M"',b:',,,"B"',t:',,,,"T"'},Ee=["0","0.0","0.00","0.000","0.0000"],Yr=new Map([["compact",new Intl.NumberFormat("en",{notation:"compact",minimumFractionDigits:1,maximumFractionDigits:1})]]);function Bi(t){if(Yr.has(t))return Yr.get(t);let e=/^compact([1-9]|1\d|2[01])$/.exec(t);if(!e)return null;let r=new Intl.NumberFormat("en",{notation:"compact",minimumSignificantDigits:1,maximumSignificantDigits:Number(e[1])});return Yr.set(t,r),r}function zi(){let t={id:"0",fract:"# ?/?",sci:"0.00E+0",mult:'#,##0.0"x"',mult0:'#,##0"x"',mult1:'#,##0.0"x"',mult2:'#,##0.00"x"',date:"yyyy-mm-dd",datetime:"yyyy-mm-dd HH:MM:SS",ddd:"ddd",dddd:"dddd",mmm:"mmm",mmmm:"mmmm","mmm-yy":"mmm-yy",yyyy:"yyyy",quarter:"quarter",qq:"qq",shortdate:"mmm d/yy",longdate:"mmmm d, yyyy",fulldate:"dddd mmmm d, yyyy",mdy:"m/d/y",dmy:"d/m/y",hms:"H:MM:SS AM/PM"};for(let e=0;e<=4;e++)t[`num${e}`]=`#,##${Ee[e]}`;for(let e=0;e<=3;e++)t[`pct${e}`]=`#,##${Ee[e]}%`;for(let[e,r]of Object.entries(eo))for(let n=0;n<=2;n++)t[`num${n}${e}`]=`#,##${Ee[n]}${r}`;for(let[e,r]of Object.entries(io)){for(let n=0;n<=2;n++)t[`${e}${n}`]=`${r}#,##${Ee[n]}`;t[`${e}0k`]=`${r}#,##0,"k"`,t[`${e}1k`]=`${r}#,##0.0,"k"`,t[`${e}2k`]=`${r}#,##0.00,"k"`;for(let[n,s]of Object.entries(eo))for(let o=0;o<=2;o++)t[`${e}${o}${n}`]=`${r}#,##${Ee[o]}${s}`}return t}var Ue=zi(),Ii=new Set(["date","ddd","dddd","mmm","mmmm","mmm-yy","yyyy","quarter","qq","shortdate","longdate","fulldate","mdy","dmy","hms"]);function Ve(t){return t?Ii.has(t.toLowerCase())?!0:/\b(yyyy|yy|mmmm|mmm|dd|ddd|dddd|hh|ss|AM|PM)\b/i.test(t):!1}function Fi(t,e){let r="0",n="";if(e&&e.max!=null&&isFinite(e.max)){let s=Math.abs(e.max);t==="pct"?s<.1?r="2":s<1&&(r="1"):s<10?r="2":s<100&&(r="1"),t!=="pct"&&(s>=1e12?(n="t",r="1"):s>=1e9?(n="b",r="1"):s>=1e6?(n="m",r="1"):s>=4e3&&(n="k",r="0"))}return t+r+n}function qe(t){if(typeof t!="string")return t;let e=t.split(" "),r=t;return r.includes(":")||(r=r+"T00:00:00"),e.length>2&&(r=e[0]+" "+e[1]),r=r.replace(/\.([^\s]+)/,""),r=r.replace("Z",""),r=r.replace(/[+-]\d{2}:?\d{2}$/,""),r=r.replace(" ","T"),r}function be(t){if(t instanceof Date)return Number.isNaN(t.getTime())?null:t;if(typeof t=="number"){if(Math.abs(t)>=1e11){let e=new Date(t);if(!Number.isNaN(e.getTime()))return new Date(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate(),e.getUTCHours(),e.getUTCMinutes(),e.getUTCSeconds())}return null}return typeof t=="string"&&!Number.isNaN(Date.parse(qe(t)))?new Date(qe(t)):null}function ji(t,e,r="sunday"){let n=Ue[e]||e,s=typeof t=="number"?t:typeof t=="string"&&!Number.isNaN(Number(t))?Number(t):null;if(s===null||!e)return t;if(e==="ddd"||e==="dddd"||n==="ddd"||n==="dddd"){if(s>=1&&s<=7){let o=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],i=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],a=r==="sunday"?s-1:s===7?0:s;return e==="ddd"||n==="ddd"?o[a]:i[a]}return be(s)||t}return e==="mmm"||e==="mmmm"||n.includes("mmm")?s>=1&&s<=12?new Date(2024,s-1,1):be(s)||t:e==="yyyy"||n.includes("yyyy")?s>=1900&&s<=2100?new Date(s,0,1):be(s)||t:t}function ro(t,e=!1){let r=t instanceof Date?t:be(t);if(!r)return null;let n=Math.floor(r.getMonth()/3)+1;return e?`Q${n}`:`${r.getFullYear()}-Q${n}`}var Gi=["year","month","week","day","hour","minute","second"],lo={year:365.25*24*60*60*1e3,month:365.25/12*24*60*60*1e3,week:10080*60*1e3,day:1440*60*1e3,hour:3600*1e3,minute:60*1e3,second:1e3};function Hi(t){for(let e of Gi)if(t>=lo[e])return e;return"second"}function Vi(t){if(t instanceof Date)return t.getTime();if(typeof t=="number")return t;let e=String(t),r=Date.parse(e);return Number.isNaN(r)?Date.parse(qe(e)):r}function qi(t,e,r=Date.now()){let n=Vi(t);if(!Number.isFinite(n))return null;let s=e===!0||e==="auto"?Hi(Math.abs(n-r)):String(e),o=lo[s];if(!o)return null;let i=Math.round((n-r)/o);return new Intl.RelativeTimeFormat(void 0,{numeric:"auto"}).format(i,s)}function dt(t,e,r={}){let{range:n,type:s,fallback:o,firstDayOfWeek:i="sunday"}=r,a=o??(t==null?"\u2013":String(t));if(t==null)return a;if(t==="Total")return"Total";if(r.relative){let c=qi(t,r.relative,r.now);if(c!=null)return c}let l=e;if(l||(s&&/date|time/i.test(s)?l="date":(typeof t=="number"||typeof t=="string"&&t.trim()!==""&&!Number.isNaN(Number(t)))&&(l="num")),!l)return typeof t=="object"?JSON.stringify(t):a;if(l==="bytes")return Ui(Number(t));if(l==="duration")return Ki(Number(t));if(l==="roman")return Yi(Number(t));if(l==="flag")return Ji(String(t));try{let c=ji(t,l,i);if(typeof c=="string"&&(s&&/date|time/i.test(s)?c=be(c)||c:s&&/int|decimal|float|double|number/i.test(s)||!Number.isNaN(Number(c))&&!Ve(l)?c=Number(c):!Number.isNaN(Date.parse(qe(c)))&&Ve(l)&&(c=be(c)||c)),typeof c=="number"&&!Number.isFinite(c))return a;if(l.startsWith("compact")){let p=Bi(l);return p&&typeof c=="number"?c===0?"0":p.format(c):a}let f=l;if((c===0||c==="0")&&l.length===3&&to.includes(l))f=`${l}0`;else if(l.length===3&&to.includes(l)){let p=n;!p&&typeof c=="number"&&(p={min:c,max:c}),f=Fi(l,p)}if(f==="quarter")return ro(c)??a;if(f==="qq")return ro(c,!0)??a;if(f=Ue[f]||f,f=f.replace(/'/g,'"'),typeof c=="number"&&f.includes('"Q"')&&(c<1||c>4))return"";let u=so.default.format(f,c,{date1970:!0});return(u==null||u==="")&&(u=a),l==="sci"?Xn(u):u}catch{return typeof t=="object"?JSON.stringify(t):a}}var no=["B","KB","MB","GB","TB","PB"];function Ui(t){if(!isFinite(t))return String(t);let e=Math.abs(t),r=0;for(;e>=1024&&r<no.length-1;)e/=1024,r+=1;let n=t<0?"-":"",s=e>=100||r===0?0:e>=10?1:2;return`${n}${e.toFixed(s)} ${no[r]}`}function Ki(t){if(!isFinite(t))return String(t);let e=t<0?"-":"",r=Math.round(Math.abs(t)),n=Math.floor(r/86400);r%=86400;let s=Math.floor(r/3600);r%=3600;let o=Math.floor(r/60);r%=60;let i=[];return n&&i.push(`${n}d`),s&&i.push(`${s}h`),o&&i.push(`${o}m`),(r||i.length===0)&&i.push(`${r}s`),e+i.join(" ")}var Wi=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];function Yi(t){if(!Number.isInteger(t)||t<=0||t>=4e3)return String(t);let e=t,r="";for(let[n,s]of Wi)for(;e>=n;)r+=s,e-=n;return r}var Zi={ABW:"AW",AFG:"AF",AGO:"AO",AIA:"AI",ALA:"AX",ALB:"AL",AND:"AD",ARE:"AE",ARG:"AR",ARM:"AM",ASM:"AS",ATA:"AQ",ATF:"TF",ATG:"AG",AUS:"AU",AUT:"AT",AZE:"AZ",BDI:"BI",BEL:"BE",BEN:"BJ",BES:"BQ",BFA:"BF",BGD:"BD",BGR:"BG",BHR:"BH",BHS:"BS",BIH:"BA",BLM:"BL",BLR:"BY",BLZ:"BZ",BMU:"BM",BOL:"BO",BRA:"BR",BRB:"BB",BRN:"BN",BTN:"BT",BVT:"BV",BWA:"BW",CAF:"CF",CAN:"CA",CCK:"CC",CHE:"CH",CHL:"CL",CHN:"CN",CIV:"CI",CMR:"CM",COD:"CD",COG:"CG",COK:"CK",COL:"CO",COM:"KM",CPV:"CV",CRI:"CR",CUB:"CU",CUW:"CW",CXR:"CX",CYM:"KY",CYP:"CY",CZE:"CZ",DEU:"DE",DJI:"DJ",DMA:"DM",DNK:"DK",DOM:"DO",DZA:"DZ",ECU:"EC",EGY:"EG",ERI:"ER",ESH:"EH",ESP:"ES",EST:"EE",ETH:"ET",FIN:"FI",FJI:"FJ",FLK:"FK",FRA:"FR",FRO:"FO",FSM:"FM",GAB:"GA",GBR:"GB",GEO:"GE",GGY:"GG",GHA:"GH",GIB:"GI",GIN:"GN",GLP:"GP",GMB:"GM",GNB:"GW",GNQ:"GQ",GRC:"GR",GRD:"GD",GRL:"GL",GTM:"GT",GUF:"GF",GUM:"GU",GUY:"GY",HKG:"HK",HMD:"HM",HND:"HN",HRV:"HR",HTI:"HT",HUN:"HU",IDN:"ID",IMN:"IM",IND:"IN",IOT:"IO",IRL:"IE",IRN:"IR",IRQ:"IQ",ISL:"IS",ISR:"IL",ITA:"IT",JAM:"JM",JEY:"JE",JOR:"JO",JPN:"JP",KAZ:"KZ",KEN:"KE",KGZ:"KG",KHM:"KH",KIR:"KI",KNA:"KN",KOR:"KR",KWT:"KW",LAO:"LA",LBN:"LB",LBR:"LR",LBY:"LY",LCA:"LC",LIE:"LI",LKA:"LK",LSO:"LS",LTU:"LT",LUX:"LU",LVA:"LV",MAC:"MO",MAF:"MF",MAR:"MA",MCO:"MC",MDA:"MD",MDG:"MG",MDV:"MV",MEX:"MX",MHL:"MH",MKD:"MK",MLI:"ML",MLT:"MT",MMR:"MM",MNE:"ME",MNG:"MN",MNP:"MP",MOZ:"MZ",MRT:"MR",MSR:"MS",MTQ:"MQ",MUS:"MU",MWI:"MW",MYS:"MY",MYT:"YT",NAM:"NA",NCL:"NC",NER:"NE",NFK:"NF",NGA:"NG",NIC:"NI",NIU:"NU",NLD:"NL",NOR:"NO",NPL:"NP",NRU:"NR",NZL:"NZ",OMN:"OM",PAK:"PK",PAN:"PA",PCN:"PN",PER:"PE",PHL:"PH",PLW:"PW",PNG:"PG",POL:"PL",PRI:"PR",PRK:"KP",PRT:"PT",PRY:"PY",PSE:"PS",PYF:"PF",QAT:"QA",REU:"RE",ROU:"RO",RUS:"RU",RWA:"RW",SAU:"SA",SDN:"SD",SEN:"SN",SGP:"SG",SGS:"GS",SHN:"SH",SJM:"SJ",SLB:"SB",SLE:"SL",SLV:"SV",SMR:"SM",SOM:"SO",SPM:"PM",SRB:"RS",SSD:"SS",STP:"ST",SUR:"SR",SVK:"SK",SVN:"SI",SWE:"SE",SWZ:"SZ",SXM:"SX",SYC:"SC",SYR:"SY",TCA:"TC",TCD:"TD",TGO:"TG",THA:"TH",TJK:"TJ",TKL:"TK",TKM:"TM",TLS:"TL",TON:"TO",TTO:"TT",TUN:"TN",TUR:"TR",TUV:"TV",TWN:"TW",TZA:"TZ",UGA:"UG",UKR:"UA",UMI:"UM",URY:"UY",USA:"US",UZB:"UZ",VAT:"VA",VCT:"VC",VEN:"VE",VGB:"VG",VIR:"VI",VNM:"VN",VUT:"VU",WLF:"WF",WSM:"WS",YEM:"YE",ZAF:"ZA",ZMB:"ZM",ZWE:"ZW"};function oo(t){return String.fromCodePoint(...[...t].map(e=>127462+e.charCodeAt(0)-65))}function Ji(t){let e=String(t).trim().toUpperCase();if(/^[A-Z]{3}$/.test(e)){let r=Zi[e];return r?oo(r):t}return/^[A-Z]{2}$/.test(e)?oo(e):t}function zt(t){if(t==null)return"";let e=String(t);return(e.includes(".")?e.slice(e.lastIndexOf(".")+1):e).replace(/_/g," ").replace(/\b\w/g,n=>n.toUpperCase())}function St(t){let e=String(t??"");if(!e.includes(" \xD7 10"))return e;let r=Qn(e);if(!r.length)return e;let n=document.createDocumentFragment(),s=0;for(let o of r){n.append(document.createTextNode(e.slice(s,o.index)));let i=document.createElement("span");i.className="et-scientific",i.setAttribute("role","math"),i.setAttribute("aria-label",`${o.mantissa} times 10 to the power of ${o.exponent}`),i.append(document.createTextNode(`${o.mantissa} \xD7 10`));let a=document.createElement("sup");a.className="et-scientific-exponent",a.textContent=o.exponent,i.append(a),n.append(i),s=o.index+o.length}return n.append(document.createTextNode(e.slice(s))),n}var Ht=(t,e=0,r=1)=>ye(_e(e,t),r);var ae=t=>{t._clipped=!1,t._unclipped=t.slice(0);for(let e=0;e<=3;e++)e<3?((t[e]<0||t[e]>255)&&(t._clipped=!0),t[e]=Ht(t[e],0,255)):e===3&&(t[e]=Ht(t[e],0,1));return t};var co={};for(let t of["Boolean","Number","String","Function","Array","Date","RegExp","Undefined","Null"])co[`[object ${t}]`]=t.toLowerCase();function q(t){return co[Object.prototype.toString.call(t)]||"object"}var j=(t,e=null)=>t.length>=3?Array.prototype.slice.call(t):q(t[0])=="object"&&e?e.split("").filter(r=>t[0][r]!==void 0).map(r=>t[0][r]):t[0];var Ut=t=>{if(t.length<2)return null;let e=t.length-1;return q(t[e])=="string"?t[e].toLowerCase():null};var{PI:Ke,min:ye,max:_e}=Math,Pt=Ke*2,We=Ke/3,fo=Ke/180,uo=180/Ke;var U={format:{},autodetect:[]};var Zr=class{constructor(...e){let r=this;if(q(e[0])==="object"&&e[0].constructor&&e[0].constructor===this.constructor)return e[0];let n=Ut(e),s=!1;if(!n){s=!0,U.sorted||(U.autodetect=U.autodetect.sort((o,i)=>i.p-o.p),U.sorted=!0);for(let o of U.autodetect)if(n=o.test(...e),n)break}if(U.format[n]){let o=U.format[n].apply(null,s?e:e.slice(0,-1));r._rgb=ae(o)}else throw new Error("unknown format: "+e);r._rgb.length===3&&r._rgb.push(1)}toString(){return q(this.hex)=="function"?this.hex():`[${this._rgb.join(",")}]`}},$=Zr;var po="2.6.0";var Ye=(...t)=>new Ye.Color(...t);Ye.Color=$;Ye.version=po;var K=Ye;var Xi=(...t)=>{t=j(t,"cmyk");let[e,r,n,s]=t,o=t.length>4?t[4]:1;return s===1?[0,0,0,o]:[e>=1?0:255*(1-e)*(1-s),r>=1?0:255*(1-r)*(1-s),n>=1?0:255*(1-n)*(1-s),o]},ho=Xi;var{max:mo}=Math,Qi=(...t)=>{let[e,r,n]=j(t,"rgb");e=e/255,r=r/255,n=n/255;let s=1-mo(e,mo(r,n)),o=s<1?1/(1-s):0,i=(1-e-s)*o,a=(1-r-s)*o,l=(1-n-s)*o;return[i,a,l,s]},go=Qi;$.prototype.cmyk=function(){return go(this._rgb)};K.cmyk=(...t)=>new $(...t,"cmyk");U.format.cmyk=ho;U.autodetect.push({p:2,test:(...t)=>{if(t=j(t,"cmyk"),q(t)==="array"&&t.length===4)return"cmyk"}});var Jr=t=>Math.round(t*100)/100,ta=(...t)=>{let e=j(t,"hsla"),r=Ut(t)||"lsa";return e[0]=Jr(e[0]||0),e[1]=Jr(e[1]*100)+"%",e[2]=Jr(e[2]*100)+"%",r==="hsla"||e.length>3&&e[3]<1?(e[3]=e.length>3?e[3]:1,r="hsla"):e.length=3,`${r}(${e.join(",")})`},bo=ta;var ea=(...t)=>{t=j(t,"rgba");let[e,r,n]=t;e/=255,r/=255,n/=255;let s=ye(e,r,n),o=_e(e,r,n),i=(o+s)/2,a,l;return o===s?(a=0,l=Number.NaN):a=i<.5?(o-s)/(o+s):(o-s)/(2-o-s),e==o?l=(r-n)/(o-s):r==o?l=2+(n-e)/(o-s):n==o&&(l=4+(e-r)/(o-s)),l*=60,l<0&&(l+=360),t.length>3&&t[3]!==void 0?[l,a,i,t[3]]:[l,a,i]},Ze=ea;var{round:Xr}=Math,ra=(...t)=>{let e=j(t,"rgba"),r=Ut(t)||"rgb";return r.substr(0,3)=="hsl"?bo(Ze(e),r):(e[0]=Xr(e[0]),e[1]=Xr(e[1]),e[2]=Xr(e[2]),(r==="rgba"||e.length>3&&e[3]<1)&&(e[3]=e.length>3?e[3]:1,r="rgba"),`${r}(${e.slice(0,r==="rgb"?3:4).join(",")})`)},yo=ra;var{round:Qr}=Math,na=(...t)=>{t=j(t,"hsl");let[e,r,n]=t,s,o,i;if(r===0)s=o=i=n*255;else{let a=[0,0,0],l=[0,0,0],c=n<.5?n*(1+r):n+r-n*r,f=2*n-c,u=e/360;a[0]=u+1/3,a[1]=u,a[2]=u-1/3;for(let p=0;p<3;p++)a[p]<0&&(a[p]+=1),a[p]>1&&(a[p]-=1),6*a[p]<1?l[p]=f+(c-f)*6*a[p]:2*a[p]<1?l[p]=c:3*a[p]<2?l[p]=f+(c-f)*(2/3-a[p])*6:l[p]=f;[s,o,i]=[Qr(l[0]*255),Qr(l[1]*255),Qr(l[2]*255)]}return t.length>3?[s,o,i,t[3]]:[s,o,i,1]},Le=na;var xo=/^rgb\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/,ko=/^rgba\(\s*(-?\d+),\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*([01]|[01]?\.\d+)\)$/,wo=/^rgb\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/,Mo=/^rgba\(\s*(-?\d+(?:\.\d+)?)%,\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/,So=/^hsl\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*\)$/,vo=/^hsla\(\s*(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)%\s*,\s*(-?\d+(?:\.\d+)?)%\s*,\s*([01]|[01]?\.\d+)\)$/,{round:_o}=Math,Co=t=>{t=t.toLowerCase().trim();let e;if(U.format.named)try{return U.format.named(t)}catch{}if(e=t.match(xo)){let r=e.slice(1,4);for(let n=0;n<3;n++)r[n]=+r[n];return r[3]=1,r}if(e=t.match(ko)){let r=e.slice(1,5);for(let n=0;n<4;n++)r[n]=+r[n];return r}if(e=t.match(wo)){let r=e.slice(1,4);for(let n=0;n<3;n++)r[n]=_o(r[n]*2.55);return r[3]=1,r}if(e=t.match(Mo)){let r=e.slice(1,5);for(let n=0;n<3;n++)r[n]=_o(r[n]*2.55);return r[3]=+r[3],r}if(e=t.match(So)){let r=e.slice(1,4);r[1]*=.01,r[2]*=.01;let n=Le(r);return n[3]=1,n}if(e=t.match(vo)){let r=e.slice(1,4);r[1]*=.01,r[2]*=.01;let n=Le(r);return n[3]=+e[4],n}};Co.test=t=>xo.test(t)||ko.test(t)||wo.test(t)||Mo.test(t)||So.test(t)||vo.test(t);var tn=Co;$.prototype.css=function(t){return yo(this._rgb,t)};K.css=(...t)=>new $(...t,"css");U.format.css=tn;U.autodetect.push({p:5,test:(t,...e)=>{if(!e.length&&q(t)==="string"&&tn.test(t))return"css"}});U.format.gl=(...t)=>{let e=j(t,"rgba");return e[0]*=255,e[1]*=255,e[2]*=255,e};K.gl=(...t)=>new $(...t,"gl");$.prototype.gl=function(){let t=this._rgb;return[t[0]/255,t[1]/255,t[2]/255,t[3]]};var{floor:oa}=Math,sa=(...t)=>{t=j(t,"hcg");let[e,r,n]=t,s,o,i;n=n*255;let a=r*255;if(r===0)s=o=i=n;else{e===360&&(e=0),e>360&&(e-=360),e<0&&(e+=360),e/=60;let l=oa(e),c=e-l,f=n*(1-r),u=f+a*(1-c),p=f+a*c,d=f+a;switch(l){case 0:[s,o,i]=[d,p,f];break;case 1:[s,o,i]=[u,d,f];break;case 2:[s,o,i]=[f,d,p];break;case 3:[s,o,i]=[f,u,d];break;case 4:[s,o,i]=[p,f,d];break;case 5:[s,o,i]=[d,f,u];break}}return[s,o,i,t.length>3?t[3]:1]},Ao=sa;var ia=(...t)=>{let[e,r,n]=j(t,"rgb"),s=ye(e,r,n),o=_e(e,r,n),i=o-s,a=i*100/255,l=s/(255-i)*100,c;return i===0?c=Number.NaN:(e===o&&(c=(r-n)/i),r===o&&(c=2+(n-e)/i),n===o&&(c=4+(e-r)/i),c*=60,c<0&&(c+=360)),[c,a,l]},$o=ia;$.prototype.hcg=function(){return $o(this._rgb)};K.hcg=(...t)=>new $(...t,"hcg");U.format.hcg=Ao;U.autodetect.push({p:1,test:(...t)=>{if(t=j(t,"hcg"),q(t)==="array"&&t.length===3)return"hcg"}});var aa=/^#?([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,la=/^#?([A-Fa-f0-9]{8}|[A-Fa-f0-9]{4})$/,ca=t=>{if(t.match(aa)){(t.length===4||t.length===7)&&(t=t.substr(1)),t.length===3&&(t=t.split(""),t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]);let e=parseInt(t,16),r=e>>16,n=e>>8&255,s=e&255;return[r,n,s,1]}if(t.match(la)){(t.length===5||t.length===9)&&(t=t.substr(1)),t.length===4&&(t=t.split(""),t=t[0]+t[0]+t[1]+t[1]+t[2]+t[2]+t[3]+t[3]);let e=parseInt(t,16),r=e>>24&255,n=e>>16&255,s=e>>8&255,o=Math.round((e&255)/255*100)/100;return[r,n,s,o]}throw new Error(`unknown hex color: ${t}`)},Je=ca;var{round:Xe}=Math,fa=(...t)=>{let[e,r,n,s]=j(t,"rgba"),o=Ut(t)||"auto";s===void 0&&(s=1),o==="auto"&&(o=s<1?"rgba":"rgb"),e=Xe(e),r=Xe(r),n=Xe(n);let a="000000"+(e<<16|r<<8|n).toString(16);a=a.substr(a.length-6);let l="0"+Xe(s*255).toString(16);switch(l=l.substr(l.length-2),o.toLowerCase()){case"rgba":return`#${a}${l}`;case"argb":return`#${l}${a}`;default:return`#${a}`}},Qe=fa;$.prototype.hex=function(t){return Qe(this._rgb,t)};K.hex=(...t)=>new $(...t,"hex");U.format.hex=Je;U.autodetect.push({p:4,test:(t,...e)=>{if(!e.length&&q(t)==="string"&&[3,4,5,6,7,8,9].indexOf(t.length)>=0)return"hex"}});var{cos:xe}=Math,ua=(...t)=>{t=j(t,"hsi");let[e,r,n]=t,s,o,i;return isNaN(e)&&(e=0),isNaN(r)&&(r=0),e>360&&(e-=360),e<0&&(e+=360),e/=360,e<1/3?(i=(1-r)/3,s=(1+r*xe(Pt*e)/xe(We-Pt*e))/3,o=1-(i+s)):e<2/3?(e-=1/3,s=(1-r)/3,o=(1+r*xe(Pt*e)/xe(We-Pt*e))/3,i=1-(s+o)):(e-=2/3,o=(1-r)/3,i=(1+r*xe(Pt*e)/xe(We-Pt*e))/3,s=1-(o+i)),s=Ht(n*s*3),o=Ht(n*o*3),i=Ht(n*i*3),[s*255,o*255,i*255,t.length>3?t[3]:1]},No=ua;var{min:da,sqrt:pa,acos:ha}=Math,ma=(...t)=>{let[e,r,n]=j(t,"rgb");e/=255,r/=255,n/=255;let s,o=da(e,r,n),i=(e+r+n)/3,a=i>0?1-o/i:0;return a===0?s=NaN:(s=(e-r+(e-n))/2,s/=pa((e-r)*(e-r)+(e-n)*(r-n)),s=ha(s),n>r&&(s=Pt-s),s/=Pt),[s*360,a,i]},Eo=ma;$.prototype.hsi=function(){return Eo(this._rgb)};K.hsi=(...t)=>new $(...t,"hsi");U.format.hsi=No;U.autodetect.push({p:2,test:(...t)=>{if(t=j(t,"hsi"),q(t)==="array"&&t.length===3)return"hsi"}});$.prototype.hsl=function(){return Ze(this._rgb)};K.hsl=(...t)=>new $(...t,"hsl");U.format.hsl=Le;U.autodetect.push({p:2,test:(...t)=>{if(t=j(t,"hsl"),q(t)==="array"&&t.length===3)return"hsl"}});var{floor:ga}=Math,ba=(...t)=>{t=j(t,"hsv");let[e,r,n]=t,s,o,i;if(n*=255,r===0)s=o=i=n;else{e===360&&(e=0),e>360&&(e-=360),e<0&&(e+=360),e/=60;let a=ga(e),l=e-a,c=n*(1-r),f=n*(1-r*l),u=n*(1-r*(1-l));switch(a){case 0:[s,o,i]=[n,u,c];break;case 1:[s,o,i]=[f,n,c];break;case 2:[s,o,i]=[c,n,u];break;case 3:[s,o,i]=[c,f,n];break;case 4:[s,o,i]=[u,c,n];break;case 5:[s,o,i]=[n,c,f];break}}return[s,o,i,t.length>3?t[3]:1]},Lo=ba;var{min:ya,max:_a}=Math,xa=(...t)=>{t=j(t,"rgb");let[e,r,n]=t,s=ya(e,r,n),o=_a(e,r,n),i=o-s,a,l,c;return c=o/255,o===0?(a=Number.NaN,l=0):(l=i/o,e===o&&(a=(r-n)/i),r===o&&(a=2+(n-e)/i),n===o&&(a=4+(e-r)/i),a*=60,a<0&&(a+=360)),[a,l,c]},To=xa;$.prototype.hsv=function(){return To(this._rgb)};K.hsv=(...t)=>new $(...t,"hsv");U.format.hsv=Lo;U.autodetect.push({p:2,test:(...t)=>{if(t=j(t,"hsv"),q(t)==="array"&&t.length===3)return"hsv"}});var vt={Kn:18,Xn:.95047,Yn:1,Zn:1.08883,t0:.137931034,t1:.206896552,t2:.12841855,t3:.008856452};var{pow:ka}=Math,wa=(...t)=>{t=j(t,"lab");let[e,r,n]=t,s,o,i,a,l,c;return o=(e+16)/116,s=isNaN(r)?o:o+r/500,i=isNaN(n)?o:o-n/200,o=vt.Yn*rn(o),s=vt.Xn*rn(s),i=vt.Zn*rn(i),a=en(3.2404542*s-1.5371385*o-.4985314*i),l=en(-.969266*s+1.8760108*o+.041556*i),c=en(.0556434*s-.2040259*o+1.0572252*i),[a,l,c,t.length>3?t[3]:1]},en=t=>255*(t<=.00304?12.92*t:1.055*ka(t,1/2.4)-.055),rn=t=>t>vt.t1?t*t*t:vt.t2*(t-vt.t0),tr=wa;var{pow:Po}=Math,Ma=(...t)=>{let[e,r,n]=j(t,"rgb"),[s,o,i]=Sa(e,r,n),a=116*o-16;return[a<0?0:a,500*(s-o),200*(o-i)]},nn=t=>(t/=255)<=.04045?t/12.92:Po((t+.055)/1.055,2.4),on=t=>t>vt.t3?Po(t,1/3):t/vt.t2+vt.t0,Sa=(t,e,r)=>{t=nn(t),e=nn(e),r=nn(r);let n=on((.4124564*t+.3575761*e+.1804375*r)/vt.Xn),s=on((.2126729*t+.7151522*e+.072175*r)/vt.Yn),o=on((.0193339*t+.119192*e+.9503041*r)/vt.Zn);return[n,s,o]},er=Ma;$.prototype.lab=function(){return er(this._rgb)};K.lab=(...t)=>new $(...t,"lab");U.format.lab=tr;U.autodetect.push({p:2,test:(...t)=>{if(t=j(t,"lab"),q(t)==="array"&&t.length===3)return"lab"}});var{sin:va,cos:Ca}=Math,Aa=(...t)=>{let[e,r,n]=j(t,"lch");return isNaN(n)&&(n=0),n=n*fo,[e,Ca(n)*r,va(n)*r]},rr=Aa;var $a=(...t)=>{t=j(t,"lch");let[e,r,n]=t,[s,o,i]=rr(e,r,n),[a,l,c]=tr(s,o,i);return[a,l,c,t.length>3?t[3]:1]},nr=$a;var Na=(...t)=>{let e=j(t,"hcl").reverse();return nr(...e)},Oo=Na;var{sqrt:Ea,atan2:La,round:Ta}=Math,Pa=(...t)=>{let[e,r,n]=j(t,"lab"),s=Ea(r*r+n*n),o=(La(n,r)*uo+360)%360;return Ta(s*1e4)===0&&(o=Number.NaN),[e,s,o]},or=Pa;var Oa=(...t)=>{let[e,r,n]=j(t,"rgb"),[s,o,i]=er(e,r,n);return or(s,o,i)},sn=Oa;$.prototype.lch=function(){return sn(this._rgb)};$.prototype.hcl=function(){return sn(this._rgb).reverse()};K.lch=(...t)=>new $(...t,"lch");K.hcl=(...t)=>new $(...t,"hcl");U.format.lch=nr;U.format.hcl=Oo;["lch","hcl"].forEach(t=>U.autodetect.push({p:2,test:(...e)=>{if(e=j(e,t),q(e)==="array"&&e.length===3)return t}}));var Ra={aliceblue:"#f0f8ff",antiquewhite:"#faebd7",aqua:"#00ffff",aquamarine:"#7fffd4",azure:"#f0ffff",beige:"#f5f5dc",bisque:"#ffe4c4",black:"#000000",blanchedalmond:"#ffebcd",blue:"#0000ff",blueviolet:"#8a2be2",brown:"#a52a2a",burlywood:"#deb887",cadetblue:"#5f9ea0",chartreuse:"#7fff00",chocolate:"#d2691e",coral:"#ff7f50",cornflowerblue:"#6495ed",cornsilk:"#fff8dc",crimson:"#dc143c",cyan:"#00ffff",darkblue:"#00008b",darkcyan:"#008b8b",darkgoldenrod:"#b8860b",darkgray:"#a9a9a9",darkgreen:"#006400",darkgrey:"#a9a9a9",darkkhaki:"#bdb76b",darkmagenta:"#8b008b",darkolivegreen:"#556b2f",darkorange:"#ff8c00",darkorchid:"#9932cc",darkred:"#8b0000",darksalmon:"#e9967a",darkseagreen:"#8fbc8f",darkslateblue:"#483d8b",darkslategray:"#2f4f4f",darkslategrey:"#2f4f4f",darkturquoise:"#00ced1",darkviolet:"#9400d3",deeppink:"#ff1493",deepskyblue:"#00bfff",dimgray:"#696969",dimgrey:"#696969",dodgerblue:"#1e90ff",firebrick:"#b22222",floralwhite:"#fffaf0",forestgreen:"#228b22",fuchsia:"#ff00ff",gainsboro:"#dcdcdc",ghostwhite:"#f8f8ff",gold:"#ffd700",goldenrod:"#daa520",gray:"#808080",green:"#008000",greenyellow:"#adff2f",grey:"#808080",honeydew:"#f0fff0",hotpink:"#ff69b4",indianred:"#cd5c5c",indigo:"#4b0082",ivory:"#fffff0",khaki:"#f0e68c",laserlemon:"#ffff54",lavender:"#e6e6fa",lavenderblush:"#fff0f5",lawngreen:"#7cfc00",lemonchiffon:"#fffacd",lightblue:"#add8e6",lightcoral:"#f08080",lightcyan:"#e0ffff",lightgoldenrod:"#fafad2",lightgoldenrodyellow:"#fafad2",lightgray:"#d3d3d3",lightgreen:"#90ee90",lightgrey:"#d3d3d3",lightpink:"#ffb6c1",lightsalmon:"#ffa07a",lightseagreen:"#20b2aa",lightskyblue:"#87cefa",lightslategray:"#778899",lightslategrey:"#778899",lightsteelblue:"#b0c4de",lightyellow:"#ffffe0",lime:"#00ff00",limegreen:"#32cd32",linen:"#faf0e6",magenta:"#ff00ff",maroon:"#800000",maroon2:"#7f0000",maroon3:"#b03060",mediumaquamarine:"#66cdaa",mediumblue:"#0000cd",mediumorchid:"#ba55d3",mediumpurple:"#9370db",mediumseagreen:"#3cb371",mediumslateblue:"#7b68ee",mediumspringgreen:"#00fa9a",mediumturquoise:"#48d1cc",mediumvioletred:"#c71585",midnightblue:"#191970",mintcream:"#f5fffa",mistyrose:"#ffe4e1",moccasin:"#ffe4b5",navajowhite:"#ffdead",navy:"#000080",oldlace:"#fdf5e6",olive:"#808000",olivedrab:"#6b8e23",orange:"#ffa500",orangered:"#ff4500",orchid:"#da70d6",palegoldenrod:"#eee8aa",palegreen:"#98fb98",paleturquoise:"#afeeee",palevioletred:"#db7093",papayawhip:"#ffefd5",peachpuff:"#ffdab9",peru:"#cd853f",pink:"#ffc0cb",plum:"#dda0dd",powderblue:"#b0e0e6",purple:"#800080",purple2:"#7f007f",purple3:"#a020f0",rebeccapurple:"#663399",red:"#ff0000",rosybrown:"#bc8f8f",royalblue:"#4169e1",saddlebrown:"#8b4513",salmon:"#fa8072",sandybrown:"#f4a460",seagreen:"#2e8b57",seashell:"#fff5ee",sienna:"#a0522d",silver:"#c0c0c0",skyblue:"#87ceeb",slateblue:"#6a5acd",slategray:"#708090",slategrey:"#708090",snow:"#fffafa",springgreen:"#00ff7f",steelblue:"#4682b4",tan:"#d2b48c",teal:"#008080",thistle:"#d8bfd8",tomato:"#ff6347",turquoise:"#40e0d0",violet:"#ee82ee",wheat:"#f5deb3",white:"#ffffff",whitesmoke:"#f5f5f5",yellow:"#ffff00",yellowgreen:"#9acd32"},Jt=Ra;$.prototype.name=function(){let t=Qe(this._rgb,"rgb");for(let e of Object.keys(Jt))if(Jt[e]===t)return e.toLowerCase();return t};U.format.named=t=>{if(t=t.toLowerCase(),Jt[t])return Je(Jt[t]);throw new Error("unknown color name: "+t)};U.autodetect.push({p:5,test:(t,...e)=>{if(!e.length&&q(t)==="string"&&Jt[t.toLowerCase()])return"named"}});var Da=t=>{if(q(t)=="number"&&t>=0&&t<=16777215){let e=t>>16,r=t>>8&255,n=t&255;return[e,r,n,1]}throw new Error("unknown num color: "+t)},Ro=Da;var Ba=(...t)=>{let[e,r,n]=j(t,"rgb");return(e<<16)+(r<<8)+n},Do=Ba;$.prototype.num=function(){return Do(this._rgb)};K.num=(...t)=>new $(...t,"num");U.format.num=Ro;U.autodetect.push({p:5,test:(...t)=>{if(t.length===1&&q(t[0])==="number"&&t[0]>=0&&t[0]<=16777215)return"num"}});var{round:Bo}=Math;$.prototype.rgb=function(t=!0){return t===!1?this._rgb.slice(0,3):this._rgb.slice(0,3).map(Bo)};$.prototype.rgba=function(t=!0){return this._rgb.slice(0,4).map((e,r)=>r<3?t===!1?e:Bo(e):e)};K.rgb=(...t)=>new $(...t,"rgb");U.format.rgb=(...t)=>{let e=j(t,"rgba");return e[3]===void 0&&(e[3]=1),e};U.autodetect.push({p:3,test:(...t)=>{if(t=j(t,"rgba"),q(t)==="array"&&(t.length===3||t.length===4&&q(t[3])=="number"&&t[3]>=0&&t[3]<=1))return"rgb"}});var{log:sr}=Math,za=t=>{let e=t/100,r,n,s;return e<66?(r=255,n=e<6?0:-155.25485562709179-.44596950469579133*(n=e-2)+104.49216199393888*sr(n),s=e<20?0:-254.76935184120902+.8274096064007395*(s=e-10)+115.67994401066147*sr(s)):(r=351.97690566805693+.114206453784165*(r=e-55)-40.25366309332127*sr(r),n=325.4494125711974+.07943456536662342*(n=e-50)-28.0852963507957*sr(n),s=255),[r,n,s,1]},ir=za;var{round:Ia}=Math,Fa=(...t)=>{let e=j(t,"rgb"),r=e[0],n=e[2],s=1e3,o=4e4,i=.4,a;for(;o-s>i;){a=(o+s)*.5;let l=ir(a);l[2]/l[0]>=n/r?o=a:s=a}return Ia(a)},zo=Fa;$.prototype.temp=$.prototype.kelvin=$.prototype.temperature=function(){return zo(this._rgb)};K.temp=K.kelvin=K.temperature=(...t)=>new $(...t,"temp");U.format.temp=U.format.kelvin=U.format.temperature=ir;var{pow:ar,sign:ja}=Math,Ga=(...t)=>{t=j(t,"lab");let[e,r,n]=t,s=ar(e+.3963377774*r+.2158037573*n,3),o=ar(e-.1055613458*r-.0638541728*n,3),i=ar(e-.0894841775*r-1.291485548*n,3);return[255*an(4.0767416621*s-3.3077115913*o+.2309699292*i),255*an(-1.2684380046*s+2.6097574011*o-.3413193965*i),255*an(-.0041960863*s-.7034186147*o+1.707614701*i),t.length>3?t[3]:1]},lr=Ga;function an(t){let e=Math.abs(t);return e>.0031308?(ja(t)||1)*(1.055*ar(e,1/2.4)-.055):t*12.92}var{cbrt:ln,pow:Ha,sign:Va}=Math,qa=(...t)=>{let[e,r,n]=j(t,"rgb"),[s,o,i]=[cn(e/255),cn(r/255),cn(n/255)],a=ln(.4122214708*s+.5363325363*o+.0514459929*i),l=ln(.2119034982*s+.6806995451*o+.1073969566*i),c=ln(.0883024619*s+.2817188376*o+.6299787005*i);return[.2104542553*a+.793617785*l-.0040720468*c,1.9779984951*a-2.428592205*l+.4505937099*c,.0259040371*a+.7827717662*l-.808675766*c]},cr=qa;function cn(t){let e=Math.abs(t);return e<.04045?t/12.92:(Va(t)||1)*Ha((e+.055)/1.055,2.4)}$.prototype.oklab=function(){return cr(this._rgb)};K.oklab=(...t)=>new $(...t,"oklab");U.format.oklab=lr;U.autodetect.push({p:3,test:(...t)=>{if(t=j(t,"oklab"),q(t)==="array"&&t.length===3)return"oklab"}});var Ua=(...t)=>{t=j(t,"lch");let[e,r,n]=t,[s,o,i]=rr(e,r,n),[a,l,c]=lr(s,o,i);return[a,l,c,t.length>3?t[3]:1]},Io=Ua;var Ka=(...t)=>{let[e,r,n]=j(t,"rgb"),[s,o,i]=cr(e,r,n);return or(s,o,i)},Fo=Ka;$.prototype.oklch=function(){return Fo(this._rgb)};K.oklch=(...t)=>new $(...t,"oklch");U.format.oklch=Io;U.autodetect.push({p:3,test:(...t)=>{if(t=j(t,"oklch"),q(t)==="array"&&t.length===3)return"oklch"}});$.prototype.alpha=function(t,e=!1){return t!==void 0&&q(t)==="number"?e?(this._rgb[3]=t,this):new $([this._rgb[0],this._rgb[1],this._rgb[2],t],"rgb"):this._rgb[3]};$.prototype.clipped=function(){return this._rgb._clipped||!1};$.prototype.darken=function(t=1){let e=this,r=e.lab();return r[0]-=vt.Kn*t,new $(r,"lab").alpha(e.alpha(),!0)};$.prototype.brighten=function(t=1){return this.darken(-t)};$.prototype.darker=$.prototype.darken;$.prototype.brighter=$.prototype.brighten;$.prototype.get=function(t){let[e,r]=t.split("."),n=this[e]();if(r){let s=e.indexOf(r)-(e.substr(0,2)==="ok"?2:0);if(s>-1)return n[s];throw new Error(`unknown channel ${r} in mode ${e}`)}else return n};var{pow:Wa}=Math,Ya=1e-7,Za=20;$.prototype.luminance=function(t,e="rgb"){if(t!==void 0&&q(t)==="number"){if(t===0)return new $([0,0,0,this._rgb[3]],"rgb");if(t===1)return new $([255,255,255,this._rgb[3]],"rgb");let r=this.luminance(),n=Za,s=(i,a)=>{let l=i.interpolate(a,.5,e),c=l.luminance();return Math.abs(t-c)<Ya||!n--?l:c>t?s(i,l):s(l,a)},o=(r>t?s(new $([0,0,0]),this):s(this,new $([255,255,255]))).rgb();return new $([...o,this._rgb[3]])}return Ja(...this._rgb.slice(0,3))};var Ja=(t,e,r)=>(t=fn(t),e=fn(e),r=fn(r),.2126*t+.7152*e+.0722*r),fn=t=>(t/=255,t<=.03928?t/12.92:Wa((t+.055)/1.055,2.4));var lt={};var Xt=(t,e,r=.5,...n)=>{let s=n[0]||"lrgb";if(!lt[s]&&!n.length&&(s=Object.keys(lt)[0]),!lt[s])throw new Error(`interpolation mode ${s} is not defined`);return q(t)!=="object"&&(t=new $(t)),q(e)!=="object"&&(e=new $(e)),lt[s](t,e,r).alpha(t.alpha()+r*(e.alpha()-t.alpha()))};$.prototype.mix=$.prototype.interpolate=function(t,e=.5,...r){return Xt(this,t,e,...r)};$.prototype.premultiply=function(t=!1){let e=this._rgb,r=e[3];return t?(this._rgb=[e[0]*r,e[1]*r,e[2]*r,r],this):new $([e[0]*r,e[1]*r,e[2]*r,r],"rgb")};$.prototype.saturate=function(t=1){let e=this,r=e.lch();return r[1]+=vt.Kn*t,r[1]<0&&(r[1]=0),new $(r,"lch").alpha(e.alpha(),!0)};$.prototype.desaturate=function(t=1){return this.saturate(-t)};$.prototype.set=function(t,e,r=!1){let[n,s]=t.split("."),o=this[n]();if(s){let i=n.indexOf(s)-(n.substr(0,2)==="ok"?2:0);if(i>-1){if(q(e)=="string")switch(e.charAt(0)){case"+":o[i]+=+e;break;case"-":o[i]+=+e;break;case"*":o[i]*=+e.substr(1);break;case"/":o[i]/=+e.substr(1);break;default:o[i]=+e}else if(q(e)==="number")o[i]=e;else throw new Error("unsupported value for Color.set");let a=new $(o,n);return r?(this._rgb=a._rgb,this):a}throw new Error(`unknown channel ${s} in mode ${n}`)}else return o};$.prototype.tint=function(t=.5,...e){return Xt(this,"white",t,...e)};$.prototype.shade=function(t=.5,...e){return Xt(this,"black",t,...e)};var Xa=(t,e,r)=>{let n=t._rgb,s=e._rgb;return new $(n[0]+r*(s[0]-n[0]),n[1]+r*(s[1]-n[1]),n[2]+r*(s[2]-n[2]),"rgb")};lt.rgb=Xa;var{sqrt:un,pow:ke}=Math,Qa=(t,e,r)=>{let[n,s,o]=t._rgb,[i,a,l]=e._rgb;return new $(un(ke(n,2)*(1-r)+ke(i,2)*r),un(ke(s,2)*(1-r)+ke(a,2)*r),un(ke(o,2)*(1-r)+ke(l,2)*r),"rgb")};lt.lrgb=Qa;var tl=(t,e,r)=>{let n=t.lab(),s=e.lab();return new $(n[0]+r*(s[0]-n[0]),n[1]+r*(s[1]-n[1]),n[2]+r*(s[2]-n[2]),"lab")};lt.lab=tl;var Ot=(t,e,r,n)=>{let s,o;n==="hsl"?(s=t.hsl(),o=e.hsl()):n==="hsv"?(s=t.hsv(),o=e.hsv()):n==="hcg"?(s=t.hcg(),o=e.hcg()):n==="hsi"?(s=t.hsi(),o=e.hsi()):n==="lch"||n==="hcl"?(n="hcl",s=t.hcl(),o=e.hcl()):n==="oklch"&&(s=t.oklch().reverse(),o=e.oklch().reverse());let i,a,l,c,f,u;(n.substr(0,1)==="h"||n==="oklch")&&([i,l,f]=s,[a,c,u]=o);let p,d,h,m;return!isNaN(i)&&!isNaN(a)?(a>i&&a-i>180?m=a-(i+360):a<i&&i-a>180?m=a+360-i:m=a-i,d=i+r*m):isNaN(i)?isNaN(a)?d=Number.NaN:(d=a,(f==1||f==0)&&n!="hsv"&&(p=c)):(d=i,(u==1||u==0)&&n!="hsv"&&(p=l)),p===void 0&&(p=l+r*(c-l)),h=f+r*(u-f),n==="oklch"?new $([h,p,d],n):new $([d,p,h],n)};var jo=(t,e,r)=>Ot(t,e,r,"lch");lt.lch=jo;lt.hcl=jo;var el=(t,e,r)=>{let n=t.num(),s=e.num();return new $(n+r*(s-n),"num")};lt.num=el;var rl=(t,e,r)=>Ot(t,e,r,"hcg");lt.hcg=rl;var nl=(t,e,r)=>Ot(t,e,r,"hsi");lt.hsi=nl;var ol=(t,e,r)=>Ot(t,e,r,"hsl");lt.hsl=ol;var sl=(t,e,r)=>Ot(t,e,r,"hsv");lt.hsv=sl;var il=(t,e,r)=>{let n=t.oklab(),s=e.oklab();return new $(n[0]+r*(s[0]-n[0]),n[1]+r*(s[1]-n[1]),n[2]+r*(s[2]-n[2]),"oklab")};lt.oklab=il;var al=(t,e,r)=>Ot(t,e,r,"oklch");lt.oklch=al;var{pow:dn,sqrt:pn,PI:hn,cos:Go,sin:Ho,atan2:ll}=Math,Vo=(t,e="lrgb",r=null)=>{let n=t.length;r||(r=Array.from(new Array(n)).map(()=>1));let s=n/r.reduce(function(u,p){return u+p});if(r.forEach((u,p)=>{r[p]*=s}),t=t.map(u=>new $(u)),e==="lrgb")return cl(t,r);let o=t.shift(),i=o.get(e),a=[],l=0,c=0;for(let u=0;u<i.length;u++)if(i[u]=(i[u]||0)*r[0],a.push(isNaN(i[u])?0:r[0]),e.charAt(u)==="h"&&!isNaN(i[u])){let p=i[u]/180*hn;l+=Go(p)*r[0],c+=Ho(p)*r[0]}let f=o.alpha()*r[0];t.forEach((u,p)=>{let d=u.get(e);f+=u.alpha()*r[p+1];for(let h=0;h<i.length;h++)if(!isNaN(d[h]))if(a[h]+=r[p+1],e.charAt(h)==="h"){let m=d[h]/180*hn;l+=Go(m)*r[p+1],c+=Ho(m)*r[p+1]}else i[h]+=d[h]*r[p+1]});for(let u=0;u<i.length;u++)if(e.charAt(u)==="h"){let p=ll(c/a[u],l/a[u])/hn*180;for(;p<0;)p+=360;for(;p>=360;)p-=360;i[u]=p}else i[u]=i[u]/a[u];return f/=n,new $(i,e).alpha(f>.99999?1:f,!0)},cl=(t,e)=>{let r=t.length,n=[0,0,0,0];for(let s=0;s<t.length;s++){let o=t[s],i=e[s]/r,a=o._rgb;n[0]+=dn(a[0],2)*i,n[1]+=dn(a[1],2)*i,n[2]+=dn(a[2],2)*i,n[3]+=a[3]*i}return n[0]=pn(n[0]),n[1]=pn(n[1]),n[2]=pn(n[2]),n[3]>.9999999&&(n[3]=1),new $(ae(n))};var{pow:fl}=Math;function le(t){let e="rgb",r=K("#ccc"),n=0,s=[0,1],o=[],i=[0,0],a=!1,l=[],c=!1,f=0,u=1,p=!1,d={},h=!0,m=1,b=function(C){if(C=C||["#fff","#000"],C&&q(C)==="string"&&K.brewer&&K.brewer[C.toLowerCase()]&&(C=K.brewer[C.toLowerCase()]),q(C)==="array"){C.length===1&&(C=[C[0],C[0]]),C=C.slice(0);for(let D=0;D<C.length;D++)C[D]=K(C[D]);o.length=0;for(let D=0;D<C.length;D++)o.push(D/(C.length-1))}return N(),l=C},g=function(C){if(a!=null){let D=a.length-1,F=0;for(;F<D&&C>=a[F];)F++;return F-1}return 0},w=C=>C,L=C=>C,E=function(C,D){let F,B;if(D==null&&(D=!1),isNaN(C)||C===null)return r;D?B=C:a&&a.length>2?B=g(C)/(a.length-2):u!==f?B=(C-f)/(u-f):B=1,B=L(B),D||(B=w(B)),m!==1&&(B=fl(B,m)),B=i[0]+B*(1-i[0]-i[1]),B=Ht(B,0,1);let J=Math.floor(B*1e4);if(h&&d[J])F=d[J];else{if(q(l)==="array")for(let W=0;W<o.length;W++){let X=o[W];if(B<=X){F=l[W];break}if(B>=X&&W===o.length-1){F=l[W];break}if(B>X&&B<o[W+1]){B=(B-X)/(o[W+1]-X),F=K.interpolate(l[W],l[W+1],B,e);break}}else q(l)==="function"&&(F=l(B));h&&(d[J]=F)}return F};var N=()=>d={};b(t);let R=function(C){let D=K(E(C));return c&&D[c]?D[c]():D};return R.classes=function(C){if(C!=null){if(q(C)==="array")a=C,s=[C[0],C[C.length-1]];else{let D=K.analyze(s);C===0?a=[D.min,D.max]:a=K.limits(D,"e",C)}return R}return a},R.domain=function(C){if(!arguments.length)return s;f=C[0],u=C[C.length-1],o=[];let D=l.length;if(C.length===D&&f!==u)for(let F of Array.from(C))o.push((F-f)/(u-f));else{for(let F=0;F<D;F++)o.push(F/(D-1));if(C.length>2){let F=C.map((J,W)=>W/(C.length-1)),B=C.map(J=>(J-f)/(u-f));B.every((J,W)=>F[W]===J)||(L=J=>{if(J<=0||J>=1)return J;let W=0;for(;J>=B[W+1];)W++;let X=(J-B[W])/(B[W+1]-B[W]);return F[W]+X*(F[W+1]-F[W])})}}return s=[f,u],R},R.mode=function(C){return arguments.length?(e=C,N(),R):e},R.range=function(C,D){return b(C,D),R},R.out=function(C){return c=C,R},R.spread=function(C){return arguments.length?(n=C,R):n},R.correctLightness=function(C){return C==null&&(C=!0),p=C,N(),p?w=function(D){let F=E(0,!0).lab()[0],B=E(1,!0).lab()[0],J=F>B,W=E(D,!0).lab()[0],X=F+(B-F)*D,ct=W-X,ut=0,at=1,rt=20;for(;Math.abs(ct)>.01&&rt-- >0;)(function(){return J&&(ct*=-1),ct<0?(ut=D,D+=(at-D)*.5):(at=D,D+=(ut-D)*.5),W=E(D,!0).lab()[0],ct=W-X})();return D}:w=D=>D,R},R.padding=function(C){return C!=null?(q(C)==="number"&&(C=[C,C]),i=C,R):i},R.colors=function(C,D){arguments.length<2&&(D="hex");let F=[];if(arguments.length===0)F=l.slice(0);else if(C===1)F=[R(.5)];else if(C>1){let B=s[0],J=s[1]-B;F=ul(0,C,!1).map(W=>R(B+W/(C-1)*J))}else{t=[];let B=[];if(a&&a.length>2)for(let J=1,W=a.length,X=1<=W;X?J<W:J>W;X?J++:J--)B.push((a[J-1]+a[J])*.5);else B=s;F=B.map(J=>R(J))}return K[D]&&(F=F.map(B=>B[D]())),F},R.cache=function(C){return C!=null?(h=C,R):h},R.gamma=function(C){return C!=null?(m=C,R):m},R.nodata=function(C){return C!=null?(r=K(C),R):r},R}function ul(t,e,r){let n=[],s=t<e,o=r?s?e+1:e-1:e;for(let i=t;s?i<o:i>o;s?i++:i--)n.push(i);return n}var dl=function(t){let e=[1,1];for(let r=1;r<t;r++){let n=[1];for(let s=1;s<=e.length;s++)n[s]=(e[s]||0)+e[s-1];e=n}return e},pl=function(t){let e,r,n,s;if(t=t.map(o=>new $(o)),t.length===2)[r,n]=t.map(o=>o.lab()),e=function(o){let i=[0,1,2].map(a=>r[a]+o*(n[a]-r[a]));return new $(i,"lab")};else if(t.length===3)[r,n,s]=t.map(o=>o.lab()),e=function(o){let i=[0,1,2].map(a=>(1-o)*(1-o)*r[a]+2*(1-o)*o*n[a]+o*o*s[a]);return new $(i,"lab")};else if(t.length===4){let o;[r,n,s,o]=t.map(i=>i.lab()),e=function(i){let a=[0,1,2].map(l=>(1-i)*(1-i)*(1-i)*r[l]+3*(1-i)*(1-i)*i*n[l]+3*(1-i)*i*i*s[l]+i*i*i*o[l]);return new $(a,"lab")}}else if(t.length>=5){let o,i,a;o=t.map(l=>l.lab()),a=t.length-1,i=dl(a),e=function(l){let c=1-l,f=[0,1,2].map(u=>o.reduce((p,d,h)=>p+i[h]*c**(a-h)*l**h*d[u],0));return new $(f,"lab")}}else throw new RangeError("No point in running bezier with only one color.");return e},qo=t=>{let e=pl(t);return e.scale=()=>le(e),e};var It=(t,e,r)=>{if(!It[r])throw new Error("unknown blend mode "+r);return It[r](t,e)},Qt=t=>(e,r)=>{let n=K(r).rgb(),s=K(e).rgb();return K.rgb(t(n,s))},te=t=>(e,r)=>{let n=[];return n[0]=t(e[0],r[0]),n[1]=t(e[1],r[1]),n[2]=t(e[2],r[2]),n},hl=t=>t,ml=(t,e)=>t*e/255,gl=(t,e)=>t>e?e:t,bl=(t,e)=>t>e?t:e,yl=(t,e)=>255*(1-(1-t/255)*(1-e/255)),_l=(t,e)=>e<128?2*t*e/255:255*(1-2*(1-t/255)*(1-e/255)),xl=(t,e)=>255*(1-(1-e/255)/(t/255)),kl=(t,e)=>t===255?255:(t=255*(e/255)/(1-t/255),t>255?255:t);It.normal=Qt(te(hl));It.multiply=Qt(te(ml));It.screen=Qt(te(yl));It.overlay=Qt(te(_l));It.darken=Qt(te(gl));It.lighten=Qt(te(bl));It.dodge=Qt(te(kl));It.burn=Qt(te(xl));var Uo=It;var{pow:wl,sin:Ml,cos:Sl}=Math;function Ko(t=300,e=-1.5,r=1,n=1,s=[0,1]){let o=0,i;q(s)==="array"?i=s[1]-s[0]:(i=0,s=[s,s]);let a=function(l){let c=Pt*((t+120)/360+e*l),f=wl(s[0]+i*l,n),p=(o!==0?r[0]+l*o:r)*f*(1-f)/2,d=Sl(c),h=Ml(c),m=f+p*(-.14861*d+1.78277*h),b=f+p*(-.29227*d-.90649*h),g=f+p*(1.97294*d);return K(ae([m*255,b*255,g*255,1]))};return a.start=function(l){return l==null?t:(t=l,a)},a.rotations=function(l){return l==null?e:(e=l,a)},a.gamma=function(l){return l==null?n:(n=l,a)},a.hue=function(l){return l==null?r:(r=l,q(r)==="array"?(o=r[1]-r[0],o===0&&(r=r[1])):o=0,a)},a.lightness=function(l){return l==null?s:(q(l)==="array"?(s=l,i=l[1]-l[0]):(s=[l,l],i=0),a)},a.scale=()=>K.scale(a),a.hue(r),a}var vl="0123456789abcdef",{floor:Cl,random:Al}=Math,Wo=()=>{let t="#";for(let e=0;e<6;e++)t+=vl.charAt(Cl(Al()*16));return new $(t,"hex")};var{log:Yo,pow:$l,floor:Nl,abs:El}=Math;function mn(t,e=null){let r={min:Number.MAX_VALUE,max:Number.MAX_VALUE*-1,sum:0,values:[],count:0};return q(t)==="object"&&(t=Object.values(t)),t.forEach(n=>{e&&q(n)==="object"&&(n=n[e]),n!=null&&!isNaN(n)&&(r.values.push(n),r.sum+=n,n<r.min&&(r.min=n),n>r.max&&(r.max=n),r.count+=1)}),r.domain=[r.min,r.max],r.limits=(n,s)=>gn(r,n,s),r}function gn(t,e="equal",r=7){q(t)=="array"&&(t=mn(t));let{min:n,max:s}=t,o=t.values.sort((a,l)=>a-l);if(r===1)return[n,s];let i=[];if(e.substr(0,1)==="c"&&(i.push(n),i.push(s)),e.substr(0,1)==="e"){i.push(n);for(let a=1;a<r;a++)i.push(n+a/r*(s-n));i.push(s)}else if(e.substr(0,1)==="l"){if(n<=0)throw new Error("Logarithmic scales are only possible for values > 0");let a=Math.LOG10E*Yo(n),l=Math.LOG10E*Yo(s);i.push(n);for(let c=1;c<r;c++)i.push($l(10,a+c/r*(l-a)));i.push(s)}else if(e.substr(0,1)==="q"){i.push(n);for(let a=1;a<r;a++){let l=(o.length-1)*a/r,c=Nl(l);if(c===l)i.push(o[c]);else{let f=l-c;i.push(o[c]*(1-f)+o[c+1]*f)}}i.push(s)}else if(e.substr(0,1)==="k"){let a,l=o.length,c=new Array(l),f=new Array(r),u=!0,p=0,d=null;d=[],d.push(n);for(let b=1;b<r;b++)d.push(n+b/r*(s-n));for(d.push(s);u;){for(let g=0;g<r;g++)f[g]=0;for(let g=0;g<l;g++){let w=o[g],L=Number.MAX_VALUE,E;for(let N=0;N<r;N++){let R=El(d[N]-w);R<L&&(L=R,E=N),f[E]++,c[g]=E}}let b=new Array(r);for(let g=0;g<r;g++)b[g]=null;for(let g=0;g<l;g++)a=c[g],b[a]===null?b[a]=o[g]:b[a]+=o[g];for(let g=0;g<r;g++)b[g]*=1/f[g];u=!1;for(let g=0;g<r;g++)if(b[g]!==d[g]){u=!0;break}d=b,p++,p>200&&(u=!1)}let h={};for(let b=0;b<r;b++)h[b]=[];for(let b=0;b<l;b++)a=c[b],h[a].push(o[b]);let m=[];for(let b=0;b<r;b++)m.push(h[b][0]),m.push(h[b][h[b].length-1]);m=m.sort((b,g)=>b-g),i.push(m[0]);for(let b=1;b<m.length;b+=2){let g=m[b];!isNaN(g)&&i.indexOf(g)===-1&&i.push(g)}}return i}var Zo=(t,e)=>{t=new $(t),e=new $(e);let r=t.luminance(),n=e.luminance();return r>n?(r+.05)/(n+.05):(n+.05)/(r+.05)};var{sqrt:Kt,pow:kt,min:Ll,max:Tl,atan2:Jo,abs:Xo,cos:fr,sin:Qo,exp:Pl,PI:ts}=Math;function es(t,e,r=1,n=1,s=1){var o=function(G){return 360*G/(2*ts)},i=function(G){return 2*ts*G/360};t=new $(t),e=new $(e);let[a,l,c]=Array.from(t.lab()),[f,u,p]=Array.from(e.lab()),d=(a+f)/2,h=Kt(kt(l,2)+kt(c,2)),m=Kt(kt(u,2)+kt(p,2)),b=(h+m)/2,g=.5*(1-Kt(kt(b,7)/(kt(b,7)+kt(25,7)))),w=l*(1+g),L=u*(1+g),E=Kt(kt(w,2)+kt(c,2)),N=Kt(kt(L,2)+kt(p,2)),R=(E+N)/2,C=o(Jo(c,w)),D=o(Jo(p,L)),F=C>=0?C:C+360,B=D>=0?D:D+360,J=Xo(F-B)>180?(F+B+360)/2:(F+B)/2,W=1-.17*fr(i(J-30))+.24*fr(i(2*J))+.32*fr(i(3*J+6))-.2*fr(i(4*J-63)),X=B-F;X=Xo(X)<=180?X:B<=F?X+360:X-360,X=2*Kt(E*N)*Qo(i(X)/2);let ct=f-a,ut=N-E,at=1+.015*kt(d-50,2)/Kt(20+kt(d-50,2)),rt=1+.045*R,gt=1+.015*R*W,wt=30*Pl(-kt((J-275)/25,2)),Gt=-(2*Kt(kt(R,7)/(kt(R,7)+kt(25,7))))*Qo(2*i(wt)),pe=Kt(kt(ct/(r*at),2)+kt(ut/(n*rt),2)+kt(X/(s*gt),2)+Gt*(ut/(n*rt))*(X/(s*gt)));return Tl(0,Ll(100,pe))}function rs(t,e,r="lab"){t=new $(t),e=new $(e);let n=t.get(r),s=e.get(r),o=0;for(let i in n){let a=(n[i]||0)-(s[i]||0);o+=a*a}return Math.sqrt(o)}var ns=(...t)=>{try{return new $(...t),!0}catch{return!1}};var os={cool(){return le([K.hsl(180,1,.9),K.hsl(250,.7,.4)])},hot(){return le(["#000","#f00","#ff0","#fff"],[0,.25,.75,1]).mode("rgb")}};var ur={OrRd:["#fff7ec","#fee8c8","#fdd49e","#fdbb84","#fc8d59","#ef6548","#d7301f","#b30000","#7f0000"],PuBu:["#fff7fb","#ece7f2","#d0d1e6","#a6bddb","#74a9cf","#3690c0","#0570b0","#045a8d","#023858"],BuPu:["#f7fcfd","#e0ecf4","#bfd3e6","#9ebcda","#8c96c6","#8c6bb1","#88419d","#810f7c","#4d004b"],Oranges:["#fff5eb","#fee6ce","#fdd0a2","#fdae6b","#fd8d3c","#f16913","#d94801","#a63603","#7f2704"],BuGn:["#f7fcfd","#e5f5f9","#ccece6","#99d8c9","#66c2a4","#41ae76","#238b45","#006d2c","#00441b"],YlOrBr:["#ffffe5","#fff7bc","#fee391","#fec44f","#fe9929","#ec7014","#cc4c02","#993404","#662506"],YlGn:["#ffffe5","#f7fcb9","#d9f0a3","#addd8e","#78c679","#41ab5d","#238443","#006837","#004529"],Reds:["#fff5f0","#fee0d2","#fcbba1","#fc9272","#fb6a4a","#ef3b2c","#cb181d","#a50f15","#67000d"],RdPu:["#fff7f3","#fde0dd","#fcc5c0","#fa9fb5","#f768a1","#dd3497","#ae017e","#7a0177","#49006a"],Greens:["#f7fcf5","#e5f5e0","#c7e9c0","#a1d99b","#74c476","#41ab5d","#238b45","#006d2c","#00441b"],YlGnBu:["#ffffd9","#edf8b1","#c7e9b4","#7fcdbb","#41b6c4","#1d91c0","#225ea8","#253494","#081d58"],Purples:["#fcfbfd","#efedf5","#dadaeb","#bcbddc","#9e9ac8","#807dba","#6a51a3","#54278f","#3f007d"],GnBu:["#f7fcf0","#e0f3db","#ccebc5","#a8ddb5","#7bccc4","#4eb3d3","#2b8cbe","#0868ac","#084081"],Greys:["#ffffff","#f0f0f0","#d9d9d9","#bdbdbd","#969696","#737373","#525252","#252525","#000000"],YlOrRd:["#ffffcc","#ffeda0","#fed976","#feb24c","#fd8d3c","#fc4e2a","#e31a1c","#bd0026","#800026"],PuRd:["#f7f4f9","#e7e1ef","#d4b9da","#c994c7","#df65b0","#e7298a","#ce1256","#980043","#67001f"],Blues:["#f7fbff","#deebf7","#c6dbef","#9ecae1","#6baed6","#4292c6","#2171b5","#08519c","#08306b"],PuBuGn:["#fff7fb","#ece2f0","#d0d1e6","#a6bddb","#67a9cf","#3690c0","#02818a","#016c59","#014636"],Viridis:["#440154","#482777","#3f4a8a","#31678e","#26838f","#1f9d8a","#6cce5a","#b6de2b","#fee825"],Spectral:["#9e0142","#d53e4f","#f46d43","#fdae61","#fee08b","#ffffbf","#e6f598","#abdda4","#66c2a5","#3288bd","#5e4fa2"],RdYlGn:["#a50026","#d73027","#f46d43","#fdae61","#fee08b","#ffffbf","#d9ef8b","#a6d96a","#66bd63","#1a9850","#006837"],RdBu:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#f7f7f7","#d1e5f0","#92c5de","#4393c3","#2166ac","#053061"],PiYG:["#8e0152","#c51b7d","#de77ae","#f1b6da","#fde0ef","#f7f7f7","#e6f5d0","#b8e186","#7fbc41","#4d9221","#276419"],PRGn:["#40004b","#762a83","#9970ab","#c2a5cf","#e7d4e8","#f7f7f7","#d9f0d3","#a6dba0","#5aae61","#1b7837","#00441b"],RdYlBu:["#a50026","#d73027","#f46d43","#fdae61","#fee090","#ffffbf","#e0f3f8","#abd9e9","#74add1","#4575b4","#313695"],BrBG:["#543005","#8c510a","#bf812d","#dfc27d","#f6e8c3","#f5f5f5","#c7eae5","#80cdc1","#35978f","#01665e","#003c30"],RdGy:["#67001f","#b2182b","#d6604d","#f4a582","#fddbc7","#ffffff","#e0e0e0","#bababa","#878787","#4d4d4d","#1a1a1a"],PuOr:["#7f3b08","#b35806","#e08214","#fdb863","#fee0b6","#f7f7f7","#d8daeb","#b2abd2","#8073ac","#542788","#2d004b"],Set2:["#66c2a5","#fc8d62","#8da0cb","#e78ac3","#a6d854","#ffd92f","#e5c494","#b3b3b3"],Accent:["#7fc97f","#beaed4","#fdc086","#ffff99","#386cb0","#f0027f","#bf5b17","#666666"],Set1:["#e41a1c","#377eb8","#4daf4a","#984ea3","#ff7f00","#ffff33","#a65628","#f781bf","#999999"],Set3:["#8dd3c7","#ffffb3","#bebada","#fb8072","#80b1d3","#fdb462","#b3de69","#fccde5","#d9d9d9","#bc80bd","#ccebc5","#ffed6f"],Dark2:["#1b9e77","#d95f02","#7570b3","#e7298a","#66a61e","#e6ab02","#a6761d","#666666"],Paired:["#a6cee3","#1f78b4","#b2df8a","#33a02c","#fb9a99","#e31a1c","#fdbf6f","#ff7f00","#cab2d6","#6a3d9a","#ffff99","#b15928"],Pastel2:["#b3e2cd","#fdcdac","#cbd5e8","#f4cae4","#e6f5c9","#fff2ae","#f1e2cc","#cccccc"],Pastel1:["#fbb4ae","#b3cde3","#ccebc5","#decbe4","#fed9a6","#ffffcc","#e5d8bd","#fddaec","#f2f2f2"]};for(let t of Object.keys(ur))ur[t.toLowerCase()]=ur[t];var ss=ur;Object.assign(K,{average:Vo,bezier:qo,blend:Uo,cubehelix:Ko,mix:Xt,interpolate:Xt,random:Wo,scale:le,analyze:mn,contrast:Zo,deltaE:es,distance:rs,limits:gn,valid:ns,scales:os,input:U,colors:Jt,brewer:ss});var ot=K;var bn=t=>typeof t=="number"&&Number.isFinite(t);function Te(t,e){if(!Array.isArray(t)||!e)return[];let r=[],n=[],s=-1/0,o=()=>{n.length&&r.push(n),n=[]};for(let i of t){let a=i?.[e.x],l=i?.[e.y];if(bn(a)){if(a<=s)return[];s=a}if(!bn(a)||!bn(l)||l<0){o();continue}n.push({x:a,density:l})}return o(),r}function Ol(t,e,r){if(!e)return[];let n=0;for(let i of t)for(let a of i)n=Math.max(n,a.density);let s=e.density_max??n;if(!(s>0)||!(n>0))return[];let o=[];for(let i of t){let a=r(i[0].x)>r(i.at(-1).x)?[...i].reverse():i,l=[],c=()=>{if(l.length>1){let f=l[0].x,u=l.at(-1).x-f;u>0&&o.push({left:f,width:u,stops:l.map(p=>({offset:(p.x-f)/u*100,alpha:p.alpha}))})}l=[]};for(let f=1;f<a.length;f++){let u=a[f-1],p=a[f],d=r(u.x),h=r(p.x);if(d==null||h==null||!(h>d)){c();continue}let m=Math.max(0,d),b=Math.min(100,h);if(!(b>m))continue;let g=w=>{let L=(w-d)/(h-d);return Math.min(1,(u.density*(1-L)+p.density*L)/s)};if(l.length||l.push({x:m,alpha:g(m)}),u.density<s&&p.density>s||u.density>s&&p.density<s){let w=d+(s-u.density)/(p.density-u.density)*(h-d);w>m&&w<b&&l.push({x:w,alpha:1})}l.push({x:b,alpha:g(b)})}c()}return o}function is(t,e,r,n,s=()=>({})){let o=t.distribution,i=Ol(Te(e[t.source],o),o,r);if(!i.length)return null;let a=y("div",{class:"et-mark et-mark-distribution","aria-hidden":"true",style:{height:`${o.height*100}%`}});for(let l of i){let c=l.stops.map(f=>`rgba(0, 0, 0, ${f.alpha}) ${f.offset}%`).join(", ");a.append(y("div",{class:"et-density-band-run",style:{left:`${l.left}%`,width:`${l.width}%`,backgroundColor:n,...s(l),maskImage:`linear-gradient(to right, ${c})`}}))}return a}function bt(t){return t==null||t===""||!Number.isFinite(Number(t))?null:Number(t)}function yn(t){return t&&typeof t=="object"?t.value??t.x??t.y:t}function dr(t,e){let r=1/0,n=-1/0,s=i=>{let a=bt(i);a==null||t.scale?.transform==="log"&&a<=0||(r=Math.min(r,a),n=Math.max(n,a))},o=t.encodings.filter(i=>i.kind==="stacked_bar");for(let i of e)if(!(i.render_type&&i.render_type!=="cell_data")){if(o.length){let a=o.map(f=>Math.max(0,bt(i[f.source])??0)),l=a.reduce((f,u)=>f+u,0),c=o.findIndex(f=>f.source===o[0].diverge_at);if(t.scale?.normalize==="percent")s(c>=0?-100:0),s(100);else if(c>=0){let f=a.slice(0,c).reduce((d,h)=>d+h,a[c]/2),u=a.slice(c+1).reduce((d,h)=>d+h,a[c]/2),p=Math.max(f,u);s(-p),s(p)}else s(0),s(l)}for(let a of t.encodings){let l=i[a.source];if(a.kind!=="stacked_bar")if(a.kind==="points")if(a.sources)for(let c of a.sources)s(i[c]);else for(let c of Array.isArray(l)?l:[])s(yn(c));else if(a.kind==="distribution")for(let c of Te(l,a.distribution))for(let f of c)s(f.x);else if(a.kind==="strip"){for(let c of Array.isArray(l)?l:[])if(!(!c||typeof c!="object"))for(let f of["start","position","end","finish"])s(c[f])}else{for(let c of[a.source,a.high,...Object.values(a.parts||{})])s(i[c]);for(let c of a.outliers&&Array.isArray(i[a.outliers])?i[a.outliers]:[])s(c)}}}return r===1/0?null:{min:r,max:n}}var Pe=["#dbeafe","#1e40af"],Rl={green:["#f0fdf4","#16a34a"],blue:["#eff6ff","#2563eb"],red:["#fef2f2","#dc2626"],orange:["#fff7ed","#ea580c"],purple:["#faf5ff","#9333ea"],grey:["#f8fafc","#334155"],gray:["#f8fafc","#334155"]},Dl={viridis:["#440154","#472d7b","#3b528b","#2c728e","#21918c","#28ae80","#5ec962","#addc30","#fde725"],magma:["#000004","#1d1147","#51127c","#832681","#b73779","#e75263","#fc8961","#fec488","#fcfdbf"],plasma:["#0d0887","#4c02a1","#7e03a8","#aa2395","#cc4778","#e66c5c","#f89540","#fdc527","#f0f921"],inferno:["#000004","#210c4a","#57106e","#8a226a","#bc3754","#e45a31","#f98e09","#f9cb35","#fcffa4"],cividis:["#00224e","#1a386f","#434e6c","#61656f","#7d7c78","#9b9476","#bcae6c","#dec958","#fee838"],blues:["#f7fbff","#deebf7","#c6dbef","#9dcae1","#6aaed6","#4191c6","#2070b4","#08509b","#08306b"],reds:["#fff5f0","#fee0d2","#fcbba1","#fc9272","#fb694a","#ee3a2c","#ca181d","#a30f15","#67000d"],greens:["#f7fcf5","#e5f5e0","#c7e9c0","#a0d99b","#73c476","#40aa5d","#228a44","#006c2c","#00441b"],greys:["#ffffff","#f0f0f0","#d9d9d9","#bdbdbd","#959595","#727272","#515151","#242424","#000000"],oranges:["#fff5eb","#fee6ce","#fdd0a2","#fdae6a","#fd8c3b","#f16813","#d84801","#a53603","#7f2704"],purples:["#fcfbfd","#efedf5","#dadaeb","#bcbddc","#9e9ac8","#807cba","#6950a3","#53268f","#3f007d"],bugn:["#f7fcfd","#e5f5f9","#ccece6","#98d8c9","#65c2a3","#40ad75","#228a44","#006c2c","#00441b"],bupu:["#f7fcfd","#e0ecf4","#bfd3e6","#9ebcda","#8c95c6","#8c6ab1","#88409c","#800f7b","#4d004b"],gnbu:["#f7fcf0","#e0f3db","#ccebc5","#a7ddb5","#7accc4","#4db2d3","#2a8bbe","#0867ab","#084081"],orrd:["#fff7ec","#fee8c8","#fdd49e","#fdba83","#fc8c59","#ef6447","#d62f1e","#b20000","#7f0000"],pubu:["#fff7fb","#ece7f2","#d0d1e6","#a5bddb","#73a9cf","#358fc0","#056faf","#04598c","#023858"],rdpu:["#fff7f3","#fde0dd","#fcc5c0","#fa9eb5","#f767a1","#dc3397","#ad017e","#790177","#49006a"],ylgn:["#ffffe5","#f7fcb9","#d9f0a3","#acdd8e","#77c679","#40aa5c","#228343","#006737","#004529"],ylgnbu:["#ffffd9","#edf8b1","#c6e9b4","#7ecdbb","#40b5c4","#1d90c0","#225da8","#243392","#081d58"],ylorbr:["#ffffe5","#fff7bc","#fee390","#fec34f","#fe9829","#eb6f14","#cb4b02","#983404","#662506"],ylorrd:["#ffffcc","#ffeda0","#fed976","#feb24c","#fd8c3c","#fc4d2a","#e2191c","#bb0026","#800026"],rdbu:["#67001f","#bb2a34","#e58368","#fbceb7","#f6f7f7","#c0dceb","#68abd0","#2870b1","#053061"],rdylbu:["#a50026","#de402e","#f98e52","#fed485","#feffc0","#d1ecf4","#8ec2dc","#4f81ba","#313695"],rdylgn:["#a50026","#de402e","#f98e52","#fed481","#feffbe","#cbe982","#84ca66","#2aa054","#006837"],coolwarm:["#3b4cc0","#6282ea","#8db0fe","#b9d0f9","#dddcdc","#f5c4ac","#f4987a","#dd5f4b","#b40426"],bwr:["#0000ff","#4040ff","#8080ff","#c0c0ff","#fffefe","#ffbebe","#ff7e7e","#ff3e3e","#ff0000"],spectral:["#9e0142","#dd4a4c","#f98e52","#fed481","#ffffbe","#d6ee9b","#86cfa5","#3d95b8","#5e4fa2"],piyg:["#8e0152","#cb3289","#e897c4","#fad6ea","#f7f7f6","#d9f0bc","#9acd61","#589b28","#276419"],prgn:["#40004b","#7f3c8d","#ae8bbd","#dec9e2","#f6f7f6","#cbeac5","#7ec37f","#298440","#00441b"],brbg:["#543005","#995d13","#cfa256","#f1dfb3","#f4f5f5","#b4e2db","#58b0a7","#0c7169","#003c30"]},Oe={...Rl,...Dl},pr=[["tab:blue","#1f77b4"],["tab:orange","#ff7f0e"],["tab:green","#2ca02c"],["tab:red","#d62728"],["tab:purple","#9467bd"],["tab:brown","#8c564b"],["tab:pink","#e377c2"],["tab:gray","#7f7f7f"],["tab:olive","#bcbd22"],["tab:cyan","#17becf"]],ls={...Object.fromEntries(pr),b:"#0000ff",g:"#008000",r:"#ff0000",c:"#00bfbf",m:"#bf00bf",y:"#bfbf00",k:"#000000",w:"#ffffff"};pr.forEach(([,t],e)=>{ls[`c${e}`]=t});function Y(t){return typeof t!="string"?t:ls[t.toLowerCase()]??t}var cs=new WeakMap;function mr(t,e){cs.set(t,e)}function Nt(t,e){return cs.get(e)?.(t)??Y(t)}function fs(t,e){return!t||typeof t!="object"||Array.isArray(t)||typeof t.color!="string"?null:gr(Nt(t.color.trim(),e))}function gr(t){return typeof t=="string"&&us(document,t)?t:null}var as=new WeakMap;function us(t,e){let r=as.get(t);return r||(r=t.createElement("span").style,as.set(t,r)),r.backgroundColor="",r.backgroundColor=e,r.backgroundColor}function Ft(t,e){if(e==null||e==="")return t.style.removeProperty("--et-cell-fill"),!0;let r=us(t.ownerDocument,Y(e));return r?(t.style.setProperty("--et-cell-fill",r),!0):!1}function hr(t){return typeof t!="string"?Array.isArray(t)?t.map(Y):t:Oe[t.toLowerCase()]}function br(t,e="tab10"){if(t<=0)return[];if(e==null||e==="tab10")return Array.from({length:t},(n,s)=>pr[s%pr.length][1]);let r=hr(e);return r?.length?r.length===1?Array(t).fill(r[0]):ot.scale(r).mode("lab").colors(t):Array(t).fill(Y("C0"))}function ds(t){try{return ot(t),!0}catch{return!1}}function Bl(t){if(!Array.isArray(t)||t.length<2)return null;let e=t.filter(s=>s&&typeof s.value=="number"&&isFinite(s.value)&&typeof s.color=="string"&&ds(Y(s.color)));if(e.length<2)return null;let r=[...e].sort((s,o)=>s.value-o.value),n=[];for(let s of r)(n.length===0||s.value>n[n.length-1].value)&&n.push(s);return n.length>=2?n:null}function _n(t){for(let e=1;e<t.length;e++)if(!(t[e]>t[e-1]))return!1;return!0}function zl(t,e,r,n){let s=n.length,o=(s-1)/2;if(r>t&&r<e){let l=new Array(s);for(let c=0;c<s;c++)c<o?l[c]=t+c/o*(r-t):c>o?l[c]=r+(c-o)/(s-1-o)*(e-r):l[c]=r;return _n(l)?{palette:n,domain:l,midpoint:r}:null}if(r<=t){let l=n.slice(Math.floor(o));if(l.length<2)return null;let c=l.map((f,u)=>r+u/(l.length-1)*(e-r));return _n(c)?{palette:l,domain:c,midpoint:null}:null}let i=n.slice(0,Math.ceil(o)+1);if(i.length<2)return null;let a=i.map((l,c)=>t+c/(i.length-1)*(r-t));return _n(a)?{palette:i,domain:a,midpoint:null}:null}function Wt(t,e){let{colorPalette:r,defaultColorScale:n=Pe,mode:s="lch",min:o,max:i,midpoint:a,colorStops:l}=e,c=Bl(l);if(c){let C=c.map(B=>B.color),D=c.map(B=>B.value);return{scale:ot.scale(C).domain(D).mode(s).cache(!1),kind:"stops",colorPalette:C,minValue:D[0],maxValue:D[D.length-1],domain:D,midpoint:null}}let f=t.filter(C=>!isNaN(C)&&isFinite(C)),u=typeof o=="number"&&isFinite(o),p=typeof i=="number"&&isFinite(i);if(f.length===0&&!(u&&p))return null;let d=u?o:Math.min(...f),h=p?i:Math.max(...f);d<h||(d===h?h=d+1:[d,h]=[h,d]);let m;if(r&&r.length>0){let C=(hr(r)||[]).filter(ds);C.length>=2?m=C:C.length===1?m=[n[0]??"#ffffff",C[0]]:m=n}else m=n;let g=typeof a=="number"&&isFinite(a)&&m.length>=3,w=m,L=[d,h],E=null,N="linear";if(g){let C=zl(d,h,a,m);C&&(w=C.palette,L=C.domain,E=C.midpoint,N="diverging")}return{scale:ot.scale(w).domain(L).mode(s),kind:N,colorPalette:w,minValue:d,maxValue:h,domain:L,midpoint:E}}function ce(t,e){return!isFinite(t)||isNaN(t)?e.colorPalette[0]:e.scale(e.project?e.project(t):t).hex()}function ee(t,e="#ffffff",r=1){let n=ot(Y(t)),s=n.alpha()*r;if(s>=1)return n.alpha(1);let o=ot.valid(Y(e))?ot(Y(e)).alpha(1):ot("white");return ot.mix(o,n.alpha(1),Math.max(0,s),"rgb")}function we(t,e){try{let r=ot(Y(t)),n=ee(r,e),s=ot.contrast(n,"#000000")>ot.contrast(n,"#ffffff")?"#000000":"#ffffff",o=n.luminance()<.5,i=(o?n.brighten(.5):n.darken(.5)).hex();return{backgroundColor:r.hex(),color:s,borderBottomColor:i,topBorderColor:o?"rgb(75 85 99)":"rgb(156 163 175)"}}catch{return null}}function fe(t,e){try{return ee(t,e).luminance()<.5?"#ffffff":"#000000"}catch{return"inherit"}}function ps(t,e){let r=new Map;for(let n of t){if(n.encodings&&n.encodings.length){let l=dr(n,e);l&&(r.set(n,l),r.set(n.name,l));continue}if(n.viz!=="bar"&&n.viz!=="color"&&n.viz!=="chip")continue;let s=n.color_options||{},o=(n.viz==="color"||n.viz==="chip")&&s.scale_column?s.scale_column:n.name,i=1/0,a=-1/0;for(let l of e){if(l.render_type==="row_total"||l.render_type==="row_subtotal"&&n.viz_include_subtotals===!1)continue;let c=l[o];if(c==null)continue;let f=Number(c);!isNaN(f)&&isFinite(f)&&(i=Math.min(i,f),a=Math.max(a,f))}if(i!==1/0&&a!==-1/0){s.min!=null&&isFinite(s.min)&&(i=s.min),s.max!=null&&isFinite(s.max)&&(a=s.max);let l={min:i,max:a};r.set(n,l),r.set(n.name,l)}}return r}function hs(t,e){let r=new Map;for(let n of t){if(!n.fmt||n.fmt.length!==3)continue;let s=1/0,o=-1/0;for(let i of e){if(i.render_type==="row_total"||i.render_type==="row_subtotal")continue;let a=Number(i[n.name]);!isNaN(a)&&isFinite(a)&&(s=Math.min(s,a),o=Math.max(o,a))}s!==1/0&&o!==-1/0&&r.set(n.name,{min:s,max:o})}return r}function xn(t,e,r,n="lch"){r=Array.isArray(r)?r.map(Y):r;let s=t.neutral_range;if(!s)return Wt([],{colorPalette:r,min:e.min,max:e.max,midpoint:t.midpoint,mode:n});let o=Wt([],{colorPalette:r,min:0,max:1,mode:n});return o.project=i=>{let a=.5;return i<s[0]?a=e.min<s[0]?.5*(i-e.min)/(s[0]-e.min):0:i>s[1]&&(a=e.max>s[1]?.5+.5*(i-s[1])/(e.max-s[1]):1),Math.max(0,Math.min(1,a))},o}function ms(t,e,r){let n=t.color_options||{};if(t.domain&&e.shared){let s=typeof t.domain=="string"?{}:t.domain;return xn({...s,midpoint:s.midpoint??n.midpoint},e,s.palette??n.color_scale??r??Pe,n.scale_mode)}if(typeof n.color_scale=="string"&&!Oe[n.color_scale.toLowerCase()])throw new Error(`Unknown colour scale '${n.color_scale}'. Use one of ${Object.keys(Oe).sort().join(", ")}, or a list of colours.`);return Wt([],{colorPalette:hr(n.color_scale),colorStops:n.color_stops,defaultColorScale:hr(r)??Pe,min:n.min??e.min,max:n.max??e.max,midpoint:n.midpoint,mode:n.scale_mode??"lch"})}function kn(t,e,r,n,s){let o=t.color_options||{},i=o.conditional_colors;if(i&&i in e){let f=e[i];return f&&typeof f=="string"?we(Nt(f,o),s):null}let a=o.scale_column||t.name,l=Number(e[a]);if(isNaN(l)||!n)return null;let c=l;if(n.kind!=="stops"){let f=o.min!=null&&isFinite(o.min)?o.min:r.min,u=o.max!=null&&isFinite(o.max)?o.max:r.max;Math.abs(u-f)<1e-10&&(c=(n.minValue+n.maxValue)/2)}return we(ce(c,n),s)}var wn=new WeakMap,Il="[data-et-auto-contrast]";function Rt(t,e={}){wn.set(t,e),t.setAttribute("data-et-auto-contrast","")}function Re(t){wn.delete(t),t.removeAttribute("data-et-auto-contrast")}function gs(t){return t.parentElement||t.getRootNode()?.host||null}function Mn(t){let e=t.ownerDocument.defaultView,r=new Map,n=new Map,s=new Map,o,i,a=f=>(r.has(f)||r.set(f,e.getComputedStyle(f)),r.get(f)),l=f=>{if(!f?.trim())return ot("#00000000");if(n.has(f))return n.get(f);let u;if(ot.valid(f))u=ot(f);else{o||=t.appendChild(t.ownerDocument.createElement("span")),o.style.display="none",o.style.backgroundColor="",o.style.backgroundColor=f;let p=e.getComputedStyle(o).backgroundColor;if(ot.valid(p))u=ot(p);else if(o.style.backgroundColor&&e.CanvasRenderingContext2D){if(!i){let d=t.ownerDocument.createElement("canvas");d.width=d.height=1,i=d.getContext("2d",{willReadFrequently:!0})}if(i){i.clearRect(0,0,1,1),i.fillStyle=p,i.fillRect(0,0,1,1);let[d,h,m,b]=i.getImageData(0,0,1,1).data;u=ot(d,h,m).alpha(b/255)}}}return u||=ot("#00000000"),n.set(f,u),u},c=f=>{if(!f)return ee(l("Canvas"),"white");if(s.has(f))return s.get(f);let u=a(f),p=ee(l(u.backgroundColor),c(gs(f)));if(f.classList.contains("et-td"))for(let d of["--et-row-tint","--et-cell-fill","--et-selection-tint"])p=ee(l(u.getPropertyValue(d)),p);if(f.classList.contains("et-marks"))for(let d of f.querySelectorAll(":scope > .et-mark-background"))p=ee(l(a(d).backgroundColor),p,Number(a(d).opacity||1));return s.set(f,p),p};return{style:a,color:l,background:c,destroy:()=>o?.remove()}}function Sn(t){let e=[...t.querySelectorAll(Il)];if(!e.length)return;let r=Mn(t);try{let n=e.map(s=>{let o=wn.get(s),i;if(o?.mark){let a=r.color(r.style(s).getPropertyValue("--et-label-fill")),l=Number(r.style(o.mark).opacity||1);i=ee(a,r.background(o.mark.parentElement),l)}else i=r.background(s);return[s,o?.policy==="cell"?we(i).color:fe(i)]});for(let[s,o]of n)s.style.color=o}finally{r.destroy()}}var yr=class{constructor(e,r){this.root=e,this.frame=r,this.view=e.ownerDocument.defaultView,this.schedule=()=>{this.pending||this.destroyed||(this.pending=!0,this.frame(()=>{this.pending=!1,this.destroyed||Sn(this.root)}))},this.observer=new this.view.MutationObserver(n=>{n.some(s=>this.ancestors.has(s.target)||s.target.tagName==="TR")&&this.schedule()}),this.media=this.view.matchMedia?.("(prefers-color-scheme: dark)"),this.media?.addEventListener("change",this.schedule),this.onPointer=n=>{let s=n.target.closest?.("tr")??null,o=n.relatedTarget?.closest?.("tr")??null;s!==o&&this.schedule()},e.addEventListener("pointerover",this.onPointer),e.addEventListener("pointerout",this.onPointer)}watch(){this.observer.disconnect(),this.ancestors=new Set;for(let e=this.root;e;e=gs(e))this.ancestors.add(e),this.observer.observe(e,{attributes:!0,attributeFilter:["class","style"],subtree:e===this.root})}destroy(){this.destroyed=!0,this.observer.disconnect(),this.media?.removeEventListener("change",this.schedule),this.root.removeEventListener("pointerover",this.onPointer),this.root.removeEventListener("pointerout",this.onPointer)}};var bs=new WeakMap,Fl=["inside_start","inside_end","outside_start","outside_end","center","above","below"].map(t=>`et-mark-label-${t}`).concat(["et-mark-label-inside","et-mark-label-left","et-mark-label-start","et-mark-label-align-begin","et-mark-label-align-center","et-mark-label-align-end"]);function An(t,e,r){t.dataset.autoContrast="true",t.style.setProperty("--et-label-fill",e),t.style.color=fe(e),r&&Rt(t,{mark:r})}function $n(t){return Zt({...t.color?{color:Y(t.color)}:{},...t.font_weight?{fontWeight:t.font_weight}:{},...t.font_style?{fontStyle:t.font_style}:{}},t,{})}function vn(t,e,r,n){if(t.classList.remove(...Fl),t.classList.add(`et-mark-label-${n}`),t.dataset.labelPosition=n,t.style.width="",t.style.color=e.color?Y(e.color):"",t.style.removeProperty("--et-label-fill"),delete t.dataset.autoContrast,Re(t),["inside_start","inside_end","center"].includes(n)){t.style.left=`${r.leftPct}%`,t.style.width=`${Math.max(0,r.widthPct)}%`,t.classList.add("et-mark-label-inside");let o=n==="inside_start"?!r.negative:r.negative,i=e.align||(n==="center"?"center":o?"begin":"end");if(t.classList.add(`et-mark-label-align-${i}`),!e.color&&r.color){let a=n==="center"?r.leftPct+r.widthPct/2:o?r.leftPct:r.leftPct+r.widthPct;An(t,r.colorAt?r.colorAt(a):r.color,r.mark)}}else{let o=n==="outside_start"?!r.negative:r.negative;t.style.left=`${o?r.leftPct:r.leftPct+r.widthPct}%`,o&&["outside_start","outside_end"].includes(n)&&t.classList.add("et-mark-label-left")}}function Nn(t,e,r,n){let s=e.label||{},o;if(s.text!=null)o=String(s.text);else{let i=s.source!=null?r[s.source]:r[e.source];o=n?n(i,s):i==null?"":dt(i,s.format||t.fmt,{type:t.type,fallback:String(i)})}return o===""?"":`${s.prefix??""}${o}${s.suffix??""}`}function ys(t,e,r,n,s){let o=e.label||{},i=Nn(t,e,r,s);if(!i)return y("span",{class:"et-mark-label et-mark-label-empty"});let a=o.position||(e.kind==="bar"?"outside_end":"center"),l=y("span",{class:`et-mark-label et-mark-label-${a}`,title:i,"data-mark-label":"","data-overflow":o.overflow||"hide","data-min-width":o.min_width||0,style:$n(o)},y("span",{class:"et-mark-label-text"},St(i)));return n.leftPct!=null?(vn(l,o,n,a),o.auto&&bs.set(l,{spec:o,geometry:n,preferred:a})):n.pointPct!=null&&(l.style.left=`${n.pointPct}%`,a==="outside_start"&&l.classList.add("et-mark-label-left")),l}function Cn(t){let r=(t.classList.contains("et-mark-stack-label")?t.parentElement:t).getBoundingClientRect(),n=t.closest("td")?.getBoundingClientRect();if(!n||!(n.right>n.left))return null;if(!r.width)return!1;let s=t.querySelector(".et-mark-label-text")||t;return(t.classList.contains("et-mark-label-inside")||t.classList.contains("et-mark-stack-label")?s.getBoundingClientRect().width+6<=r.width:r.left>=n.left&&r.right<=n.right)&&r.width>=Number(t.dataset.minWidth||0)}function jl(t,{spec:e,geometry:r,preferred:n}){t.hidden=!1,vn(t,e,r,n);let s=Cn(t);if(s==null)return;if(s){t.style.visibility="";return}let o=n.startsWith("outside_")?n.replace("outside_","inside_"):n.replace("inside_","outside_");vn(t,e,r,o);let i=Cn(t);t.style.visibility=i?"":"hidden",t.hidden=!i}function _r(t){for(let e of t.querySelectorAll("[data-mark-label]")){let r=bs.get(e);if(r)jl(e,r);else if(e.dataset.overflow!=="show"){e.hidden=!1;let n=Cn(e);n!=null&&(e.style.visibility=n?"":"hidden",e.hidden=!n)}if(e.dataset.autoContrast){let n=e.ownerDocument.defaultView.getComputedStyle(e);e.style.color=fe(n.getPropertyValue("--et-label-fill").trim())}}Sn(t)}function En(t){if(Array.isArray(t))return["array",t.map(En)];if(t!==null&&typeof t=="object"){let e=t;return["object",Object.keys(e).sort().map(r=>[r,En(e[r])])]}return[typeof t,t]}function _s(t,e){let r=Array.from(t),n=Array.from(e);for(let s=0;s<Math.min(r.length,n.length);s++){let o=r[s].codePointAt(0)-n[s].codePointAt(0);if(o)return o}return r.length-n.length}function xs(t,e){let r=e.filter(o=>o!=null);if(t==="count")return r.length;if(["count_distinct","countdistinct","distinct_count"].includes(t))return new Set(r.map(o=>JSON.stringify(En(o)))).size;if(!r.length)return null;if(["min","max"].includes(t)&&r.every(o=>typeof o=="string"))return r.reduce((o,i)=>(t==="min"?_s(i,o)<0:_s(i,o)>0)?i:o);if(!r.every(o=>typeof o=="number"&&Number.isFinite(o)||typeof o=="boolean"))throw new TypeError(`summary ${t} requires numeric values (min/max also accept strings and ISO dates)`);let n=r.map(Number);if(t==="min")return r.reduce((o,i)=>i<o?i:o);if(t==="max")return r.reduce((o,i)=>i>o?i:o);if(t==="median"){let o=[...r].sort((a,l)=>Number(a)-Number(l)),i=Math.floor(o.length/2);return o.length%2?o[i]:(Number(o[i-1])+Number(o[i]))/2}let s=n.reduce((o,i)=>o+i,0);if(t==="sum")return s;if(["mean","avg","average","weighted_mean","weightedmean"].includes(t))return s/n.length;throw new TypeError(`Unknown summary aggregation ${t}`)}function Gl(t,e){if(!t.operation)return t.value;let r=t.source==null?e:e.map(s=>s[t.source]).filter(s=>s!=null),n=xs(t.operation,r);return n!=null&&(t.prefix||t.suffix)?`${t.prefix||""}${dt(n,t.format||"num",{type:"number",fallback:String(n)})}${t.suffix||""}`:n}function*Hl(t,e,r){let n=0,s=t.length;for(;n<s;){let o=n+s>>>1;t[o].last<e?n=o+1:s=o}for(let o=n;o<t.length&&t[o].first<r;o++)yield t[o]}var De=class{constructor(e,r,n){if(this.layout=e,this.indices=new Map(r.map((s,o)=>[s,o])),this.rank=new Map(n.map((s,o)=>[s,o])),this.ordered=[],this.cells=new WeakMap,this.tree=this.prepareGroups(e.groups||[],r),!e.groups?.length)for(let s of n)this.ordered.push(s);this.ordinals=new Map(this.ordered.map((s,o)=>[s,o])),this.folded=null}prepareGroups(e,r){return e.map(n=>{let s=n.members.map(i=>r[i]).filter(i=>this.rank.has(i)).sort((i,a)=>this.rank.get(i)-this.rank.get(a)),o=this.prepareGroups(n.children,r);if(!o.length)for(let i of s)this.ordered.push(i);return{group:n,members:s,children:o}}).filter(n=>n.members.length)}dataUnit(e,r=0,n=!1,s=0){return{kind:"data",row:e,depth:r,inset:n,toggleDepth:s,index:this.indices.get(e),ordinal:this.ordinals.get(e)}}fold(e,r){let n={units:[],starts:new Map,collapsedGroups:0,revision:r},s=(o,i=!1,a=0)=>o.map(({group:l,members:c,children:f})=>{let u=n.units.length;n.starts.set(l.id,u);let p=!!l.section?.collapsible&&e(l.id),d=i||l.section&&l.section.align!=="center"||l.summary?.position==="top",h=a+(l.section?.collapsible&&l.section.align!=="center"?1:0),m=[];if(p)n.units.push({kind:"collapsed",groupKey:l.id}),n.collapsedGroups++;else if(f.length)m=s(f,d,h);else for(let g of c)n.units.push(this.dataUnit(g,l.depth+1,d,h));let b=p&&l.section?.collapsed_summary&&!Object.keys(l.section.cells||{}).length&&l.summary?{...l.section,cells:l.summary.cells}:l.section;return{group:l,members:c,collapsed:p,children:m,inset:d,toggleDepth:a,childToggleDepth:h,heading:b,first:u,last:n.units.length-1}});if(n.tree=s(this.tree),!this.layout.groups?.length)for(let o of this.ordered)n.units.push(this.dataUnit(o));return this.folded=n,n}annotation(e,r,n,s,o,i=!1,a=0){let l=this.cells.get(n);l||(l=new WeakMap,this.cells.set(n,l));let c=l.get(s);return c||(c=Object.fromEntries(Object.entries(n.cells||{}).map(([f,u])=>[f,{...u,value:Gl(u,s)}])),l.set(s,c)),{kind:e,id:r,depth:o,toggleDepth:a,label:`${n.label}${i?" (cont.)":""}`,cells:c,style:n.style||{},rule:n.rule||"none",align:n.align||"left",labelColumn:n.label_column,labelStyle:n.label_style||{},continuation:i}}appendGroups(e,r,n,s,o){for(let i of Hl(e,r,n)){let{group:a,members:l,collapsed:c,children:f,inset:u,toggleDepth:p,childToggleDepth:d,first:h,last:m,heading:b}=i;if(b&&o.push({...this.annotation("section",`${a.id}:section`,b,l,a.depth,h<r,p),groupKey:a.id,collapsible:!!b.collapsible,collapsed:c}),c)continue;let g=a.depth+(u&&a.summary?.indent!==!1?1:0),w=a.summary?.indent!==!1?d:p;if(a.summary?.position==="top"&&h>=r&&o.push(this.annotation("summary",`${a.id}:summary`,a.summary,l,g,!1,w)),f.length)this.appendGroups(f,r,n,s,o);else for(let L of s.slice(Math.max(r,h),Math.min(n,m+1)))o.push(L);a.summary?.position==="bottom"&&m<n&&o.push(this.annotation("summary",`${a.id}:summary`,a.summary,l,g,!1,w))}}page(e,r,n=null,{isCollapsed:s=()=>!1,anchorGroup:o=null,revision:i=0}={}){let{tree:a,units:l,starts:c,collapsedGroups:f}=this.folded?.revision===i?this.folded:this.fold(s,i),u=l.length,p=e==="all"||!(Number(e)>0)?Math.max(1,u):Number(e),d=Math.max(1,Math.ceil(u/p)),h=c.has(o)?Math.floor(c.get(o)/p):r,m=Math.min(Math.max(0,h),d-1),b=n?n(u):{pageCount:d,page:m,start:m*p,end:Math.min(u,(m+1)*p)},{start:g,end:w}=b,L=[];if(a.length)this.appendGroups(a,g,w,l,L);else for(let E of l.slice(g,w))L.push(E);return u&&w===u&&this.layout.grand_summary&&L.push(this.annotation("grand_summary","grand-summary",this.layout.grand_summary,this.ordered,0)),{...b,entries:L,rows:l.slice(g,w).filter(E=>E.kind==="data").map(E=>E.row),total:u,unitCount:w-g,matchingTotal:this.ordered.length,collapsedGroups:f}}};function ks(t,e,r,n,s,o=null,i={}){return new De(t,e,r).page(n,s,o,i)}function xr(t,e,r,n){let s=new Map(e.map((u,p)=>[u,p])),o=new Map(r.map((u,p)=>[s.get(u),p])),i=new Set(t.legacy.filter(u=>u.row?.__group_key&&n(u.row.__group_key)).map(u=>u.row.__group_key)),a=u=>!(u.__ancestors||[]).some(p=>i.has(p)),l=[],c=[],f=()=>{c.sort((u,p)=>o.get(u)-o.get(p));for(let u of c)a(e[u])&&l.push(e[u]);c=[]};for(let u of t.legacy){if(u.index!=null){o.has(u.index)&&c.push(u.index);continue}f(),o.size&&u.members.some(p=>o.has(p))&&a(u.row)&&l.push(u.row)}return f(),l}function kr(t,e){return y("div",{class:"et-stats-line"},[y("span",{class:"et-stats-label"},`${t}: `),y("span",{class:"et-stats-value"},St(e))])}function Vl(t,e,r){let n=e.get(t.name)||{min:null,max:null,avg:null,nulls:0,distinct:0,trues:0,falses:0},s=String(t.type||"string").toUpperCase(),o=y("div",{class:"et-stats-summary"},[y("div",{class:"et-stats-type"},`${s} (nulls = ${dt(n.nulls,"num0")})`),y("div",{class:"et-stats-name"},`"${t.name}"`)]);if(t.type==="number"){let i=r.get(t.name)||(n.min!=null?{min:n.min,max:n.max}:void 0);for(let a of["min","max","avg"]){let l=n[a];o.append(kr(a,l==null?"\u2013":dt(l,t.fmt,{type:"number",range:i,fallback:String(l)})))}}else t.type==="boolean"?(o.append(kr("true",dt(n.trues,"num0"))),o.append(kr("false",dt(n.falses,"num0")))):o.append(kr("distinct",dt(n.distinct,"num0")));return o}function ws({columns:t,layout:e,stats:r,formatRanges:n,options:s,rowNumbers:o,selections:i,onLayout:a}){let l=y("tr",{class:"et-row et-stats-row"}),c=e.leaves.some(d=>d.span>1),f=()=>y("div",{class:"et-stats-footer"});o&&l.append(y("td",{class:"et-td et-row-num","data-column-index":0},c?y("div",{class:"et-stats et-stats-with-footer"},[y("div",{class:"et-stats-summary"}),f()]):""));let u=new Set(e.leaves.map(d=>t[d.start].name));for(let d of i.keys())u.has(d)||i.delete(d);for(let d of e.leaves){let R=function(){let C=h[b];if(i.has(m)&&i.set(m,C.name),E.dataset.statsColumn=C.name,w.replaceChildren(Vl(C,r,n)),N){let D=C.title||zt(C.name),F=h[(b+1)%h.length];N.textContent=h.map((B,J)=>J===b?"\u25CF":"\u25CB").join(""),N.setAttribute("aria-label",`${L} statistics: ${D}, ${b+1} of ${h.length}. Show ${F.title||zt(F.name)} statistics`),N.title=N.getAttribute("aria-label")}};var p=R;let h=t.slice(d.start,d.start+d.span),m=h[0].name,b=h.findIndex(C=>C.name===i.get(m));b<0&&(b=0);let g=y("div",{class:`et-stats${c?" et-stats-with-footer":""}`}),w=y("div",{"aria-live":d.span>1?"polite":null});g.append(w);let L=d.label||h[0].title||zt(m),E=y("td",{class:`et-td et-stats-cell${$t(s,{name:m})?" et-stub":""}`,colspan:d.span,"data-column-start":d.start+(o?1:0)},g),N;if(c){let C=f();d.span>1&&(N=y("button",{type:"button",class:"et-stats-cycle"}),C.append(N),N.addEventListener("click",()=>{b=(b+1)%h.length,i.set(m,h[b].name),R(),a()})),g.append(C)}R(),l.append(E)}return l}function Vt(t,e={},r=null){let n=r||($t(e,t)&&e.stub_head?e.stub_head:e.format_titles===!1?t.name:t.title??zt(t.name));return e.all_caps&&(n=String(n).toUpperCase()),n}function Ln(t){return t?Array.isArray(t)?t.map(String):[String(t)]:[]}function Ms(t){return Array.isArray(t)?t.join("\0"):String(t)}function ql(t,e,r=null){let n=Array.from({length:e},()=>[]);function s(o,i,a){if(a>=e)return;let l=o;for(;l<i;){let c=t[l][a]??"",f=l+1;for(;f<i&&(t[f][a]??"")===c&&!(c===""&&f===r);)f++;n[a].push({label:c,span:f-l,start:l}),s(l,f,a+1),l=f}}return s(0,t.length,0),n}function Mr(t,e){if(e.order_columns_by_group===!1)return t;let r=new Map;for(let l of t){if(!l.column_group)continue;let c=Ms(l.column_group);r.has(c)||r.set(c,[]),r.get(c).push(l)}let n=new Set,s=[];for(let l of t){let c=l.column_group;if(!c){s.push(l);continue}let f=Ms(c);n.has(f)||(n.add(f),s.push(...r.get(f)))}let o=new Map;for(let l of s){if(!l.subcolumn_group)continue;let c=wr(l);o.has(c)||o.set(c,[]),o.get(c).push(l)}let i=[],a=new Set;for(let l of s){if(!l.subcolumn_group){i.push(l);continue}let c=wr(l);a.has(c)||(a.add(c),i.push(...o.get(c)))}return i}function wr(t){return JSON.stringify([Ln(t.column_group),t.subcolumn_group])}function Be(t,{breakAt:e=null}={}){let r=t.map(i=>Ln(i.column_group)),n=Math.max(0,...r.map(i=>i.length)),s=[],o=new Map;for(let i=0;i<t.length;){let a=t[i],l=i+1;if(a.subcolumn_group)for(;l<t.length&&wr(t[l])===wr(a);)l++;let c=l-i;s.push({start:i,span:c,label:a.subcolumn_group||null});for(let f=i;c>1&&f<l;f++)o.set(t[f].name,{left:f>i,right:f<l-1,label:a.subcolumn_group});i=l}return{depth:n,levels:ql(r,n,e),leaves:s,joins:o}}function ue(t,e,r,n){t.dataset.columnIndex=r+(n.rowNumbers?1:0);let s=n.subcolumns.get(e.name);s&&(t.classList.toggle("et-subcolumn-left",s.left),t.classList.toggle("et-subcolumn-right",s.right),t.setAttribute("aria-label",`${s.label}: ${e.title??zt(e.name)}: ${t.textContent}`))}function Ss(t){let e=y("span",{class:"et-th-title"});return String(t).split(`
`).forEach((r,n)=>{n>0&&e.append(y("br")),e.append(y("span",{class:"et-th-line"},r))}),e}function vs({columns:t,rowNumbers:e,options:r,sort:n,onSort:s,onInfo:o}){let i=y("thead"),a=r.freeze_columns||0,{depth:l,levels:c,leaves:f}=Be(t,{breakAt:a>0?a-(e?1:0):null});l>0&&c.forEach((p,d)=>{let h=y("tr",{class:"et-header-groups"});e&&d===0&&h.append(y("th",{class:"et-th et-th-group et-row-num",rowspan:l,"data-column-start":0},""));for(let m of p){let b=y("th",{class:`et-th et-th-group${m.label?"":" et-th-group-blank"}`,colspan:m.span,scope:"colgroup","data-column-start":m.start+(e?1:0),"data-group":m.label,title:m.label||null},Ss(m.label)),g=t.slice(m.start,m.start+m.span);g.length&&g.every(w=>w.highlight&&w.highlight===g[0].highlight)&&(b.style.backgroundColor=Y(g[0].highlight),!r.header_font_color&&!r.theme?.header_text&&Rt(b,{policy:"cell"})),h.append(b)}i.append(h)});let u=y("tr",{class:"et-header-leaves"});e&&u.append(y("th",{class:"et-th et-row-num","aria-label":"Row number","data-column-start":0},"#"));for(let p of f){let d=t[p.start],h=n?.column===d.name,m=h?n.direction:null,b=$t(r,d),g=d.rotate_title??(b?null:r.rotate_titles),w=`et-th${h?" et-th-sorted":""}${b?" et-stub-head":""}`;l>0&&!Ln(d.column_group).some(Boolean)&&(w+=" et-th-ungrouped"),g==="vertical"?w+=" et-th-vertical":typeof g=="number"&&(w+=" et-th-oblique");let L=d.info?String(d.info):null,E=y("th",{class:w+(p.label?" et-th-subcolumns":""),colspan:p.span,scope:p.span>1?"colgroup":"col","data-column-start":p.start+(e?1:0),style:Zt(p.label?{textAlign:"center"}:ge(d),d,r),"aria-sort":h?m==="asc"?"ascending":"descending":"none"});typeof g=="number"&&E.style.setProperty("--et-th-angle",`${g}deg`);let N=t.slice(p.start,p.start+p.span);d.highlight&&N.every(D=>D.highlight===d.highlight)&&(E.style.backgroundColor=Y(d.highlight),!r.header_font_color&&!r.theme?.header_text&&Rt(E,{policy:"cell"}));let R=y("span",{class:"et-th-inner"}),C=Vt(d,r,p.label);R.append(Ss(C)),L&&R.append(y("span",{class:"et-th-info",role:"img","aria-label":L},"\u24D8")),h&&R.append(y("span",{class:"et-sort-arrow"},m==="asc"?"\u25B2":"\u25BC")),E.append(R),r.sortable!==!1&&(E.tabIndex=0,E.addEventListener("click",()=>s(d.name)),E.addEventListener("keydown",D=>{D.key!=="Enter"&&D.key!==" "||(D.preventDefault(),s(d.name))}),E.dataset.column=d.name),L&&o?.(E,d),u.append(E)}return i.append(u),i}var Ul="http://www.w3.org/2000/svg",Sr={circle:"M0,-50 A50,50 0 1,1 0,50 A50,50 0 1,1 0,-50 Z",square:"M-50,-50 H50 V50 H-50 Z",rounded:"M-30,-50 H30 Q50,-50 50,-30 V30 Q50,50 30,50 H-30 Q-50,50 -50,30 V-30 Q-50,-50 -30,-50 Z",triangle:"M0,-50 L43.3012701892,25 H-43.3012701892 Z",diamond:"M0,-50 L37.5,0 0,50 -37.5,0 Z",cross:"M-17,-50 H17 V-17 H50 V17 H17 V50 H-17 V17 H-50 V-17 H-17 Z",star:"M0,-50 L11.8,-16.2 47.6,-15.5 19,6.2 29.4,40.5 0,20 -29.4,40.5 -19,6.2 -47.6,-15.5 -11.8,-16.2 Z",bar:"M-10,-50 H10 V50 H-10 Z"},H0=Object.keys(Sr),vr=(t="circle")=>Object.hasOwn(Sr,t)?Sr[t]:Sr.circle,As=(t,e=0)=>t==="circle"?0:(e%360+360)%360;function Tt(t,e={}){let r=document.createElementNS(Ul,t);for(let[n,s]of Object.entries(e))r.setAttribute(n,String(s));return r}function Kl(t){return t===!1?"none":typeof t=="string"?Y(t)||t:"var(--et-marker-outline, color-mix(in srgb, Canvas 60%, transparent))"}function ze({shape:t="circle",angle:e=0,color:r="currentColor",outline:n,hollow:s=!1}={}){let o=Tt("svg",{viewBox:"-50 -50 100 100","aria-hidden":"true",class:"et-marker-svg"});return o.append(Tt("path",{d:vr(t),fill:s?"none":r,stroke:s&&n!==!1&&typeof n!="string"?r:Kl(n),"stroke-width":1,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round",transform:`rotate(${As(t,e)})`})),o}function Ie(t,{shape:e="circle",angle:r=0,color:n,outline:s}={}){let o=As(e,r);return t.dataset.shape=e,t.dataset.angle=String(o),t.style.backgroundColor=n,s===!1?t.style.boxShadow="none":typeof s=="string"&&(t.style.boxShadow=`0 0 0 1px ${Y(s)||s}`),o&&(t.style.transform=`${t.style.transform} rotate(${o}deg)`),e!=="circle"&&(t.classList.add("et-shaped-marker"),t.style.backgroundColor="transparent",t.style.color=n,t.style.boxShadow="none",t.style.borderRadius="0",t.append(ze({shape:e,color:"currentColor",outline:s}))),t}var Cs={"\u25CF":["circle",!1],"\u25CB":["circle",!0],"\u25A0":["square",!1],"\u25A1":["square",!0],"\u25B2":["triangle",!1],"\u25B3":["triangle",!0],"\u25BC":["triangle",!1,180],"\u25C6":["diamond",!1],"\u25C7":["diamond",!0],"\u2605":["star",!1],"\u2606":["star",!0],"+":["cross",!1],"\u271A":["cross",!1],"\xD7":["cross",!1,45],"\u2715":["cross",!1,45]};function $s(t,e){let r=e?t.symbol||"\u25CF":t.empty??t.symbol??"\u25CF",n=Object.hasOwn(Cs,r)?Cs[r]:null;return t.shape?{shape:t.shape,angle:t.angle||0,hollow:!e&&!!(t.empty&&n?.[1])}:n?{shape:n[0],hollow:n[1],angle:(t.angle||0)+(n[2]||0)}:null}var Ns="var(--et-accent, #2563eb)";function Tn(t){let e=t.sources||[],r=br(e.length,t.palette);return e.map((n,s)=>{let o={...t,source:n,color:t.color??r[s]};return mr(o,i=>Nt(i,t)),o})}function Ct(t,e,r=Ns,n=Number(e?.[t.source])<0){if(n){let s=Y(t.color_negative)||Nt(e?.[t.color_negative_column],t);if(s)return s}if(t.color_column&&e){let s=Nt(e[t.color_column],t);if(s)return s}return Y(t.color)||r}function Cr(t,e=[],r={}){let n=t.legend;return(t.encodings||[]).flatMap(o=>o.kind==="strip"?Object.entries(o.colors||{}).map(([i,a])=>({key:i,color:Y(a)||Ns,enc:o})):o.sources?Tn(o).map(i=>({key:i.source,color:Ct(i),enc:i})):[{key:o.source,color:Ct(o),enc:o}]).map((o,i)=>{let a=e.find(c=>c!==t&&c.name===o.key),l=o.enc.names?.[o.key]??(o.enc.kind==="strip"?o.key:Vt(a||{name:o.key},r));return{...o,name:l,label:Array.isArray(n)&&i<n.length?n[i]:n&&typeof n=="object"&&Object.hasOwn(n,o.key)?n[o.key]:l}})}function Es(t,e=!1){let r=e?`${t.label} (negative)`:t.label,n=t.enc.kind,s=e?Ct(t.enc,null,t.color,!0):t.color,o=y("span",{class:`et-legend-swatch et-legend-swatch-${n}`,"aria-hidden":"true",style:{backgroundColor:s}});return(n==="point"||n==="points")&&Ie(o,{...t.enc,color:s}),y("li",{class:"et-legend-item"},[o,y("span",{class:"et-legend-label"},r)])}function Ls(t,e,r){let n=t.filter(c=>c.legend!==!1&&c.legend!=null&&c.encodings?.length);if(!n.length)return null;let s=n.some(c=>c.legend_options?.outline),o=y("aside",{class:`et-legends${s?" et-legends-outlined":""}`,"aria-label":"Legend"}),i=y("div",{class:"et-legend-groups"}),a=[],{leaves:l}=Be(t);for(let c of n){let f=t.indexOf(c),u=l.find(m=>f>=m.start&&f<m.start+m.span),p=Vt(c,r,u?.label),d=y("div",{class:"et-legend-group",role:"group","aria-label":p},y("div",{class:"et-legend-column"},p)),h=y("ul",{class:"et-legend-items",role:"list"});for(let m of Cr(c,e,r))m.label!=null&&(h.append(Es(m)),m.enc.color_negative&&h.append(Es(m,!0)));h.childElementCount&&(d.append(h),i.append(d),a.push({group:d,column:c}))}if(!i.childElementCount)return null;for(let{group:c,column:f}of a)(f.legend_options?.column_names??i.childElementCount>1)||c.querySelector(".et-legend-column").remove();return o.append(i),o}function Wl(t,e,r){if(t==null)return e==null?0:1;if(e==null)return-1;if(r==="number"){let n=Number(t),s=Number(e);if(!isNaN(n)&&!isNaN(s))return n-s}return t instanceof Date||e instanceof Date?new Date(t)-new Date(e):typeof t=="string"&&typeof e=="string"?t.localeCompare(e,void 0,{numeric:!0,sensitivity:"base"}):t<e?-1:t>e?1:0}function Ps(t){if(t==null||typeof t=="boolean")return null;let e=String(t);if(e.trim()===""||isNaN(Number(e)))return null;let r=e.indexOf(".");return r===-1?0:e.length-r-1}var Ts=["num","usd","eur","gbp","aud","cad","cny","jpy","inr","krw","ngn","sek","pct"];function Os(t,e){let r=String(t||"num"),n=/^([a-z]+)(\d+)$/.exec(r);if(n&&Ts.includes(n[1])||!Ts.includes(r))return r;let s=r==="pct"?Math.max(0,e-2):e;return r+Math.min(s,r==="pct"?3:4)}function Pn(t,e){let r=new Set(e);for(let n of t)n.hide&&r.add(n.name);return r}function Ar(t,e){if(!t.some(s=>s.render_type&&s.render_type!=="cell_data"))return t;let n=new Set;for(let s of t){let o=s.__group_key;(s.render_type==="row_subtotal"||s.render_type==="row_total")&&o&&e(o)&&n.add(o)}return t.filter(s=>!(s.__ancestors||[]).some(i=>n.has(i)))}function $r(t,e,r,n){let s=r.trim().toLowerCase();if(!s)return t;let o=e.filter(l=>!n.has(l.name)),i=l=>o.some(c=>{let f=l[c.name];return f!=null&&String(f).toLowerCase().includes(s)}),a=new Set;for(let l of t){if(l.render_type&&l.render_type!=="cell_data"){l.render_type==="row_total"&&a.add(l.__group_key);continue}if(i(l))for(let c of l.__ancestors||[])a.add(c)}return t.filter(l=>l.render_type==="row_total"?!0:(l.render_type==="row_subtotal"||l.render_type==="row_section")&&a.has(l.__group_key)||i(l))}function Nr(t,e,r){if(!r)return t;let s=e.find(u=>u.name===r.column)?.sort_by||r.column,o=e.find(u=>u.name===s)?.type,i=r.direction==="asc"?1:-1,a=t.some(u=>u.render_type&&u.render_type!=="cell_data"),l=(u,p)=>{let d=u[s],h=p[s],m=Wl(d,h,o);return d==null||h===null||h===void 0?m:i*m};if(!a)return[...t].sort(l);let c=new Map;for(let u of t){if(u.render_type&&u.render_type!=="cell_data")continue;let p=u.__parent_key??"__root__";c.has(p)||c.set(p,[]),c.get(p).push(u)}for(let u of c.values())u.sort(l);let f=[];for(let u of t)if(u.render_type&&u.render_type!=="cell_data")f.push(u);else{let p=u.__parent_key??"__root__";f.push(c.get(p).shift())}return f}function Rs(t,e,r,n,s=t.some(o=>o.render_type&&o.render_type!=="cell_data")){let o=n,i=t.some(u=>!u.__row_builder&&(u.render_type==="row_subtotal"||u.render_type==="row_total"));if(!e||e==="all"||e<=0||i||o.collapsible)return{rows:t,pageCount:1,page:0,total:t.length,start:0};let a=t.length,l=Math.max(1,Math.ceil(a/e)),c=Math.min(Math.max(0,r),l-1),f=c*e;return{rows:t.slice(f,f+e),pageCount:l,page:c,total:a,start:f}}function Ds(t,e){let r=e.filter(s=>!s.render_type||s.render_type==="cell_data"),n=new Map;for(let s of t){let o=null,i=null,a=0,l=0,c=0,f=0,u=0,p=new Set;for(let d of r){let h=d[s.name];if(h==null){c+=1;continue}if(p.add(typeof h=="object"?JSON.stringify(h):String(h)),s.type==="number"){let m=Number(h);!Number.isNaN(m)&&Number.isFinite(m)&&((o===null||m<o)&&(o=m),(i===null||m>i)&&(i=m),a+=m,l+=1)}else s.type==="boolean"&&(h===!0?f+=1:h===!1&&(u+=1))}n.set(s.name,{min:o,max:i,avg:l?a/l:null,nulls:c,distinct:p.size,trues:f,falses:u})}return n}function Bs(t,e,r){let n=new Array(t.length).fill(1);return t.forEach((s,o)=>{if(s.render_type!=="row_subtotal")return;let i=s.__level??e,a=1;if(r)for(let l=o+1;l<t.length&&(t[l].__level??e)>i;l++)a++;else for(let l=o-1;l>=0&&(t[l].__level??e)>i;l--)a++;n[o]=a}),n}function Er(t,e,r=0){if(!t||!e.section_indent)return;let n=r>0?` + ${r} * (var(--et-section-chevron-width, 0.75em) + var(--et-section-toggle-gap, 0.3em))`:"";return`calc(0.25rem + ${t*Math.max(0,Number(e.section_indent))}rem${n})`}function zs(t,e,r){if(e>=r.dimCount)return 0;let n=t.__level??0,s=t.render_type||"cell_data";return s==="cell_data"?e===r.dimCount-1?0:2:s==="row_subtotal"&&e<n-1?2:0}function Fe(t,e){let r=e.row_shading;if(!r)return!1;let n=1,s=1;return Array.isArray(r)?(n=Math.max(1,Number(r[0])||1),s=Math.max(1,Number(r[1])||n)):typeof r=="number"&&(n=Math.max(1,r),s=n),t%(n+s)>=s}function Is(t,e,r){if(!e||!r||!r.length||r[0].render_type==="row_section"||r[0].render_type==="row_total")return null;for(let n=e-1;n>=0;n-=1){let s=t[n];if(s.render_type==="row_section"){if(r[0].__parent_key&&r[0].__parent_key!==s.__group_key)return null;let o=s.__label;return o==null||o===""?null:{...s,__label:`${o} (cont.)`}}if(s.render_type==="row_total")break}return null}function re(t,e){if(!Array.isArray(t))return[];let r=e.x,n=e.y,s=[];return t.forEach((o,i)=>{if(o==null){s.push([i,null,o]);return}let a=i,l;if(Array.isArray(o))a=o[0],l=bt(o[1]);else if(typeof o=="object"){let c=Object.keys(o),f=n||["y","value"].find(p=>p in o)||c.find(p=>p!==e.color_by&&Fs(o[p])),u=r||["x","date"].find(p=>p in o)||c.find(p=>p!==f&&p!=="color"&&p!==e.color_by&&!Fs(o[p]));a=u?o[u]:i,l=bt(f?o[f]:null)}else l=bt(o);s.push([a,l,o])}),e.type!=="change"||!e.delta?s:s.map(([o,i,a],l)=>{let c=s[l-1]?.[1];return[o,i==null||c==null?null:bt(i-c),a]})}function Fs(t){return typeof t=="number"?Number.isFinite(t):typeof t=="string"?t.trim()!==""&&!isNaN(Number(t)):!1}function Yl(t,e){if(t.encodings?.length)return dr(t,e);let r=1/0,n=-1/0,s=o=>{let i=bt(o);i!=null&&(r=Math.min(r,i),n=Math.max(n,i))};for(let o of e)if(!(o.render_type&&o.render_type!=="cell_data"))if(t.viz==="sparkline")for(let[,i]of re(o[t.name],t.sparkline_options||{}))s(i);else s(o[t.color_options?.scale_column||t.name]);return t.viz==="sparkline"&&r!==1/0&&s(t.sparkline_options?.reference),r===1/0?null:{min:r,max:n}}function js(t,e,r){let n=new Map;for(let s of t){if(!s.domain)continue;let o=typeof s.domain=="string"?{name:s.domain}:s.domain;n.has(o.name)||n.set(o.name,{spec:{...o},members:[]});let i=n.get(o.name);Object.assign(i.spec,o),i.members.push(s)}for(let{spec:s,members:o}of n.values()){let i=1/0,a=-1/0,l=!1,c=!1;for(let u of o){let p=Yl(u,e);p&&(i=Math.min(i,p.min),a=Math.max(a,p.max));let d=u.encodings||[];c||=u.bar_options?.center||d.some(h=>h.center||h.side||h.diverge_at),l||=u.viz==="bar"||d.some(h=>["bar","stacked_bar"].includes(h.kind)&&!h.fit_to_data)||["bar","area"].includes(u.sparkline_options?.type)&&!u.sparkline_options.fit_to_data}i===1/0&&(i=0,a=1),s.bounds?[i,a]=s.bounds:((s.include_zero??l)&&(i=Math.min(i,0),a=Math.max(a,0)),s.neutral_range&&(i=Math.min(i,s.neutral_range[0]),a=Math.max(a,s.neutral_range[1]))),c&&(a=Math.max(Math.abs(i),Math.abs(a)),i=-a);let f={min:i,max:a,shared:!0};for(let u of o)r.set(u,f),r.set(u.name,f)}return r}function Gs(t,e=0){let r=/^(-?)(\d+)(?:\.(\d*))?(?:e([+-]?\d+))?$/i.exec(String(t));if(!r)return String(t);let n=r[2]+(r[3]||""),s=r[2].length+Number(r[4]||0)+e,o=(s<=0?"0":n.slice(0,s).padEnd(s,"0")).replace(/^0+(?=\d)/,""),i=(s<0?"0".repeat(-s)+n:n.slice(Math.max(0,s))).replace(/0+$/,"");return`${r[1]}${o.replace(/\B(?=(\d{3})+(?!\d))/g,",")}${i?`.${i}`:""}`}function jt(t,e,r={}){if(t==null)return r.null_text??"\u2013";if(typeof t!="number"||!Number.isFinite(t))return String(t);let n=Ue[e]||e||"";if(Ve(n)||e==="id"||r.relative||["date","datetime","time"].includes(r.type))return dt(t,e,{type:r.type,relative:r.relative,fallback:String(t)});let s=ao(/^([a-z]{3})(?:\d[kmbt]?)?$/.exec(e||"")?.[1]),o=n.split(";")[0],i=o.replace(/"[^"\n]*"/g,""),a=/^pct\d?$/.test(e||"")||i.includes("%"),l=Gs(Math.abs(t),a?2:0),c=o.search(/[0#?]/),f=[...o.matchAll(/"([^"\n]*)"/g)].filter(h=>!/^[kmbt]$/i.test(h[1])),u=s||(i.match(/[$€£¥₹₩₦]/)?.[0]??"")+f.filter(h=>h.index<c).map(h=>h[1]).join(""),p=a?"%":e==="bytes"?" bytes":/^duration/.test(e||"")?" seconds":s?"":f.filter(h=>h.index>c).map(h=>h[1]).join("");/^mult\d?$/.test(e||"")&&(p="x");let d=`${u}${l}${p}`;return t<0?r.bracket_negatives?`(${d})`:`-${d}`:d}function ne(t){return[t.name?`${t.name}${t.value?`: ${t.value}`:""}`:t.value,...(t.details||[]).map(e=>`${e.name}: ${e.value}`)].filter(Boolean).join(`
`)}function de(t,e,r=e.source,n={}){let s=Cr(t,n.columns,n.options),o=s.find(i=>i.key===r&&i.enc===e)??s.find(i=>i.key===r&&i.enc.kind===e.kind);return o?.label??o?.name??e.names?.[r]??Vt({name:r},n.options)}function Yt(t,e,r,{key:n=e.source,value:s=r[n],total:o,context:i={}}={}){let a=i.formatCode??t.fmt,l=f=>jt(f,a,t),c={name:de(t,e,n,i),value:l(s),color:Ct(e,r),details:[]};if(["point","points"].includes(e.kind)&&s!=null&&Number.isFinite(Number(s))&&(c.xValue=Number(s)),e.kind==="stacked_bar"){let f=o?Number(s)/o:0,u=e.label?.share||t.scale?.normalize==="percent";c.value=u?dt(f,e.label?.format||"pct1"):l(s),c.details=[{name:u?"Value":"Share",value:u?l(s):dt(f,"pct1")},{name:"Total",value:l(o)}]}else if(e.kind==="range"){let f=r[e.high];c.value="",c.color=Ct(e,r,void 0,Number(f)<Number(s)),c.details=[{name:de(t,e,e.source,i),value:l(s)},{name:de(t,e,e.high,i),value:l(f)},{name:"Change",value:l(Number(f)-Number(s))}]}else if(e.kind==="boxplot"){let f={minimum:e.whisker==="iqr"?"Lower whisker":"Minimum",q1:"Lower quartile",median:"Median",q3:"Upper quartile",maximum:e.whisker==="iqr"?"Upper whisker":"Maximum"};c.value="",c.details=Object.entries(f).map(([u,p])=>({name:p,value:l(r[e.parts?.[u]])}))}return c}function oe(t,e,r,n,s,o=[]){let i=n&&typeof n=="object"&&!Array.isArray(n)?Object.entries(n).filter(([a,l])=>!o.includes(a)&&a!=="color"&&l!=null&&typeof l!="object").map(([a,l])=>({name:Vt({name:a}),value:typeof l=="number"?Gs(l):String(l)})):[];return{name:String(t??"Value"),value:jt(e,r),color:s,details:i}}var On=new WeakMap;function Vs(t){return On.get(t)||t}function Zl(t,e=1){let r=f=>`${f.shape||"circle"}:${f.angle||0}`,n=[...t].sort((f,u)=>r(f).localeCompare(r(u))||f.x-u.x||f.y-u.y),s=[],o=[],i,a,l,c=()=>{o.length>1&&new Set(o.map(f=>f.color)).size>1&&s.push(o)};for(let f of n){let u=o[0];(!f.opaque||!u||r(f)!==r(u)||Math.abs(f.width-u.width)>.01||Math.abs(f.height-u.height)>.01||Math.hypot(f.x-i,Math.max(l,f.y)-Math.min(a,f.y))>e)&&(c(),o=[],i=f.x,a=f.y,l=f.y),f.opaque&&(o.push(f),a=Math.min(a,f.y),l=Math.max(l,f.y))}return c(),s}var qs="http://www.w3.org/2000/svg";function Hs(t,e,r){let n=document.createElementNS(qs,"path");n.setAttribute("d",e);for(let[s,o]of Object.entries(r))n.setAttribute(s,o);t.append(n)}function Jl(t,e){let r=document.createElementNS(qs,"svg");r.setAttribute("viewBox",`0 0 ${e} ${e}`),r.setAttribute("aria-hidden","true");let n=e/2,s=(o,i)=>`${n+Math.sin(o)*i},${n-Math.cos(o)*i}`;return t.forEach((o,i)=>{let a=i/t.length*2*Math.PI,l=(i+1)/t.length*2*Math.PI,c=f=>`M${s(a,f)} A${f},${f} 0 0 1 ${s(l,f)}`;Hs(r,`M${n},${n} L${s(a,n)} A${n},${n} 0 0 1 ${s(l,n)} Z`,{fill:o.color}),o.outline&&Hs(r,c(n+.5),{fill:"none",stroke:o.outline,"stroke-width":"1"})}),r}function Xl(t,e,r,n){if(t==="bar"){let a=r===0?-150:-50+r*100/n,l=r===n-1?150:-50+(r+1)*100/n;return{d:`M-150,${a} H150 V${l} H-150 Z`,transform:`rotate(${e})`}}let s=r/n*2*Math.PI,o=(r+1)/n*2*Math.PI,i=a=>`${Math.sin(a)*150},${-Math.cos(a)*150}`;return{d:`M0,0 L${i(s)} A150,150 0 ${o-s>Math.PI?1:0},1 ${i(o)} Z`}}function Ql(t,e){if(!t[0].shape||t[0].shape==="circle")return Jl(t,e);let r=Tt("svg",{viewBox:"-50 -50 100 100","aria-hidden":"true"}),n=Tt("defs"),s=Symbol.for("evidential.markerClusterCounter"),o=`et-marker-cluster-${document[s]=(document[s]||0)+1}`,i=t[0].shape,a=Tt("clipPath",{id:o});return a.append(Tt("path",{d:vr(i),transform:`rotate(${t[0].angle||0})`})),n.append(a),r.append(n),t.forEach((l,c)=>{let f=Xl(i,t[0].angle||0,c,t.length),u=Tt("clipPath",{id:`${o}-${c}`});u.append(Tt("path",f)),n.append(u);let p=Tt("g",{"clip-path":`url(#${o})`});if(p.append(Tt("path",{...f,fill:l.color})),r.append(p),l.outline){let d=Tt("g",{"clip-path":`url(#${o}-${c})`});d.append(Tt("path",{d:vr(i),fill:"none",stroke:l.outline,"stroke-width":1,"vector-effect":"non-scaling-stroke","stroke-linejoin":"round",transform:`rotate(${t[0].angle||0})`})),r.append(d)}}),r}function Lr(t){let e=[...t.querySelectorAll(".et-marks")];for(let s of e){for(let o of s.querySelectorAll(".et-point-composite"))o.remove();for(let o of s.querySelectorAll(".et-mark-point"))o.classList.remove("et-point-combined-member"),On.delete(o)}let r=t.ownerDocument.defaultView,n=e.map(s=>{let o=[...s.querySelectorAll(".et-mark-point")].map(i=>{let a=i.getBoundingClientRect(),l=r.getComputedStyle(i),c=i.dataset.shape||"circle",f=c==="circle"?l.backgroundColor:l.color,u=i.querySelector(".et-marker-svg path"),p=a.width>0&&a.height>0&&Number(l.opacity||1)===1&&l.visibility!=="hidden"&&ot.valid(f)&&ot(f).alpha()===1;return{node:i,x:a.left+a.width/2,y:a.top+a.height/2,shape:c,angle:Number(i.dataset.angle||0),width:a.width,height:a.height,color:p?ot(f).hex():f,opaque:p,outline:u?(r.getComputedStyle(u).stroke||u.getAttribute("stroke"))==="none"?null:r.getComputedStyle(u).stroke||u.getAttribute("stroke"):l.boxShadow==="none"?null:l.boxShadow.match(/(?:rgba?|color)\([^)]*\)/)?.[0]}});return Zl(o)});for(let s of n)for(let o of s){o.sort((l,c)=>l.node.compareDocumentPosition(c.node)&4?-1:1);let i=o[0].node,a=y("div",{class:"et-mark et-point-composite","aria-hidden":"true","data-point-count":o.length,style:{top:i.style.top,bottom:i.style.bottom,transform:i.style.transform.replace(/ rotate\([^)]*\)/g,""),left:`${o.reduce((l,c)=>l+parseFloat(c.node.style.left),0)/o.length}%`,width:i.style.width,height:i.style.height}},Ql(o,parseFloat(i.style.width)));for(let l of o)l.node.classList.add("et-point-combined-member"),On.set(l.node,a);o.at(-1).node.after(a)}}var At=new WeakMap,Tr=new WeakMap,Us=10,tc=0;function Mt(t,e,{priority:r=1,navigate:n=!0}={}){if(At.set(t,{data:e,priority:r,navigate:n}),t.setAttribute("data-et-tooltip",""),t.namespaceURI==="http://www.w3.org/2000/svg"){let s=t.querySelector(":scope > title");s||(s=document.createElementNS(t.namespaceURI,"title"),t.append(s)),s.textContent=ne(e)}else t.title=ne(e);return t}function Ks(t){return At.get(t)?.data}function Ws(t,e,r){Mt(t,{value:String(e.info)},{priority:0,navigate:!1}),t.dataset.etTooltipCell="",t.tabIndex=0,Tr.set(t,Ys(e,r))}function Ys(t,e,r=!1){let n={...e.tooltips,...t.tooltip_options};return{delay:(r?n.delay??0:n.text_delay??.8)*1e3,maxEntries:n.max_entries??Us}}function Zs(t,e,r,n,s){if(At.delete(t),delete t.dataset.etTooltipCell,t.removeAttribute("tabindex"),!t.textContent&&!t.querySelector("[data-et-tooltip]"))return;if(e.tooltip===!1||typeof e.tooltip=="string"){for(let d of t.querySelectorAll("[data-et-tooltip]"))At.delete(d),d.removeAttribute("data-et-tooltip"),d.removeAttribute("title"),d.querySelector(":scope > title")?.remove();for(let d of t.querySelectorAll("[data-mark-label][title]"))d.removeAttribute("title");if(e.tooltip===!1)return}let o=[...t.querySelectorAll("[data-et-tooltip]")].filter(d=>At.get(d)?.navigate),i=typeof e.tooltip=="string"?e.tooltip.startsWith("@")?r[e.tooltip.slice(1)]:e.tooltip:null;if(typeof e.tooltip=="string"&&i==null)return;let a=r[e.name],l=typeof a=="number"&&Number.isFinite(a),c=typeof a=="string"&&!e.html&&!e.markdown;if(!o.length&&!l&&!c&&i==null)return;let f=i!=null?{value:String(i)}:{name:Vt(e,n),value:o.length?"":jt(a,s??e.fmt,e)};At.set(t,{data:f,priority:0,navigate:!1}),t.dataset.etTooltipCell="";let u=!!t.querySelector(".et-marks, .et-sparkline, .et-bar-cell, .et-symbols, .et-delta");Tr.set(t,Ys(e,n,u));let p=o.length?o.map(d=>ne(At.get(d).data)).join(`
`):ne(f);t.setAttribute("aria-label",p),(o.length||i!=null)&&(t.tabIndex=0);for(let d of t.querySelectorAll(".et-marks, .et-sparkline")){d.setAttribute("role","group");let h=d.classList.contains("et-sparkline-change")?d.getAttribute("aria-label"):null;d.setAttribute("aria-label",h?`${h}
${p}`:p)}}function Js(t){return[...t.querySelectorAll("[data-et-tooltip]")].filter(e=>At.has(e))}function Rn(t,e,r,n){let s=n?.closest?.("[data-mark-label][data-et-tooltip]");if(s&&At.has(s))return[s];let o=Js(t),i=t.querySelector(".et-sparkline");if(i){let u=i.getBoundingClientRect();if(e<u.left||e>u.right||r<u.top||r>u.bottom)return[];let p=o.filter(h=>h.dataset.sparklineObservation||h.tagName.toLowerCase()==="circle"),d=p.length?p:o;return d.length?[d.reduce((h,m)=>{let b=g=>{let w=g.getBoundingClientRect();return w.left+w.width/2};return Math.abs(b(m)-e)<Math.abs(b(h)-e)?m:h})]:[]}let a=o.filter(u=>{let p=u.getBoundingClientRect(),d=At.get(u).priority>=3?5:0;return p.width>0&&p.height>0&&e>=p.left-d&&e<=p.right+d&&r>=p.top-d&&r<=p.bottom+d}),l=Math.max(-1,...a.map(u=>At.get(u).priority)),c=a.filter(u=>At.get(u).priority===l);if(c.length&&c.every(u=>u.matches(".et-mark-stack-seg, .et-strip-seg, .et-strip-run")))return[c.find(u=>e<u.getBoundingClientRect().right)||c.at(-1)];if(c.length)return c;let f=n?.closest?.("[data-et-tooltip]");return f&&t.contains(f)&&At.has(f)?[f]:o.length?[]:[t]}var Pr=class{constructor(e){this.root=e,this.view=e.ownerDocument.defaultView,this.abort=new this.view.AbortController,this.popup=y("div",{class:"et-tooltip",role:"tooltip",id:`et-tooltip-${++tc}`,popover:"manual"}),this.popup.hidden=!0,e.append(this.popup);let r=(n,s,o,i=!1)=>n.addEventListener(s,o,{signal:this.abort.signal,capture:i});r(e,"pointermove",n=>{if(n.pointerType==="touch")return;if(this.popup.contains(n.target)){this.cancelHide();return}let s=n.target.closest?.("[data-et-tooltip-cell]");if(!s){this.scheduleHide();return}let o=Rn(s,n.clientX,n.clientY,n.target);if(!o.length){this.scheduleHide();return}this.hover(o,s,n.clientX,n.clientY)}),r(e,"pointerleave",n=>{n.pointerType!=="touch"&&this.scheduleHide()}),r(this.popup,"pointerenter",()=>this.cancelHide()),r(this.popup,"pointerleave",n=>{n.pointerType!=="touch"&&this.scheduleHide()}),r(e,"pointerdown",()=>{this.touchInspection=null,clearTimeout(this.touchTimer)}),r(e,"pointerup",n=>{if(n.pointerType!=="touch")return;let s=n.target.closest?.("[data-et-tooltip-cell]");if(!s){this.hide();return}let o=this.values(Rn(s,n.clientX,n.clientY,n.target),s,n.clientX,n.clientY);this.touchInspection={data:o,x:n.clientX,y:n.clientY}}),r(e,"click",()=>{let n=this.touchInspection;this.touchInspection=null,n&&(clearTimeout(this.touchTimer),this.touchTimer=setTimeout(()=>{this.root.isConnected&&this.showData(n.data,this.root,n.x,n.y)},0))}),r(e,"focusin",n=>{let s=n.target.closest?.("[data-et-tooltip-cell]");n.target===s&&(this.keyboardCell=s,this.index=0,this.inspectKeyboard())}),r(e,"focusout",()=>{this.keyboardCell=null,this.hide()}),r(e,"keydown",n=>{if(n.key==="Escape"&&(!this.popup.hidden||this.pending)){n.preventDefault(),n.stopPropagation(),this.hide();return}if(!this.keyboardCell||!["ArrowLeft","ArrowRight","Home","End"].includes(n.key))return;let s=this.keyboardNodes().length;this.index=n.key==="Home"?0:n.key==="End"?s-1:(this.index+(n.key==="ArrowLeft"?-1:1)+s)%s,n.preventDefault(),n.stopPropagation(),this.inspectKeyboard()}),r(e,"scroll",()=>this.hide(),!0),r(this.view,"resize",()=>this.hide()),r(this.view,"scroll",()=>this.hide(),!0),r(e.ownerDocument,"pointerdown",n=>{n.composedPath().includes(e)||(this.touchInspection=null,clearTimeout(this.touchTimer),this.hide())}),r(e.ownerDocument,"keydown",n=>{n.key==="Escape"&&(!this.popup.hidden||this.pending)&&!n.composedPath().includes(e)&&(n.preventDefault(),this.hide())})}refresh(){this.hide(),this.keyboardCell=null;for(let e of this.root.querySelectorAll("[data-et-tooltip], .et-marks, [data-mark-label]"))e.removeAttribute("title"),e.querySelector(":scope > title")?.remove()}keyboardNodes(){let e=Js(this.keyboardCell).filter(r=>At.get(r).navigate);return e.length?e:[this.keyboardCell]}inspectKeyboard(){let e=this.keyboardNodes()[this.index],r=e.getBoundingClientRect(),n=(At.get(e)?.priority||0)>=3?Rn(this.keyboardCell,r.left+r.width/2,r.top+r.height/2,e):[e],s=r.left+r.width/2,o=r.top+r.height/2;this.showData(this.values(n,this.keyboardCell,s,o,e),this.keyboardCell,s,r.bottom),this.active?.classList.remove("et-tooltip-active"),this.active=Vs(e),this.active.classList.add("et-tooltip-active")}values(e,r,n,s,o){let i=e.map((p,d)=>({node:p,index:d,...At.get(p)})).filter(p=>p.data),a=i.length>0&&i.every(p=>p.priority>=3),l=Tr.get(r)?.maxEntries??Us;if(a&&i.length>l){for(let p of i){let d=p.node.getBoundingClientRect();n??=d.left+d.width/2,s??=d.top+d.height/2,p.distance=(d.left+d.width/2-n)**2+(d.top+d.height/2-s)**2}i.sort((p,d)=>p.distance-d.distance||+(d.node===o)-+(p.node===o))}let c=new Set,f=i.filter(p=>{let d=ne(p.data);return c.has(d)?!1:(c.add(d),!0)});return(a?f.slice(0,l):f).sort((p,d)=>(Number.isFinite(p.data.xValue)&&Number.isFinite(d.data.xValue)?p.data.xValue-d.data.xValue:0)||p.index-d.index).map(p=>p.data)}hover(e,r,n,s){this.cancelHide();let o=this.values(e,r,n,s),i=JSON.stringify(o),a=Tr.get(r)?.delay||0;if(!this.popup.hidden&&this.anchor===r){this.cancelPending(),this.showData(o,r,n,s);return}if(!a){this.cancelPending(),this.showData(o,r,n,s);return}if(this.pending?.cell===r&&this.pending.key===i){this.pending.x=n,this.pending.y=s;return}this.hide(),this.pending={cell:r,key:i,values:o,x:n,y:s},this.showTimer=setTimeout(()=>{let l=this.pending;this.pending=null,this.showTimer=null,l?.cell.isConnected&&this.showData(l.values,r,l.x,l.y)},a)}showData(e,r,n,s){if(this.cancelPending(),this.cancelHide(),!e.length){this.hide();return}let o=JSON.stringify(e);this.key!==o&&(this.popup.replaceChildren(...e.map(c=>y("div",{class:"et-tooltip-entry"},[c.color?y("span",{class:"et-tooltip-swatch","aria-hidden":"true",style:{backgroundColor:c.color}}):null,y("div",{class:"et-tooltip-content"},[c.name?y("span",{class:"et-tooltip-name"},`${c.name}${c.value?":":""}`):null,c.value?y("span",{class:"et-tooltip-value"},c.value):null,...(c.details||[]).map(f=>y("div",{class:"et-tooltip-detail"},[y("span",{},`${f.name}: `),y("span",{class:"et-tooltip-value"},f.value)]))])]))),this.key=o),this.anchor!==r&&this.anchor?.removeAttribute("aria-describedby"),this.anchor=r,r.setAttribute("aria-describedby",this.popup.id),this.popup.hidden=!1,this.popup.showPopover&&!this.popup.matches(":popover-open")&&this.popup.showPopover();let i=this.popup.getBoundingClientRect(),a=this.view.innerWidth,l=this.view.innerHeight;this.popup.style.left=`${Math.max(8,Math.min(n+12,a-i.width-8))}px`,this.popup.style.top=`${Math.max(8,Math.min(s+i.height+20>l?s-i.height-12:s+12,l-i.height-8))}px`}hide(){this.cancelPending(),this.cancelHide(),this.popup.hidePopover?.(),this.popup.hidden=!0,this.anchor?.removeAttribute("aria-describedby"),this.anchor=null,this.active?.classList.remove("et-tooltip-active"),this.active=null,this.key=null}scheduleHide(){this.cancelPending(),!this.hideTimer&&(this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.hide()},120))}cancelHide(){clearTimeout(this.hideTimer),this.hideTimer=null}cancelPending(){clearTimeout(this.showTimer),this.showTimer=null,this.pending=null}destroy(){clearTimeout(this.touchTimer),this.cancelPending(),this.abort.abort(),this.hide(),this.popup.remove()}};function Dn(t,e=[0,0]){return t<e[0]?"down":t>e[1]?"up":"steady"}function Or(t,e,r="lch"){let n=t.steady||[0,0];if(!t.color_scale){let l={down:"var(--et-negative, #dc2626)",steady:"#b8bcc2",up:"var(--et-accent, #2563eb)"};return c=>Y(t.color)||l[Dn(c,n)]}let[s,o]=n;for(let l of e)l!=null&&Number.isFinite(l)&&(s=Math.min(s,l),o=Math.max(o,l));[s,o]=t.color_domain||[s,o];let i=Array.isArray(t.color_scale)?t.color_scale.map(Y):t.color_scale,a=Wt([],{colorPalette:i,min:0,max:1,mode:r});return l=>{let c=.5;return l<n[0]?c=s<n[0]?.5*(l-s)/(n[0]-s):0:l>n[1]&&(c=o>n[1]?.5+.5*(l-n[1])/(o-n[1]):1),ce(Math.max(0,Math.min(1,c)),a)}}function Xs(t,e,r,n){let s=e.width||64,o=e.height||18,i=Math.min(1.5,o/8),a=(o-2*i)/2,l=s/t.length,c=r||Or(e,t.map(d=>d[1])),f="http://www.w3.org/2000/svg",u=document.createElementNS(f,"svg");u.setAttribute("class","et-sparkline et-sparkline-change"),u.setAttribute("width",String(s)),u.setAttribute("height",String(o)),u.setAttribute("viewBox",`0 0 ${s} ${o}`),u.setAttribute("role","img");let p={up:0,steady:0,down:0,missing:0};return t.forEach(([,d])=>{d==null?p.missing++:p[Dn(d,e.steady)]++}),u.setAttribute("aria-label",`Changes: ${p.up} up, ${p.steady} steady, ${p.down} down, ${p.missing} missing`),t.forEach(([d,h,m],b)=>{if(h==null)return;let g=Dn(h,e.steady),w=document.createElementNS(f,"rect"),L=i+(g==="up"?0:g==="steady"?a/2:a);w.setAttribute("x",String((b+.15)*l)),w.setAttribute("y",String(L)),w.setAttribute("width",String(l*.7)),w.setAttribute("height",String(a)),w.setAttribute("rx",String(Math.min(.6,l*.35)));let E=n(m,b)||c(h);w.setAttribute("fill",E),w.setAttribute("data-state",g);let N=oe(d,h,e.y_fmt,m,E,[e.x,e.y,"x","y","value"]);N.details.push({name:"Change",value:g}),Mt(w,N,{priority:2}),u.append(w)}),u}function Bn(t,e=[],r,n){let s=t.sparkline_options||{},o=t.color_options||{},i=typeof t.domain=="object"?t.domain:{},a=i.palette||o.color_scale||s.color_scale,l=a||Object.keys(o).length,c=o.min??s.color_domain?.[0],f=o.max??s.color_domain?.[1],u=s.type==="change";if(!l)return u?Or(s,[]):null;if(r?.shared){let h=xn({...i,midpoint:i.midpoint??o.midpoint},r,a||n,o.scale_mode),m=!i.neutral_range&&r.min===r.max;return Qs(h,m,i.neutral_range?[r.min,...i.neutral_range,r.max]:void 0)}if(u&&!o.color_stops){let h=s.steady||[0,0],m=c??h[0],b=f??h[1];for(let g of e)c==null&&(m=Math.min(m,g)),f==null&&(b=Math.max(b,g));return Or({...s,color_scale:a||n||["#dbeafe","#1e40af"],color_domain:[m,b]},[],o.scale_mode)}let p=Wt(e,{colorPalette:a||n,colorStops:o.color_stops,min:c,max:f,midpoint:o.midpoint,mode:o.scale_mode});if(!p)return null;let d=!o.color_stops&&c==null&&f==null&&e.length&&e.every(h=>h===e[0]);return Qs(p,d)}function Qs(t,e,r){let n=s=>ce(e?(t.minValue+t.maxValue)/2:s,t);return n.breakpoints=r||(t.domain.length===t.colorPalette.length?t.domain:t.colorPalette.map((s,o)=>t.minValue+o/(t.colorPalette.length-1)*(t.maxValue-t.minValue))),n}function ti(t,e,r,n){let s=new Map;for(let o of t){if(o.viz!=="sparkline")continue;let i=o.sparkline_options||{},a=o.color_options||{},l=[];if(!r?.get(o)?.shared&&!a.color_stops&&(a.color_scale||i.color_scale||Object.keys(a).length)&&!(i.color_domain||a.min!=null&&a.max!=null)){let f=1/0,u=-1/0;for(let p of e)if(!(p.render_type&&p.render_type!=="cell_data"))for(let[,d]of re(p[o.name],i))d!=null&&(f=Math.min(f,d),u=Math.max(u,d));f!==1/0&&l.push(f,u)}let c=Bn(o,l,r?.get(o),n);c&&s.set(o,c)}return s}var Rr=class{constructor(){this.clear()}clear(){this.cache=null,this.visibility=null}get({rows:e,columns:r,options:n,search:s,hidden:o,sort:i,rowLayout:a}){let l=[e,r,n,s,JSON.stringify([...o].sort()),i?.column,i?.direction,a];if(this.cache&&l.every((g,w)=>Object.is(g,this.cache.key[w])))return this.cache.result;let c=Mr(r.filter(g=>!o.has(g.name)),n),f=$r(e,r,s,o),u=Nr(f,r,i),p=js(r,u,ps(c,u)),d=hs(c,u),h=new Map;if(n.align_decimals)for(let g of c){if(g.type!=="number"||g.align_decimals===!1)continue;let w=null;for(let L of u){let E=Ps(L[g.name]);E!==null&&(w=w===null?E:Math.max(w,E))}w!==null&&h.set(g.name,w)}let m=new Map;for(let g of c)if((g.viz==="color"||g.viz==="chip")&&p.has(g.name)){let w=ms(g,p.get(g)||p.get(g.name),n.color_scale);m.set(g,w),m.set(g.name,w)}let b={columns:c,sourceColumns:r,sorted:u,ranges:p,formatRanges:d,decimals:h,colorScales:m,sparklineScales:ti(c,u,p,n.color_scale),sourceRows:e,rowLayout:a,hasGroups:!!a?.legacy||e.some(g=>g.render_type&&g.render_type!=="cell_data"),dimCount:(a?.legacy||[]).reduce((g,w)=>Math.max(g,w.row?.__level||0),e.reduce((g,w)=>Math.max(g,w.__level??0),0)),stats:n.column_stats?Ds(c,e):null,displayProjection:a?.version&&!a.legacy?new De(a,e,u):null};return this.cache={key:l,result:b},this.visibility=null,b}visible(e,r,n){if(this.visibility?.result===e&&this.visibility.groupVersion===r)return this.visibility;let s=e.rowLayout?.legacy?xr(e.rowLayout,e.sourceRows,e.sorted,n):Ar(e.sorted,n);return this.visibility={result:e,groupVersion:r,rows:s,insetGroups:new Set(s.filter(o=>o.render_type==="row_section"&&o.__align!=="center").map(o=>o.__group_key)),hasGroups:s.some(o=>o.render_type&&o.render_type!=="cell_data")},this.visibility}};function ec(t){return 700+-600*(Math.min(Math.max(t-700,0),2300)/2300)}var Dr=class{constructor(e){this.advance=e,this.hold=null,this.fired=!1,this.onPointerUp=()=>this.stop()}consumeClick(){let e=this.fired;return this.fired=!1,e}start(e){this.stop(),this.fired=!1,this.hold={direction:e,start:performance.now(),timer:null},window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),window.addEventListener("blur",this.onPointerUp),this.hold.timer=setTimeout(()=>this.step(),700)}stop(){this.hold?.timer&&clearTimeout(this.hold.timer),this.hold=null,window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp),window.removeEventListener("blur",this.onPointerUp)}step(){if(!this.hold)return;if(this.fired=!0,!this.advance(this.hold.direction)){this.stop();return}let r=ec(performance.now()-this.hold.start);this.hold.timer=setTimeout(()=>this.step(),r)}};function ei(t,e,r,n,s,o){let i=n.select?e[n.select]:void 0;if(n.select&&i!==void 0&&i!==null){let a=r!=null&&String(r)===String(i);t.classList.add("et-row-selectable"),t.tabIndex=0,t.dataset.selectKey=String(i),t.setAttribute("aria-selected",String(a)),a&&t.classList.add("et-row-selected");let l=c=>{c.target.closest&&c.target.closest("a, button, input, select, textarea")||(s.set("selected",a?null:i),s.save_changes(),c.type==="keydown"&&requestAnimationFrame(()=>{o(i)?.focus({preventScroll:!0})}))};t.addEventListener("click",l),t.addEventListener("keydown",c=>{c.target!==t||c.key!=="Enter"&&c.key!==" "||(c.preventDefault(),l(c))})}}var Br=class{constructor(e,r,n){Object.assign(this,{root:e,overlay:r,el:n}),this.loading=!1,this.shown=!1,this.showTimer=null,this.hideTimer=null,this.since=0}destroy(){clearTimeout(this.showTimer),clearTimeout(this.hideTimer)}set(e){if(this.loading=!!e,this.el.dataset.loading=String(this.loading),this.loading){if(this.hideTimer&&(clearTimeout(this.hideTimer),this.hideTimer=null),this.shown||this.showTimer)return;this.showTimer=setTimeout(()=>{this.showTimer=null,this.shown=!0,this.since=performance.now(),this.apply()},180)}else{if(this.showTimer){clearTimeout(this.showTimer),this.showTimer=null;return}if(!this.shown)return;let r=performance.now()-this.since,n=Math.max(120,600-r);this.hideTimer&&clearTimeout(this.hideTimer),this.hideTimer=setTimeout(()=>{this.hideTimer=null,this.shown=!1,this.apply()},n)}}apply(){this.root.classList.toggle("et-loading",this.shown),this.overlay.setAttribute("aria-hidden",String(!this.shown)),this.el.dataset.loading=String(this.loading),this.el.dataset.loadingShown=String(this.shown)}};var zr=class{constructor({root:e,dialog:r,button:n,placeholder:s,scroller:o,getOptions:i,rerender:a,resetBaseline:l,getPageSizeOverride:c,setPageSizeOverride:f,getPageMetrics:u,onExpand:p,onRestore:d,advancePage:h}){Object.assign(this,{root:e,dialog:r,button:n,placeholder:s,scroller:o,getOptions:i,rerender:a,resetBaseline:l,getPageSizeOverride:c,setPageSizeOverride:f,getPageMetrics:u,onExpand:p,onRestore:d,advancePage:h}),this.onKeyDown=m=>{if(this.destroyed||!this.expanded||!this.dialog?.open||!this.advancePage||m.defaultPrevented||m.altKey||m.ctrlKey||m.metaKey||m.shiftKey||m.isComposing||!["ArrowLeft","ArrowRight"].includes(m.key)||(m.composedPath?.()[0]||m.target)?.closest?.('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [role="searchbox"], [role="combobox"], [role="slider"], [role="spinbutton"], [role="listbox"], [role="menu"], [role="menubar"], [role="tablist"], [role="radiogroup"]'))return;m.preventDefault(),m.stopPropagation(),this.advancePage(m.key==="ArrowRight"?"next":"prev")&&!this.dialog.contains(this.dialog.getRootNode().activeElement)&&this.dialog.focus({preventScroll:!0})},r&&(this.dialog.addEventListener("keydown",this.onKeyDown),this.dialog.addEventListener("close",()=>this.restore()),this.dialog.addEventListener("cancel",m=>{m.preventDefault(),this.close()}),this.backdropPress=!1,this.dialog.addEventListener("pointerdown",m=>{this.backdropPress=m.target===this.dialog}),this.dialog.addEventListener("click",m=>{let b=m.target===this.dialog&&this.backdropPress;this.backdropPress=!1,b&&this.close()})),this.expanded=!1,this.fitting=!1,this.destroyed=!1,this.frames=new Set,this.observer=new ResizeObserver(()=>{this.layoutPending||(this.layoutPending=!0,this.frame(()=>{this.layoutPending=!1,this.applyFrozenOffsets(),_r(this.root),Lr(this.root),this.expanded&&this.fit()}))}),this.observer.observe(o),e&&this.observer.observe(e)}observeTable(e){this.table!==e&&(this.table&&this.observer.unobserve(this.table),this.table=e,e&&this.observer.observe(e))}frame(e){let r=requestAnimationFrame(()=>{this.frames.delete(r),this.destroyed||e()});this.frames.add(r)}destroy(){this.destroyed=!0,this.expanded=!1,this.observer.disconnect(),this.dialog?.removeEventListener("keydown",this.onKeyDown);for(let e of this.frames)cancelAnimationFrame(e);this.frames.clear()}toggle(){if(this.expanded){this.close();return}this.expanded=!0,this.button.textContent="\xD7 Expand",this.button.title="Collapse table",this.button.setAttribute("aria-label","Collapse table"),this.button.setAttribute("aria-expanded","true"),this.dialog.append(this.root),this.dialog.showModal(),this.root.classList.add("et-expanded"),this.scroller.style.maxHeight="none",this.scroller.scrollTop=0,this.resetBaseline(),this.onExpand?.(),this.rerender(),this.dialog.focus({preventScroll:!0}),this.frame(()=>{this.applyFrozenOffsets(),this.fit()})}close(){this.dialog.open?this.dialog.close():this.restore()}restore(){this.destroyed||this.expanded&&(this.expanded=!1,this.setPageSizeOverride(null),this.placeholder.after(this.root),this.root.classList.remove("et-expanded"),this.button.textContent="\u26F6 Expand",this.button.title="Expand table",this.button.setAttribute("aria-label","Expand table"),this.button.setAttribute("aria-expanded","false"),this.resetBaseline(),this.onRestore?.(),this.rerender(),this.button.focus({preventScroll:!0}),this.frame(()=>this.applyFrozenOffsets()))}fit(){if(!this.expanded||this.fitting)return;let e=()=>{let n=this.scroller.querySelector("table");return[this.scroller.clientHeight,this.scroller.clientWidth,n?.getBoundingClientRect().height,n?.querySelector("tbody")?.getBoundingClientRect().height,this.getPageSizeOverride(),this.getPageMetrics?.()?.remaining].join(":")},r=this.getPageMetrics?.()?.projection;if(!(e()===this.lastFit&&r===this.lastProjection)){this.fitting=!0;try{let n=0,s=1/0,o=null;for(let i=0;i<12;i++){let a=this.scroller.querySelector("table"),l=a?.querySelector("tbody");if(!l)break;let c=a.getBoundingClientRect().height,f=l.getBoundingClientRect().height,u=this.scroller.clientHeight-2,p=u-(c-f);if(p<=0||f<=0)break;let d=this.getPageMetrics?.(),h=d?.count||l.children.length,m=d?d.remaining||h:1/0,b=Number(this.getPageSizeOverride())||h;if(c<=u){if(n=b,o=b,h>=m||s-n<=1)break}else if(s=b,b<=1||s-n<=1)break;let g=Math.floor(h*p/f),w;if(Number.isFinite(s)?n>0?w=Math.floor((n+s)/2):w=Math.max(1,Math.min(s-1,g)):w=Math.min(m,Math.max(b+1,g)),w===b)break;this.setPageSizeOverride(w),this.rerender()}o!=null&&o!==this.getPageSizeOverride()&&(this.setPageSizeOverride(o),this.rerender())}finally{this.lastFit=e(),this.lastProjection=r,this.fitting=!1}}}applyFrozenOffsets(){if(this.destroyed)return;let e=this.getOptions().freeze_columns||0,r=this.scroller.querySelector("table");if(!r)return;let n=0;for(let d of r.querySelectorAll("thead tr")){for(let h of d.children)h.style.top=`${n}px`;n+=d.getBoundingClientRect().height}let s=[...r.querySelectorAll("tbody [data-column-index]")],o=[...r.querySelectorAll("thead .et-axis-row [data-column-index], tfoot [data-column-index]")],i=[...r.querySelectorAll("[data-column-start]")],a=[...r.querySelectorAll(".et-display-heading:not(.et-display-align-center) > .et-display-label")];for(let d of a)if(d.classList.toggle("et-frozen-heading-label",e>0),d.style.left=e>0?window.getComputedStyle(d.parentElement).paddingLeft:"",e<=0)for(let h of["width","left","top","bottom"])d.style.removeProperty(`--et-heading-frozen-${h}`);for(let d of[...s,...o,...i])e<=0&&!d.classList.contains("et-frozen")||(d.style.left="",d.classList.remove("et-frozen","et-frozen-last"),d.tagName==="TD"&&(d.style.position=""));if(e<=0)return;let l=new Map,c=0,f=r.getBoundingClientRect().left,u=[...r.querySelectorAll("thead [data-column-start]")].filter(d=>d.colSpan===1);for(let d of[...s,...u]){let h=Number(d.dataset.columnIndex??d.dataset.columnStart);if(h<e&&!l.has(h)){let m=d.getBoundingClientRect();l.set(h,m.left-f),c=Math.max(c,(m.right??m.left+(m.width||0))-f)}}for(let d of a){let h=window.getComputedStyle(d.parentElement);d.style.setProperty("--et-heading-frozen-width",`${c}px`),d.style.setProperty("--et-heading-frozen-left",h.paddingLeft),d.style.setProperty("--et-heading-frozen-top",h.paddingTop),d.style.setProperty("--et-heading-frozen-bottom",h.paddingBottom)}let p=(d,h,m)=>{h>=e||!l.has(h)||(d.style.position="sticky",d.style.left=`${l.get(h)}px`,d.style.zIndex=String(m+e-h),d.classList.add("et-frozen"),h+d.colSpan===e&&d.classList.add("et-frozen-last"))};for(let d of s)p(d,Number(d.dataset.columnIndex),10);for(let d of o)p(d,Number(d.dataset.columnIndex),d.closest("thead")?30:10);for(let d of i){let h=Number(d.dataset.columnStart);h+d.colSpan<=e&&p(d,h,d.closest("thead")?30:10)}}};var Ir=class{constructor(){this.reset()}reset(){this.pages=[],this.current=null}project(e,r,n){let s=Math.max(1,Math.floor(Number(r)||10));this.pages.length||this.pages.push({start:0,size:s});let o=Math.max(0,Math.min(n,this.pages.length-1)),i=this.pages[o];i.size=s;let a=Math.min(i.start,e),l=Math.min(e,a+s);return this.pages[o+1]?.start!==l&&(this.pages.length=o+1),this.current={page:o,start:a,end:l,total:e,size:s},{page:o,start:a,end:l,total:e,variable:!0,pageCount:o+(l<e?2:1)}}move(e){if(!this.current)return null;let{page:r,end:n,total:s,size:o}=this.current;return e===r+1&&n<s&&!this.pages[e]&&this.pages.push({start:n,size:o}),this.pages[e]?{page:e,size:this.pages[e].size}:null}};function ri(t,e){e.gradientScales||=new Map;let r=t.gradient;if(!e.gradientScales.has(r)){let n=e.col.domain&&typeof e.col.domain=="object"?e.col.domain:{};e.gradientScales.set(r,Wt([],{colorPalette:r.color_scale??n.palette,colorStops:r.color_stops,min:r.min??e.lo,max:r.max??e.hi,midpoint:r.midpoint,mode:r.scale_mode}))}return e.gradientScales.get(r)}function Me(t,e,r,n){if(!t.gradient)return n;let s=ri(t,e),o=e.lo===e.hi&&t.gradient.min==null&&t.gradient.max==null&&!t.gradient.color_stops;return ce(o?(s.minValue+s.maxValue)/2:r,s)}function se(t,e,r,n,s){let o=p=>Me(t,e,p,s),i=p=>{let d=(e.reverse?100-p:p)/100;return e.col.scale?.transform==="log"&&e.lo>0&&e.hi>e.lo?e.lo*Math.pow(e.hi/e.lo,d):e.lo+d*(e.hi-e.lo)},a=p=>o(i(p));if(!t.gradient)return{style:{},colorAt:o,at:a};let l=ri(t,e),c=new Set([r,n]);for(let p=1;p<32;p++)c.add(r+(n-r)*p/32);let f=l.domain.length===l.colorPalette.length?l.domain:l.colorPalette.map((p,d)=>l.minValue+d/(l.colorPalette.length-1)*(l.maxValue-l.minValue));for(let p of f){let d=e.pos(p);d!=null&&d>r&&d<n&&c.add(d)}return{style:{backgroundColor:"transparent",backgroundImage:`linear-gradient(to right, ${[...c].sort((p,d)=>p-d).map(p=>`${a(p)} ${100*(p-r)/(n-r||1)}%`).join(", ")})`},colorAt:o,at:a}}function ni(t){return!!t.encodings?.length||t.viz==="bar"}function oi(t,{rowNumbers:e=!1,link:r=!1}={}){if(!t.some(ni))return null;let n=y("colgroup"),s=()=>y("col",{class:"et-col-content"});e&&n.append(s());for(let o of t)n.append(ni(o)?y("col",{class:"et-col-chart"}):s());return r&&n.append(s()),n}function si(t,e,r,n){let s=t.kind==="section",o=["et-row","et-display-row",`et-display-${t.kind}`,s?"et-row-section":t.kind==="summary"?"et-row-subtotal":"et-row-total",t.continuation?"et-row-continuation":"",`et-display-rule-${t.rule}`,Fe(r.shadingCounter.value++,n)?"et-row-shaded":""],i=y("tr",{class:o.filter(Boolean).join(" "),"data-display-id":t.id}),a=()=>{let u=y("span",{class:"et-display-label"});for(let[p,d]of Object.entries(t.labelStyle||{}))u.style.setProperty(p.replaceAll("_","-"),String(d));return s&&t.collapsible?u.append(y("button",{class:"et-section-toggle",type:"button","data-section-key":t.groupKey,"aria-expanded":String(!t.collapsed),"aria-label":`Toggle section ${t.label}`,onclick:p=>{p.stopPropagation(),r.toggleSection(t.groupKey)}},[y("span",{class:"et-section-chevron","aria-hidden":"true"},t.collapsed?"\u25B8":"\u25BE"),t.label])):u.append(document.createTextNode(t.label)),u},l=u=>{for(let[p,d]of Object.entries(t.style)){let h=p.replaceAll("_","-");["background","background-color"].includes(h)&&Ft(u,String(d))||u.style.setProperty(h,String(d))}},c=u=>{let p=t.align!=="center"&&Er(t.depth,n,t.toggleDepth);p&&(u.style.paddingLeft=p)};if(s&&!Object.keys(t.cells).length){let u=y("td",{class:`et-td et-display-heading et-display-align-${t.align}`,colspan:e.length+(r.rowNumbers?1:0)+(n.link?1:0)},a());return c(u),l(u),i.append(u),i}r.rowNumbers&&i.append(y("td",{class:"et-td et-row-num","data-column-index":0}));let f=e.find(u=>u.name===t.labelColumn)?.name||e.find(u=>$t(n,u))?.name||e[0]?.name;return e.forEach((u,p)=>{let d=y("td",{class:`et-td${$t(n,u)?" et-stub":""}`,style:{textAlign:u.align||(u.type==="number"?"right":"left")}}),h=t.cells[u.name];if(u.name===f&&(t.label||t.collapsible)&&(s&&d.classList.add("et-display-label-cell"),d.append(a()),c(d)),h){let m=h.value,b=m==null?u.null_text??n.null_text??"\u2013":typeof m=="string"?m:dt(m,h.format||u.fmt,{type:u.type,fallback:String(m)});d.append(y("span",{class:"et-display-value"},St(b)))}ue(d,u,p,r),l(d),i.append(d)}),n.link&&i.append(y("td",{class:"et-td et-td-chevron"})),i}var rc=new Set(["http:","https:","mailto:","tel:"]);function Se(t,e=globalThis.document?.baseURI){if(t==null||t==="")return null;let r=String(t).trim();if(!r)return null;try{let n=e&&/^https?:/i.test(e)?e:"https://evidential.invalid/";return rc.has(new URL(r,n).protocol)?r:null}catch{return null}}function ii(t,e,r,n,s){let o=t.cap==="round",i=[e.pos(e.row[t.source]),e.pos(e.row[t.high])],a=f=>o&&i.some(u=>u===f)?"999px":"0",l=o?{borderRadius:`${a(r)} ${a(n)} ${a(n)} ${a(r)}`}:{},c=se(t,e,r,n,s);return{...c,style:{...l,...c.style}}}function Ge(t,e=!1){return t==="top"?{top:"0",transform:e?"translate(-50%, 0)":"none"}:t==="bottom"?{top:"auto",bottom:"0",transform:e?"translate(-50%, 0)":"none"}:e?{top:"50%",transform:"translate(-50%, -50%)"}:{top:"50%",transform:"translateY(-50%)"}}function ai(t,e,r,n){return!t.direction_marker||e===r?null:y("span",{class:"et-range-direction","data-direction":r>e?"right":"left","aria-hidden":"true",style:{color:n}})}function nc(t,e,r,n,s,o){let i=e[t.source],a=Array.isArray(i)?i:[],l=t.colors||{},c=h=>Y(l[String(h)])||"var(--et-accent, #2563eb)",f=h=>h&&typeof h=="object"?h.category??h.state??h.value:h,u=(h,m)=>{let b=f(m);return b!=null&&Mt(h,oe(de(s,t,String(b),o),"",null,m,c(b),["category","state","value"]),{priority:2}),h};if(n!=null&&a.some(h=>h&&typeof h=="object"&&(h.start!=null||h.position!=null))){let h=y("div",{class:`et-mark-strip et-mark-strip-positioned${t.segmented===!1?" et-mark-strip-joined":""}`}),m=b=>Math.max(0,Math.min(100,(b-r)/n*100));return a.forEach((b,g)=>{if(!b||typeof b!="object")return;let w=Number(b.start??b.position);if(!isFinite(w))return;let L=b.end??b.finish;if(L==null){let C=a[g+1];L=C&&typeof C=="object"&&C.position!=null?C.position:r+n}let E=m(w),N=100-Math.max(E,m(Number(L))),R=y("div",{class:"et-strip-run",style:{left:`${E}%`,right:`${N}%`,backgroundColor:c(f(b))}});t.strip_labels&&f(b)!=null&&String(f(b))!==""&&R.append(y("span",{class:"et-strip-label"},String(f(b)).charAt(0))),h.append(u(R,b))}),h}let d=y("div",{class:`et-mark-strip${t.segmented===!1?" et-mark-strip-joined":""}`});for(let h of a){let m=f(h),b=y("span",{class:`et-strip-seg${t.segmented===!1?" et-strip-joined":""}`,style:{backgroundColor:m==null?"transparent":c(m)}});t.strip_labels&&m!=null&&String(m)!==""&&b.append(y("span",{class:"et-strip-label"},String(m).charAt(0))),d.append(u(b,h))}return d}function je(t,e,r,n,s,o="",i={}){let a=Math.max(0,Math.min(100,n)),l=Math.max(0,Math.min(100,n+s)),c=y("div",{class:"et-mark-stack-seg",style:{left:`${a}%`,width:`${Math.max(0,l-a)}%`,backgroundColor:Ct(t,e,"var(--et-accent, #2563eb)")}}),f=(r.encodings||[]).filter(u=>u.kind==="stacked_bar").reduce((u,p)=>u+(Number(e[p.source])>0?Number(e[p.source]):0),0);if(Mt(c,Yt(r,t,e,{total:f,context:i}),{priority:2}),o){let u=t.label?.align||(t.label?.position==="inside_start"?"begin":t.label?.position==="center"?"center":"end");u==="begin"?c.style.justifyContent="flex-start":u==="end"&&(c.style.justifyContent="flex-end");let p=t.label||{},d=y("span",{class:"et-mark-stack-label","data-mark-label":"","data-overflow":p.overflow||"hide","data-min-width":p.min_width||0,style:$n(p)},y("span",{class:"et-mark-label-text"},St(o)));p.color||An(d,Ct(t,e,"var(--et-accent, #2563eb)"),c),c.append(d)}return c}function li(t,e,r,n,s,o,i){if(!e.label)return"";if(e.label.share){let a=s?n/s:0;return dt(a,e.label.format||"pct0",{type:"number",fallback:`${Math.round(a*100)}%`})}return Nn(t,e,r,i)}function ci(t){let r=(1-(t[0].size!=null?Math.max(.05,Math.min(1,Number(t[0].size))):.7))/2*100;return y("div",{class:"et-mark et-mark-stack",style:{top:`${r}%`,bottom:`${r}%`}})}function oc(t,e,r,n,s,o,i,a){let l=e.map(L=>{let E=Number(r[L.source]);return isFinite(E)&&E>0?E:0}),c=l.reduce((L,E)=>L+E,0),f=n?l.map(L=>c?L/c*100:0):l,u=e.findIndex(L=>L.source===e[0].diverge_at),p=Math.max(Math.abs(s),Math.abs(o),1e-9),d=L=>L/p*50,h=ci(e),m=f[u],b=(L,E)=>li(t,e[L],r,E,c,n,i),g=m/2;h.append(je(e[u],r,t,50-d(g),d(m/2),b(u,l[u]),a));for(let L=u-1;L>=0;L-=1){let E=f[L];h.append(je(e[L],r,t,50-d(g+E),d(E),b(L,l[L]),a)),g+=E}let w=m/2;h.append(je(e[u],r,t,50,d(m/2),"",a));for(let L=u+1;L<e.length;L+=1){let E=f[L];h.append(je(e[L],r,t,50+d(w),d(E),b(L,l[L]),a)),w+=E}return h}function sc(t,e,r,n,s,o,i){let a=(t.scale||{}).normalize==="percent";if(e[0].diverge_at)return oc(t,e,r,a,n,s,o,i);let l=e.map(d=>{let h=Number(r[d.source]);return isFinite(h)&&h>0?h:0}),c=l.reduce((d,h)=>d+h,0),f=ci(e),u=s-n||1,p=0;return e.forEach((d,h)=>{let m=a?c?l[h]/c*100:0:l[h],b=m/u*100;f.append(je(d,r,t,(p-n)/u*100,b,li(t,d,r,l[h],c,a,o),i)),p+=m}),f}function ic(t,e,r,n,s,o){let i=e.parts||{},a=E=>bt(r[i[E]]),[l,c,f,u,p]=["minimum","q1","median","q3","maximum"].map(a);if([l,c,f,u,p].some(E=>E==null))return y("span",{class:"et-null"},"\u2013");let d=Ct(e,r,"var(--et-accent, #2563eb)"),h=E=>Me(e,o,E,d),m=(E,N)=>{let R=Math.min(n(E),n(N)),C=Math.max(n(E),n(N));return{left:`${R}%`,width:`${C-R}%`,backgroundColor:d,...se(e,o,R,C,d).style}},b=y("div",{class:"et-mark et-mark-box"}),g=Yt(t,e,r,{context:s});e.gradient&&(g.color=h(f)),Mt(b,g),b.append(y("div",{class:"et-box-whisker",style:m(l,p)}));for(let E of[l,p])b.append(y("div",{class:"et-box-cap",style:{left:`${n(E)}%`,backgroundColor:h(E)}}));let w=m(c,u);b.append(y("div",{class:"et-box-iqr",style:{...w,borderColor:h(f),...e.gradient?{borderImageSource:w.backgroundImage,borderImageSlice:"1"}:{}}})),b.append(y("div",{class:"et-box-median",style:{left:`${n(f)}%`,backgroundColor:h(f)}}));let L=e.outliers&&Array.isArray(r[e.outliers])?r[e.outliers]:[];for(let E of L){let N=bt(E);N!=null&&b.append(Mt(y("div",{class:"et-box-outlier",style:{left:`${n(N)}%`,backgroundColor:h(N)}}),{name:"Outlier",value:jt(N,s.formatCode??t.fmt,t),color:h(N)},{priority:3}))}return b}function ac(t,e){let{col:r,row:n,track:s,clampPos:o,lo:i,hi:a,barCount:l,reverse:c,format:f,labelFor:u,context:p}=e,d=bt(n[t.source]);if(d==null)return;let h=t.size!=null?Number(t.size):l>1?Math.max(.25,.85-e.barIndex*.3):1;e.barIndex+=1;let m=Ct(t,n,"var(--et-accent, #2563eb)"),b,g;if(t.side==="left"||t.side==="right"){let F=Math.max(Math.abs(i),Math.abs(a),1e-9),B=Math.max(0,Math.min(50,Math.abs(d)/F*50));g=B,b=t.side==="left"?50-B:50}else{let F=o(0),B=o(d);b=F??0,g=B!=null?B-b:0,g<0&&(b+=g,g=-g)}let w=se(t,e,b,b+g,m),L=t.side==="left"?b:t.side==="right"?b+g:e.clampPos(d),E=w.at(L??b),N=Yt(r,t,n,{context:p});t.gradient&&(N.color=E),t.background&&s.prepend(y("div",{class:"et-mark et-mark-background",style:{inset:"0",backgroundColor:Y(t.background)||t.background}}));let R=t.pad==null?null:typeof t.pad=="number"?`${t.pad}px`:String(t.pad),C=R?typeof t.pad=="number"?`calc(${h*100}% - ${2*t.pad}px)`:`calc(${h*100}% - ${R} - ${R})`:`${h*100}%`,D=Mt(y("div",{class:`et-mark et-mark-bar${t.side?` et-mark-bar-${t.side}`:""}`,style:{...Ge(t.valign),left:`${b}%`,width:`${Math.max(0,g)}%`,height:C,backgroundColor:m,...w.style,...t.gradient?{opacity:"1"}:{}}}),N,{priority:2});if(s.append(D),!t.hide_labels&&t.label){let F=t.center&&!t.label.position?{...t,label:{...t.label,position:"outside_start"}}:t;s.append(u(r,F,n,{leftPct:b,widthPct:g,mark:D,color:E,colorAt:w.at,negative:c?d>=0:d<0||t.side==="left"},f))}}function lc(t,e){let{col:r,row:n,track:s,clampPos:o,format:i,labelFor:a,context:l}=e,c=Array.isArray(n[t.source])?n[t.source]:[],f=t.size!=null?Number(t.size):t.sources?9:6,p=(t.sources?Tn(t).map(d=>({point:d,raw:n[d.source]})):c.map(d=>({point:t,raw:yn(d),observation:d}))).map(d=>({...d,pct:o(d.raw)})).filter(d=>d.pct!=null);if(t.connect&&p.length>1){let d=p.map(b=>b.pct),h=Math.min(...d),m=Math.max(...d);m>h&&s.append(y("div",{class:"et-mark et-mark-range et-point-connector","aria-hidden":"true",style:{...Ge(t.valign),left:`${h}%`,width:`${m-h}%`,height:"1px",backgroundColor:"var(--et-muted, #94a3b8)"}}))}for(let{point:d,raw:h,pct:m,observation:b}of p){let g=Me(t,e,Number(h),Ct(d,n)),w=t.sources?Yt(r,d,n,{value:h,context:l}):oe(de(r,t,t.source,l),h,l.formatCode??r.fmt,b,g,["value","y"]);w.xValue=Number(h),t.gradient&&(w.color=g),s.append(Mt(Ie(y("div",{class:"et-mark et-mark-point",style:{...Ge(t.valign,!0),left:`${m}%`,width:`${f}px`,height:`${f}px`,backgroundColor:g}}),{...d,color:g}),w,{priority:3})),t.label&&s.append(a(r,d,{...n,[d.source]:h},{pointPct:m},i))}}function cc(t,e){let{col:r,row:n,track:s,clampPos:o,format:i,labelFor:a,context:l}=e,c=bt(n[t.source]);if(c==null)return;let f=o(c);if(f==null)return;let u=t.size!=null?Number(t.size):7,p=Me(t,e,c,Ct(t,n)),d=Yt(r,t,n,{context:l});t.gradient&&(d.color=p),s.append(Mt(Ie(y("div",{class:"et-mark et-mark-point",style:{...Ge(t.valign,!0),left:`${f}%`,width:`${u}px`,height:`${u}px`,backgroundColor:p}}),{...t,color:p}),d,{priority:3})),t.label&&s.append(a(r,t,n,{pointPct:f},i))}function fc(t,e){let{col:r,row:n,track:s,lo:o,span:i,format:a,labelFor:l,context:c}=e;s.append(nc(t,n,o,i,r,c)),t.label&&s.append(l(r,t,n,{pointPct:50},a))}function uc(t,e){let{col:r,row:n,track:s,pos:o,format:i,labelFor:a,context:l}=e,c=bt(n[t.source]);if(c==null)return;let f=c,u=bt(n[t.high]);if(u==null)return;let p=o(f),d=o(u),h=W=>W==null||W<0||W>100,m=(t.overflow==="arrow"||t.cap==="arrow")&&h(p),b=(t.overflow==="arrow"||t.cap==="arrow")&&h(d);if(m&&(p=p!=null&&p>100?100:0),b&&(d=d!=null&&d<0?0:100),p==null||d==null)return;p=Math.max(0,Math.min(100,p)),d=Math.max(0,Math.min(100,d));let g=Math.min(p,d),w=Math.max(p,d),L=t.size!=null?Number(t.size):4,E=Ct(t,n,"var(--et-accent, #2563eb)",u<f),N=ii(t,e,g,w,E),R=N.at(g),C=N.at(w),D=N.at((g+w)/2),F=Yt(r,t,n,{context:l});if(t.gradient&&(F.color=D),t.fill){let W=y("div",{class:"et-mark et-mark-range-fill",style:{top:"15%",bottom:"15%",transform:"none",left:`${g}%`,width:`${Math.max(0,w-g)}%`,backgroundColor:E,...N.style}});m&&W.append(y("span",{class:"et-mark-cap et-mark-arrow et-mark-arrow-start",style:{borderRightColor:R}})),b&&W.append(y("span",{class:"et-mark-cap et-mark-arrow et-mark-arrow-end",style:{borderLeftColor:C}})),s.append(Mt(W,F));let X=ai(t,p,d,D);X&&(X.style.left=`${(g+w)/2}%`,s.append(X)),t.label&&s.append(a(r,t,n,{pointPct:g},i));return}let B=y("div",{class:"et-mark et-mark-range",style:{...Ge(t.valign),left:`${g}%`,width:`${Math.max(0,w-g)}%`,height:`${L}px`,backgroundColor:E,...N.style}});if(t.cap==="line"||t.cap==="dot"){let W=`et-mark-cap${t.cap==="dot"?" et-mark-cap-dot":""}`;m||B.append(y("span",{class:`${W} et-mark-cap-start`,style:{backgroundColor:R}})),b||B.append(y("span",{class:`${W} et-mark-cap-end`,style:{backgroundColor:C}}))}m&&B.append(y("span",{class:"et-mark-cap et-mark-arrow et-mark-arrow-start",style:{borderRightColor:R}})),b&&B.append(y("span",{class:"et-mark-cap et-mark-arrow et-mark-arrow-end",style:{borderLeftColor:C}}));let J=ai(t,p,d,D);J&&B.append(J),s.append(Mt(B,F)),t.label&&s.append(a(r,t,n,{pointPct:g},i))}function dc(t,e){let{col:r,row:n,track:s,clampPos:o,format:i,labelFor:a,context:l}=e;s.append(ic(r,t,n,o,l,e));let c=o(n[t.source]);t.label&&c!=null&&s.append(a(r,t,n,{pointPct:c},i))}function pc(t,e){let{col:r,row:n,track:s,pos:o,format:i,labelFor:a,context:l}=e,c=is(t,n,o,Ct(t,n,"var(--et-accent, #2563eb)"),f=>se(t,e,f.left,f.left+f.width).style);if(c){let f=Te(n[t.source],t.distribution),u=0,p=0;for(let h of f)for(let m of h)u++,p=Math.max(p,m.density);let d=h=>jt(h,l.formatCode??r.fmt,r);Mt(c,{name:de(r,t,t.source,l),value:"Density band",color:Me(t,e,(f[0][0].x+f.at(-1).at(-1).x)/2,Ct(t,n)),details:[{name:"Support start",value:d(f[0][0].x)},{name:"Support end",value:d(f.at(-1).at(-1).x)},{name:"Peak density",value:jt(p)},{name:"Samples",value:jt(u)}]}),s.append(c),t.label&&s.append(a(r,t,n,{pointPct:50},i))}}function hc(t,e){t===e.stack[0]&&e.track.append(sc(e.col,e.stack,e.row,e.lo,e.hi,e.format,e.context))}var mc={bar:ac,points:lc,point:cc,range:uc,strip:fc,boxplot:dc,distribution:pc,stacked_bar:hc};function fi(t,e){mc[t.kind]?.(t,e)}function Fr(t,e){let r=t.scale||{};if(e?.shared)return{lo:e.min,hi:e.max,span:e.max-e.min||1,transform:r.transform};let n=r.domain&&r.domain[0]!=null?Number(r.domain[0]):e?.min??0,s=r.domain&&r.domain[1]!=null?Number(r.domain[1]):e?.max??1,o=(t.encodings||[]).some(l=>l.kind==="bar"||l.kind==="stacked_bar"),i=(t.encodings||[]).filter(l=>l.kind==="bar"),a=i.length>0&&i.every(l=>l.fit_to_data)&&!(t.encodings||[]).some(l=>l.kind==="stacked_bar");return r.include_zero!==!1&&o&&!a&&r.transform!=="log"&&(r.domain?.[0]==null&&(n=Math.min(0,n)),r.domain?.[1]==null&&(s=Math.max(0,s))),(t.encodings||[]).some(l=>l.center||l.side||l.diverge_at)&&(!r.domain||n>=0)&&(s=Math.max(Math.abs(n),Math.abs(s)),n=-s),{lo:n,hi:s,span:s-n||1,transform:r.transform}}function zn(t,e,r=4,n=null){if(!isFinite(t)||!isFinite(e)||e<=t)return[];if(n==="log"&&t>0){let c=[];for(let f=Math.floor(Math.log10(t))-1;f<=Math.ceil(Math.log10(e));f+=1)for(let u of[1,2,5]){let p=u*Math.pow(10,f);p>=t&&p<=e&&c.push(Number(p.toPrecision(12)))}if(c.length)return c}let s=(e-t)/Math.max(1,r),o=Math.pow(10,Math.floor(Math.log10(s))),i=s/o,a=(i>=5?5:i>=2.5?2.5:i>=2?2:1)*o,l=[];for(let c=Math.ceil(t/a)*a;c<=e+a*1e-6;c+=a)l.push(Number(c.toFixed(10)));return l}function ui(t,e,r=4,n=null){if(n!=="log")return zn(t,e,r,n).map(o=>({value:o,major:!0}));if(!(t>0)||!Number.isFinite(e)||e<=t)return[];let s=new Map([[t,{value:t,major:!0}],[e,{value:e,major:!0}]]);for(let o=Math.floor(Math.log10(t));o<=Math.ceil(Math.log10(e));o++)for(let i=1;i<=9;i++){let a=Number((i*Math.pow(10,o)).toPrecision(12));a>=t&&a<=e&&!s.has(a)&&s.set(a,{value:a,major:i===1})}return[...s.values()].sort((o,i)=>o.value-i.value)}function jr(t,e,r,n=!1){let s=gc(t,e,r);return o=>{let i=s(o);return i==null?null:n?100-i:i}}function gc(t,e,r){if(r==="log"&&t>0&&e>t){let s=Math.log(t),o=Math.log(e)-s||1;return i=>{let a=bt(i);return a==null||a<=0?null:(Math.log(a)-s)/o*100}}let n=e-t||1;return s=>{let o=bt(s);return o!=null?(o-t)/n*100:null}}var In="http://www.w3.org/2000/svg",di=Symbol.for("evidential.sparklineGradientCounter");function Fn(t,e,{min:r,max:n,top:s,bottom:o,origin:i,opacity:a=1}){let l=document.createElementNS(In,"linearGradient"),c=`et-sparkline-gradient-${document[di]=(document[di]||0)+1}`;l.setAttribute("id",c),l.setAttribute("gradientUnits","userSpaceOnUse"),l.setAttribute("x1","0"),l.setAttribute("x2","0"),l.setAttribute("y1",String(o)),l.setAttribute("y2",String(s)),l.setAttribute("spreadMethod","pad");let f=n-r||1,u=[...new Set([r,n,i,...e.breakpoints||[]])].filter(h=>h>=r&&h<=n).sort((h,m)=>h-m),p=new Set(u);for(let h=1;h<u.length;h++){let m=u[h-1],b=u[h],g=Math.max(1,Math.ceil(32*(b-m)/f));for(let w=1;w<g;w++)p.add(m+w/g*(b-m))}for(let h of[...p].sort((m,b)=>m-b)){let m=document.createElementNS(In,"stop");m.setAttribute("offset",String((h-r)/f));let b=e(h),g=b,w=1;if(ot.valid(b)){let E=ot(b);g=E.hex("rgb"),w=E.alpha()}let L=Array.isArray(a)?a[0]+(a[1]-a[0])*(h<i?(i-h)/(i-r||1):(h-i)/(n-i||1)):a;m.setAttribute("stop-color",g),m.setAttribute("stop-opacity",String(w*L)),l.append(m)}let d=t.querySelector("defs");return d||(d=document.createElementNS(In,"defs"),t.prepend(d)),d.append(l),`url(#${c})`}function bc(t,e,r){if(e.colors&&t&&typeof t=="object"&&!Array.isArray(t)){let n=t[e.color_by];if(typeof n=="string"&&Object.hasOwn(e.colors,n))return gr(Y(e.colors[n]))}return typeof r=="string"?gr(Nt(r.trim(),e)):null}function Gn(t,e,r,n,s){let o=t.sparkline_options||{},i=re(e,o),a=i.filter(G=>G[1]!=null);if(!a.length)return y("span",{class:"et-null"},"\u2013");let l=r||Bn(t,a.map(G=>G[1]),n),c=Array.isArray(s)?s:[],f=(G,ht)=>fs(G,o)||bc(G,o,c[ht]);if(o.type==="change")return Xs(i,o,l,f);let u=o.width||64,p=o.height||18,d=1.5,h=a.map(G=>G[1]),m=Math.min(...h),b=Math.max(...h),g=bt(o.reference);g!=null&&(m=Math.min(m,g),b=Math.max(b,g)),o.fit_to_data||(m=Math.min(0,m),b=Math.max(0,b)),n?.shared&&(m=n.min,b=n.max);let w=b-m||1,L=G=>bt(G)??(typeof G=="string"&&/^\d{4}-\d\d-\d\d/.test(G)?Date.parse(G):NaN),E=i.map(G=>L(G[0])),N=E.every(Number.isFinite),R=N?Math.min(...E):0,C=N?Math.max(...E):i.length-1,D=Math.max(m,Math.min(b,g??0)),F=d+(p-d*2)*(1-(D-m)/w),B=i.map(([G,ht,pt],yt)=>({x:C>R?d+((N?E[yt]:yt)-R)/(C-R)*(u-d*2):u/2,y:ht==null?null:d+(p-d*2)*(1-(ht-m)/w),raw:[G,ht],source:pt,color:ht==null?null:f(pt,yt)})),J=Y(o.color)||"var(--et-accent, #2563eb)",W=G=>G.color||l?.(G.raw[1])||J,X="http://www.w3.org/2000/svg",ct=document.createElementNS(X,"svg");ct.setAttribute("class","et-sparkline"),ct.setAttribute("width",String(u)),ct.setAttribute("height",String(p)),ct.setAttribute("viewBox",`0 0 ${u} ${p}`);let ut=([G,ht])=>{let pt=document.createElementNS(X,"title"),yt=jt(ht,o.y_fmt);return pt.textContent=G==null||G===""?yt:`${G}: ${yt}`,pt};if(g!=null&&g>=m&&g<=b||g==null&&!o.fit_to_data&&m<0&&b>0){let G=document.createElementNS(X,"line");G.setAttribute("x1","0"),G.setAttribute("x2",String(u)),G.setAttribute("y1",String(F)),G.setAttribute("y2",String(F)),G.setAttribute("class","et-sparkline-reference"),G.setAttribute("stroke",o.reference_color||"color-mix(in srgb, CanvasText 20%, transparent)"),G.setAttribute("stroke-width","1"),g!=null&&(G.setAttribute("stroke-dasharray","2 2"),G.append(ut([null,g]))),ct.append(G)}let at=o.type||"line",rt={min:m,max:b,origin:D,top:d,bottom:p-d},gt=l&&(at==="line"||at==="area"||at==="bar")?Fn(ct,l,rt):J,wt=o.fill_opacity??(l?1:.22),Et=G=>l&&wt===1?gt:l||Array.isArray(wt)?Fn(ct,l||(()=>G),{...rt,opacity:wt}):G,Gt=!!o.markers||at==="points",pe=o.markers==="ends";if(at==="bar"){let G=u/B.length,ht=Math.max(1,G*.7);B.forEach(pt=>{if(pt.y==null)return;let yt=Math.min(pt.y,F),x=document.createElementNS(X,"rect");x.setAttribute("x",String(Math.max(0,pt.x-ht/2))),x.setAttribute("y",String(yt)),x.setAttribute("width",String(ht)),x.setAttribute("height",String(Math.max(1,Math.abs(F-pt.y)))),x.setAttribute("rx","0.5");let _=pt.color||gt;x.setAttribute("fill",_),x.append(ut(pt.raw)),Mt(x,oe(pt.raw[0],pt.raw[1],o.y_fmt,pt.source,W(pt),[o.x,o.y,"x","y","value"]),{priority:2}),ct.append(x)})}else if(at!=="points"){let G=[],ht=[];for(let k of B)k.y==null?(ht.length&&G.push(ht),ht=[]):ht.push(k);ht.length&&G.push(ht);let pt=o.signed&&!l,yt=at==="area"?Et(J):null,x=at==="area"&&pt?Et("var(--et-negative, #dc2626)"):null,_=l||Array.isArray(wt)?1:wt;for(let k of G){let H=k.map(V=>`${V.x},${V.y}`).join(" ");if(at==="area")if(pt){let V=yc(k,F);jn(X,ct,V,F,v=>Math.min(v.y,F),yt,_),jn(X,ct,V,F,v=>Math.max(v.y,F),x,_)}else jn(X,ct,k,F,V=>V.y,yt,_);let M=document.createElementNS(X,"polyline");M.setAttribute("points",H),M.setAttribute("fill","none"),M.setAttribute("stroke",gt),M.setAttribute("stroke-width","1.25"),M.setAttribute("stroke-linejoin","round"),M.setAttribute("stroke-linecap","round"),ct.append(M)}}return B.forEach((G,ht)=>{if(G.y==null)return;let pt=ht===0||ht===B.length-1,yt=Gt&&(!pe||pt),x=G.color||Y(o.marker_color)||W(G),_;yt&&o.shape&&o.shape!=="circle"?(_=ze({shape:o.shape,angle:o.angle,color:x,outline:o.outline??!1}),_.setAttribute("x",String(G.x-2.2)),_.setAttribute("y",String(G.y-2.2)),_.setAttribute("width","4.4"),_.setAttribute("height","4.4"),_.style.width=_.style.height="4.4px"):(_=document.createElementNS(X,"circle"),_.setAttribute("cx",String(G.x)),_.setAttribute("cy",String(G.y)),_.setAttribute("r",yt?"2.2":"2.5"),_.setAttribute("fill",yt?x:"transparent"),yt&&o.outline&&(_.setAttribute("stroke",o.outline===!0?"var(--et-marker-outline, color-mix(in srgb, Canvas 60%, transparent))":Y(o.outline)),_.setAttribute("stroke-width","1"))),_.dataset.sparklineObservation="true",_.append(ut(G.raw));let k=at==="area"&&o.signed&&!l&&!yt?G.raw[1]<(g??0)?"var(--et-negative, #dc2626)":J:yt?x:at==="bar"?W(G):l?.(G.raw[1])||J;Mt(_,oe(G.raw[0],G.raw[1],o.y_fmt,G.source,k,[o.x,o.y,"x","y","value"]),{priority:3}),ct.append(_)}),ct}function yc(t,e){let r=[];for(let n of t){let s=r.at(-1);if(s&&(s.y-e)*(n.y-e)<0){let o=(e-s.y)/(n.y-s.y);r.push({x:s.x+o*(n.x-s.x),y:e})}r.push(n)}return r}function jn(t,e,r,n,s,o,i){let a=document.createElementNS(t,"polygon"),l=r.map(c=>`${c.x},${s(c)}`).join(" ");a.setAttribute("points",`${l} ${r[r.length-1].x},${n} ${r[0].x},${n}`),a.setAttribute("fill",o),a.setAttribute("opacity",String(i)),e.append(a)}function pi(t,e,r,n,s={}){let o=(N,R,C,D,F)=>Mt(ys(N,R,C,D,F),Yt(N,R,C,{context:s}),{priority:1,navigate:!1}),i=t.encodings||[],a=t.scale||{},{lo:l,hi:c,span:f}=Fr(t,r),u=i.some(N=>N.kind==="bar"&&N.direction==="left"),p=jr(l,c,a.transform,u),d=N=>{let R=p(N);return R==null?null:Math.max(0,Math.min(100,R))},h=y("div",{class:"et-marks"});if(h.setAttribute("role","img"),i.some(N=>["above","below"].includes(N.label?.position))&&h.classList.add("et-marks-tall"),a.gridlines)for(let N of zn(l,c,4,a.transform)){let R=p(N);R!=null&&h.append(y("div",{class:"et-mark-gridline",style:{left:`${Math.max(0,Math.min(100,R))}%`}}))}let m=i.filter(N=>N.kind==="bar"&&N.reference!=null).map(N=>({value:N.reference,color:N.reference_color,label:N.reference_label})),b=i.some(N=>N.center);b&&h.classList.add("et-marks-centered");let g=[...b?[{value:0,center:!0}]:[],...t.references||[],...m],w=document.createDocumentFragment();for(let N of g){if(N.value==null||!isFinite(Number(N.value)))continue;let R=p(Number(N.value));if(R==null)continue;let C=R;if(N.high!=null&&isFinite(Number(N.high))){let D=p(Number(N.high));if(D==null)continue;let F=Math.max(0,Math.min(100,Math.min(C,D))),B=Math.max(0,Math.min(100,Math.max(C,D)));if(B<=F)continue;w.append(y("div",{class:"et-mark-band",style:{left:`${F}%`,width:`${B-F}%`,backgroundColor:Y(N.color)}})),N.label&&h.append(y("span",{class:"et-mark-reference-label",style:{left:`${F}%`}},String(N.label)));continue}C<0||C>100||(h.append(y("div",{class:`et-mark-reference${N.center?" et-mark-centerline":""}`,style:{left:`${C}%`,backgroundColor:Y(N.color)||"var(--et-reference, #0f766e)"}})),N.label&&h.append(y("span",{class:"et-mark-reference-label",style:{left:`${C}%`}},String(N.label))))}h.prepend(w);let L={col:t,row:e,track:h,pos:p,clampPos:d,lo:l,hi:c,span:f,reverse:u,format:n,labelFor:o,context:s,barCount:i.filter(N=>N.kind==="bar").length,barIndex:0,stack:i.filter(N=>N.kind==="stacked_bar")};for(let N of i)fi(N,L);h.querySelector(".et-mark, .et-mark-strip, .et-density-band")||h.append(y("span",{class:"et-null"},String(t.null_text??(n?n(null):"\u2013"))));let E=[...new Set([...h.querySelectorAll("[data-et-tooltip]:not([data-mark-label])")].map(N=>ne(Ks(N))))].join(`
`);return h.setAttribute("aria-label",E||"No observations"),h}function hi(t,e,r,n,s){let o=t.bar_options||{},i=Number(e),a=n?.shared||o.fit_to_data?n?.min??0:Math.min(0,n?.min??0),l=n?.shared||o.fit_to_data?n?.max??0:Math.max(0,n?.max??0),c=i<0,f=o.direction==="left",u=o.bar_color_column&&s?Nt(s[o.bar_color_column],o):null,p=c?Nt(s?.[o.bar_color_negative_column],o)||u||Y(o.bar_color_negative)||Y(o.bar_color)||"var(--et-negative, #dc2626)":u||Y(o.bar_color)||"var(--et-accent, #2563eb)",d=y("span",{class:`et-bar-label${o.hide_labels?" et-hidden":""}`},St(r)),h=o.background_color?{backgroundColor:o.background_color}:{},m=o.pad==null?null:typeof o.pad=="number"?`${o.pad}px`:String(o.pad),b;if(o.center){let g=Math.max(Math.abs(a),Math.abs(l),1e-9),w=Math.max(0,Math.min(100,Math.abs(i)/g*100))/2,L=y("div",{class:`et-bar et-bar-${c?"left":"right"}`,style:{width:`${w}%`,backgroundColor:p}}),E=y("div",{class:"et-bar-axis"}),N=y("div",{class:"et-bar-wrap"},[E,L]);d.classList.add(c?"et-bar-label-right":"et-bar-label-left"),b=y("div",{class:"et-bar-cell et-bar-center",style:h},[N,d])}else{let g=l-a||1,w=Math.max(0,Math.min(100,(i-a)/g*100)),L=y("div",{class:`et-bar${f?" et-bar-fill-left":""}`,style:{width:`${w}%`,backgroundColor:p}}),E=_c(o,a,g,f),N=y("div",{class:`et-bar-wrap${c?" et-bar-negative":""}`},[L,...E]);b=y("div",{class:"et-bar-cell",style:h},[N,d])}return m&&b.style.setProperty("--et-bar-pad",m),b}function _c(t,e,r,n){if(t.reference==null||!isFinite(Number(t.reference)))return[];let s=Math.max(0,Math.min(100,(Number(t.reference)-e)/r*100)),o=n?100-s:s,i=Y(t.reference_color)||"var(--et-reference, #0f766e)",a=[y("div",{class:"et-bar-reference",style:{left:`${o}%`,backgroundColor:i}})];if(t.reference_label){let l=o>60?"translateX(-100%)":o<40?"translateX(0)":"translateX(-50%)";a.push(y("span",{class:"et-bar-reference-label",style:{left:`${o}%`,color:i,transform:l}},String(t.reference_label)))}return a}function mi(t,e,r){let n=t.symbol_options||{},s=Number(e);if(e==null||e===""||Number.isNaN(s))return y("span",{class:"et-null"},r??"\u2013");let o=Math.max(0,Math.round(s)),i=n.max!=null?Math.max(o,Math.round(Number(n.max))):o,a=y("span",{class:"et-symbols",role:"img","aria-label":n.max!=null?`${o} of ${i} symbols`:`${o} symbols`});n.size!=null&&(a.style.fontSize=`${n.size}em`),n.gap!=null&&(a.style.gap=`${n.gap}em`);for(let l=0;l<i;l++){let c=l<o;if(n.image){a.append(y("img",{class:`et-symbol-image${c?"":" et-symbol-empty"}`,src:String(n.image),alt:"",loading:"lazy"}));continue}let f=$s(n,c);if(f){let d=y("span",{class:`et-symbol-box et-symbol-box-${f.shape}${c?"":" et-symbol-empty"}`,"data-shape":f.shape,"data-angle":f.angle,"data-hollow":String(f.hollow),style:{width:n.size!=null?"1em":"0.85em",height:n.size!=null?"1em":"0.85em",color:Y(c?n.color:n.empty_color)||Y(n.color)||"currentColor"}},ze({...f,outline:n.outline}));a.append(d);continue}let u=y("span",{class:`et-symbol${c?"":" et-symbol-empty"}`},c?n.symbol||"\u25CF":n.empty||n.symbol||"\u25CF"),p=c?n.color:n.empty_color;p&&(u.style.color=Y(p)),a.append(u)}return a}function xc(t){let e=t.neutral_range;if(typeof e=="string"){let r=e.match(/^\s*(-?\d+(?:\.\d+)?)\s*(?::|\.\.)\s*(-?\d+(?:\.\d+)?)\s*$/);if(r)return[Number(r[1]),Number(r[2])]}return Array.isArray(e)&&e.length===2?[Number(e[0]),Number(e[1])]:typeof e=="number"&&isFinite(e)?[-Math.abs(e),Math.abs(e)]:[t.neutral_min??0,t.neutral_max??0]}function Hn(t,e){let r=t.delta_options||{},n=e==null,s=n?0:Number(e),[o,i]=xc(r),a=n||(o==null||s>=o)&&(i==null||s<=i),l=s>0,c=a?!1:r.down_is_good?!l:l,f=a?"et-delta-neutral":c?"et-delta-good":"et-delta-bad",u=r.show_symbol===!1?"":a?"\u2013":l?"\u25B2":s<0?"\u25BC":"\u2013",p=t.fmt&&t.fmt.startsWith("pct")?dt(Math.abs(s),t.fmt,{type:"number",fallback:String(Math.abs(s))}):Math.abs(s).toLocaleString(void 0,{maximumFractionDigits:1}),d=r.show_value===!1||n?"":p,h=d?y("span",{class:"et-delta-value"},d):null,m=u?y("span",{class:"et-delta-indicator"},u):null,b=r.symbol_position==="left"?[m,h]:[h,m],g=[];for(let L of b)L&&(g.length&&g.push(" "),g.push(L));let w=["et-delta",f,r.chip?"et-delta-chip":""].filter(Boolean).join(" ");return y("span",{class:w},g.length?g:"\u2013")}function kc(t,e,r,n){let s=n.rules;if(!s)return null;for(let o of s)if(o.type==="substitute"&&!(o.columns!=="*"&&!o.columns.includes(t.name))&&!(o.rows&&!o.rows.includes(e.__row_id))){if(o.kind==="missing"){if(r==null)return o.text;continue}if(r!=null){if(o.kind==="zero"&&Number(r)===0||o.kind==="values"&&(o.values||[]).includes(r))return o.text;if(!isNaN(Number(r))){let i=Number(r);if(o.kind==="small"&&i<o.threshold||o.kind==="large"&&i>o.threshold)return o.text}}}return null}function wc(t,e,r){let n=r.rules;if(!n||!n.length)return{fmt:null,style:null};let s=null,o=null;for(let i of n)i.columns!=="*"&&!i.columns.includes(t.name)||i.rows&&!i.rows.includes(e.__row_id)||(i.fmt!=null&&(s=i.fmt),i.style&&(o={...o||{},...i.style}));return{fmt:s,style:o}}function Mc(t,e,r,n,s,o,i,a){e.font_color&&(t.style.color=Y(e.font_color)),e.font_weight&&(t.style.fontWeight=e.font_weight),e.font_style&&(t.style.fontStyle=e.font_style);let l=e.footnote||a.footnote_column;if(i&&l&&r[l]){let c=String(r[l]).trim();if(c){let f=n.footnotes.find(u=>u.text===c);f||(f={text:c,index:n.footnotes.length+1,rows:new Set},n.footnotes.push(f)),f.rows.add((n.rowNumberBase||0)+s+1),t.append(y("sup",{class:"et-footnote-mark",title:c,"data-footnote-index":f.index}))}}if(o)for(let[c,f]of Object.entries(o))["background","background-color"].includes(c)&&Ft(t,f)||t.style.setProperty(c,f)}function gi({row:t,col:e,index:r,ctx:n,rowIndex:s,options:o,toggleGroup:i,isCollapsed:a,rowColorStyles:l}){let c=t.render_type==="row_total",f=t.render_type==="row_subtotal",u=t.__hide_cell||{},p=Zt(ge(e),e,o);o.section_indent&&(n.displayInset||n.insetGroups?.has(t.__parent_key))&&!f&&!c&&($t(o,e)||!o.stub&&r===0)&&(p.paddingLeft=Er(Number(n.displayInset)||1,o,n.displayToggleDepth));let d=n.accordion?zs(t,r,n):0;if(d>0){let rt=r===0&&!n.rowNumbers?"0.25rem":"0.375rem";p.paddingLeft=`calc(${rt} + ${d}rem)`}let h=y("td",{class:`et-td${$t(o,e)?" et-stub":""}`,style:p}),m=wc(e,t,o),b=e.fmt_column&&t[e.fmt_column]!=null?String(t[e.fmt_column]):e.fmt,g=(rt=!0)=>{if(Zs(h,e,t,o,b),e.cell_style?.color&&(h.style.color=Y(e.cell_style.color)),Mc(h,e,t,n,s,m.style,rt,o),e.font_color||e.cell_style?.color||m.style?.color){Re(h);for(let gt of h.querySelectorAll(".et-chip"))Re(gt),gt.style.color="inherit"}return h};if(n.section&&r<n.dimCount){let rt=c?0:f?(t.__level??n.dimCount)-1:n.dimCount-1;if(r===rt)f&&(h.rowSpan=n.rowspans?.[s]??1);else return r>rt?g(!1):null}l&&(Ft(h,l.backgroundColor),h.style.color=l.color,Rt(h,{policy:"cell"})),e.highlight&&Ft(h,e.highlight);let w=e.cell_style||{};w.background_column&&t[w.background_column]!=null?Ft(h,Nt(String(t[w.background_column]),w)):w.background&&Ft(h,w.background),(e.highlight||w.background||w.background_column)&&Rt(h,{policy:"cell"}),w.color&&(h.style.color=Y(w.color)),w.border&&(h.style.border=w.border),w.padding&&(h.style.padding=w.padding),e.viz_include_subtotals===!1&&f&&e.viz&&h.classList.add("et-no-viz");let L=(t.__level??0)-1;if(f&&r===L&&!n.section){let rt=y("button",{class:`et-chevron${a?"":" et-chevron-open"}`,type:"button","aria-label":`Toggle group ${t[e.name]??""}`,"aria-expanded":String(!a),onclick:gt=>{gt.stopPropagation(),i(t.__group_key,!0)}},"\u25B6");h.append(rt),h.dataset.groupKey=t.__group_key,h.addEventListener("click",gt=>{gt.stopPropagation(),i(t.__group_key,!1)})}let E=e.repeat_values===!1&&!f&&!c&&n.previousDetailRow&&Object.is(t[e.name],n.previousDetailRow[e.name]);if(u[e.name]||E)return g(!1);if(e.template){let rt=String(e.template).replace(/\{(\w+)\}/g,(gt,wt)=>{let Et=t[wt];if(Et==null)return"";let Gt=(e.template_fmt||{})[wt];return dt(Et,Gt,{type:e.type,fallback:Kr(Et)})});return h.append(y("span",{class:"et-cell-value"},St(rt))),g()}let N=t[e.name],R=kc(e,t,N,o);if(R!=null)return h.append(y("span",{class:"et-cell-value et-substituted"},R)),g();if(N!=null&&(typeof N=="number"||typeof N=="string"&&N.trim()!==""&&!isNaN(Number(N)))){let rt=Number(N);e.blank_below!=null&&rt<e.blank_below&&(N=null),e.blank_above!=null&&rt>e.blank_above&&(N=null)}if(N==null&&!e.encodings?.length){if(e.viz==="delta")h.append(Hn(e,N));else{let rt=e.null_text??o.null_text??"\u2013";h.append(y("span",{class:"et-null"},String(rt)))}return g()}let C=e.fmt_column&&t[e.fmt_column]!=null?String(t[e.fmt_column]):e.fmt,F=(e.align_decimals??o.align_decimals)&&n.decimals.has(e.name)?Os(C||"num",n.decimals.get(e.name)):C,B=m.fmt!=null?m.fmt:c&&e.total_fmt?e.total_fmt:f&&e.subtotal_fmt?e.subtotal_fmt:F,J=(rt,gt={})=>{if(rt==null)return String(e.null_text??o.null_text??"\u2013");let wt=dt(rt,gt.format??B,{type:typeof rt=="number"?"number":e.type,range:n.formatRanges.get(e.name),fallback:Kr(rt),relative:e.relative});return Number(rt)<0&&e.bracket_negatives?`(${String(wt).replace(/^-/,"")})`:wt},W=J(N);b=B;let X=null;if(e.viz==="color"&&!c&&!(f&&e.viz_include_subtotals===!1)){let rt=n.ranges.get(e)||n.ranges.get(e.name);(rt||(e.color_options||{}).conditional_colors)&&(X=kn(e,t,rt||{min:0,max:0},n.colorScales.get(e)||n.colorScales.get(e.name)))}let ct=(e.red_negatives||e.negative_color)&&!isNaN(Number(N))&&Number(N)<0,ut=Sc(e,N,W,n,t,J,B);if(ut.classList?.contains("et-marks")){let rt=ut.querySelectorAll(":scope > .et-mark-band, :scope > .et-mark-gridline, :scope > .et-mark-reference");if(rt.length){h.classList.add("et-has-guides");for(let gt of[!1,!0]){let wt=[...rt].filter(Gt=>Gt.classList.contains("et-mark-centerline")===gt);if(!wt.length)continue;let Et=y("div",{class:"et-cell-guide-track"},wt);h.append(y("div",{class:`et-cell-guides${gt?" et-cell-guides-foreground":""}`,"aria-hidden":"true"},Et))}}}ct&&(ut.classList?.add("et-negative"),e.negative_color&&(ut.style.color=Y(e.negative_color)));let at=e.link?Se(t[e.link]):null;return at&&t.render_type!=="row_total"?h.append(y("a",{class:"et-cell-link",href:String(at),target:e.link_new_tab?"_blank":null,rel:e.link_new_tab?"noopener noreferrer":null},e.link_label?e.link_label:ut)):h.append(ut),X&&(Ft(h,X.backgroundColor),h.style.color=X.color,h.classList.add("et-color-cell"),Rt(h,{policy:"cell"})),g()}function Sc(t,e,r,n,s,o,i){let a=s.render_type==="row_subtotal",l;if(t.encodings&&t.encodings.length&&s.render_type!=="row_total")l=pi(t,s,n.ranges.get(t)||n.ranges.get(t.name),o,{columns:n.columns,options:n.options,formatCode:i});else if(t.viz==="bar"&&!(a&&t.viz_include_subtotals===!1)&&s.render_type!=="row_total")l=hi(t,e,r,n.ranges.get(t)||n.ranges.get(t.name),s);else if(t.viz==="delta")l=Hn(t,e);else if(t.viz==="sparkline"){let c=t.sparkline_options?.color_column;l=Gn(t,e,n.sparklineScales?.get(t),n.ranges.get(t),c?s[c]:null)}else if(t.viz==="symbols")l=mi(t,e,r);else if(t.html)l=y("span",{html:String(e)});else if(t.markdown)l=y("span",{class:"et-cell-value"}),l.append(me(String(e)));else if(t.logo&&s[t.logo]){let c=String(s[t.logo]),f=t.logo_options||{};l=y("span",{class:"et-cell-media"},[y("img",{class:"et-cell-logo",src:`https://img.logo.dev/${encodeURIComponent(c)}`,alt:c,loading:"lazy",style:f.height?{height:`${f.height}px`}:{}}),y("span",{class:"et-cell-media-label"},St(r))])}else if(t.image&&s[t.image]){let c=t.image_options||{};l=y("span",{class:"et-cell-media"},[y("img",{class:"et-cell-image",src:String(s[t.image]),alt:String(c.alt||""),style:{...c.height?{height:`${c.height}px`}:{},...c.width?{width:`${c.width}px`}:{}}}),y("span",{class:"et-cell-media-label"},St(r))])}else if(t.icon_map&&t.icon_map[String(e)]!=null){let c=t.icon_map[String(e)];l=/^(https?:|data:|\/)/.test(c)?y("span",{class:"et-cell-icon"},[y("img",{class:"et-icon-image",src:c,alt:String(e),loading:"lazy",title:String(e)})]):y("span",{class:"et-cell-icon et-icon-glyph",title:String(e)},c)}else if(t.type==="boolean"&&t.boolean_options){let c=t.boolean_options,f=e===!0||e===1||e==="true",u=(f?c.true_text:c.false_text)??r,p=f?c.true_symbol:c.false_symbol;l=y("span",{class:`et-cell-value et-boolean ${f?"et-boolean-true":"et-boolean-false"}`},p?[y("span",{class:"et-boolean-symbol"},p),` ${u}`]:u)}else if(t.viz==="chip"){let c=n.ranges.get(t)||n.ranges.get(t.name),f=c||(t.color_options||{}).conditional_colors?kn(t,s,c||{min:0,max:0},n.colorScales.get(t)||n.colorScales.get(t.name)):null,u=y("span",{class:"et-chip"},St(r)),p=(t.chip_options||{}).min_width;p!=null&&(u.style.minWidth=typeof p=="number"?`${p}px`:String(p)),f&&(u.style.backgroundColor=f.backgroundColor,u.style.color=fe(f.backgroundColor),Rt(u)),l=u}else l=y("span",{class:"et-cell-value"},St(r));return l}function Gr(t,e,r,n,s){let o=r.options;t.render_type==="row_section"&&t.__combined?t={...t,render_type:"row_subtotal",__level:0,[e[0]?.name]:t.__label}:["row_total","row_subtotal"].includes(t.render_type)&&t.__label&&e[0]&&t[e[0].name]==null&&(t={...t,[e[0].name]:t.__label});let i=t.render_type||"cell_data";if(i!=="cell_data"&&(r.previousDetailRow=null),i==="row_section"){let m=e.length+(r.rowNumbers?1:0)+(o.link?1:0),b=t.__label??(e[0]?t[e[0].name]:""),g=t.__align==="center"?"center":"left",w=Fe(r.shadingCounter.value++,o);return y("tr",{class:`et-row et-row-section${w?" et-row-shaded":""}`},[y("td",{class:`et-td et-section-cell et-section-${g}`,colspan:m},String(b??""))])}if(i==="row_spacer"){let m=e.length+(r.rowNumbers?1:0)+(o.link?1:0),b=t.__height==null?{}:{height:typeof t.__height=="number"?`${t.__height}px`:String(t.__height)};return y("tr",{class:"et-row et-row-spacer"},[y("td",{class:"et-td et-spacer-cell",colspan:m,style:b})])}let a=i==="row_total",l=i==="row_subtotal",c=l&&t.__group_key&&s.isCollapsed(t.__group_key),f=o.link&&Se(t[o.link]),u=o.row_conditional_colors?t[o.row_conditional_colors]:null,p=typeof u=="string"?we(Nt(u,o)):null,d=y("tr",{class:["et-row",a?"et-row-total":"",l?"et-row-subtotal":"",t.__combined?"et-row-combined":"",f?"et-row-link":"",l?"et-row-collapsible":"",(i==="cell_data"||t.__combined)&&Fe(r.shadingCounter.value++,o)?"et-row-shaded":""].filter(Boolean).join(" ")});if(f&&d.addEventListener("click",()=>{window.location.href=f}),ei(d,t,r.selected,o,s.model,s.findSelectedRow),r.rowNumbers){let m=y("td",{class:"et-td et-row-num","data-column-index":0},String((r.rowNumberBase||0)+n+1));p&&(Ft(m,p.backgroundColor),m.style.color=p.color,Rt(m,{policy:"cell"})),d.append(m)}let h=n;if(e.forEach((m,b)=>{let g=gi({row:t,col:m,index:b,ctx:r,rowIndex:h,options:o,toggleGroup:(w,L)=>s.toggleGroup(w,L),isCollapsed:c,rowColorStyles:p});g&&(ue(g,m,b,r),d.append(g))}),o.link){let m=y("td",{class:"et-td et-td-chevron"});f&&m.append(y("span",{class:"et-row-chevron"},"\u203A")),d.append(m)}return r.previousDetailRow=i==="cell_data"?t:null,d}function bi(t,e,r,n){let s={...r},o=s.options,i=y("table",{class:`et-table${s.hasTopAxis?" et-has-top-axis":""}`}),a=oi(t,{rowNumbers:s.rowNumbers,link:!!o.link});a&&i.append(a);let l=n.header;!s.isEmpty&&s.stats&&l.append(n.statistics),s.hasTopAxis&&vc(l,t,s),i.append(l);let c=y("tbody");if(s.shadingCounter={value:0},s.previousDetailRow=null,s.isEmpty){c.classList.add("et-empty-body"),c.dataset.emptyMessage=s.emptyMessage;for(let f=0;f<s.emptyRows;f++)c.append(Cc(t,s))}else{if(s.continuationRow){let f=Gr(s.continuationRow,t,s,0,n);f.classList.add("et-row-continuation"),c.append(f)}if(s.displayEntries){for(let f of s.displayEntries)f.kind==="data"?(s.displayInset=f.inset?f.depth:0,s.displayToggleDepth=f.toggleDepth||0,c.append(Gr(f.row,t,s,f.ordinal-s.rowNumberBase,n))):(s.previousDetailRow=null,c.append(si(f,t,s,o)));s.displayInset=!1,s.displayToggleDepth=0}else e.forEach((f,u)=>c.append(Gr(f,t,s,u,n)))}return i.append(c),s.hasBottomAxis&&i.append(y("tfoot",{},yi(t,s,"bottom"))),Un(i,s.footnotes.length,o),i}function vc(t,e,r){let n=new Set;if(!r.stats)for(let s of t.querySelector(".et-header-leaves").children){let o=Number(s.dataset.columnStart),i=o-(r.rowNumbers?1:0),a=e.slice(Math.max(0,i),i+s.colSpan);if(!(i>=0&&a.some(c=>c.encodings&&c.scale?.axis&&c.scale.axis_position!=="bottom"))){s.rowSpan=2;for(let c=o;c<o+s.colSpan;c++)n.add(c)}}t.append(yi(e,r,"top",n))}function yi(t,e,r,n=new Set){let s=e.options,o=y("tr",{class:`et-axis-row et-axis-row-${r}`});e.rowNumbers&&!n.has(0)&&o.append(y("td",{class:"et-td et-row-num","data-column-index":0}));for(let[i,a]of t.entries()){if(n.has(i+(e.rowNumbers?1:0)))continue;let l=a.scale||{},c=y("td",{class:`et-td${$t(s,a)?" et-stub":""}`});if(ue(c,a,i,e),o.append(c),!a.encodings||!l.axis||(l.axis_position||"top")!==r)continue;c.classList.add("et-axis-cell");let{lo:f,hi:u}=Fr(a,e.ranges.get(a)||e.ranges.get(a.name)),p=(a.encodings||[]).some(m=>m.kind==="bar"&&m.direction==="left"),d=jr(f,u,l.transform,p),h=y("div",{class:"et-axis"});if(l.gradient){let m=[...a.encodings].reverse().find(b=>b.gradient);m&&h.append(y("span",{class:"et-axis-gradient","aria-hidden":"true",style:se(m,{col:a,lo:f,hi:u,pos:d,reverse:p},0,100).style}))}for(let{value:m,major:b}of ui(f,u,4,l.transform)){let g=d(m);if(g==null)continue;let w=Math.max(0,Math.min(100,g)),L=b?dt(m,a.fmt||(Number.isInteger(m)?"num0":"num"),{type:a.type,range:e.formatRanges.get(a.name),fallback:String(m)}):"";h.append(y("span",{class:`et-axis-tick${b?"":" et-axis-tick-minor"}`,"aria-hidden":b?null:"true",style:{left:`${w}%`}},b?y("span",{class:`et-axis-label${w===0?" et-axis-label-start":w===100?" et-axis-label-end":""}`},St(L)):null))}c.append(h)}return s.link&&o.append(y("td",{class:"et-td"})),o}function Cc(t,e){let r=e.options,n=y("tr",{class:"et-row et-row-placeholder"}),s=null;e.rowNumbers&&(s=y("td",{class:"et-td et-row-num","data-column-index":0}),n.append(s));for(let[o,i]of t.entries()){let a=y("td",{class:"et-td",style:Zt(ge(i),i,r)});s||(s=a),ue(a,i,o,e),n.append(a)}return r.link&&n.append(y("td",{class:"et-td et-td-chevron"})),s&&s.append(document.createTextNode("\xA0")),n}function _i(t,e,r){let{columns:n,hasGroups:s,dimCount:o}=t,{options:i,pageSize:a,pageIndex:l,expandedPage:c,isCollapsed:f,revision:u,anchorGroup:p,selected:d,emptyRows:h}=r,m=t.displayProjection?.page(a,l,c,{isCollapsed:f,revision:u,anchorGroup:p}),b=m||r.paginate(e.rows,e.hasGroups),{rows:g,start:w}=b,L=i.group_type==="section"&&s&&o>0,E=Be(n),N=m?m.entries.length===0:g.length===0,R=n.filter(C=>C.encodings&&C.scale?.axis);return{columns:n,rows:g,pagination:b,context:{columns:t.sourceColumns,options:i,ranges:t.ranges,formatRanges:t.formatRanges,decimals:t.decimals,colorScales:t.colorScales,sparklineScales:t.sparklineScales,hasGroups:s,dimCount:o,section:L,accordion:s&&!L&&o>0,layout:E,subcolumns:E.joins,rowNumbers:!!i.row_numbers,rowNumberBase:w,rowspans:L?Bs(g,o,i.subtotal_position!=="bottom"):null,continuationRow:m?null:Is(e.rows,w,g),displayEntries:m?.entries,insetGroups:e.insetGroups,selected:d,stats:t.stats,footnotes:[],isEmpty:N,emptyRows:N?h:0,emptyMessage:i.empty_message||"No records",hasTopAxis:!N&&R.some(C=>C.scale.axis_position!=="bottom"),hasBottomAxis:!N&&R.some(C=>C.scale.axis_position==="bottom"),toggleSection:r.toggleSection}}}function xi(t){if(t==null)return"";let e=typeof t=="object"?JSON.stringify(t):String(t);return/[",\r\n]/.test(e)?`"${e.replaceAll('"','""')}"`:e}function ki(t,e){let r=[t.map(n=>xi(n.title||zt(n.name))).join(",")];for(let n of e)r.push(t.map(s=>xi(n[s.name])).join(","));return r.join(`
`)}var Si={light:{surface:"#ffffff",text:"#172033",muted:"#64748b",accent:"#2563eb",positive:"#15803d",negative:"#dc2626",reference:"#0f766e",selection:"#8b1e2d"},dark:{surface:"#171b24",text:"#e5e7eb",muted:"#a6b0c0",accent:"#7da8ff",positive:"#4ade80",negative:"#fb7185",reference:"#5eead4",selection:"#fb7185"}};function wi(t){if(!ot.valid(t))return t;let e=ot(t),[r,n,s]=e.lch(),o=28+r*.72,i=0,a=n;for(let l=0;l<12;l++){let c=(i+a)/2;ot.lch(o,c,s).clipped()?a=c:i=c}return ot.lch(o,i,s).alpha(e.alpha()).hex()}var Ac=new Set(["color","background","backgroundColor","background-color","font_color","negative_color","highlight","outline","empty_color","marker_color","reference_color","color_negative","bar_color","bar_color_negative","background_color"]),$c=new Set(["members","cells","names","legend","legacy","rows","values","icon_map","template_fmt"]),Nc=new Set(["color_scale","palette"]),Ec={background:"bg",surface:"surface",text:"text",muted:"muted",border:"border",row_border:"row-border",header_bg:"header-bg",header_border:"header-border",header_text:"header-text",hover:"hover",shading:"shading",total_bg:"total-bg",total_text:"total-text",subtotal_bg:"subtotal-bg",link:"link",negative:"negative",positive:"positive",accent:"accent",font:"font",font_size:"font-size"};function Mi(t,e={},r=n=>n){let n=e.theme||{},s=Si[t],o={...s,...Object.fromEntries(Object.entries(n).filter(([,u])=>u!=null))};o.surface=n.surface||n.dialog_background||n.background||e.background_color||s.surface,o.neutral=o.surface;for(let u of["surface","neutral","text","muted","accent","positive","negative"]){let p=Y(o[u]);o[u]=ot.valid(p)?p:r(p)}let i=new Map;function a(u,p=e.adapt_colors){if(typeof u!="string")return u;let d=`${!!p}:${u}`;if(i.has(d))return i.get(d);let h;if(u.startsWith("fixed:"))h=Y(u.slice(6));else if(u.startsWith("theme:")){let[m,b="1"]=u.slice(6).split("/"),g=Y(o[m]);h=ot.valid(g)?ot(g).alpha(Number(b)).hex():g||u}else{let m=Y(u);h=t==="dark"&&p?wi(m):m}return i.set(d,h),h}function l(u){if(Array.isArray(u))return u.map(h=>a(h));let p=typeof u=="string"?u.toLowerCase():"",d=p==="tab10"?br(10):Oe[p];return d?t!=="dark"?d:/^(green|blue|red|orange|purple|grey|gray|blues|reds|greens|greys|oranges|purples|bugn|bupu|gnbu|orrd|pubu|rdpu|ylgn|ylgnbu|ylorbr|ylorrd)$/.test(p)?ot.scale([o.surface,wi(d.at(-1))]).mode("lab").colors(d.length):d.map(h=>a(h,!0)):u}function c(u,p=""){if($c.has(p))return u;if(Nc.has(p))return l(u);if(Ac.has(p))return a(u);if(!u||typeof u!="object")return u;if(Array.isArray(u))return u.map(h=>c(h));if(p==="theme")return u;if(p==="colors")return Object.fromEntries(Object.entries(u).map(([h,m])=>[h,a(m)]));let d=Object.fromEntries(Object.entries(u).map(([h,m])=>[h,c(m,h)]));return["gradient","color_options"].includes(p)&&!u.color_scale&&!u.color_stops&&(d.color_scale=f),u.sources&&!u.palette&&(d.palette=l("tab10")),mr(d,a),d}let f=t==="dark"?[o.surface,s.accent]:Pe;return{tokens:o,resolve:a,compile:c,defaultPalette:f}}function ve(t){return t.parentElement||t.getRootNode()?.host||null}function Lc(t,e,r=!1){if(r){for(let o=t;o;o=ve(o))for(let i of["data-color-scheme","data-theme"]){let a=o.getAttribute(i);if(a==="light"||a==="dark")return a}for(let o=t;o;o=ve(o)){if(o.classList.contains("dark"))return"dark";if(o.classList.contains("light"))return"light";let i=o.style.colorScheme?.replace(/\bonly\b/g,"").trim();if(i==="light"||i==="dark")return i}}let n=new Map,s=o=>o?(n.has(o)||n.set(o,e.getComputedStyle(o).colorScheme?.replace(/\bonly\b/g,"").trim()),n.get(o)):null;for(let o=t;o;o=ve(o)){for(let l of["data-color-scheme","data-theme"]){let c=o.getAttribute(l);if(c==="light"||c==="dark")return c}if(o.classList.contains("dark"))return"dark";if(o.classList.contains("light"))return"light";let i=o.style.colorScheme?.replace(/\bonly\b/g,"").trim();if(i==="light"||i==="dark")return i;let a=s(o);if((a==="light"||a==="dark")&&a!==s(ve(o)))return a}return null}var Hr=class{constructor(e,r,n,s){this.host=e,this.roots=r,this.getOptions=n,this.view=e.ownerDocument.defaultView,this.media=this.view.matchMedia?.("(prefers-color-scheme: dark)"),this.refresh=()=>{if(this.destroyed)return;let o=this.scheme();(o!==this.current||this.paintKey()!==this.lastPaint)&&(this.current=o,this.cache=null,s())},this.observer=new this.view.MutationObserver(this.refresh);for(let o=e;o;o=ve(o))this.observer.observe(o,{attributes:!0,attributeFilter:["class","style","data-theme","data-color-scheme"]});this.media?.addEventListener("change",this.refresh),this.beforePrint=()=>{this.printing=!0,this.refresh()},this.afterPrint=()=>{this.printing=!1,this.refresh()},this.view.addEventListener("beforeprint",this.beforePrint),this.view.addEventListener("afterprint",this.afterPrint)}scheme(){if(this.printing)return"light";let e=this.getOptions().color_scheme,r=this.host,n=this.getOptions().theme_source||"auto",s=!1;for(let i=r;i;i=ve(i))if(i.tagName==="MARIMO-ISLAND"){s=!0;break}let o=n==="host"||n==="auto"&&s;return o&&(r=r.ownerDocument.body||r.ownerDocument.documentElement),e&&e!=="auto"?e:Lc(r,this.view,o)||(this.media?.matches?"dark":"light")}paintKey(){let e=this.view.getComputedStyle(this.roots[0]);return["surface","text","muted","accent","positive","negative"].map(r=>e.getPropertyValue?.(`--et-${r}`)).join("|")}prepare(e,r,n=null){let s=this.scheme();if(this.current=s,this.cache?.columns===e&&this.cache.options===r&&this.cache.rowLayout===n&&this.cache.scheme===s)return this.cache.result;this.apply(s,Mi(s,r).tokens,r);let o=Mn(this.roots[0]),i;try{i=Mi(s,r,c=>o.color(c).hex())}finally{o.destroy()}let a=i.compile(r);a.color_scale||=i.defaultPalette;let l={columns:i.compile(e),options:a,rowLayout:i.compile(n),colors:i};return this.cache={columns:e,options:r,rowLayout:n,scheme:s,result:l},this.lastPaint=this.paintKey(),l}apply(e,r,n){let s=(a,l)=>`color-mix(in srgb, ${a} ${l*100}%, transparent)`,o={bg:Si[e].surface,surface:r.surface,text:r.text,muted:r.muted,border:s(r.muted,.3),"row-border":s(r.muted,.22),"header-bg":r.surface,"header-border":s(r.text,.4),"header-text":r.text,hover:s(r.text,.08),shading:s(r.text,.04),"total-bg":s(r.muted,.16),"subtotal-bg":s(r.muted,.1),"total-text":r.text,link:r.accent,negative:r.negative,positive:r.positive,accent:r.accent,reference:r.reference,selection:r.selection,"axis-text":e==="light"?"#000000":r.text},i={...n.theme};i.background||=n.background_color,i.header_bg||=n.header_color,i.header_text||=n.header_font_color,i.total_bg||=n.total_row_color,i.total_text||=n.total_font_color,i.row_border||=typeof n.row_lines=="string"?n.row_lines:null;for(let[a,l]of Object.entries(Ec))i[a]&&(o[l]=Y(i[a]));for(let a of this.roots){a.dataset.colorScheme=e,a.style.colorScheme=e;for(let[l,c]of Object.entries(o))a.style.setProperty(`--et-${l}`,c);for(let l of["font","font-size"])o[l]||a.style.removeProperty(`--et-${l}`)}}destroy(){this.destroyed=!0,this.observer.disconnect(),this.media?.removeEventListener("change",this.refresh),this.view.removeEventListener("beforeprint",this.beforePrint),this.view.removeEventListener("afterprint",this.afterPrint),this.cache=null}};function Tc(t){if(t==null||t==="")return null;let e=String(t).trim();return typeof t=="number"||/^[+-]?\d+(\.\d+)?$/.test(e)?`calc(var(--et-font-size-base, 0.75rem) + ${Number(e)*.0625}rem)`:e}var Vn=class{constructor(e,r,n=r){this.model=e,this.el=r,this.container=n,this.destroyed=!1,this._state={sort:null,search:"",page:0,collapsed:new Set,sectionCollapsed:new Set,expanded:new Set,hidden:new Set,statsMembers:new Map},this._pipeline=new Rr,this._groupVersion=0,this._pageCount=1,this._pageSizeOverride=null,this._expandedPages=new Ir,this._expandedProjection=null,this._holdController=new Dr(s=>this._advance(s)),this._build()}get rows(){return this.model.get("rows")||[]}get columns(){return this._presentation?.columns||this.model.get("columns")||[]}get options(){return this._presentation?.options||this.model.get("options")||{}}_build(){this.root=y("div",{class:"et-root",dataset:{widget:"evidence-table"}}),this.titlebar=y("div",{class:"et-titlebar"}),this.toolbar=y("div",{class:"et-toolbar"}),this.scroller=y("div",{class:"et-scroller"}),this.body=y("div",{class:"et-body"},this.scroller),this.loadingOverlay=y("div",{class:"et-loading-overlay",role:"status","aria-live":"polite","aria-hidden":"true"},[y("span",{class:"et-spinner","aria-hidden":"true"}),"Processing\u2026"]),this.body.append(this.loadingOverlay),this.footer=y("div",{class:"et-footer"}),this.footnotesEl=y("div",{class:"et-footnotes"}),this.caption=y("div",{class:"et-caption"}),this.root.append(this.titlebar,this.toolbar,this.body,this.footer,this.footnotesEl,this.caption),this._loadingController=new Br(this.root,this.loadingOverlay,this.el);let e=this.options.default_sort;e&&e.column&&(this._state.sort={column:e.column,direction:e.direction==="asc"?"asc":"desc"}),this._baselineHeight=0,this._baselinePageSize=null,this.dialog=y("dialog",{class:"et-dialog","aria-label":"Expanded data table"}),this.expandBtn=y("button",{class:"et-text-btn et-expand-btn",type:"button",title:"Expand table","aria-label":"Expand table","aria-expanded":"false",onclick:()=>this._viewport.toggle()}),this.expandBtn.textContent="\u26F6 Expand",this.closeBtn=y("button",{class:"et-text-btn et-close-btn",type:"button",title:"Close expanded table (Esc)","aria-label":"Close expanded table",onclick:()=>this._viewport.close()}),this.closeBtn.textContent="\u2715",this.root.append(this.closeBtn),this._tooltips=new Pr(this.root),this.placeholder=document.createComment("evidence-table inline position"),this.container.append(this.placeholder,this.root,this.dialog),this._viewport=new zr({root:this.root,dialog:this.dialog,button:this.expandBtn,placeholder:this.placeholder,scroller:this.scroller,getOptions:()=>this.options,rerender:()=>this.render(),resetBaseline:()=>this._resetBaselineHeight(),getPageSizeOverride:()=>this._pageSizeOverride,setPageSizeOverride:r=>{this._pageSizeOverride=r},getPageMetrics:()=>this._pageMetrics,onExpand:()=>{this._inlinePage=this._state.page,this._state.page=0,this._pageSizeOverride=10,this._expandedPages.reset(),this._expandedProjection=null},onRestore:()=>{this._state.page=this._inlinePage??0},advancePage:r=>this._advance(r)}),this._theme=new Hr(this.el,[this.root,this.dialog],()=>this.model.get("options")||{},()=>this.render(!0)),this._contrast=new yr(this.root,r=>this._viewport.frame(r)),this.render(),this.setLoading(this.model.get("loading"))}_applyTheme(){this._presentation=this._theme.prepare(this.model.get("columns")||[],this.model.get("options")||{},this.model.get("row_layout"));let e=Tc(this.options.font_size)||this.options.theme?.font_size;for(let r of[this.root,this.dialog])e?r.style.setProperty("--et-font-size",e):r.style.removeProperty("--et-font-size")}destroy(){this.destroyed=!0,this._holdController.stop(),this._loadingController.destroy(),this._viewport.destroy(),this._contrast.destroy(),this._theme.destroy(),this._tooltips.destroy(),this._pipeline.clear(),this.dialog.remove(),this.placeholder.remove(),this.root.remove()}_defaultCollapsed(){return this.options.group_type==="section"?!1:this.options.collapsible&&this.options.collapsed!==!1}_isCollapsed(e){return this._defaultCollapsed()?!this._state.expanded.has(e):this._state.collapsed.has(e)}_toggleGroup(e,r=!1){let n=this._defaultCollapsed()?this._state.expanded:this._state.collapsed;n.has(e)?n.delete(e):n.add(e),this._groupVersion++,this._resetBaselineHeight(),this.render(),r&&[...this.scroller.querySelectorAll("td[data-group-key]")].find(o=>o.dataset.groupKey===e)?.querySelector("button.et-chevron")?.focus({preventScroll:!0})}_toggleSection(e){let r=this._state.sectionCollapsed;r.has(e)?r.delete(e):r.add(e),this._sectionAnchor=e,this._groupVersion++,this._resetBaselineHeight(),this.render();let n=[...this.scroller.querySelectorAll("button[data-section-key]")];(n.find(s=>s.dataset.sectionKey===e)||n[0])?.focus({preventScroll:!0})}_effectivePageSize(){return this._pageSizeOverride??this.options.page_size}_paginate(e,r){if(this._viewport.expanded){let s=this._expandedPages.project(e.length,this._effectivePageSize(),this._state.page);return{...s,rows:e.slice(s.start,s.end)}}let n=Rs(e,this._effectivePageSize(),this._state.page,this.options,r);return this._state.page=n.page,n}render(e=!1){this._tooltips.hide(),this._applyTheme();let r=this.options;this.root.style.maxWidth=this._viewport.expanded||r.width==null?"":typeof r.width=="number"?`${r.width}px`:String(r.width),this._viewport.expanded?this.scroller.style.maxHeight="none":r.max_height?this.scroller.style.maxHeight=typeof r.max_height=="number"?`${r.max_height}px`:r.max_height:this.scroller.style.maxHeight="",this.root.classList.toggle("et-wrap",!!r.wrap),this.root.classList.toggle("et-nowrap-titles",r.wrap_titles===!1),this.root.classList.toggle("et-no-row-lines",r.row_lines===!1),this.root.classList.toggle("et-no-border",r.border===!1),this.root.classList.toggle("et-row-shading",!!r.row_shading),this.root.classList.toggle("et-compact",!!r.compact),this.root.classList.toggle("et-stretch-off",r.stretch===!1),this.root.classList.toggle("et-group-gap",!!r.group_gap);let n=r.search&&this.toolbar.contains(this.root.getRootNode().activeElement);!e&&!n&&this._renderToolbar();let s=this._pipeline.get({rows:this.rows,columns:this.columns,options:r,rowLayout:this._presentation.rowLayout,search:this._state.search,hidden:Pn(this.columns,this._state.hidden),sort:this._state.sort}),{columns:o}=s;this._renderTitle(o);let i=this._pipeline.visible(s,this._groupVersion,w=>this._isCollapsed(w));e&&(this._expandedProjection=s),this._viewport.expanded&&(this._expandedProjection!==s||this._expandedGroupVersion!==this._groupVersion)&&(this._expandedPages.reset(),this._state.page=0,this._expandedProjection=s,this._expandedGroupVersion=this._groupVersion);let a=_i(s,i,{options:r,pageSize:this._effectivePageSize(),pageIndex:this._state.page,expandedPage:this._viewport.expanded?w=>this._expandedPages.project(w,this._effectivePageSize(),this._state.page):null,isCollapsed:w=>this._state.sectionCollapsed.has(w),revision:this._groupVersion,anchorGroup:this._sectionAnchor,selected:r.select?this.model.get("selected"):null,emptyRows:this._emptyRowCount(r),paginate:(w,L)=>this._paginate(w,L),toggleSection:w=>this._toggleSection(w)});this._sectionAnchor=null;let{rows:l,pageCount:c,page:f,total:u,start:p}=a.pagination;this._pageMetrics={count:a.context.displayEntries?a.pagination.unitCount:l.length,remaining:u-p,projection:s},this._state.page=f,this._pageCount=c;let d=null,h=0;for(let w of o){let L=w.rotate_title??($t(r,w)?null:r.rotate_titles);if(typeof L!="number")continue;d=L;let E=r.format_titles===!1?w.name:w.title||zt(w.name);h=Math.max(h,String(E).length)}if(d!=null){let w=Math.abs(Math.sin(Math.abs(d)*Math.PI/180));this.root.style.setProperty("--et-th-oblique-height",`${Math.max(4,h*.62*w+1.5).toFixed(2)}em`),this.root.classList.add("et-oblique")}else this.root.classList.remove("et-oblique"),this.root.style.removeProperty("--et-th-oblique-height");this.scroller.replaceChildren();let{footnotes:m,isEmpty:b}=a.context;b&&!o.length?this.scroller.append(y("div",{class:"et-empty"},[y("span",{},r.empty_message||"No records")])):this.scroller.append(bi(o,l,a.context,{header:this._renderHeader(o,a.context),statistics:!b&&a.context.stats?this._renderStatsRow(o,a.context):null,model:this.model,isCollapsed:w=>this._isCollapsed(w),toggleGroup:(w,L)=>this._toggleGroup(w,L),findSelectedRow:w=>[...this.scroller.querySelectorAll("tr.et-row-selectable")].find(L=>L.dataset.selectKey===String(w))}));let g=!!r.caption||m.length>0||(r.footnotes||[]).length>0;this._renderFooter(f,c,u,g,a.pagination),this._renderFootnotes(m,r.footnotes),this.caption.replaceChildren(),r.caption&&this.caption.append(me(r.caption)),this._updateBaselineHeight(),this._viewport.observeTable(this.scroller.querySelector("table")),this._contrast.watch(),this._tooltips.refresh(),this._viewport.frame(()=>{this._viewport.applyFrozenOffsets(),_r(this.root),Lr(this.root),this._viewport.expanded&&this._viewport.fit()}),this.el.dataset.rowCount=String(a.pagination.matchingTotal??u),this.el.dataset.renderCount=String((Number(this.el.dataset.renderCount)||0)+1)}setLoading(e){this._loadingController.set(e)}_updateBaselineHeight(){if(this._viewport.expanded){this._resetBaselineHeight();return}let e=this._effectivePageSize();e!==this._baselinePageSize&&(this._baselinePageSize=e,this._baselineHeight=0,this.scroller.style.minHeight="");let r=this.scroller.getBoundingClientRect().height;r<=0||(this._baselineHeight=Math.max(this._baselineHeight||0,r),this.scroller.style.minHeight=`${Math.round(this._baselineHeight)}px`,this.el.dataset.baselineHeight=String(Math.round(this._baselineHeight)))}_renderTitle(e){let{title:r,subtitle:n,info:s,info_link:o,info_link_title:i}=this.options;this.titlebar.replaceChildren();let a=y("div",{class:"et-title-text"});if(r){let c=y("span",{class:"et-title"});if(c.append(me(r)),s){let f=y("span",{class:"et-info",title:s},"\u24D8"),u=Se(o);if(u){let p=y("a",{href:u,target:"_blank",rel:"noopener noreferrer",class:"et-info-link"},"\u24D8");p.title=s,i&&p.append(document.createTextNode(` ${i}`)),a.append(c," ",p)}else a.append(c," ",f)}else a.append(c)}if(n){let c=y("div",{class:"et-subtitle"});c.append(me(n)),a.append(c)}a.childElementCount&&this.titlebar.append(a);let l=Ls(e,this.columns,this.options);l&&this.titlebar.append(l)}_renderToolbar(){let e=this.options;this.toolbar.replaceChildren();let r=y("div",{class:"et-toolbar-left"}),n=y("div",{class:"et-toolbar-right"});if(e.search){let s=y("input",{class:"et-search",type:"search",placeholder:"Search","aria-label":"Search table",value:this._state.search});s.addEventListener("input",()=>{this._state.search=s.value,this._state.page=0,this.render(),requestAnimationFrame(()=>{let o=this.toolbar.querySelector(".et-search");o&&(o.focus(),o.setSelectionRange(o.value.length,o.value.length))})}),r.append(s)}this.toolbar.append(r,n),this.toolbar.classList.toggle("et-toolbar-empty",!r.childElementCount&&!n.childElementCount)}_emptyRowCount(e){if(this._viewport.expanded)return Math.min(200,Number(this._effectivePageSize())||10);let r=Number(e.empty_rows);if(Number.isFinite(r)&&r>0)return Math.min(Math.floor(r),200);let n=Number(this._effectivePageSize());return Number.isFinite(n)&&n>0?Math.min(Math.floor(n),200):10}_renderStatsRow(e,r){return ws({columns:e,layout:r.layout,stats:r.stats,formatRanges:r.formatRanges,options:this.options,rowNumbers:r.rowNumbers,selections:this._state.statsMembers,onLayout:()=>this._viewport.frame(()=>{this._viewport.applyFrozenOffsets(),this._viewport.expanded&&this._viewport.fit()})})}_renderHeader(e,r){return vs({columns:e,rowNumbers:r.rowNumbers,options:this.options,onInfo:(n,s)=>Ws(n,s,this.options),sort:this._state.sort,onSort:n=>{this._sortColumn(n),[...this.scroller.querySelectorAll("thead [data-column]")].find(o=>o.dataset.column===n)?.focus({preventScroll:!0})}})}_sortColumn(e){let r=this._state.sort;!r||r.column!==e?this._state.sort={column:e,direction:"desc"}:r.direction==="desc"?this._state.sort={column:e,direction:"asc"}:this._state.sort=null,this._state.page=0,this.render()}_renderFootnotes(e,r){this.footnotesEl.replaceChildren();let n=e.map(o=>({mark:Ur(o.index,this.options,e.length),text:o.text,rows:[...o.rows].sort((i,a)=>i-a)}));for(let o of r||[])n.push({mark:null,text:String(o),rows:[]});if(!n.length)return;let s=y("ol",{class:"et-footnotes-list"});for(let o of n){let i=y("li",{class:"et-footnote-item"});o.mark&&i.append(y("sup",{class:"et-footnote-mark"},o.mark)),i.append(document.createTextNode((o.mark?" ":"")+o.text)),o.rows.length&&i.append(y("span",{class:"et-footnote-rows"},` (rows ${Kn(o.rows)})`)),s.append(i)}this.footnotesEl.append(s)}_renderFooter(e,r,n,s,o={}){if(this.footer.replaceChildren(),this.root.classList.toggle("et-float-actions",r<=1&&!o.collapsedGroups&&!!s),r>1||o.variable&&e>0||o.collapsedGroups){let i=y("div",{class:"et-page-controls"}),a=this._effectivePageSize(),l=o.start==null?e*a+1:o.start+1,c=o.end==null?Math.min(n,(e+1)*a):o.end,f=(u,p,d)=>{let h=y("button",{class:"et-btn et-page-btn",type:"button",disabled:d,"aria-label":p==="next"?"Next page":"Previous page",title:this._viewport.expanded?p==="next"?"Next page (\u2192)":"Previous page (\u2190)":null},u);return h.addEventListener("pointerdown",m=>{m.button!==void 0&&m.button!==0||this._holdController.start(p)}),h.addEventListener("click",()=>{this._holdController.consumeClick()||this._gotoPage(this._state.page+(p==="next"?1:-1))}),h};i.append(f("\u2039","prev",e===0),y("span",{class:"et-page-current"},o.variable?String(e+1):`${e+1}/${r}`),f("\u203A","next",e>=r-1),y("span",{class:"et-page-info"},o.collapsedGroups?`(${l}\u2013${c} of ${n} items \xB7 ${o.matchingTotal} matching records)`:`(${l}\u2013${c} of ${n})`)),this.footer.append(i)}this.footer.append(this._renderActions())}_renderActions(){let e=y("div",{class:"et-table-actions"});return this.options.download&&e.append(y("button",{class:"et-text-btn et-download-btn",type:"button",title:"Download CSV","aria-label":"Download CSV",onclick:()=>this._downloadCsv()},"\u2913 Download")),e.append(this.expandBtn),e}_gotoPage(e){if(this._viewport.expanded){this._viewport.fit();let n=this._expandedPages.move(e);if(!n)return;this._pageSizeOverride=n.size,this._state.page=n.page,this.scroller.scrollTop=0,this.render(),this._viewport.fit();return}let r=Math.max(1,this._pageCount||1);this._state.page=Math.min(Math.max(0,e),r-1),this.render()}_advance(e){let r=this._state.page+(e==="next"?1:-1);return r<0||r>=this._pageCount?!1:(this._gotoPage(r),!0)}_resetBaselineHeight(){this._baselineHeight=0,this._baselinePageSize=null,this.scroller.style.minHeight=""}_downloadCsv(){let e=Pn(this.columns,this._state.hidden),r=Mr(this.columns.filter(f=>!e.has(f.name)),this.options),n=$r(this.rows,this.columns,this._state.search,e),s=Nr(n,this.columns,this._state.sort),o=this.model.get("row_layout"),i=o?.legacy?xr(o,this.rows,s,f=>this._isCollapsed(f)).filter(f=>!f.render_type||f.render_type==="cell_data"):o?.version?ks(o,this.rows,s,"all",0).rows:Ar(s,f=>this._isCollapsed(f)),a=new Blob([ki(r,i)],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(a),c=document.createElement("a");c.href=l,c.download=(this.options.title||"table").replace(/\s+/g,"_").toLowerCase()+".csv",c.click(),URL.revokeObjectURL(l)}};function vi({model:t,el:e,container:r=e}){e.classList.add("evidential-widget");let n=new Vn(t,e,r),s=()=>n.render(),o=!1,i=()=>{n._pipeline.clear(),n._theme.cache=null,!o&&(o=!0,queueMicrotask(()=>{o=!1,n.destroyed||n.render()}))},a=()=>n.setLoading(t.get("loading")),l=()=>{let c=n._theme.cache?.options||{},f=t.get("options")||{};if(c===f){i();return}let u=new Set(["color_scheme","theme_source","adapt_colors","theme","color_scale","background_color","header_color","header_font_color","total_row_color","total_font_color"]);[...new Set([...Object.keys(c),...Object.keys(f)])].filter(d=>c[d]!==f[d]).every(d=>u.has(d))?n.render(!0):i()};return t.on("change:rows",i),t.on("change:columns",i),t.on("change:options",l),t.on("change:row_layout",i),t.on("change:loading",a),t.on("change:selected",s),()=>{t.off("change:rows",i),t.off("change:columns",i),t.off("change:options",l),t.off("change:row_layout",i),t.off("change:selected",s),t.off("change:loading",a),n.destroy()}}function Ci(t,e,r){let n=t.shadowRoot||t.attachShadow({mode:"open"}),s=t.ownerDocument.createElement("style");s.textContent=`:host { display: block; min-width: 0; }
    *, *::before, *::after { box-sizing: border-box; }
    table { font: inherit; color: inherit; }
    .evidential-widget > :is(.et-root, .edg-root) { font-family: var(--et-font, Arial, sans-serif);
      font-style: normal; font-weight: normal; letter-spacing: normal;
      text-transform: none; text-indent: 0; text-align: start; }
    ${e}`;let o=t.ownerDocument.createElement("div");o.className="evidential-widget";let i=t.ownerDocument.createElement("style"),a=()=>{i.textContent=r?.get("options")?.css||""};return a(),r?.on("change:options",a),n.append(s,i,o),{mount:o,destroy(){r?.off("change:options",a),o.remove(),i.remove(),s.remove()}}}var X1={render({el:t,model:e}){let r=Ci(t,`/* Evidence-style table widget for Marimo. */

.evidential-widget {
  width: 100%;
  --et-bg: transparent;
  /* Opaque surface used by the fullscreen dialog and frozen columns. \`Canvas\`
     follows the active color-scheme, so it matches light/dark notebooks. */
  --et-surface: Canvas;
  --et-text: inherit;
  --et-muted: #94a3b8;
  --et-border: rgba(148, 163, 184, 0.3);
  --et-row-border: rgba(148, 163, 184, 0.22);
  --et-header-bg: var(--et-surface);
  --et-header-border: color-mix(in srgb, CanvasText 40%, transparent);
  --et-header-text: inherit;
  --et-hover: color-mix(in srgb, CanvasText 8%, transparent);
  --et-shading: color-mix(in srgb, CanvasText 4%, transparent);
  --et-total-bg: rgba(148, 163, 184, 0.16);
  --et-subtotal-bg: rgba(148, 163, 184, 0.1);
  --et-link: #2563eb;
  --et-negative: #dc2626;
  --et-accent: #2563eb;
  /* Evidence uses Tailwind's text-xs for the table; \`font_size\` can raise or
     lower it (absolutely, or relatively as \`+N\` / \`-N\` steps). */
  --et-font-size-base: 0.75rem;
  --et-font-size: var(--et-font-size-base);
  --et-section-chevron-width: 0.75em;
  --et-section-toggle-gap: 0.3em;
}

.et-root {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  font-size: var(--et-font-size);
  line-height: 1.25;
  color: var(--et-text);
  background: var(--et-bg);
}

.et-root.et-expanded {
  height: 100%;
  padding: 1.25rem 1.5rem;
  box-sizing: border-box;
  background: var(--et-surface);
}

.et-root.et-expanded .et-body {
  flex: 1 1 0;
  min-height: 0;
}

.et-root.et-expanded .et-scroller {
  flex: 1 1 0;
  min-height: 0;
  max-height: none;
}

.et-root.et-expanded > :not(.et-body) { flex-shrink: 0; }

/* -------------------------------------------------------------- loading --- */
/* Fade the current data out and "Processing\u2026" in over FADE_MS; the reveal is
   instant (transition: 0s) so new data appears the moment it is ready. */
.et-table { transition: opacity 0s; }
.et-root.et-loading .et-table {
  opacity: 0.45;
  transition: opacity 0.6s ease;
}
.et-loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: color-mix(in srgb, var(--et-surface) 55%, transparent);
  backdrop-filter: blur(1px);
  z-index: 40;
  font-size: 1.07em;
  color: var(--et-muted);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0s;
}
.et-root.et-loading .et-loading-overlay {
  opacity: 1;
  transition: opacity 0.6s ease;
}
.et-spinner {
  width: 1rem;
  height: 1.2em;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, CanvasText 25%, transparent);
  border-top-color: var(--et-accent);
  animation: et-spin 0.7s linear infinite;
}
@keyframes et-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .et-spinner { animation-duration: 2s; }
  .et-root.et-loading .et-table,
  .et-root.et-loading .et-loading-overlay { transition-duration: 0.01s; }
}

/* ------------------------------------------------------------- titlebar --- */
.et-titlebar:empty { display: none; }
.et-titlebar {
  margin-bottom: 0.35rem;
}
.et-titlebar:has(.et-legends) {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.4rem 1.5rem;
}
.et-titlebar:has(.et-legends) .et-title-text {
  flex: 1 1 12rem;
  min-width: 0;
  overflow-wrap: anywhere;
}
.et-legends {
  flex: 0 1 auto;
  min-width: 0;
  max-width: min(100%, 38rem);
  margin-left: auto;
  padding-inline-end: 0.375rem;
  box-sizing: border-box;
  font-size: 0.9em;
  line-height: 1.35;
}
.et-legends-outlined {
  border: 1px solid var(--et-header-border);
  padding: 0.4em 0.6em;
}
.et-legend-groups, .et-legend-items {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.85rem;
}
.et-legend-groups { flex-direction: column; gap: 0.25rem; }
.et-legend-group {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  min-width: 0;
  max-width: 100%;
}
.et-legend-column { flex: 0 0 auto; font-weight: 600; white-space: nowrap; }
.et-legend-column::after { content: ":"; }
.et-legends .et-legend-items {
  flex: 1 1 auto;
  min-width: 0;
  list-style: none;
  padding: 0 0.1em 0 0;
  margin: 0;
  column-gap: 1.25em;
}
.et-legends .et-legend-item {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.4em;
  padding: 0;
  margin: 0;
  white-space: nowrap;
}
.et-legend-label { white-space: nowrap; }
.et-legend-column, .et-legend-label { color: color-mix(in srgb, currentColor 72%, transparent); }
.et-legend-swatch {
  flex: 0 0 0.75em;
  width: 0.75em;
  height: 0.75em;
}
.et-legend-swatch-bar { opacity: 0.55; }
.et-legend-swatch-point, .et-legend-swatch-points {
  border-radius: 50%;
  box-shadow: 0 0 0 1px color-mix(in srgb, Canvas 60%, transparent);
}
.et-legend-swatch-range { height: 2px; opacity: 0.9; }
.et-title {
  font-size: 1.4em;
  font-weight: 600;
}
.et-subtitle {
  color: var(--et-muted);
  font-size: 1.07em;
  margin-top: 0.1rem;
}
.et-info, .et-info-link {
  color: var(--et-muted);
  font-size: 1.07em;
  cursor: help;
  text-decoration: none;
}

/* -------------------------------------------------------------- toolbar --- */
.et-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.25rem 0 0.5rem;
}
.et-toolbar-empty { display: none; }
.et-toolbar-left { flex: 1 1 auto; }
.et-toolbar-right { display: flex; gap: 0.35rem; align-items: center; }
.et-search {
  width: 100%;
  max-width: 260px;
  padding: 0.3rem 0.55rem;
  border: 1px solid var(--et-border);
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  outline: none;
}
.et-search:focus { border-color: var(--et-accent); }
.et-btn, .et-icon-btn {
  border: 1px solid var(--et-border);
  background: transparent;
  color: inherit;
  border-radius: 6px;
  padding: 0.28rem 0.6rem;
  font: inherit;
  cursor: pointer;
  line-height: 1.2;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
}
/* Text-only pagination arrows: the border stays (transparent) so the hitbox
   matches the old bordered button exactly. */
.et-page-btn {
  min-width: 2rem;
  border-color: transparent;
  background: transparent;
}
.et-page-btn:active { transform: scale(0.94); }
.et-icon-btn { padding: 0.22rem 0.5rem; font-size: 0.95rem; }
.et-btn:hover, .et-icon-btn:hover { background: var(--et-hover); }
.et-btn:disabled { opacity: 0.4; cursor: default; }

/* -------------------------------------------------------------- scroller -- */
.et-body {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 0;
  width: 100%;
}
.et-scroller {
  position: relative;
  width: 100%;
  overflow: auto;
  border: 1px solid var(--et-border);
  border-radius: 8px;
}
/* border=False drops the frame around the whole table (and its rounded corners). */
.et-root.et-no-border .et-scroller {
  border: none;
  border-radius: 0;
}
.et-table {
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;
  margin: 0;
  /* ALA: lining (uppercase-height) tabular numerals in tables of figures. */
  font-variant-numeric: lining-nums tabular-nums;
}
.et-root.et-wrap .et-td { white-space: normal; }
.et-root:not(.et-wrap) .et-td { white-space: nowrap; }
/* Don't stretch the table: size columns to their content (ALA). */
.et-root.et-stretch-off .et-table { width: auto; }
/* In mixed tables, content columns use their intrinsic width while charts
   share the surplus. The table algorithm still accounts for cell padding,
   headers, sub-columns and unbreakable content. */
.et-col-content { width: 1px; }
/* White space as a grouping device (proximity): extra room around group
   boundaries instead of rules or fills. */
.et-root.et-group-gap .et-row-subtotal .et-td,
.et-root.et-group-gap .et-row-total .et-td {
  padding-top: 0.85rem;
}
/* compact density */
.et-root.et-compact .et-td,
.et-root.et-compact .et-th {
  padding-top: 0.1rem;
  padding-bottom: 0.1rem;
}
.et-root.et-compact .et-toolbar { padding: 0.15rem 0 0.3rem; }

/* row-number column */
.et-row-num {
  width: 1px;
  white-space: nowrap;
  text-align: right;
  color: var(--et-muted);
  font-variant-numeric: lining-nums tabular-nums;
}

/* column info icon */
.et-th-info {
  color: var(--et-muted);
  font-size: 0.85em;
}
.et-table thead th,
.et-table thead td {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--et-header-bg);
  color: var(--et-header-text);
}
.et-header-groups th { top: 0; }
.et-th {
  text-align: left;
  font-weight: 600;
  /* Evidence: py-1, first column pl-1 pr-3, others pl-1.5 pr-3. */
  padding: 0.25rem 0.75rem 0.25rem 0.375rem;
  border-bottom: 1px solid var(--et-header-border);
  white-space: nowrap;
  /* Multi-line titles sit on the header rule. */
  vertical-align: bottom;
  user-select: none;
  cursor: pointer;
}
/* Titles may wrap; an explicit \`\\n\` always forces a break (see table.js). Set
   \`wrap_titles=False\` to keep every line as long as it needs to be. */
.et-th-title { white-space: normal; }
.et-root.et-nowrap-titles .et-th-title { white-space: nowrap; }
.et-th:first-child { padding-left: 0.25rem; }
.et-th-group {
  text-align: center;
  font-size: inherit;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--et-muted);
  /* Symmetric padding so the label is centred over its columns. */
  padding-left: 0.75rem;
  padding-right: 0.75rem;
  position: relative;
  /* The inset rule below replaces the full-width cell border. */
  border-bottom: none;
}
.et-th-group:first-child { padding-left: 0.75rem; }
/* A bold rule under the spanner, inset 3px from each edge. */
.et-th-group::after {
  content: "";
  position: absolute;
  left: 3px;
  right: 3px;
  bottom: 0;
  height: 2px;
  background: var(--et-header-border);
}
.et-th-group:not(:last-child) { border-right: none; }
.et-th-group-blank { cursor: default; }
/* An ungrouped column's blank spanner cell gets no rule. */
.et-th-group-blank::after { display: none; }
.et-th:not(.et-th-group):hover { background: var(--et-hover); }
.et-th-inner { display: inline-flex; align-items: center; gap: 0.3rem; }
.et-th-sorted { color: var(--et-accent); }
.et-sort-arrow { font-size: 0.8em; }

/* ----------------------------------------------------------------- rows --- */
.et-td {
  --et-cell-fill: transparent;
  --et-row-tint: transparent;
  --et-selection-tint: transparent;
  /* Evidence: py-1, first column pl-1 pr-3, others pl-1.5 pr-3. */
  padding: 0.25rem 0.75rem 0.25rem 0.375rem;
  border-bottom: 1px solid var(--et-row-border);
  vertical-align: middle;
  /* One paint order for all cells, including frozen columns: selection over
     the cell's color over the row tint. Alpha never fades text or graphics. */
  background-color: var(--et-bg);
  background-image:
    linear-gradient(var(--et-selection-tint), var(--et-selection-tint)),
    linear-gradient(var(--et-cell-fill, transparent), var(--et-cell-fill, transparent)),
    linear-gradient(var(--et-row-tint), var(--et-row-tint));
}
.et-td:first-child { padding-left: 0.25rem; }
/* Shared-header sub-columns retain separate widths and alignment. */
.et-td.et-subcolumn-left { padding-left: 0.15rem; }
.et-td.et-subcolumn-right { padding-right: 0.15rem; }
.et-root.et-no-row-lines .et-td { border-bottom: none; }
/* Outer rules remain visible even when detail row separators are disabled. */
.et-table tbody > tr:first-child > .et-td { border-top: 1px solid var(--et-border); }
.et-table tbody > tr:last-child > .et-td { border-bottom: 1px solid var(--et-border); }
.et-row-shaded .et-td { --et-row-tint: var(--et-shading); }
.et-row:hover .et-td { --et-row-tint: var(--et-hover); }
.et-row-total .et-td {
  font-weight: 600;
  --et-row-tint: var(--et-total-bg);
  color: var(--et-total-text, inherit);
  border-top: 1px solid var(--et-border);
}
.et-row-subtotal .et-td {
  font-weight: 600;
  --et-row-tint: var(--et-subtotal-bg);
}
.et-row-subtotal.et-row-collapsible { cursor: pointer; }
.et-row-link { cursor: pointer; }
/* Selectable rows (opts.select): a row click sets the \`selected\` trait. */
.et-row-selectable { cursor: pointer; }
.et-row.et-row-selected .et-td,
.et-row.et-row-selected:hover .et-td {
  --et-row-tint: transparent;
  --et-selection-tint: color-mix(in srgb, var(--et-accent) 16%, transparent);
}
.et-null { color: var(--et-muted); opacity: 0.75; }
.et-negative { color: var(--et-negative); }
/* A chip: the value in a rounded rectangle, coloured by the same rules as a
   colour cell. The text colour is the contrast colour (white on dark, black on
   light), set inline by \`calculateColorStyles\`. */
.et-chip {
  display: inline-block;
  box-sizing: border-box;
  padding: 0.05rem 0.5rem;
  border-radius: 0.375rem;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
  /* Centre the label when a min-width makes the chip wider than its text. */
  text-align: center;
  background: color-mix(in srgb, var(--et-muted) 18%, transparent);
}
.et-cell-link { color: var(--et-link); text-decoration: none; }
.et-cell-link:hover { text-decoration: underline; }
.et-cell-media { display: inline-flex; align-items: center; gap: 0.35rem; }
.et-cell-image { height: 1.25em; width: auto; border-radius: 3px; }
.et-cell-logo { height: 1.25em; width: auto; border-radius: 3px; }
.et-td-chevron { width: 1.5rem; text-align: center; color: var(--et-muted); }
.et-row-chevron { font-size: 1.1rem; }

/* ------------------------------------------------------------ chevron --- */
.et-chevron {
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  display: inline-block;
  margin-right: 0.35rem;
  font-size: 0.6rem;
  color: var(--et-muted);
  transition: transform 0.15s ease;
}
.et-chevron-open { transform: rotate(90deg); }

/* ----------------------------------------------------------- bar viz ------ */
/* Pull the bar into the cell's padding (right + top/bottom) and push the value
   back out by the same amount, so the value keeps its position but the bar fills
   the row, leaving ~2px to the separators, without growing the cell. */
.et-bar-cell {
  /* The bar area's 50% must line up with the grid's content-box centre, so the
     right padding is shared between the cell and the centred bar area. */
  --et-bar-pad-right: 0.75rem;
  position: relative;
  display: block;
  min-width: 10rem;
  margin: -0.25rem calc(-1 * var(--et-bar-pad-right)) -0.25rem 0;
  padding: 0.25rem var(--et-bar-pad-right) 0.25rem 0;
}
.et-bar-wrap { position: absolute; inset: 0 4px 0 0; }
.et-bar-negative { left: 4px; right: 0; }
.et-bar {
  position: absolute;
  top: var(--et-bar-pad, 2px);
  bottom: var(--et-bar-pad, 2px);
  left: 0;
  min-width: 1px;
  /* rectangular (no rounded corners) */
  max-width: 100%;
  opacity: 0.35;
}
.et-bar-negative .et-bar { left: auto; right: 0; }
/* A leftward bar fills from the right edge \u2014 the mirror of the default, for a
   back-to-back ("tornado") league table. */
.et-bar-fill-left { left: auto; right: 0; }
/* A vertical benchmark rule at a value (\`bar(reference=N)\`); it is full height
   so it reads as one continuous line down the column, like the centre line. */
.et-bar-reference {
  position: absolute;
  top: var(--et-bar-pad, 0);
  bottom: var(--et-bar-pad, 0);
  width: 1px;
}
.et-bar-reference-label {
  /* A column-level caption: show it once, on the last row, like the source
     chart's "OECD median" note under the axis. */
  display: none;
  position: absolute;
  bottom: 0.1rem;
  padding: 0 0.25rem;
  font-size: 0.72em;
  line-height: 1.2;
  white-space: nowrap;
}
tbody tr:last-child .et-bar-reference-label { display: block; }
.et-bar-label { position: relative; z-index: 1; }
.et-hidden { visibility: hidden; }
.et-no-viz .et-bar-cell { display: none; }

/* Zero-centred "diverging" bar (\`.bar(center=True)\`): a centre line, the bar
   growing left (negative) or right (positive) by magnitude, and the value on
   the opposite side of the line (the Economist's league-table bar). */
/* Full height: the line and bars run edge-to-edge so the centre line reads as
   one continuous rule down the column (the cell's negative margins pull it into
   the row padding, joining the neighbouring rows). */
/* The value and the bar share the cell 50/50: a two-column grid puts the label in
   the half opposite the bar (the label is the in-flow item that gives the cell its
   height), while the axis and bar are absolutely positioned inside it. */
.et-bar-center {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  min-width: 8rem;
}
/* Full height: the line and bars run edge-to-edge so the centre line joins the
   neighbouring rows into one rule down the column. */
.et-bar-center .et-bar-wrap { inset: 0 var(--et-bar-pad-right) 0 0; }
.et-bar-center .et-bar { top: var(--et-bar-pad, 0); bottom: var(--et-bar-pad, 0); }
/* Under \`pad\`, the centre line's ends line up with the first/last bar: it is
   inset only at the top of the first row and the bottom of the last. */
tbody tr:first-child .et-bar-center .et-bar-axis { top: var(--et-bar-pad, 0); }
tbody tr:last-child .et-bar-center .et-bar-axis { bottom: var(--et-bar-pad, 0); }
.et-bar-center .et-bar-axis {
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  background: color-mix(in srgb, CanvasText 30%, transparent);
}
.et-bar-center .et-bar-right { left: 50%; }
.et-bar-center .et-bar-left { left: auto; right: 50%; }
.et-bar-center .et-bar-label {
  position: relative;
  z-index: 1;
  white-space: nowrap;
}
.et-bar-center .et-bar-label-left {
  grid-column: 1;
  justify-self: end;
  padding-right: 0.4rem;
}
.et-bar-center .et-bar-label-right {
  grid-column: 2;
  justify-self: start;
  padding-left: 0.4rem;
}

/* ---------------------------------------------------------- marks viz ------ */
/* A column composing several encodings (bar/point/range) over one scale. The
   track is full-height and pulls into the cell padding like the classic bar. */
.et-marks {
  --et-mark-pad-right: 0.75rem;
  position: relative;
  display: block;
  min-width: 10rem;
  height: 1.5em;
  margin: -0.25rem 0;
}
/* Stacks carry several values and labels in one coordinate area. */
.et-marks:has(.et-mark-stack) { min-width: 18rem; }
.et-mark { position: absolute; }
.et-mark-bar {
  top: 50%;
  transform: translateY(-50%);
  min-width: 1px;
  opacity: 0.55;
}
.et-mark-point {
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  box-shadow: 0 0 0 1px color-mix(in srgb, Canvas 60%, transparent);
}
.et-mark-range {
  top: 50%;
  transform: translateY(-50%);
  min-width: 1px;
  opacity: 0.9;
}
.et-mark-range-fill {
  position: absolute;
  opacity: 0.2;
  border-radius: 2px;
}
.et-mark-stack {
  top: 15%;
  bottom: 15%;
  left: 0;
  right: 0;
}
.et-mark-stack-seg {
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  min-width: 0;
}
.et-mark-stack-label {
  padding: 0 0.2rem;
  font-size: 0.8em;
  line-height: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: clip;
}
.et-mark-box {
  top: 15%;
  bottom: 15%;
  left: 0;
  right: 0;
}
.et-box-whisker {
  position: absolute;
  top: 50%;
  height: 1px;
  transform: translateY(-50%);
  opacity: 0.7;
}
.et-box-cap {
  position: absolute;
  top: 32%;
  bottom: 32%;
  width: 1px;
  transform: translateX(-50%);
  opacity: 0.8;
}
.et-box-iqr {
  position: absolute;
  top: 12%;
  bottom: 12%;
  border: 1px solid;
  box-sizing: border-box;
  opacity: 0.4;
}
.et-box-median {
  position: absolute;
  top: 12%;
  bottom: 12%;
  width: 2px;
  transform: translateX(-50%);
}
.et-box-outlier {
  position: absolute;
  top: 50%;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.et-mark-distribution {
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: 0;
}
.et-density-band-run {
  position: absolute;
  top: 0;
  bottom: 0;
}
.et-mark-strip {
  position: absolute;
  top: 22%;
  bottom: 22%;
  left: 0;
  right: 0;
  display: flex;
  gap: 1px;
}
.et-strip-seg {
  flex: 1 1 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  min-width: 0;
}
.et-mark-strip-joined { gap: 0; }
.et-mark-strip-joined .et-strip-run { outline: none; }
.et-mark-strip-positioned { display: block; }
.et-strip-run {
  position: absolute;
  top: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  outline: 1px solid color-mix(in srgb, Canvas 70%, transparent);
}
.et-strip-label {
  font-size: 0.72em;
  line-height: 1;
  color: color-mix(in srgb, CanvasText 85%, transparent);
}
.et-mark-cap {
  position: absolute;
  top: 50%;
  width: 2px;
  height: 0.7em;
  transform: translate(-50%, -50%);
}
/* Both endpoints need explicit anchors; an automatic left position follows
   the cell's text alignment and can put the start cap halfway along the line. */
.et-mark-cap-start { left: 0; }
.et-mark-cap-end { right: 0; transform: translate(50%, -50%); }
.et-mark-cap-dot { width: 0.6em; height: 0.6em; border-radius: 50%; }
.et-range-direction {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 0.6em;
  height: 0.6em;
  border-top: 2px solid currentColor;
  border-right: 2px solid currentColor;
  transform: translate(-50%, -50%) rotate(45deg);
  pointer-events: none;
}
.et-range-direction[data-direction="left"] { transform: translate(-50%, -50%) rotate(-135deg); }
.et-mark-arrow {
  width: 0;
  height: 0;
  border-top: 0.35em solid transparent;
  border-bottom: 0.35em solid transparent;
}
.et-mark-arrow-start {
  left: 0;
  border-right: 0.5em solid;
  transform: translate(-100%, -50%);
}
.et-mark-arrow-end {
  right: 0;
  border-left: 0.5em solid;
  transform: translate(100%, -50%);
}
.et-mark-reference {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  opacity: 0.6;
}
.et-mark-gridline {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: color-mix(in srgb, CanvasText 12%, transparent);
}
/* Cell-sized guides cannot enlarge the table's scrollable content. Horizontal
   padding follows the cell, including sub-columns and explicit style rules. */
.et-td.et-has-guides { position: relative; }
.et-cell-guides {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  padding-left: inherit;
  padding-right: inherit;
  overflow: hidden;
  pointer-events: none;
}
.et-cell-guide-track { position: relative; height: 100%; }
/* The origin must survive opaque bar fills. Keep ordinary guides behind the
   marks, with points and value labels still above the origin. */
.et-cell-guides-foreground { z-index: 1; }
.et-mark-centerline { z-index: 1; }
.et-marks-centered :is(.et-mark-point, .et-point-composite, .et-mark-label) { z-index: 2; }
.et-cell-guides .et-mark-gridline,
.et-cell-guides .et-mark-reference { top: 0; bottom: 0; }
.et-root .et-axis-row > .et-td { padding-top: 0; padding-bottom: 0; border: 0; }
/* A header span can make the first axis slot a later physical column. */
.et-axis-row > .et-td { padding-left: 0.375rem; }
.et-axis-row > .et-td[data-column-index="0"] { padding-left: 0.25rem; }
.et-axis-row > .et-td.et-subcolumn-left { padding-left: 0.15rem; }
.et-has-top-axis .et-header-leaves .et-th { border-bottom: 0; }
.et-root .et-has-top-axis .et-stats-row .et-stats-cell { border-bottom: 0; }
.et-axis {
  position: relative;
  height: calc(0.85em + 0.25rem);
  min-width: 60px;
}
.et-axis-tick {
  position: absolute;
  width: 0;
  font-size: 0.85em;
  line-height: 1;
  color: var(--et-axis-text, #000);
  bottom: 0.25rem;
  white-space: nowrap;
}
.et-axis-tick::after {
  content: "";
  position: absolute;
  left: 0;
  top: 100%;
  height: 0.25rem;
  border-left: 1px solid var(--et-axis-text, #000);
}
.et-axis-row-bottom .et-axis-tick { top: 0.25rem; bottom: auto; }
.et-axis-row-bottom .et-axis-tick::after { top: -0.25rem; }
.et-axis-tick-minor { bottom: 0.125rem; width: 0; height: 0; }
.et-axis-tick-minor::after { height: 0.125rem; }
.et-axis-row-bottom .et-axis-tick-minor { top: 0.125rem; bottom: auto; }
.et-axis-row-bottom .et-axis-tick-minor::after { top: -0.125rem; }
.et-mark-band {
  position: absolute;
  top: 0;
  bottom: 0;
  background: color-mix(in srgb, var(--et-reference, #0f766e) 14%, transparent);
}
.et-mark-reference-label {
  position: absolute;
  bottom: 0.1rem;
  font-size: 0.72em;
  line-height: 1.2;
  white-space: nowrap;
  transform: translateX(-50%);
}
.et-mark-label {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  padding: 0 0.2rem;
  font-size: 0.85em;
  line-height: 1.2;
  white-space: nowrap;
}
.et-mark-label-outside_start,
.et-mark-label-outside_end { transform: translate(0.15rem, -50%); }
.et-mark-label-center { transform: translate(-50%, -50%); }
.et-mark-label-inside {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  transform: translateY(-50%);
  box-sizing: border-box;
}
.et-mark-label-text { flex: 0 0 auto; }
.et-mark-label[hidden] { display: none; }
.et-mark-label-left { transform: translate(calc(-100% - 0.15rem), -50%); }
.et-mark-label-inside.et-mark-label-align-center { justify-content: center; }
.et-marks-tall { height: 2.8em; }
.et-mark-label-above { top: 0; transform: translateX(-50%); }
.et-mark-label-below { top: auto; bottom: 0; transform: translateX(-50%); }
.et-mark-label-inside.et-mark-label-start { justify-content: flex-start; }
.et-mark-label-inside.et-mark-label-align-begin { justify-content: flex-start; }
.et-mark-label-inside.et-mark-label-align-end { justify-content: flex-end; }

/* A boolean cell written as a labelled symbol (\`\u2713 Active\`). */
.et-boolean-symbol { font-weight: 600; }
.et-boolean-true .et-boolean-symbol { color: var(--et-positive, #16a34a); }
.et-boolean-false .et-boolean-symbol { color: var(--et-negative, #dc2626); }
/* A category mapped to a glyph or image (\`col.icons\`). */
.et-icon-glyph { font-size: 1.05em; line-height: 1; }
.et-icon-image { height: 1.1em; width: 1.1em; object-fit: contain; vertical-align: -0.15em; }

/* --------------------------------------------------------- symbol viz ------ */
/* A value repeated as glyphs, emoji or images (ratings, medal tables). */
.et-symbols {
  display: inline-flex;
  align-items: center;
  gap: 0.15em;
  line-height: 1;
}
.et-symbol { font-size: 1em; }
.et-symbol-empty { opacity: 0.3; }
.et-symbol-image { height: 1em; width: auto; object-fit: contain; }
.et-symbol-image.et-symbol-empty { opacity: 0.25; }
.et-symbol-box {
  display: inline-block;
  width: 0.85em;
  height: 0.85em;
  background-color: transparent;
  /* A glyph carries its own side bearings, a box none \u2014 so a box needs extra
     space (on top of the flex gap) to keep the run from reading as one bar. */
  margin: 0 0.14em;
}

/* Rotated headers (ALA): vertical 90\xB0 CCW, or oblique at a given angle. */
.et-th-vertical {
  vertical-align: bottom;
  white-space: nowrap;
}
.et-th-vertical .et-th-inner {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  align-items: flex-start;
}
.et-th-oblique {
  vertical-align: bottom;
  height: var(--et-th-oblique-height, 6rem);
  white-space: nowrap;
  position: relative;
  overflow: visible;
}
.et-th-oblique .et-th-inner {
  position: absolute;
  /* The baseline sits above the line-box bottom, so rotating about \`bottom\`
     shifts the glyphs left; offset enough to clear them. */
  left: 0.95rem;
  bottom: 0.5rem;
  display: inline-flex;
  transform-origin: left bottom;
  transform: rotate(var(--et-th-angle, -60deg));
  white-space: nowrap;
}
/* Give oblique headings room so they are not clipped (incl. the rounded corner). */
.et-root.et-oblique .et-scroller { padding-left: 0.5rem; padding-right: 6rem; }

.et-row-section .et-section-cell {
  font-weight: 600;
  text-align: left;
  border-top: 1px solid var(--et-header-border);
  border-bottom: 1px solid var(--et-header-border);
  --et-row-tint: var(--et-subtotal-bg);
}
.et-row-section .et-section-center { text-align: center; }
/* A blank spacer row (\`spacer_row\`): a gap with no rule. */
.et-row-spacer .et-spacer-cell {
  border: none;
  background: transparent;
  padding: 0;
  height: 0.5rem;
}
/* A combined section+summary row: the group label and its subtotal share one
   row, so give it the section rule while keeping the measure cells. */
.et-row-combined .et-td {
  border-top: 1px solid var(--et-header-border);
  border-bottom: 1px solid var(--et-header-border);
}
.et-caption {
  margin-top: 0.35rem;
  color: var(--et-muted);
  font-size: 1em;
  line-height: 1.35;
}
.et-caption:empty { display: none; }
.et-scientific { white-space: nowrap; }
.et-scientific-exponent {
  font-size: 0.75em;
  line-height: 0;
  vertical-align: baseline;
  position: relative;
  top: -0.45em;
}
.et-stub, .et-stub-head { text-align: left; }
.et-footnotes:empty { display: none; }
.et-footnotes {
  margin-top: 0.35rem;
  color: var(--et-muted);
  font-size: 1em;
}
.et-footnotes-list {
  margin: 0;
  padding-left: 1rem;
  list-style: none;
}
.et-footnote-item { line-height: 1.5; }
.et-footnote-mark {
  color: inherit;
  font-weight: normal;
  text-decoration: none;
  font-size: 0.7em;
  /* A smaller rise than native \`super\`; override the variable to fine-tune. */
  vertical-align: var(--et-footnote-rise, 0.25em);
  cursor: default;
}
.et-footnote-rows { color: var(--et-muted); }

/* ----------------------------------------------------------- delta ------- */
.et-delta { font-weight: 600; white-space: nowrap; }
/* \u25B2, \u25BC and \u2013 have different advance widths; give the indicator a fixed box so
   the numbers stay aligned down the column. */
.et-delta-indicator { display: inline-block; width: 1em; text-align: center; }
.et-delta-value { font-variant-numeric: lining-nums tabular-nums; }
.et-delta-good { color: var(--et-positive, #16a34a); }
.et-delta-bad { color: var(--et-negative); }
.et-delta-neutral { color: var(--et-muted); }
.et-delta-chip {
  display: inline-block;
  padding: 0.05rem 0.35rem;
  border-radius: 999px;
  border: 1px solid currentColor;
}
.et-delta-chip.et-delta-good { background: color-mix(in srgb, var(--et-positive, #16a34a) 15%, transparent); }
.et-delta-chip.et-delta-bad { background: color-mix(in srgb, var(--et-negative) 15%, transparent); }
.et-delta-chip.et-delta-neutral { background: color-mix(in srgb, var(--et-muted) 15%, transparent); }

/* ----------------------------------------------------------- sparkline --- */
/* Scale to the text (the row's natural height) so a sparkline never makes the
   row taller; the viewBox keeps the aspect ratio, so width follows. */
.et-sparkline {
  display: inline-block;
  vertical-align: middle;
  overflow: visible;
  height: 1.25em;
  width: auto;
}

/* --------------------------------------------------------- color cell ----- */
.et-color-cell { position: relative; }

/* ------------------------------------------------------------ frozen ----- */
/* Frozen columns keep the same paint layers, over an opaque surface so
   horizontally scrolled content cannot bleed through translucent fills. */
.et-frozen { background-color: var(--et-surface) !important; }
.et-frozen-last,
.et-frozen-heading-label::before { box-shadow: 2px 0 4px -2px rgba(0, 0, 0, 0.25); }

/* For an ungrouped leaf at the freeze boundary, keep the marker outside
   the leaf and its blank spanners so their joins have no horizontal shadow. */
.et-table thead:has(.et-th-ungrouped.et-frozen-last) :is(.et-th-group-blank, .et-th-ungrouped).et-frozen-last {
  box-shadow: none;
}
.et-table thead:has(.et-th-ungrouped.et-frozen-last) :is(.et-th-group-blank, .et-th-ungrouped).et-frozen-last::before {
  content: "";
  position: absolute;
  inset: 0 -4px 0 auto;
  width: 4px;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.10), transparent);
  pointer-events: none;
}

/* --------------------------------------------------- column statistics -- */
/* The section is bounded by the same rule that separates the header from the
   columns, with matching vertical separators between the blocks. */
.et-stats-row .et-stats-cell {
  font-size: 0.96em;
  line-height: 1.35;
  color: var(--et-muted);
  text-align: left;
  vertical-align: top;
}
.et-root .et-stats-row .et-stats-cell {
  border-bottom: 1px solid var(--et-header-border);
}
.et-root .et-stats-row .et-stats-cell:not(:last-child),
.et-root .et-stats-row .et-row-num {
  border-right: 1px solid var(--et-header-border);
}
.et-stats {
  display: flex;
  flex-direction: column;
}
.et-stats-summary {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
}
.et-stats-with-footer .et-stats-summary { min-height: 7em; }
.et-stats-footer {
  height: 1.5rem;
  margin-top: 0.25rem;
  border-top: 1px solid var(--et-border);
  display: flex;
  align-items: center;
  justify-content: center;
}
.et-stats-cycle {
  border: none;
  border-radius: 3px;
  background: transparent;
  color: var(--et-text);
  font: inherit;
  font-size: 0.55rem;
  line-height: 1;
  min-height: 1.5rem;
  letter-spacing: 0.15em;
  padding: 0.15rem 0.35rem;
  cursor: pointer;
}
.et-stats-cycle:hover { background: var(--et-hover); }
.et-stats-cycle:focus-visible { outline: 2px solid var(--et-accent); }
.et-stats-type {
  font-size: 0.91em;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--et-text);
}
.et-stats-name {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.91em;
  color: var(--et-muted);
  overflow-wrap: anywhere;
}
.et-stats-line { white-space: nowrap; }
.et-stats-value {
  color: var(--et-text);
  font-variant-numeric: lining-nums tabular-nums;
}

/* ------------------------------------------------------------ footer ----- */
.et-footer {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.75rem;
  padding: 0.45rem 0.15rem;
  color: var(--et-muted);
  font-size: 1.04em;
}
/* With no pager the footer has no row of its own, so when footnotes/caption sit
   below the table the actions float at the bottom-right and that content is not
   pushed down. With nothing below, the footer is an ordinary row. */
.et-root.et-float-actions .et-footer {
  position: absolute;
  right: 0.15rem;
  bottom: 0;
  padding: 0;
}
/* Expanded mode: a conventional close icon in the top-right corner; the footer's
   expand toggle steps aside for it. */
.et-text-btn.et-close-btn {
  position: absolute;
  top: 0.65rem;
  right: 0.6rem;
  display: none;
  /* Beat \`.et-text-btn { font: inherit }\`, which is later in this file. */
  font-size: 1.3rem;
  line-height: 1;
  color: var(--et-muted);
  padding: 0.15rem 0.4rem;
  border-radius: 0.4rem;
  background: color-mix(in srgb, var(--et-muted) 16%, transparent);
}
.et-text-btn.et-close-btn:hover {
  background: color-mix(in srgb, var(--et-muted) 26%, transparent);
  color: var(--et-text);
}
.et-root.et-expanded .et-close-btn { display: block; }
.et-page-controls { display: flex; align-items: center; gap: 0.4rem; }
/* Bottom-right actions are plain text, revealed while the pointer is over the
   table; they stay visible in the expanded (fullscreen) dialog. */
.et-table-actions {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-left: auto;
  opacity: 0;
  transition: opacity 0.5s ease;
}
.et-root:hover .et-table-actions,
.et-root:focus-within .et-table-actions,
.et-dialog .et-table-actions {
  opacity: 1;
}
.et-text-btn {
  border: none;
  background: none;
  padding: 0;
  margin: 0;
  font: inherit;
  color: inherit;
  line-height: 1.2;
  cursor: pointer;
}
.et-text-btn:hover { color: var(--et-text); }
.et-empty {
  padding: 2rem;
  text-align: center;
  color: var(--et-muted);
}
/* An empty table keeps its headers and shows blank placeholder rows under a
   translucent message, so it holds its height while data is pending. The overlay
   is a \`::after\` on the tbody, so it covers the rows but not the header. */
.et-empty-body { position: relative; }
.et-empty-body::after {
  content: attr(data-empty-message);
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--et-surface) 30%, transparent);
  color: var(--et-muted);
  font-size: 1.13em;
  pointer-events: none;
}

/* ----------------------------------------------------------- fullscreen -- */
.et-dialog {
  border: none;
  padding: 0;
  /* Tailwind preflight resets \`margin\` to 0, which overrides the UA's
     \`dialog:modal { margin: auto }\` and pins the modal to the top-left in
     Marimo. Restore centering explicitly. */
  inset: 0;
  margin: auto;
  box-sizing: border-box;
  width: 96vw;
  max-width: 96vw;
  height: 94vh;
  max-height: 94vh;
  border-radius: 12px;
  overflow: hidden;
  background: var(--et-surface);
  color: var(--et-text);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35);
}
.et-dialog::backdrop { background: rgba(15, 23, 42, 0.55); }

/* Display annotations are separate from data cells and follow the stripe cycle. */
.et-display-row .et-td { --et-row-tint: transparent; border-top: none; border-bottom: none; }
.et-display-row.et-row-shaded .et-td { --et-row-tint: var(--et-shading); }
.et-display-row .et-display-heading { font-weight: 600; text-align: left; }
.et-display-section .et-display-label-cell { font-weight: 600; }
.et-display-row .et-display-align-center { text-align: center; }
.et-display-heading > .et-display-label { display: inline-block; max-width: 100%; }
.et-frozen-heading-label { position: sticky; z-index: 10; }
.et-frozen-heading-label::before {
  content: "";
  position: absolute;
  pointer-events: none;
  left: calc(-1 * var(--et-heading-frozen-left));
  top: calc(-1 * var(--et-heading-frozen-top));
  bottom: calc(-1 * var(--et-heading-frozen-bottom));
  width: var(--et-heading-frozen-width);
}
.et-section-toggle {
  display: inline-flex;
  align-items: baseline;
  gap: var(--et-section-toggle-gap);
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: inherit;
  cursor: pointer;
}
.et-section-toggle:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.et-section-chevron { flex: none; width: var(--et-section-chevron-width); text-align: center; }
.et-root .et-display-row.et-display-rule-above .et-td,
.et-root .et-display-row.et-display-rule-both .et-td { border-top: 1px solid var(--et-header-border); }
.et-root .et-display-row.et-display-rule-below .et-td,
.et-root .et-display-row.et-display-rule-both .et-td { border-bottom: 1px solid var(--et-header-border); }
.et-display-label + .et-display-value { margin-left: 0.6em; }

/* A widget-owned popover escapes scroll clipping and stays themed in fullscreen. */
.et-root .et-tooltip {
  position: fixed;
  inset: auto;
  margin: 0;
  z-index: 10000;
  box-sizing: border-box;
  max-width: min(28rem, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  overflow: auto;
  padding: 0.5rem 0.625rem;
  border: 1px solid var(--et-border, #cbd5e1);
  border-radius: 4px;
  background: var(--et-surface, var(--et-bg, white));
  color: var(--et-text, #0f172a);
  font-family: var(--et-font, Arial, sans-serif);
  font-size: 12px;
  line-height: 1.45;
  text-align: left;
  white-space: normal;
  box-shadow: 0 3px 12px rgb(0 0 0 / 18%);
  pointer-events: auto;
}
.et-root .et-tooltip[hidden] { display: none; }
.et-tooltip-entry { display: flex; align-items: baseline; gap: 0.4rem; }
.et-tooltip-entry + .et-tooltip-entry { margin-top: 0.3rem; }
.et-tooltip-swatch { width: 0.65em; height: 0.65em; flex: 0 0 0.65em; }
.et-tooltip-content { min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.et-tooltip-name { font-weight: 600; margin-right: 0.5em; }
.et-tooltip-value { font-variant-numeric: tabular-nums; }
.et-tooltip-detail { color: var(--et-text, #0f172a); }
.et-root [data-et-tooltip-cell]:focus-visible { outline: 2px solid var(--et-accent, #2563eb); outline-offset: -2px; }
.et-tooltip-active { outline: 2px solid var(--et-text, #0f172a); outline-offset: 2px; }
.et-point-combined-member { visibility: hidden; }
.et-point-composite { border-radius: 50%; }
.et-point-composite > svg { display: block; width: 100%; height: 100%; overflow: visible; }

/* Font-independent geometric markers shared by points, legends and ratings. */
.et-marker-svg { display: block; width: 100%; height: 100%; overflow: visible; }
.et-shaped-marker { background: transparent; }

/* A gradient key shares the axis coordinates and stays outside the detail rows. */
.et-axis-gradient { position: absolute; left: 0; right: 0; height: 3px; bottom: 0; }
.et-axis-row-bottom .et-axis-gradient { top: 0; bottom: auto; }

.et-axis-label { display: block; width: max-content; transform: translateX(-50%); }
.et-axis-label-start { transform: none; }
.et-axis-label-end { transform: translateX(-100%); }
`,e),n=vi({el:t,model:e,container:r.mount});return()=>{n(),r.destroy()}}};export{X1 as default};
