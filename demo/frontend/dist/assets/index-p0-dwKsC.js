(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&l(d)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function l(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();const Gt={briefcase:'<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',search:'<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',menu:'<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>',x:'<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path>',user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>',users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',building:'<rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="6" x2="9.01" y2="6"></line><line x1="15" y1="6" x2="15.01" y2="6"></line><line x1="9" y1="10" x2="9.01" y2="10"></line><line x1="15" y1="10" x2="15.01" y2="10"></line><line x1="9" y1="14" x2="9.01" y2="14"></line><line x1="15" y1="14" x2="15.01" y2="14"></line><path d="M9 22v-4h6v4"></path>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline>',bookmark:'<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>',send:'<line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',barChart:'<line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line>',layers:'<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',trash:'<polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>',clipboardList:'<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect><line x1="9" y1="12" x2="15" y2="12"></line><line x1="9" y1="16" x2="13" y2="16"></line>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"></path>',checkCircle:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>',alertCircle:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>',alertTriangle:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>',info:'<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>',logOut:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line>',logIn:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line>',plus:'<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>',chevronLeft:'<polyline points="15 18 9 12 15 6"></polyline>',chevronRight:'<polyline points="9 18 15 12 9 6"></polyline>',refreshCw:'<polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>',layout:'<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line>',home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',clock:'<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',mapPin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle>',activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',key:'<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line>',save:'<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline>',share2:'<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>',eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line>',globe:'<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',mail:'<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>',award:'<circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>',dollarSign:'<line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>',rotateCcw:'<polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>',externalLink:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>',filter:'<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>',printer:'<polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect>',edit:'<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>',star:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line>'};function m(t,a=""){const n=Gt[t]||Gt.info;return`<svg class="${a?`icon ${a}`:"icon"}" viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`}const qe={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function e(t){return t==null?"":String(t).replace(/[&<>"']/g,a=>qe[a])}function At(t){if(!t||typeof t!="string")return"";const a=t.trim();if(!a)return"";if(a.startsWith("/uploads/")&&!a.includes(".."))return a;try{const n=new URL(a,window.location.origin);if(n.protocol==="http:"||n.protocol==="https:")return n.href}catch{return""}return""}function H(t,a=document){return a.querySelector(t)}function Nt(t,a=document){return Array.from(a.querySelectorAll(t))}function _(t,a,n,l){const s=i=>{const d=i.target;if(!(d instanceof Element))return;const c=d.closest(n);c&&(t instanceof Node&&!t.contains(c)||l(i,c))};return t.addEventListener(a,s),()=>t.removeEventListener(a,s)}function j(t={}){const a=typeof t=="number"?{variant:"lines",count:t}:t||{},{variant:n="cards",count:l=3}=a,s=Array.from({length:Math.max(1,Number(l)||3)});return n==="table"?`
      <div class="table-card" aria-busy="true" aria-label="Đang tải dữ liệu">
        <div class="card-body flex-col gap-3">
          ${s.map(()=>`
            <div class="flex items-center gap-4">
              <div class="skeleton skeleton-line" style="flex: 2"></div>
              <div class="skeleton skeleton-line" style="flex: 1"></div>
              <div class="skeleton skeleton-line" style="flex: 1"></div>
              <div class="skeleton skeleton-line" style="width: 84px"></div>
            </div>
          `).join("")}
        </div>
      </div>
    `:n==="lines"?`
      <div class="flex-col gap-2" aria-busy="true" aria-label="Đang tải dữ liệu">
        ${s.map((i,d)=>`<div class="skeleton ${d===0?"skeleton-title":"skeleton-line"}"></div>`).join("")}
      </div>
    `:`
    <div class="grid-3" aria-busy="true" aria-label="Đang tải dữ liệu">
      ${s.map(()=>`
        <div class="skeleton-card">
          <div class="skeleton skeleton-title"></div>
          <div class="skeleton skeleton-line"></div>
          <div class="skeleton skeleton-line-sm"></div>
        </div>
      `).join("")}
    </div>
  `}function mt({iconName:t="inbox",title:a="Chưa có dữ liệu",description:n="",ctaLabel:l="",ctaAction:s=""}={}){return`
    <div class="state-box" role="status">
      <div class="state-icon">${m(t,"icon-lg")}</div>
      <div class="state-title">${e(a)}</div>
      ${n?`<p class="state-description">${e(n)}</p>`:""}
      ${l?`<div class="state-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="${e(s)}">
                ${e(l)}
              </button>
            </div>`:""}
    </div>
  `}function Z({title:t="Không thể tải dữ liệu",message:a="Đã xảy ra lỗi kết nối máy chủ. Vui lòng thử lại.",retryAction:n="retry",retryAttr:l="",retryLabel:s="Thử lại"}={}){const i=typeof l=="string"?l.trim():"",d=/^data-[a-z0-9-]+="[a-z0-9_-]+"$/i.test(i)?i:`data-action="${e(n)}"`;return`
    <div class="state-box state-box-error" role="alert">
      <div class="state-icon">${m("alertCircle","icon-lg")}</div>
      <div class="state-title">${e(t)}</div>
      <p class="state-description">${e(a)}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-secondary btn-sm" ${d}>
          ${m("refreshCw","icon-sm")}
          <span>${e(s)}</span>
        </button>
      </div>
    </div>
  `}function J(t,a,n="Đang xử lý..."){t&&(a?(t.dataset.originalHtml||(t.dataset.originalHtml=t.innerHTML),t.disabled=!0,t.setAttribute("aria-busy","true"),t.innerHTML=`<span class="btn-spinner" aria-hidden="true"></span><span>${e(n)}</span>`):(t.disabled=!1,t.removeAttribute("aria-busy"),t.dataset.originalHtml&&(t.innerHTML=t.dataset.originalHtml,delete t.dataset.originalHtml)))}function lt(t){Nt(".is-invalid",t).forEach(a=>a.classList.remove("is-invalid")),Nt(".form-error",t).forEach(a=>{a.textContent=""})}function W(t,a){lt(t),Object.entries(a||{}).forEach(([n,l])=>{const s=t.querySelector(`[name="${CSS.escape(n)}"]`);s&&s.classList.add("is-invalid");const i=t.querySelector(`[data-error-for="${CSS.escape(n)}"]`);i&&(i.textContent=l,i.classList.remove("hidden"))})}const ve="/api/v1";class dt extends Error{constructor(a,n,l=null,s=null){super(n||"Đã xảy ra lỗi không xác định."),this.name="ApiError",this.status=a,this.errors=l,this.payload=s}}let fe=()=>null,be=()=>{},ye=()=>{},Ct=null;function Ie({getToken:t,setToken:a,onUnauthorized:n}){fe=t,be=a,ye=n}async function $e(){return Ct||(Ct=(async()=>{try{const t=await fetch(`${ve}/auth/refresh`,{method:"POST",credentials:"include",headers:{Accept:"application/json"}});if(!t.ok)return null;const a=await xe(t),n=(a==null?void 0:a.data)||null,l=(n==null?void 0:n.accessToken)||null;return l&&be(l,(n==null?void 0:n.user)||null),l}catch{return null}finally{Ct=null}})(),Ct)}async function xe(t){if(!(t.headers.get("content-type")||"").includes("application/json"))return null;try{return await t.json()}catch{return null}}function Oe(t,a){const n=t.startsWith("http")?t:`${ve}${t.startsWith("/")?t:`/${t}`}`;if(!a||typeof a!="object")return n;const l=new URLSearchParams;Object.entries(a).forEach(([i,d])=>{d!=null&&d!==""&&l.append(i,String(d))});const s=l.toString();return s?`${n}${n.includes("?")?"&":"?"}${s}`:n}async function Et(t,a={}){const{method:n="GET",body:l,params:s,headers:i={},skipAuth:d=!1,_retried:c=!1}=a,x=Oe(t,s),k={Accept:"application/json",...i};if(!d){const g=fe();g&&(k.Authorization=`Bearer ${g}`)}let $;l!=null&&(l instanceof FormData?$=l:(k["Content-Type"]="application/json",$=JSON.stringify(l)));let v;try{v=await fetch(x,{method:n,headers:k,body:$,credentials:"include"})}catch{throw new dt(0,"Không thể kết nối tới máy chủ. Vui lòng kiểm tra mạng và thử lại.")}if(v.status===401&&!c&&!d&&!t.includes("/auth/login")&&!t.includes("/auth/refresh")){if(await $e())return Et(t,{...a,_retried:!0});ye()}const b=await xe(v);if(!v.ok){const g=(b==null?void 0:b.message)||(v.status===401?"Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.":v.status===403?"Bạn không có quyền thực hiện thao tác này.":v.status===404?"Không tìm thấy tài nguyên yêu cầu.":v.status===423?"Tài khoản tạm thời bị khóa do nhập sai mật khẩu quá nhiều lần.":"Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.");throw new dt(v.status,g,(b==null?void 0:b.errors)||null,b)}return{data:b&&"data"in b?b.data:b,meta:(b==null?void 0:b.meta)||null,message:(b==null?void 0:b.message)||""}}const D={get:(t,a,n={})=>Et(t,{...n,method:"GET",params:a}),post:(t,a,n={})=>Et(t,{...n,method:"POST",body:a}),put:(t,a,n={})=>Et(t,{...n,method:"PUT",body:a}),patch:(t,a,n={})=>Et(t,{...n,method:"PATCH",body:a}),delete:(t,a={})=>Et(t,{...a,method:"DELETE"})},S=Object.freeze({GUEST:"GUEST",SEEKER:"SEEKER",EMPLOYER:"EMPLOYER",ADMIN:"ADMIN"}),Q={user:null,accessToken:null,initialized:!1},Ke=new Set;function qt(){const t=tt();Ke.forEach(a=>{try{a(t)}catch{}})}function tt(){var t;return{user:Q.user,accessToken:Q.accessToken,role:((t=Q.user)==null?void 0:t.role)||S.GUEST,isAuthenticated:!!(Q.user&&Q.accessToken),initialized:Q.initialized}}function Be(){var t;return((t=Q.user)==null?void 0:t.role)||S.GUEST}function zt(t,a=Q.user){Q.accessToken=t||null,Q.user=a||null,Q.initialized=!0,qt()}function ke(t){Q.user&&(Q.user={...Q.user,...t},qt())}function Ee(){Q.accessToken=null,Q.user=null,Q.initialized=!0,qt()}async function je(){return Q.initialized||(await $e(),Q.initialized=!0,qt()),tt()}function we(t){switch(t){case S.ADMIN:return"/admin/stats";case S.EMPLOYER:return"/employer/jobs";case S.SEEKER:return"/";default:return"/"}}Ie({getToken:()=>Q.accessToken,setToken:(t,a)=>zt(t,a||Q.user),onUnauthorized:()=>Ee()});function Fe(t){const a=[],n=t.replace(/\/+$/,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/:([a-zA-Z0-9_]+)/g,(s,i)=>(a.push(i),"([^/]+)"));return{regex:new RegExp(`^${n||"/"}$`),paramNames:a}}function Ue(t){const a=(t||"#/").replace(/^#/,""),[n="/",l=""]=a.split("?"),s=n.startsWith("/")?n:`/${n}`;return{path:s.length>1?s.replace(/\/+$/,""):s,query:new URLSearchParams(l)}}function ze({routes:t=[],onNotFound:a,onForbidden:n}={}){const l=t.map(v=>({...v,...Fe(v.path)}));let s=null,i="/";function d(v){for(const b of l){const g=b.regex.exec(v);if(g){const o={};return b.paramNames.forEach((r,u)=>{o[r]=decodeURIComponent(g[u+1])}),{route:b,params:o}}}return null}function c(v,{replace:b=!1}={}){const g=String(v||"/").replace(/^#/,""),o=`#${g.startsWith("/")?g:`/${g}`}`;if(window.location.hash===o){x();return}b?window.location.replace(o):window.location.hash=o}function x(){if(typeof s=="function"){try{s()}catch{}s=null}const{path:v,query:b}=Ue(window.location.hash);i=v;const g=d(v);if(!g){a?s=a({path:v,query:b,navigate:c})||null:c("/",{replace:!0});return}const{route:o,params:r}=g,u=Be();if(!(o.roles||[S.GUEST,S.SEEKER,S.EMPLOYER,S.ADMIN]).includes(u)){n&&n({route:o,role:u,path:v,navigate:c});const f=we(u);f!==v&&c(f,{replace:!0});return}const p=o.render({path:v,params:r,query:b,role:u,route:o,navigate:c});typeof p=="function"&&(s=p)}function k(){window.addEventListener("hashchange",x),window.location.hash||window.location.replace("#/"),x()}function $(){window.removeEventListener("hashchange",x)}return{start:k,stop:$,navigate:c,resolve:x,getCurrentPath:()=>i}}const Qt={success:{iconName:"checkCircle",defaultTitle:"Thành công"},error:{iconName:"alertCircle",defaultTitle:"Có lỗi xảy ra"},warning:{iconName:"alertTriangle",defaultTitle:"Lưu ý"},info:{iconName:"info",defaultTitle:"Thông báo"}};function Je(){let t=document.getElementById("toast-root");return t||(t=document.createElement("div"),t.id="toast-root",t.className="toast-container",t.setAttribute("aria-live","polite"),t.setAttribute("aria-atomic","true"),document.body.appendChild(t)),t}function Mt({type:t="info",title:a,message:n,duration:l=4e3}={}){const s=Je(),i=Qt[t]||Qt.info,d=document.createElement("div");d.className=`toast toast-${t}`,d.setAttribute("role",t==="error"?"alert":"status"),d.innerHTML=`
    <span class="toast-icon">${m(i.iconName)}</span>
    <div class="toast-body">
      <div class="toast-title">${e(a||i.defaultTitle)}</div>
      ${n?`<div class="toast-message">${e(n)}</div>`:""}
    </div>
    <button type="button" class="toast-close" aria-label="Đóng thông báo">
      ${m("x","icon-sm")}
    </button>
  `;let c=null;const x=()=>{c&&clearTimeout(c),d.remove()},k=d.querySelector(".toast-close");return k&&k.addEventListener("click",x),s.appendChild(d),l>0&&(c=setTimeout(x,l)),x}const N={success:(t,a)=>Mt({type:"success",title:a,message:t}),error:(t,a)=>Mt({type:"error",title:a,message:t}),warning:(t,a)=>Mt({type:"warning",title:a,message:t}),info:(t,a)=>Mt({type:"info",title:a,message:t})};let St=0,Vt=null;function _e(t){if(!t)return"";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function Xe(t){return t?t.includes("INTERVIEW")?"calendar":t.includes("REJECTED")?"alertCircle":t.includes("ACCEPTED")||t.includes("VERIFIED")?"checkCircle":t.includes("APPLICATION")?"send":t.includes("JOB")?"briefcase":"bell":"bell"}function Ft(t){St=Math.max(0,Number(t)||0),document.querySelectorAll("[data-notif-badge]").forEach(n=>{St>0?(n.textContent=St>99?"99+":String(St),n.hidden=!1):(n.textContent="",n.hidden=!0)})}async function Te(){var a;const{isAuthenticated:t}=tt();if(!t)return Ft(0),0;try{const n=await D.get("/notifications"),l=((a=n==null?void 0:n.data)==null?void 0:a.unreadCount)??0;return Ft(l),l}catch{return St}}function bt(){typeof Vt=="function"&&(Vt(),Vt=null)}function Ce({onNavigate:t}={}){bt();const a=document.createElement("div");a.className="notif-drawer-backdrop",a.setAttribute("data-notif-overlay","true"),a.innerHTML=`
    <aside class="notif-drawer" role="dialog" aria-modal="true" aria-label="Hộp thông báo">
      <div class="notif-drawer-header">
        <div class="flex items-center gap-2">
          ${m("bell","icon-sm")}
          <h3>Thông báo</h3>
          <span class="badge badge-blue" data-notif-drawer-count hidden>0</span>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-notif-action="read-all"
            hidden
          >
            Đánh dấu đã đọc tất cả
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-icon"
            data-notif-action="close"
            aria-label="Đóng hộp thông báo"
          >
            ${m("x")}
          </button>
        </div>
      </div>
      <div class="notif-drawer-body" data-notif-body>
        ${j(4)}
      </div>
    </aside>
  `,document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add("is-open"));const n=a.querySelector("[data-notif-body]"),l=a.querySelector("[data-notif-drawer-count]"),s=a.querySelector('[data-notif-action="read-all"]');let i=[],d=0;const c=()=>{if(Ft(d),l instanceof HTMLElement&&(l.textContent=`${d} chưa đọc`,l.hidden=d===0),s instanceof HTMLElement&&(s.hidden=d===0),!!n){if(i.length===0){n.innerHTML=mt({iconName:"bell",title:"Chưa có thông báo nào",description:"Mọi cập nhật về hồ sơ ứng tuyển, lịch phỏng vấn và kiểm duyệt sẽ hiển thị tại đây."});return}n.innerHTML=`
      <div class="notif-list">
        ${i.map(b=>`
          <button
            type="button"
            class="notif-item ${b.read?"":"is-unread"}"
            data-notif-item-id="${e(b.id)}"
            data-notif-url="${e(b.referenceUrl||"")}"
          >
            <span class="notif-item-icon">${m(Xe(b.type),"icon-sm")}</span>
            <span class="notif-item-body">
              <span class="notif-item-title">${e(b.title)}</span>
              <span class="notif-item-content">${e(b.content)}</span>
              <span class="notif-item-time">${e(_e(b.createdAt))}</span>
            </span>
            ${b.read?"":'<span class="notif-unread-dot" aria-label="Chưa đọc"></span>'}
          </button>
        `).join("")}
      </div>
    `}},x=async()=>{var b,g;n&&(n.innerHTML=j(4));try{const o=await D.get("/notifications");i=((b=o==null?void 0:o.data)==null?void 0:b.items)||[],d=((g=o==null?void 0:o.data)==null?void 0:g.unreadCount)??0,c()}catch(o){n&&(n.innerHTML=Z({title:"Không thể tải danh sách thông báo",message:(o==null?void 0:o.message)||"Vui lòng thử lại sau.",retryAttr:'data-notif-action="retry"'}))}},k=b=>{b.target===a&&bt()},$=b=>{b.key==="Escape"&&bt()},v=_(a,"click","[data-notif-action], [data-notif-item-id]",async(b,g)=>{const o=g.getAttribute("data-notif-action");if(o==="close"){bt();return}if(o==="retry"){x();return}if(o==="read-all"){const u=g instanceof HTMLButtonElement?g:null;J(u,!0,"Đang xử lý...");try{await D.patch("/notifications/read-all"),i=i.map(h=>({...h,read:!0})),d=0,c(),N.success("Đã đánh dấu tất cả thông báo là đã đọc.")}catch(h){N.error((h==null?void 0:h.message)||"Không thể cập nhật trạng thái thông báo.")}finally{J(u,!1)}return}const r=g.getAttribute("data-notif-item-id");if(r){const u=i.find(p=>String(p.id)===String(r));u&&!u.read&&(u.read=!0,d=Math.max(0,d-1),c(),D.patch(`/notifications/${r}/read`).catch(()=>{}));const h=g.getAttribute("data-notif-url");if(bt(),h&&typeof t=="function"){const p=h.replace(/^#/,"").split("?")[0];t(p||"/")}}});a.addEventListener("click",k),document.addEventListener("keydown",$),Vt=()=>{v(),a.removeEventListener("click",k),document.removeEventListener("keydown",$),a.remove()},x()}function We(t){const a=[{path:"/",label:"Việc làm",iconName:"briefcase"}];return t===S.SEEKER?[...a,{path:"/seeker/cvs",label:"Quản lý CV",iconName:"fileText"},{path:"/seeker/saved",label:"Việc đã lưu",iconName:"bookmark"},{path:"/seeker/applications",label:"Đã ứng tuyển",iconName:"send"},{path:"/seeker/profile",label:"Hồ sơ",iconName:"user"},{path:"/trash",label:"Thùng rác",iconName:"trash"}]:t===S.EMPLOYER?[...a,{path:"/employer/jobs",label:"Không gian NTD",iconName:"building"}]:t===S.ADMIN?[...a,{path:"/admin/stats",label:"Quản trị hệ thống",iconName:"shield"}]:a}function Ye(t){return t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase()}function kt(t,{activePath:a="/",content:n="",onOpenLogin:l,onOpenRegister:s,onOpenChangePassword:i,onLogout:d,onNavigate:c}={}){const{user:x,role:k,isAuthenticated:$}=tt(),v=We(k),b=(x==null?void 0:x.fullName)||(x==null?void 0:x.username)||"Ứng viên";t.innerHTML=`
    <div class="portal-shell">
      <header class="portal-topbar">
        <div class="portal-topbar-inner">
          <div class="flex items-center">
            <a href="#/" class="brand-link" data-nav-link="/">
              <span class="brand-mark">${m("briefcase","icon-sm")}</span>
              <span>JobWeb</span>
            </a>

            <nav class="portal-nav" aria-label="Điều hướng chính">
              ${v.map(p=>`
                <a
                  href="#${e(p.path)}"
                  class="portal-nav-link ${a===p.path?"is-active":""}"
                  data-nav-link="${e(p.path)}"
                >
                  ${m(p.iconName,"icon-sm")}
                  <span>${e(p.label)}</span>
                </a>
              `).join("")}
            </nav>
          </div>

          <div class="portal-actions">
            <div class="portal-actions-desktop flex items-center gap-2">
              ${$?`
                <button
                  type="button"
                  class="btn btn-ghost btn-icon notif-bell-btn"
                  data-portal-action="notifications"
                  aria-label="Thông báo"
                  title="Thông báo"
                >
                  ${m("bell")}
                  <span class="notif-badge" data-notif-badge hidden></span>
                </button>
                <div class="user-chip">
                  <span class="user-avatar">${e(Ye(b))}</span>
                  <span class="user-chip-name">${e(b)}</span>
                </div>
                <button
                  type="button"
                  class="btn btn-ghost btn-icon"
                  data-portal-action="change-password"
                  aria-label="Đổi mật khẩu"
                  title="Đổi mật khẩu"
                >
                  ${m("key","icon-sm")}
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-portal-action="logout">
                  ${m("logOut","icon-sm")}
                  <span>Đăng xuất</span>
                </button>
              `:`
                <button type="button" class="btn btn-ghost btn-sm" data-portal-action="login">
                  ${m("logIn","icon-sm")}
                  <span>Đăng nhập</span>
                </button>
                <button type="button" class="btn btn-primary btn-sm" data-portal-action="register">
                  <span>Đăng ký</span>
                </button>
              `}
            </div>

            <button
              type="button"
              class="btn btn-ghost btn-icon portal-mobile-toggle"
              data-portal-mobile-toggle
              aria-label="Mở menu điều hướng"
              aria-expanded="false"
            >
              ${m("menu")}
            </button>
          </div>
        </div>
      </header>

      <div class="portal-mobile-drawer" data-portal-drawer aria-hidden="true">
        <div class="flex-col gap-1">
          ${v.map(p=>`
            <a
              href="#${e(p.path)}"
              class="portal-nav-link ${a===p.path?"is-active":""}"
              data-nav-link="${e(p.path)}"
            >
              ${m(p.iconName,"icon-sm")}
              <span>${e(p.label)}</span>
            </a>
          `).join("")}
        </div>
        <div class="mt-4 flex-col gap-2">
          ${$?`
            <button type="button" class="btn btn-secondary w-full" data-portal-action="notifications">
              ${m("bell","icon-sm")}
              <span>Thông báo</span>
            </button>
            <button type="button" class="btn btn-secondary w-full" data-portal-action="change-password">
              ${m("key","icon-sm")}
              <span>Đổi mật khẩu</span>
            </button>
            <button type="button" class="btn btn-secondary w-full" data-portal-action="logout">
              ${m("logOut","icon-sm")}
              <span>Đăng xuất (${e(b)})</span>
            </button>
          `:`
            <button type="button" class="btn btn-secondary w-full" data-portal-action="login">
              ${m("logIn","icon-sm")}
              <span>Đăng nhập</span>
            </button>
            <button type="button" class="btn btn-primary w-full" data-portal-action="register">
              <span>Đăng ký tài khoản</span>
            </button>
          `}
        </div>
      </div>

      <main class="portal-main" id="portal-main">${n}</main>

      <footer class="portal-footer">
        <div class="portal-footer-inner">
          <span><strong>JobWeb</strong> — Nền tảng kết nối tuyển dụng & tìm kiếm việc làm</span>
          <span>Slate & Corporate Blue Design System · Production Build</span>
        </div>
      </footer>
    </div>
  `;const g=t.querySelector("[data-portal-mobile-toggle]"),o=t.querySelector("[data-portal-drawer]"),r=p=>{!o||!g||(o.classList.toggle("is-open",p),o.setAttribute("aria-hidden",String(!p)),g.setAttribute("aria-expanded",String(p)),g.innerHTML=m(p?"x":"menu"))},u=p=>{const f=p.target instanceof Element?p.target:null;if(!f)return;if(f.closest("[data-portal-mobile-toggle]")){const w=o==null?void 0:o.classList.contains("is-open");r(!w);return}const E=f.closest("[data-nav-link]");if(E){r(!1);const w=E.getAttribute("data-nav-link");w&&c&&(p.preventDefault(),c(w));return}const T=f.closest("[data-portal-action]");if(!T)return;const y=T.getAttribute("data-portal-action");if(r(!1),y==="notifications"){Ce({onNavigate:c});return}y==="login"&&l&&l(),y==="register"&&s&&s(),y==="change-password"&&i&&i(),y==="logout"&&d&&d()},h=p=>{p.key==="Escape"&&(o!=null&&o.classList.contains("is-open"))&&r(!1)};return t.addEventListener("click",u),document.addEventListener("keydown",h),$&&Te(),{mainEl:t.querySelector("#portal-main"),cleanup:()=>{bt(),t.removeEventListener("click",u),document.removeEventListener("keydown",h)}}}const Ge=[{section:"Tuyển dụng",items:[{path:"/employer/jobs",label:"Tin tuyển dụng",iconName:"briefcase"},{path:"/employer/candidates",label:"Hồ sơ ứng viên",iconName:"users"},{path:"/employer/talents",label:"Kho CV công khai",iconName:"search"}]},{section:"Doanh nghiệp",items:[{path:"/employer/company",label:"Hồ sơ công ty",iconName:"building"},{path:"/trash",label:"Thùng rác (30 ngày)",iconName:"trash"}]}],Qe=[{section:"Tổng quan & Phân tích",items:[{path:"/admin/stats",label:"Thống kê hệ thống",iconName:"barChart"},{path:"/admin/logs",label:"Nhật ký Audit Log",iconName:"activity"}]},{section:"Quản trị & Kiểm duyệt",items:[{path:"/admin/moderation",label:"Kiểm duyệt tin",iconName:"clipboardList"},{path:"/admin/users",label:"Người dùng",iconName:"users"},{path:"/admin/employers",label:"Doanh nghiệp",iconName:"building"},{path:"/admin/categories",label:"Danh mục động",iconName:"layers"},{path:"/trash",label:"Thùng rác (30 ngày)",iconName:"trash"}]}];function ut(t,{workspaceType:a,pageTitle:n="Bảng điều khiển",activePath:l="/",content:s="",onNavigate:i,onOpenChangePassword:d,onLogout:c}={}){const{user:x,role:k}=tt(),$=a||(k===S.ADMIN?S.ADMIN:S.EMPLOYER),v=$===S.ADMIN?Qe:Ge,b=$===S.ADMIN?"Quản trị viên":"Nhà tuyển dụng",g=(x==null?void 0:x.fullName)||(x==null?void 0:x.username)||($===S.ADMIN?"Admin Demo":"HR Demo"),o=g.trim().split(/\s+/).slice(0,2).map(T=>T[0]).join("").toUpperCase();t.innerHTML=`
    <div class="workspace-shell">
      <div class="workspace-backdrop" data-ws-backdrop></div>

      <aside class="workspace-sidebar" data-ws-sidebar aria-label="Điều hướng không gian làm việc">
        <div class="workspace-sidebar-header">
          <a href="#/" class="brand-link" data-nav-link="/">
            <span class="brand-mark">${m("briefcase","icon-sm")}</span>
            <span>JobWeb</span>
          </a>
          <button
            type="button"
            class="btn btn-ghost btn-icon workspace-sidebar-close"
            data-ws-close
            aria-label="Đóng thanh điều hướng"
          >
            ${m("x")}
          </button>
        </div>

        <div class="workspace-sidebar-body">
          ${v.map(T=>`
            <div>
              <div class="sidebar-section-label">${e(T.section)}</div>
              <nav class="sidebar-nav">
                ${T.items.map(y=>`
                  <a
                    href="#${e(y.path)}"
                    class="sidebar-nav-link ${l===y.path?"is-active":""}"
                    data-nav-link="${e(y.path)}"
                  >
                    ${m(y.iconName,"icon-sm")}
                    <span>${e(y.label)}</span>
                  </a>
                `).join("")}
              </nav>
            </div>
          `).join("")}
        </div>

        <div class="workspace-sidebar-footer">
          <a href="#/" class="sidebar-nav-link" data-nav-link="/">
            ${m("home","icon-sm")}
            <span>Về cổng việc làm</span>
          </a>
          ${d?`
            <button type="button" class="btn btn-ghost btn-sm w-full" data-ws-change-password>
              ${m("key","icon-sm")}
              <span>Đổi mật khẩu</span>
            </button>
          `:""}
          ${c?`
            <button type="button" class="btn btn-secondary btn-sm w-full" data-ws-logout>
              ${m("logOut","icon-sm")}
              <span>Đăng xuất</span>
            </button>
          `:""}
        </div>
      </aside>

      <div class="workspace-content-col">
        <header class="workspace-topbar">
          <div class="workspace-topbar-left">
            <button
              type="button"
              class="btn btn-ghost btn-icon workspace-menu-btn"
              data-ws-open
              aria-label="Mở thanh điều hướng"
              aria-expanded="false"
            >
              ${m("menu")}
            </button>
            <span class="workspace-page-title">${e(n)}</span>
          </div>

          <div class="workspace-topbar-right">
            <span class="badge badge-blue">${e(b)}</span>
            <button
              type="button"
              class="btn btn-ghost btn-icon notif-bell-btn"
              data-ws-action="notifications"
              aria-label="Thông báo"
              title="Thông báo"
            >
              ${m("bell")}
              <span class="notif-badge" data-notif-badge hidden></span>
            </button>
            <div class="user-chip">
              <span class="user-avatar">${e(o)}</span>
              <span class="user-chip-name">${e(g)}</span>
            </div>
          </div>
        </header>

        <main class="workspace-main" id="workspace-main">${s}</main>
      </div>
    </div>
  `;const r=t.querySelector("[data-ws-sidebar]"),u=t.querySelector("[data-ws-backdrop]"),h=t.querySelector("[data-ws-open]"),p=T=>{r==null||r.classList.toggle("is-open",T),u==null||u.classList.toggle("is-open",T),h==null||h.setAttribute("aria-expanded",String(T)),document.body.style.overflow=T?"hidden":""},f=T=>{const y=T.target instanceof Element?T.target:null;if(!y)return;if(y.closest("[data-ws-open]")){p(!0);return}if(y.closest("[data-ws-close]")||y.closest("[data-ws-backdrop]")){p(!1);return}const w=y.closest("[data-nav-link]");if(w){p(!1);const C=w.getAttribute("data-nav-link");C&&i&&(T.preventDefault(),i(C));return}if(y.closest('[data-ws-action="notifications"]')){p(!1),Ce({onNavigate:i});return}if(y.closest("[data-ws-change-password]")&&d){p(!1),d();return}y.closest("[data-ws-logout]")&&c&&(p(!1),c())},E=T=>{T.key==="Escape"&&(r!=null&&r.classList.contains("is-open"))&&p(!1)};return t.addEventListener("click",f),document.addEventListener("keydown",E),Te(),{mainEl:t.querySelector("#workspace-main"),cleanup:()=>{bt(),document.body.style.overflow="",t.removeEventListener("click",f),document.removeEventListener("keydown",E)}}}const wt=[];function Ze(){let t=document.getElementById("modal-root");return t||(t=document.createElement("div"),t.id="modal-root",document.body.appendChild(t)),t}function Zt(){document.body.style.overflow=wt.length>0?"hidden":""}function tn(t){if(t.key!=="Escape")return;const a=wt[wt.length-1];a&&a.closeOnEsc&&(t.preventDefault(),a.close())}document.addEventListener("keydown",tn);class st{constructor({title:a="",content:n="",footer:l="",size:s="md",closeOnBackdrop:i=!0,closeOnEsc:d=!0,onClose:c=null}={}){this.title=a,this.content=n,this.footer=l,this.size=s,this.closeOnBackdrop=i,this.closeOnEsc=d,this.onClose=c,this.backdropEl=null,this.dialogEl=null,this.isClosed=!1}open(){var d;const a=Ze(),n=document.createElement("div");n.className="modal-backdrop",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true");const l=this.size&&this.size!=="md"?`modal-${this.size}`:"";n.innerHTML=`
      <div class="modal-dialog ${l}">
        <div class="modal-header">
          <h3 class="modal-title">${e(this.title)}</h3>
          <button type="button" class="btn btn-ghost btn-icon" data-modal-close aria-label="Đóng hộp thoại">
            ${m("x")}
          </button>
        </div>
        <div class="modal-body">${this.content}</div>
        ${this.footer?`<div class="modal-footer">${this.footer}</div>`:""}
      </div>
    `,this.backdropEl=n,this.dialogEl=n.querySelector(".modal-dialog");let s=!1;n.addEventListener("mousedown",c=>{s=c.target===n}),n.addEventListener("click",c=>{if(this.closeOnBackdrop&&s&&c.target===n){this.close();return}(c.target instanceof Element?c.target.closest("[data-modal-close]"):null)&&this.close()}),a.appendChild(n),wt.push(this),Zt();const i=(d=this.dialogEl)==null?void 0:d.querySelector('input:not([type="hidden"]), select, textarea, button:not([data-modal-close])');return i instanceof HTMLElement&&i.focus(),this}close(){if(this.isClosed)return;this.isClosed=!0;const a=wt.indexOf(this);a!==-1&&wt.splice(a,1),this.backdropEl&&(this.backdropEl.remove(),this.backdropEl=null),Zt(),typeof this.onClose=="function"&&this.onClose()}}function pt({title:t="Xác nhận thao tác",message:a="Bạn có chắc chắn muốn tiếp tục?",confirmLabel:n="Xác nhận",cancelLabel:l="Hủy",variant:s="primary"}={}){return new Promise(i=>{var $,v,b,g;let d=!1;const c=o=>{d||(d=!0,i(o))},x=s==="danger"?"btn-danger":"btn-primary",k=new st({title:t,size:"sm",content:`<p class="text-secondary">${e(a)}</p>`,footer:`
        <button type="button" class="btn btn-secondary" data-confirm-cancel>${e(l)}</button>
        <button type="button" class="btn ${x}" data-confirm-ok>${e(n)}</button>
      `,onClose:()=>c(!1)}).open();(v=($=k.dialogEl)==null?void 0:$.querySelector("[data-confirm-cancel]"))==null||v.addEventListener("click",()=>{c(!1),k.close()}),(g=(b=k.dialogEl)==null?void 0:b.querySelector("[data-confirm-ok]"))==null||g.addEventListener("click",()=>{c(!0),k.close()})})}function Rt({title:t="Nhập lý do thực hiện",description:a="Vui lòng cung cấp lý do rõ ràng. Thông tin này sẽ được lưu vào nhật ký hệ thống.",label:n="Lý do",placeholder:l="Nhập lý do chi tiết...",confirmLabel:s="Xác nhận",minLength:i=5,variant:d="danger"}={}){return new Promise(c=>{var h,p,f,E;let x=!1;const k=T=>{x||(x=!0,c(T))},$=d==="danger"?"btn-danger":"btn-primary",v=new st({title:t,size:"sm",content:`
        <form data-reason-form novalidate>
          ${a?`<p class="text-sm text-muted mb-4">${e(a)}</p>`:""}
          <div class="form-group mb-2">
            <label class="form-label" for="reason-modal-input">
              ${e(n)}<span class="form-required">*</span>
            </label>
            <textarea
              id="reason-modal-input"
              name="reason"
              class="form-textarea"
              placeholder="${e(l)}"
              required
            ></textarea>
            <span class="form-error" data-error-for="reason"></span>
          </div>
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-reason-cancel>Hủy</button>
        <button type="button" class="btn ${$}" data-reason-submit>${e(s)}</button>
      `,onClose:()=>k(null)}).open(),b=(h=v.dialogEl)==null?void 0:h.querySelector("[data-reason-form]"),g=(p=v.dialogEl)==null?void 0:p.querySelector("[data-reason-submit]"),o=(f=v.dialogEl)==null?void 0:f.querySelector("[data-reason-cancel]"),r=(E=v.dialogEl)==null?void 0:E.querySelector("#reason-modal-input"),u=()=>{if(!(b instanceof HTMLFormElement)||!(r instanceof HTMLTextAreaElement))return;const T=r.value.trim();if(lt(b),!T){W(b,{reason:"Vui lòng nhập lý do trước khi xác nhận."}),r.focus();return}if(T.length<i){W(b,{reason:`Lý do cần tối thiểu ${i} ký tự.`}),r.focus();return}k(T),v.close()};g==null||g.addEventListener("click",u),o==null||o.addEventListener("click",()=>{k(null),v.close()}),b==null||b.addEventListener("submit",T=>{T.preventDefault(),u()})})}function yt(t,a,n="error"){const l=t.querySelector("[data-form-alert]");if(!l)return;if(!a){l.innerHTML="";return}const s=n==="error"?"alertCircle":"info";l.innerHTML=`
    <div class="form-alert form-alert-${e(n)}" role="alert">
      ${m(s,"icon-sm")}
      <span>${e(a)}</span>
    </div>
  `}function ht({onSuccess:t,onSwitchToRegister:a}={}){var d,c,x;const n=new st({title:"Đăng nhập JobWeb",size:"sm",closeOnBackdrop:!1,content:`
      <form data-login-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="login-identifier">
            Email, Số điện thoại hoặc Tên đăng nhập<span class="form-required">*</span>
          </label>
          <input
            id="login-identifier"
            name="identifier"
            type="text"
            class="form-control"
            placeholder="Ví dụ: uv@demo.vn, 0900000003 hoặc uvdemo"
            autocomplete="username"
            required
          />
          <span class="form-error" data-error-for="identifier"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="login-password">
            Mật khẩu<span class="form-required">*</span>
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            class="form-control"
            placeholder="Nhập mật khẩu của bạn"
            autocomplete="current-password"
            required
          />
          <span class="form-error" data-error-for="password"></span>
        </div>

        <div class="form-checkbox-row">
          <label class="form-checkbox">
            <input type="checkbox" name="rememberMe" checked />
            <span>Ghi nhớ đăng nhập (7 ngày)</span>
          </label>
        </div>

        <button type="submit" class="btn btn-primary w-full" data-login-submit>
          ${m("logIn","icon-sm")}
          <span>Đăng nhập</span>
        </button>

        <div class="auth-switch-hint">
          Chưa có tài khoản?
          <button type="button" class="auth-switch-link" data-switch-register>Đăng ký ngay</button>
        </div>
      </form>
    `}).open(),l=(d=n.dialogEl)==null?void 0:d.querySelector("[data-login-form]"),s=(c=n.dialogEl)==null?void 0:c.querySelector("[data-login-submit]"),i=(x=n.dialogEl)==null?void 0:x.querySelector("[data-switch-register]");return i==null||i.addEventListener("click",()=>{n.close(),a?a():$t({onSuccess:t})}),l==null||l.addEventListener("submit",async k=>{if(k.preventDefault(),!(l instanceof HTMLFormElement))return;lt(l),yt(l,"");const $=new FormData(l),v=String($.get("identifier")||"").trim(),b=String($.get("password")||""),g=$.get("rememberMe")==="on",o={};if(v||(o.identifier="Vui lòng nhập Email, SĐT hoặc Tên đăng nhập."),b||(o.password="Vui lòng nhập mật khẩu."),Object.keys(o).length>0){W(l,o);return}J(s,!0,"Đang đăng nhập...");try{const{data:r,message:u}=await D.post("/auth/login",{identifier:v,password:b,rememberMe:g},{skipAuth:!0});zt(r.accessToken,r.user),N.success(u||"Đăng nhập thành công."),n.close(),t&&t(r.user)}catch(r){r instanceof dt&&r.errors&&W(l,r.errors),yt(l,(r==null?void 0:r.message)||"Đăng nhập thất bại. Vui lòng thử lại.")}finally{J(s,!1)}}),n}function $t({defaultRole:t=S.SEEKER,onSuccess:a,onSwitchToLogin:n}={}){var v,b,g,o,r,u,h;let l=t===S.EMPLOYER?S.EMPLOYER:S.SEEKER;const s=new st({title:"Đăng ký tài khoản JobWeb",size:"md",closeOnBackdrop:!1,content:`
      <form data-register-form novalidate>
        <div data-form-alert></div>

        <div class="form-group mb-2">
          <span class="form-label">Bạn là<span class="form-required">*</span></span>
        </div>
        <div class="role-switch-grid" data-role-switch>
          <label class="role-switch-card ${l===S.SEEKER?"is-selected":""}" data-role-card="SEEKER">
            <input type="radio" name="role" value="SEEKER" ${l===S.SEEKER?"checked":""} />
            ${m("user","icon-sm")}
            <div>
              <div class="role-switch-title">Ứng viên</div>
              <div class="role-switch-sub">Tìm việc, tạo CV &amp; ứng tuyển</div>
            </div>
          </label>
          <label class="role-switch-card ${l===S.EMPLOYER?"is-selected":""}" data-role-card="EMPLOYER">
            <input type="radio" name="role" value="EMPLOYER" ${l===S.EMPLOYER?"checked":""} />
            ${m("building","icon-sm")}
            <div>
              <div class="role-switch-title">Nhà tuyển dụng</div>
              <div class="role-switch-sub">Đăng tin &amp; quản lý ứng viên</div>
            </div>
          </label>
        </div>

        <div class="form-group" data-employer-only style="${l===S.EMPLOYER?"":"display:none"}">
          <label class="form-label" for="reg-company-name">
            Tên doanh nghiệp<span class="form-required">*</span>
          </label>
          <input
            id="reg-company-name"
            name="companyName"
            type="text"
            class="form-control"
            placeholder="Ví dụ: Công ty Cổ phần Công nghệ ABC"
          />
          <span class="form-error" data-error-for="companyName"></span>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="reg-fullname" data-fullname-label>
              ${l===S.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'}
            </label>
            <input
              id="reg-fullname"
              name="fullName"
              type="text"
              class="form-control"
              placeholder="${l===S.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"}"
            />
            <span class="form-error" data-error-for="fullName"></span>
          </div>

          <div class="form-group" data-employer-only style="${l===S.EMPLOYER?"":"display:none"}">
            <label class="form-label" for="reg-tax-code">
              Mã số thuế<span class="form-required">*</span>
            </label>
            <input
              id="reg-tax-code"
              name="taxCode"
              type="text"
              class="form-control"
              placeholder="Ví dụ: 0109876543"
            />
            <span class="form-error" data-error-for="taxCode"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-username">
              Tên đăng nhập<span class="form-required">*</span>
            </label>
            <input
              id="reg-username"
              name="username"
              type="text"
              class="form-control"
              placeholder="3-50 ký tự (chữ, số, . _ -)"
              autocomplete="username"
              required
            />
            <span class="form-error" data-error-for="username"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-phone">
              Số điện thoại<span class="form-required">*</span>
            </label>
            <input
              id="reg-phone"
              name="phone"
              type="tel"
              class="form-control"
              placeholder="Ví dụ: 0912345678"
              autocomplete="tel"
              required
            />
            <span class="form-error" data-error-for="phone"></span>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="reg-email">
            Email<span class="form-required">*</span>
          </label>
          <input
            id="reg-email"
            name="email"
            type="email"
            class="form-control"
            placeholder="name@example.com"
            autocomplete="email"
            required
          />
          <span class="form-error" data-error-for="email"></span>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="reg-password">
              Mật khẩu<span class="form-required">*</span>
            </label>
            <input
              id="reg-password"
              name="password"
              type="password"
              class="form-control"
              placeholder="Tối thiểu 6 ký tự"
              autocomplete="new-password"
              required
            />
            <span class="form-error" data-error-for="password"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="reg-confirm-password">
              Xác nhận mật khẩu<span class="form-required">*</span>
            </label>
            <input
              id="reg-confirm-password"
              name="confirmPassword"
              type="password"
              class="form-control"
              placeholder="Nhập lại mật khẩu"
              autocomplete="new-password"
              required
            />
            <span class="form-error" data-error-for="confirmPassword"></span>
          </div>
        </div>

        <button type="submit" class="btn btn-primary w-full" data-register-submit>
          <span>Tạo tài khoản</span>
        </button>

        <div class="auth-switch-hint">
          Đã có tài khoản?
          <button type="button" class="auth-switch-link" data-switch-login>Đăng nhập ngay</button>
        </div>
      </form>
    `}).open(),i=(v=s.dialogEl)==null?void 0:v.querySelector("[data-register-form]"),d=(b=s.dialogEl)==null?void 0:b.querySelector("[data-register-submit]"),c=(g=s.dialogEl)==null?void 0:g.querySelector("[data-switch-login]"),x=(o=s.dialogEl)==null?void 0:o.querySelector("[data-fullname-label]"),k=(r=s.dialogEl)==null?void 0:r.querySelector("#reg-fullname"),$=p=>{var f,E;l=p,(f=s.dialogEl)==null||f.querySelectorAll("[data-role-card]").forEach(T=>{T.classList.toggle("is-selected",T.getAttribute("data-role-card")===p)}),(E=s.dialogEl)==null||E.querySelectorAll("[data-employer-only]").forEach(T=>{T instanceof HTMLElement&&(T.style.display=p===S.EMPLOYER?"":"none")}),x&&(x.innerHTML=p===S.EMPLOYER?"Người đại diện liên hệ":'Họ và tên<span class="form-required">*</span>'),k instanceof HTMLInputElement&&(k.placeholder=p===S.EMPLOYER?"Ví dụ: Trần Quốc Bảo":"Ví dụ: Nguyễn Minh Anh"),i instanceof HTMLFormElement&&(lt(i),yt(i,""))};return(h=(u=s.dialogEl)==null?void 0:u.querySelector("[data-role-switch]"))==null||h.addEventListener("change",p=>{const f=p.target;f instanceof HTMLInputElement&&f.name==="role"&&$(f.value===S.EMPLOYER?S.EMPLOYER:S.SEEKER)}),c==null||c.addEventListener("click",()=>{s.close(),n?n():ht({onSuccess:a})}),i==null||i.addEventListener("submit",async p=>{if(p.preventDefault(),!(i instanceof HTMLFormElement))return;lt(i),yt(i,"");const f=new FormData(i),E={role:l,username:String(f.get("username")||"").trim(),email:String(f.get("email")||"").trim(),phone:String(f.get("phone")||"").trim(),password:String(f.get("password")||""),fullName:String(f.get("fullName")||"").trim(),companyName:String(f.get("companyName")||"").trim(),taxCode:String(f.get("taxCode")||"").trim()},T=String(f.get("confirmPassword")||""),y={};if(l===S.SEEKER&&!E.fullName&&(y.fullName="Vui lòng nhập họ và tên."),l===S.EMPLOYER&&(E.companyName||(y.companyName="Vui lòng nhập tên doanh nghiệp."),E.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(E.taxCode)||(y.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):y.taxCode="Vui lòng nhập mã số thuế doanh nghiệp."),(!E.username||E.username.length<3)&&(y.username="Tên đăng nhập tối thiểu 3 ký tự."),(!E.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.email))&&(y.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(E.phone)||(y.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),E.password.length<6&&(y.password="Mật khẩu phải có ít nhất 6 ký tự."),T!==E.password&&(y.confirmPassword="Xác nhận mật khẩu không khớp."),Object.keys(y).length>0){W(i,y);return}J(d,!0,"Đang tạo tài khoản...");try{const{data:w}=await D.post("/auth/register",E,{skipAuth:!0});zt(w.accessToken,w.user),N.success(l===S.EMPLOYER?"Đăng ký Nhà tuyển dụng thành công. Hồ sơ doanh nghiệp đang ở trạng thái Chờ xác minh.":"Đăng ký tài khoản Ứng viên thành công."),s.close(),a&&a(w.user)}catch(w){w instanceof dt&&w.errors&&W(i,w.errors),yt(i,(w==null?void 0:w.message)||"Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.")}finally{J(d,!1)}}),s}function G(){var l,s;const t=new st({title:"Đổi mật khẩu",size:"sm",closeOnBackdrop:!1,content:`
      <form data-password-form novalidate>
        <div data-form-alert></div>

        <div class="form-group">
          <label class="form-label" for="pwd-current">
            Mật khẩu hiện tại<span class="form-required">*</span>
          </label>
          <input
            id="pwd-current"
            name="currentPassword"
            type="password"
            class="form-control"
            placeholder="Nhập mật khẩu hiện tại"
            autocomplete="current-password"
            required
          />
          <span class="form-error" data-error-for="currentPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-new">
            Mật khẩu mới<span class="form-required">*</span>
          </label>
          <input
            id="pwd-new"
            name="newPassword"
            type="password"
            class="form-control"
            placeholder="Tối thiểu 6 ký tự"
            autocomplete="new-password"
            required
          />
          <span class="form-error" data-error-for="newPassword"></span>
        </div>

        <div class="form-group">
          <label class="form-label" for="pwd-confirm">
            Xác nhận mật khẩu mới<span class="form-required">*</span>
          </label>
          <input
            id="pwd-confirm"
            name="confirmPassword"
            type="password"
            class="form-control"
            placeholder="Nhập lại mật khẩu mới"
            autocomplete="new-password"
            required
          />
          <span class="form-error" data-error-for="confirmPassword"></span>
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary" data-password-submit>
            ${m("lock","icon-sm")}
            <span>Cập nhật mật khẩu</span>
          </button>
        </div>
      </form>
    `}).open(),a=(l=t.dialogEl)==null?void 0:l.querySelector("[data-password-form]"),n=(s=t.dialogEl)==null?void 0:s.querySelector("[data-password-submit]");return a==null||a.addEventListener("submit",async i=>{if(i.preventDefault(),!(a instanceof HTMLFormElement))return;lt(a),yt(a,"");const d=new FormData(a),c=String(d.get("currentPassword")||""),x=String(d.get("newPassword")||""),k=String(d.get("confirmPassword")||""),$={};if(c||($.currentPassword="Vui lòng nhập mật khẩu hiện tại."),x.length<6&&($.newPassword="Mật khẩu mới phải có ít nhất 6 ký tự."),k!==x&&($.confirmPassword="Xác nhận mật khẩu mới không khớp."),Object.keys($).length>0){W(a,$);return}J(n,!0,"Đang cập nhật...");try{const{message:v}=await D.put("/auth/password",{currentPassword:c,newPassword:x,confirmPassword:k});N.success(v||"Đổi mật khẩu thành công."),t.close()}catch(v){v instanceof dt&&v.errors&&W(a,v.errors),yt(a,(v==null?void 0:v.message)||"Không thể đổi mật khẩu. Vui lòng thử lại.")}finally{J(n,!1)}}),t}async function et(t){try{await D.post("/auth/logout",null,{skipAuth:!0})}catch{}Ee(),N.success("Đã đăng xuất phiên làm việc."),t&&t("/",{replace:!0})}function Tt(t,a){const n=we(t==null?void 0:t.role);a(n,{replace:!0})}const en=3*1024*1024,nn=["image/jpeg","image/png","image/webp"];function an(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function sn({appRoot:t,navigate:a}){let n=null,l=null,s=null,i=!1;const d=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:c,cleanup:x}=kt(t,{activePath:"/seeker/profile",onNavigate:h=>a(h),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Hồ sơ cá nhân</h1>
          <p class="page-header-subtitle">
            Cập nhật thông tin liên hệ, ảnh đại diện và tóm tắt học vấn, kinh nghiệm của bạn.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-profile-action="change-password">
          ${m("key","icon-sm")}
          <span>Đổi mật khẩu</span>
        </button>
      </section>

      <div id="seeker-profile-body">
        ${j({variant:"cards",count:2})}
      </div>
    `}),k=H("#seeker-profile-body",c),$=()=>{if(!k||!n)return;const h=s||n.avatarUrl,p=h?`<img src="${e(h)}" alt="Ảnh đại diện của ${e(n.fullName)}" />`:`<span>${e(an(n.fullName||n.username))}</span>`;k.innerHTML=`
      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame" data-avatar-preview>
              ${p}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${e(n.fullName)}</div>
              <div class="text-xs text-muted mt-1">@${e(n.username)}</div>
            </div>

            ${l?'<div class="badge badge-blue">Ảnh mới đã chọn — bấm Lưu để cập nhật</div>':""}

            <label class="btn btn-secondary btn-sm w-full" style="cursor: pointer">
              ${m("upload","icon-sm")}
              <span>Chọn ảnh đại diện</span>
              <input
                type="file"
                class="sr-only-input"
                data-avatar-input
                accept="image/jpeg,image/png,image/webp"
              />
            </label>

            <p class="form-hint">
              Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.
            </p>
          </div>
        </aside>

        <section class="card">
          <div class="card-header">
            <h3>Thông tin cá nhân</h3>
          </div>
          <div class="card-body">
            <form data-seeker-profile-form novalidate>
              <div data-form-alert></div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="sp-fullname">
                    Họ và tên<span class="form-required">*</span>
                  </label>
                  <input
                    id="sp-fullname"
                    name="fullName"
                    type="text"
                    class="form-control"
                    value="${e(n.fullName||"")}"
                    required
                  />
                  <span class="form-error" data-error-for="fullName"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-dob">Ngày sinh</label>
                  <input
                    id="sp-dob"
                    name="dob"
                    type="date"
                    class="form-control"
                    value="${e(n.dob||"")}"
                  />
                  <span class="form-error" data-error-for="dob"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-email">
                    Email<span class="form-required">*</span>
                  </label>
                  <input
                    id="sp-email"
                    name="email"
                    type="email"
                    class="form-control"
                    value="${e(n.email||"")}"
                    required
                  />
                  <span class="form-error" data-error-for="email"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-phone">
                    Số điện thoại<span class="form-required">*</span>
                  </label>
                  <input
                    id="sp-phone"
                    name="phone"
                    type="tel"
                    class="form-control"
                    value="${e(n.phone||"")}"
                    required
                  />
                  <span class="form-error" data-error-for="phone"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-gender">Giới tính</label>
                  <select id="sp-gender" name="gender" class="form-select">
                    <option value="">-- Chọn giới tính --</option>
                    <option value="Nam" ${n.gender==="Nam"?"selected":""}>Nam</option>
                    <option value="Nữ" ${n.gender==="Nữ"?"selected":""}>Nữ</option>
                    <option value="Khác" ${n.gender==="Khác"?"selected":""}>Khác</option>
                  </select>
                  <span class="form-error" data-error-for="gender"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="sp-address">Địa chỉ</label>
                  <input
                    id="sp-address"
                    name="address"
                    type="text"
                    class="form-control"
                    placeholder="Quận/Huyện, Tỉnh/Thành phố"
                    value="${e(n.address||"")}"
                  />
                  <span class="form-error" data-error-for="address"></span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="sp-education">Tóm tắt học vấn</label>
                <textarea
                  id="sp-education"
                  name="educationSummary"
                  class="form-textarea"
                  placeholder="Trường đại học, chuyên ngành, bằng cấp..."
                >${e(n.educationSummary||"")}</textarea>
                <span class="form-error" data-error-for="educationSummary"></span>
              </div>

              <div class="form-group">
                <label class="form-label" for="sp-experience">Tóm tắt kinh nghiệm làm việc</label>
                <textarea
                  id="sp-experience"
                  name="experienceSummary"
                  class="form-textarea"
                  placeholder="Các vị trí đã đảm nhiệm, dự án nổi bật..."
                >${e(n.experienceSummary||"")}</textarea>
                <span class="form-error" data-error-for="experienceSummary"></span>
              </div>

              <div class="flex items-center justify-end gap-2 mt-4">
                <button type="submit" class="btn btn-primary" data-profile-submit>
                  ${m("save","icon-sm")}
                  <span>Lưu thay đổi</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    `},v=async()=>{if(k){k.innerHTML=j({variant:"cards",count:2});try{const{data:h}=await D.get("/seeker/profile");if(i)return;n=h,$()}catch(h){if(i)return;k.innerHTML=Z({title:"Không thể tải hồ sơ cá nhân",message:(h==null?void 0:h.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-profile"})}}},b=h=>{var E;const p=(E=h.files)==null?void 0:E[0];if(!p)return;if(!nn.includes(p.type)){N.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),h.value="";return}if(p.size>en){N.error("Kích thước ảnh không được vượt quá 3MB."),h.value="";return}d(),l=p,s=URL.createObjectURL(p);const f=c==null?void 0:c.querySelector("[data-avatar-preview]");f&&(f.innerHTML=`<img src="${e(s)}" alt="Xem trước ảnh đại diện" />`),N.info('Đã xem trước ảnh đại diện. Bấm "Lưu thay đổi" để tải lên.')},g=async h=>{lt(h);const p=h.querySelector("[data-form-alert]");p&&(p.innerHTML="");const f=new FormData(h),E={fullName:String(f.get("fullName")||"").trim(),email:String(f.get("email")||"").trim(),phone:String(f.get("phone")||"").trim(),dob:String(f.get("dob")||"").trim()||null,gender:String(f.get("gender")||"").trim()||null,address:String(f.get("address")||"").trim()||null,educationSummary:String(f.get("educationSummary")||"").trim()||null,experienceSummary:String(f.get("experienceSummary")||"").trim()||null},T={};if(E.fullName||(T.fullName="Vui lòng nhập họ và tên."),(!E.email||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(E.email))&&(T.email="Địa chỉ email không hợp lệ."),/^[0-9]{9,15}$/.test(E.phone)||(T.phone="Số điện thoại phải gồm từ 9 đến 15 chữ số."),Object.keys(T).length>0){W(h,T);return}const y=h.querySelector("[data-profile-submit]");J(y,!0,"Đang lưu...");try{const{data:w}=await D.put("/seeker/profile",E);let C=w;if(l){const P=new FormData;P.append("file",l);const{data:M}=await D.post("/seeker/profile/avatar",P);C=M,l=null,d()}n=C,ke({fullName:C.fullName,email:C.email,phone:C.phone}),N.success("Cập nhật hồ sơ cá nhân thành công."),$()}catch(w){w instanceof dt&&w.errors&&W(h,w.errors),p&&(p.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${m("alertCircle","icon-sm")}
            <span>${e((w==null?void 0:w.message)||"Cập nhật hồ sơ thất bại.")}</span>
          </div>
        `)}finally{J(y,!1)}},o=_(c,"click",'[data-profile-action="change-password"], [data-action="retry-profile"]',(h,p)=>{p.getAttribute("data-action")==="retry-profile"?v():G()}),r=h=>{const p=h.target;p instanceof HTMLInputElement&&p.hasAttribute("data-avatar-input")&&b(p)},u=h=>{const p=h.target;p instanceof HTMLFormElement&&p.hasAttribute("data-seeker-profile-form")&&(h.preventDefault(),g(p))};return c==null||c.addEventListener("change",r),c==null||c.addEventListener("submit",u),v(),()=>{i=!0,d(),o(),c==null||c.removeEventListener("change",r),c==null||c.removeEventListener("submit",u),x()}}const It=Object.freeze([{code:"t0",name:"Cơ bản",swatch:"#1d4ed8",desc:"Cổ điển, rõ ràng"},{code:"t1",name:"Rực rỡ",swatch:"#0284c7",desc:"Banner xanh nổi bật"},{code:"t2",name:"Thiên nhiên",swatch:"#059669",desc:"2 cột thanh mát"},{code:"t3",name:"Thanh lịch",swatch:"#0f172a",desc:"Tối giản, tinh tế"}]);function Le(t){var a;return((a=It.find(n=>n.code===t))==null?void 0:a.name)||"Cơ bản"}function Se(t){return!t||!String(t).trim()?"":e(String(t).trim()).replace(/\r?\n/g,"<br />")}function te(t,a=!1){const n=[];return t!=null&&t.email&&n.push(`<span class="cv-sheet-contact-item">${m("mail","icon-sm")}<span>${e(t.email)}</span></span>`),t!=null&&t.phone&&n.push(`<span class="cv-sheet-contact-item">${m("phone","icon-sm")}<span>${e(t.phone)}</span></span>`),t!=null&&t.address&&n.push(`<span class="cv-sheet-contact-item">${m("mapPin","icon-sm")}<span>${e(t.address)}</span></span>`),n.length===0?"":`<div class="${a?"cv-aside-contact":"cv-sheet-contact"}">${n.join("")}</div>`}function ee(t,a=!1){const n=Array.isArray(t)?t.filter(s=>s&&s.name):[];if(n.length===0)return"";const l=n.map(s=>{const i=Math.max(0,Math.min(100,Number(s.level)||0));return`
        <div class="cv-skill-item">
          <div class="cv-skill-label">
            <span>${e(s.name)}</span>
            <span>${e(i)}%</span>
          </div>
          <div class="cv-skill-track">
            <div class="cv-skill-bar" style="width: ${i}%"></div>
          </div>
        </div>
      `}).join("");return a?`<div class="flex-col gap-3">${l}</div>`:`<div class="cv-skills-grid">${l}</div>`}function ne(t){const a=Array.isArray(t)?t.filter(n=>n&&(n.company||n.role)):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">Kinh nghiệm làm việc</h3>
      ${a.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${e(n.role||n.company)}</div>
            ${n.period?`<span class="cv-entry-period">${e(n.period)}</span>`:""}
          </div>
          ${n.company&&n.role?`<div class="cv-entry-sub">${e(n.company)}</div>`:""}
          ${n.summary?`<div class="cv-entry-desc">${Se(n.summary)}</div>`:""}
        </div>
      `).join("")}
    </section>
  `}function ae(t){const a=Array.isArray(t)?t.filter(n=>n&&n.school):[];return a.length===0?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">Học vấn</h3>
      ${a.map(n=>`
        <div class="cv-entry">
          <div class="cv-entry-head">
            <div class="cv-entry-title">${e(n.school)}</div>
            ${n.period?`<span class="cv-entry-period">${e(n.period)}</span>`:""}
          </div>
          ${n.major?`<div class="cv-entry-sub">${e(n.major)}</div>`:""}
        </div>
      `).join("")}
    </section>
  `}function se(t){return!t||!String(t).trim()?"":`
    <section class="cv-sec">
      <h3 class="cv-sec-title">Mục tiêu nghề nghiệp</h3>
      <div class="cv-entry-desc">${Se(t)}</div>
    </section>
  `}function ie(t={},a="t0"){const n=It.some(d=>d.code===a)?a:"t0",l=(t==null?void 0:t.fullName)||"Chưa cập nhật họ tên",s=(t==null?void 0:t.headline)||"",i=Array.isArray(t==null?void 0:t.skills)?t.skills:[];return n==="t2"?`
      <article class="cv-sheet cv-tpl-t2">
        <aside class="cv-aside">
          <div>
            <h2 class="cv-name">${e(l)}</h2>
            ${s?`<div class="cv-headline">${e(s)}</div>`:""}
          </div>
          <div>
            <div class="cv-aside-title">Liên hệ</div>
            ${te(t,!0)||'<div class="text-xs">Chưa cập nhật</div>'}
          </div>
          ${i.length>0?`<div>
                  <div class="cv-aside-title">Kỹ năng</div>
                  ${ee(i,!0)}
                </div>`:""}
        </aside>
        <div class="cv-main-col">
          ${se(t==null?void 0:t.objective)}
          ${ne(t==null?void 0:t.experience)}
          ${ae(t==null?void 0:t.education)}
        </div>
      </article>
    `:`
    <article class="cv-sheet cv-tpl-${e(n)}">
      <header class="cv-sheet-header">
        <h2 class="cv-name">${e(l)}</h2>
        ${s?`<div class="cv-headline">${e(s)}</div>`:""}
        ${te(t,!1)}
      </header>
      <div class="cv-sheet-body">
        ${se(t==null?void 0:t.objective)}
        ${ne(t==null?void 0:t.experience)}
        ${ae(t==null?void 0:t.education)}
        ${i.length>0?`<section class="cv-sec">
                <h3 class="cv-sec-title">Kỹ năng chuyên môn</h3>
                ${ee(i,!1)}
              </section>`:""}
      </div>
    </article>
  `}function Jt(t,{onSaveTemplate:a}={}){var v,b,g;let n=(t==null?void 0:t.templateCode)||"t0",l=n,s=null;const i=()=>It.map(o=>`
      <button
        type="button"
        class="cv-template-pill ${o.code===n?"is-active":""}"
        data-cv-tpl="${e(o.code)}"
      >
        <span class="cv-swatch" style="background-color: ${e(o.swatch)}"></span>
        <span>${e(o.name)}</span>
      </button>
    `).join(""),d=new st({title:`Xem trước CV — ${(t==null?void 0:t.title)||"CV trực tuyến"}`,size:"xl",content:`
      <div class="cv-preview-toolbar no-print">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-xs font-semibold text-muted">Chọn mẫu hiển thị:</span>
          <div class="cv-template-pills" data-cv-tpl-bar>
            ${i()}
          </div>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          ${typeof a=="function"?`<button type="button" class="btn btn-soft btn-sm" data-cv-preview-action="save-tpl" hidden>
                  ${m("save","icon-sm")}
                  <span>Lưu mẫu này</span>
                </button>`:""}
          <button type="button" class="btn btn-primary btn-sm" data-cv-preview-action="print">
            ${m("printer","icon-sm")}
            <span>In / Xuất PDF (A4)</span>
          </button>
        </div>
      </div>
      <div class="cv-preview-stage" data-cv-stage>
        ${ie((t==null?void 0:t.content)||{},n)}
      </div>
    `,footer:`
      <button type="button" class="btn btn-primary" data-cv-preview-action="print">
        ${m("printer","icon-sm")}
        <span>In / Xuất PDF</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `,onClose:()=>{s&&s()}}).open(),c=(v=d.dialogEl)==null?void 0:v.querySelector("[data-cv-tpl-bar]"),x=(b=d.dialogEl)==null?void 0:b.querySelector("[data-cv-stage]"),k=(g=d.dialogEl)==null?void 0:g.querySelector('[data-cv-preview-action="save-tpl"]'),$=()=>{c&&(c.innerHTML=i()),x&&(x.innerHTML=ie((t==null?void 0:t.content)||{},n)),k instanceof HTMLElement&&(k.hidden=n===l)};return d.dialogEl&&(s=_(d.dialogEl,"click","[data-cv-tpl], [data-cv-preview-action]",async(o,r)=>{const u=r.getAttribute("data-cv-tpl");if(u){n=u,$();return}const h=r.getAttribute("data-cv-preview-action");if(h==="print"){document.body.classList.add("is-printing-cv");const p=()=>{document.body.classList.remove("is-printing-cv"),window.removeEventListener("afterprint",p)};window.addEventListener("afterprint",p);try{window.print()}finally{setTimeout(p,300)}return}if(h==="save-tpl"&&typeof a=="function"){const p=r instanceof HTMLButtonElement?r:null;J(p,!0,"Đang lưu...");try{await a(n),l=n,$(),N.success(`Đã áp dụng mẫu "${Le(n)}" cho CV.`)}catch(f){N.error((f==null?void 0:f.message)||"Không thể lưu mẫu CV.")}finally{J(p,!1)}}})),d}function vt(t,a){const n=Number(t),l=Number(a);if(!Number.isFinite(n)&&!Number.isFinite(l))return"Thỏa thuận";const s=i=>{const d=i/1e6;return Number.isInteger(d)?String(d):d.toFixed(1).replace(/\.0$/,"")};return n>0&&l>0?n===l?`${s(n)} triệu`:`${s(n)} – ${s(l)} triệu`:n>0?`Từ ${s(n)} triệu`:l>0?`Đến ${s(l)} triệu`:"Thỏa thuận"}function ct(t){if(!t)return"—";const n=String(t).slice(0,10).split("-");return n.length!==3?String(t):`${n[2]}/${n[1]}/${n[0]}`}function ln(t){return t?(String(t).replace(/^(công ty|cty|tnhh|cổ phần|cp|tập đoàn)\s+/i,"").trim()||String(t)).split(/\s+/).filter(Boolean).slice(0,2).map(l=>l[0]).join("").toUpperCase():"DN"}function xt({logoUrl:t,companyName:a,large:n=!1}={}){const l=n?"company-logo-box is-lg":"company-logo-box";return t?`<div class="${l}"><img src="${e(t)}" alt="Logo ${e(a||"Doanh nghiệp")}" loading="lazy" /></div>`:`<div class="${l}" aria-hidden="true">${e(ln(a))}</div>`}function Ht(t){return!t||!String(t).trim()?'<span class="text-muted">Chưa cập nhật thông tin.</span>':e(String(t).trim()).replace(/\r?\n/g,"<br />")}function Ne(t){if(!t)return null;const a=String(t).trim();return/^https?:\/\//i.test(a)?a:null}async function rn(t){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{const a=document.createElement("textarea");a.value=t,a.setAttribute("readonly",""),a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();const n=document.execCommand("copy");return a.remove(),n}catch{return!1}}const on=5*1024*1024,cn=["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"];function le(t={}){return`
    <div class="cv-repeater-item" data-edu-row>
      <div class="cv-repeater-head">
        <span class="text-xs font-semibold text-muted">Mục học vấn</span>
        <button type="button" class="btn btn-ghost btn-sm text-danger" data-remove-row>
          ${m("trash","icon-sm")}
          <span>Xóa</span>
        </button>
      </div>
      <div class="form-grid-2">
        <div class="form-group mb-2">
          <label class="form-label">Trường / Cơ sở đào tạo<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="school" maxlength="160" value="${e(t.school||"")}" placeholder="VD: Đại học Bách khoa Hà Nội" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Thời gian</label>
          <input type="text" class="form-control" data-field="period" maxlength="60" value="${e(t.period||"")}" placeholder="VD: 2018 - 2022" />
        </div>
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Chuyên ngành</label>
        <input type="text" class="form-control" data-field="major" maxlength="160" value="${e(t.major||"")}" placeholder="VD: Kỹ thuật Phần mềm" />
      </div>
    </div>
  `}function re(t={}){return`
    <div class="cv-repeater-item" data-exp-row>
      <div class="cv-repeater-head">
        <span class="text-xs font-semibold text-muted">Kinh nghiệm làm việc</span>
        <button type="button" class="btn btn-ghost btn-sm text-danger" data-remove-row>
          ${m("trash","icon-sm")}
          <span>Xóa</span>
        </button>
      </div>
      <div class="form-grid-2">
        <div class="form-group mb-2">
          <label class="form-label">Công ty<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="company" maxlength="160" value="${e(t.company||"")}" placeholder="VD: TechCorp Việt Nam" />
        </div>
        <div class="form-group mb-2">
          <label class="form-label">Chức danh / Vị trí<span class="form-required">*</span></label>
          <input type="text" class="form-control" data-field="role" maxlength="160" value="${e(t.role||"")}" placeholder="VD: Java Backend Developer" />
        </div>
      </div>
      <div class="form-group mb-2">
        <label class="form-label">Thời gian</label>
        <input type="text" class="form-control" data-field="period" maxlength="60" value="${e(t.period||"")}" placeholder="VD: 2022 - Hiện tại" />
      </div>
      <div class="form-group mb-0">
        <label class="form-label">Mô tả công việc &amp; thành tựu</label>
        <textarea class="form-textarea" data-field="summary" maxlength="1500" placeholder="Mô tả trách nhiệm chính, dự án nổi bật...">${e(t.summary||"")}</textarea>
      </div>
    </div>
  `}function oe(t={name:"",level:80}){const a=Number.isFinite(Number(t.level))?Math.max(0,Math.min(100,Number(t.level))):80;return`
    <div class="cv-repeater-item" data-skill-row>
      <div class="cv-skill-row">
        <input type="text" class="form-control" data-field="name" maxlength="100" value="${e(t.name||"")}" placeholder="Tên kỹ năng (VD: Java / Spring Boot)" />
        <input type="number" class="form-control" data-field="level" min="0" max="100" value="${e(a)}" aria-label="Mức độ thành thạo (%)" />
        <button type="button" class="btn btn-ghost btn-icon text-danger" data-remove-row aria-label="Xóa kỹ năng">
          ${m("trash","icon-sm")}
        </button>
      </div>
    </div>
  `}function dn(t){const a=t.cvType==="ONLINE",n=Le(t.templateCode);return`
    <article class="cv-card ${t.isDefault?"is-default":""}" data-cv-id="${e(t.id)}">
      <div class="cv-card-top">
        <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
          <div class="cv-card-icon ${a?"":"is-upload"}">
            ${m(a?"fileText":"upload")}
          </div>
          <div style="min-width: 0; flex: 1;">
            <h3 class="cv-card-title" title="${e(t.title)}">${e(t.title)}</h3>
            <div class="text-xs text-muted mt-1">
              ${a?`Mẫu hiển thị: <strong>${e(n)}</strong> · Cập nhật ${e(ct(t.updatedAt))}`:`Tệp: <strong>${e(t.fileName||"Tệp đính kèm")}</strong> · Cập nhật ${e(ct(t.updatedAt))}`}
            </div>
          </div>
        </div>
      </div>

      <div class="cv-card-badges">
        <span class="badge ${a?"badge-blue":"badge-slate"}">
          ${m(a?"fileText":"upload","icon-sm")}
          <span>${a?"CV trực tuyến":"File tải lên"}</span>
        </span>
        ${t.isDefault?`<span class="badge badge-green">
                ${m("star","icon-sm")}
                <span>Mặc định</span>
              </span>`:""}
        ${t.isPublic?`<span class="badge badge-amber">
                ${m("eye","icon-sm")}
                <span>Đang tìm việc</span>
              </span>`:'<span class="badge badge-slate">Riêng tư</span>'}
        ${t.activeApplicationCount>0?`<span class="badge badge-slate" title="CV đang gắn với đơn ứng tuyển đang xử lý nên tạm khóa xóa">
                ${m("lock","icon-sm")}
                <span>${e(t.activeApplicationCount)} đơn đang xử lý</span>
              </span>`:""}
      </div>

      <div class="cv-card-actions">
        <div class="flex items-center gap-2 flex-wrap">
          ${a?`
                <button type="button" class="btn btn-primary btn-sm" data-cv-action="preview" data-cv-id="${e(t.id)}">
                  ${m("printer","icon-sm")}
                  <span>Xem &amp; In A4</span>
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="edit" data-cv-id="${e(t.id)}">
                  ${m("edit","icon-sm")}
                  <span>Chỉnh sửa</span>
                </button>
              `:`
                ${At(t.fileUrl)?`<a href="${e(At(t.fileUrl))}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                        ${m("download","icon-sm")}
                        <span>Xem / Tải tệp</span>
                      </a>`:""}
                <button type="button" class="btn btn-secondary btn-sm" data-cv-action="replace-file" data-cv-id="${e(t.id)}">
                  ${m("upload","icon-sm")}
                  <span>Thay tệp</span>
                </button>
              `}
        </div>

        <div class="flex items-center gap-1 flex-wrap">
          ${t.isDefault?"":`<button type="button" class="btn btn-ghost btn-sm" data-cv-action="set-default" data-cv-id="${e(t.id)}" title="Đặt làm CV mặc định">
                  ${m("star","icon-sm")}
                  <span>Mặc định</span>
                </button>`}
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-cv-action="toggle-public"
            data-cv-id="${e(t.id)}"
            title="Bật hoặc tắt hiển thị cho Nhà tuyển dụng tìm kiếm"
          >
            ${m("eye","icon-sm")}
            <span>${t.isPublic?"Tắt tìm việc":"Bật tìm việc"}</span>
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-sm text-danger"
            data-cv-action="delete"
            data-cv-id="${e(t.id)}"
            aria-label="Xóa CV"
          >
            ${m("trash","icon-sm")}
            <span>Xóa</span>
          </button>
        </div>
      </div>
    </article>
  `}function pn({appRoot:t,navigate:a}){let n=!1,l=[];const{mainEl:s,cleanup:i}=kt(t,{activePath:"/seeker/cvs",onNavigate:b=>a(b),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý CV cá nhân</h1>
          <p class="page-header-subtitle">
            Tạo CV trực tuyến với 4 mẫu in chuẩn A4 hoặc tải lên tệp PDF/DOC/DOCX để ứng tuyển nhanh chóng.
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" class="btn btn-secondary btn-sm" data-cvs-action="open-upload">
            ${m("upload","icon-sm")}
            <span>Tải lên PDF/DOCX</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-cvs-action="open-create">
            ${m("plus","icon-sm")}
            <span>Tạo CV trực tuyến</span>
          </button>
        </div>
      </section>

      <div id="seeker-cvs-body">
        ${j({variant:"cards",count:4})}
      </div>
    `}),d=H("#seeker-cvs-body",s),c=()=>{if(d){if(l.length===0){d.innerHTML=mt({iconName:"fileText",title:"Bạn chưa có CV nào",description:"Hãy tạo CV trực tuyến với 4 mẫu chuyên nghiệp chuẩn in A4 hoặc tải lên tệp PDF/DOCX có sẵn.",ctaLabel:"Tạo CV trực tuyến ngay",ctaAction:"open-create"});return}d.innerHTML=`<div class="cv-grid">${l.map(dn).join("")}</div>`}},x=async()=>{if(d){d.innerHTML=j({variant:"cards",count:4});try{const{data:b}=await D.get("/seeker/cvs");if(n)return;l=Array.isArray(b)?b:[],c()}catch(b){if(n)return;d.innerHTML=Z({title:"Không thể tải danh sách CV",message:(b==null?void 0:b.message)||"Đã xảy ra lỗi khi tải danh sách CV của bạn.",retryAction:"retry-cvs"})}}},k=(b=null)=>{var w,C,P;const g=!!b,{user:o}=tt(),r=(b==null?void 0:b.content)||{fullName:(o==null?void 0:o.fullName)||"",headline:"",email:(o==null?void 0:o.email)||"",phone:(o==null?void 0:o.phone)||"",address:"",objective:"",education:[{}],experience:[{}],skills:[{name:"",level:80}]},u=new st({title:g?"Chỉnh sửa CV trực tuyến":"Tạo CV trực tuyến mới",size:"lg",closeOnBackdrop:!1,content:`
        <form data-online-cv-form novalidate>
          <div data-form-alert></div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-title">Tiêu đề CV<span class="form-required">*</span></label>
              <input id="cv-title" name="title" type="text" class="form-control" maxlength="180" value="${e((b==null?void 0:b.title)||"")}" placeholder="VD: CV Java Backend Developer" required />
              <span class="form-error" data-error-for="title"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-template">Mẫu hiển thị A4<span class="form-required">*</span></label>
              <select id="cv-template" name="templateCode" class="form-select">
                ${It.map(M=>`<option value="${e(M.code)}" ${((b==null?void 0:b.templateCode)||"t0")===M.code?"selected":""}>${e(M.name)} — ${e(M.desc)}</option>`).join("")}
              </select>
              <span class="form-error" data-error-for="templateCode"></span>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-fullname">Họ và tên<span class="form-required">*</span></label>
              <input id="cv-fullname" name="fullName" type="text" class="form-control" maxlength="120" value="${e(r.fullName||"")}" required />
              <span class="form-error" data-error-for="fullName"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-headline">Vị trí mong muốn</label>
              <input id="cv-headline" name="headline" type="text" class="form-control" maxlength="120" value="${e(r.headline||"")}" placeholder="VD: Full-Stack Engineer" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="cv-email">Email liên hệ<span class="form-required">*</span></label>
              <input id="cv-email" name="email" type="email" class="form-control" maxlength="120" value="${e(r.email||"")}" required />
              <span class="form-error" data-error-for="email"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="cv-phone">Số điện thoại</label>
              <input id="cv-phone" name="phone" type="tel" class="form-control" maxlength="20" value="${e(r.phone||"")}" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-address">Địa chỉ</label>
            <input id="cv-address" name="address" type="text" class="form-control" maxlength="255" value="${e(r.address||"")}" placeholder="VD: Cầu Giấy, Hà Nội" />
          </div>

          <div class="form-group">
            <label class="form-label" for="cv-objective">Mục tiêu nghề nghiệp</label>
            <textarea id="cv-objective" name="objective" class="form-textarea" maxlength="2000" placeholder="Tóm tắt định hướng phát triển và giá trị bạn mang lại...">${e(r.objective||"")}</textarea>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Học vấn</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="edu">
                ${m("plus","icon-sm")}
                <span>Thêm học vấn</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-edu-list>
              ${(r.education&&r.education.length>0?r.education:[{}]).map(le).join("")}
            </div>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Kinh nghiệm làm việc</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="exp">
                ${m("plus","icon-sm")}
                <span>Thêm kinh nghiệm</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-exp-list>
              ${(r.experience&&r.experience.length>0?r.experience:[{}]).map(re).join("")}
            </div>
          </div>

          <div class="form-group">
            <div class="flex items-center justify-between mb-2">
              <span class="form-label">Kỹ năng kèm mức độ (%)</span>
              <button type="button" class="btn btn-soft btn-sm" data-add-row="skill">
                ${m("plus","icon-sm")}
                <span>Thêm kỹ năng</span>
              </button>
            </div>
            <div class="cv-repeater-list" data-skill-list>
              ${(r.skills&&r.skills.length>0?r.skills:[{name:"",level:80}]).map(oe).join("")}
            </div>
          </div>

          <div class="form-checkbox-row mt-4 mb-0">
            <label class="form-checkbox">
              <input type="checkbox" name="isDefault" ${b?b.isDefault?"checked":"":l.length===0?"checked":""} />
              <span>Đặt làm CV mặc định</span>
            </label>
            <label class="form-checkbox">
              <input type="checkbox" name="isPublic" ${b!=null&&b.isPublic?"checked":""} />
              <span>Bật chế độ Đang tìm việc (cho NTD tìm kiếm)</span>
            </label>
          </div>
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        <button type="button" class="btn btn-primary" data-cv-submit>
          ${m("save","icon-sm")}
          <span>${g?"Lưu thay đổi":"Tạo CV"}</span>
        </button>
      `}).open(),h=(w=u.dialogEl)==null?void 0:w.querySelector("[data-online-cv-form]"),p=(C=u.dialogEl)==null?void 0:C.querySelector("[data-form-alert]"),f=(P=u.dialogEl)==null?void 0:P.querySelector("[data-cv-submit]"),E=_(u.dialogEl,"click","[data-add-row], [data-remove-row]",(M,q)=>{var B,A,L,U;const K=q.getAttribute("data-add-row");K==="edu"?(B=H("[data-edu-list]",h))==null||B.insertAdjacentHTML("beforeend",le()):K==="exp"?(A=H("[data-exp-list]",h))==null||A.insertAdjacentHTML("beforeend",re()):K==="skill"?(L=H("[data-skill-list]",h))==null||L.insertAdjacentHTML("beforeend",oe()):q.hasAttribute("data-remove-row")&&((U=q.closest(".cv-repeater-item"))==null||U.remove())}),T=u.onClose;u.onClose=()=>{E(),T&&T()};const y=async()=>{if(!(h instanceof HTMLFormElement))return;lt(h),p&&(p.innerHTML="");const M=new FormData(h),q=String(M.get("title")||"").trim(),K=String(M.get("templateCode")||"t0"),B=String(M.get("fullName")||"").trim(),A=String(M.get("email")||"").trim(),L={};if(q||(L.title="Vui lòng nhập tiêu đề CV."),B||(L.fullName="Vui lòng nhập họ và tên."),(!A||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(A))&&(L.email="Vui lòng nhập địa chỉ email hợp lệ."),Object.keys(L).length>0){W(h,L);return}const U=Nt("[data-edu-row]",h).map(R=>{var O,X,z;return{school:((O=H('[data-field="school"]',R))==null?void 0:O.value.trim())||"",major:((X=H('[data-field="major"]',R))==null?void 0:X.value.trim())||"",period:((z=H('[data-field="period"]',R))==null?void 0:z.value.trim())||""}}).filter(R=>R.school),F=Nt("[data-exp-row]",h).map(R=>{var O,X,z,V;return{company:((O=H('[data-field="company"]',R))==null?void 0:O.value.trim())||"",role:((X=H('[data-field="role"]',R))==null?void 0:X.value.trim())||"",period:((z=H('[data-field="period"]',R))==null?void 0:z.value.trim())||"",summary:((V=H('[data-field="summary"]',R))==null?void 0:V.value.trim())||""}}).filter(R=>R.company&&R.role),rt=Nt("[data-skill-row]",h).map(R=>{var O,X;return{name:((O=H('[data-field="name"]',R))==null?void 0:O.value.trim())||"",level:Math.max(0,Math.min(100,Number((X=H('[data-field="level"]',R))==null?void 0:X.value)||0))}}).filter(R=>R.name),nt={title:q,templateCode:K,isDefault:!!M.get("isDefault"),isPublic:!!M.get("isPublic"),content:{fullName:B,headline:String(M.get("headline")||"").trim(),email:A,phone:String(M.get("phone")||"").trim(),address:String(M.get("address")||"").trim(),objective:String(M.get("objective")||"").trim(),education:U,experience:F,skills:rt}};J(f,!0,"Đang lưu...");try{g?(await D.put(`/seeker/cvs/${b.id}`,nt),N.success("Đã cập nhật CV trực tuyến thành công.")):(await D.post("/seeker/cvs",nt),N.success("Đã tạo CV trực tuyến mới.")),u.close(),x()}catch(R){R instanceof dt&&R.errors&&W(h,R.errors),p&&(p.innerHTML=`<div class="form-alert form-alert-error">${m("alertCircle","icon-sm")}<span>${e((R==null?void 0:R.message)||"Không thể lưu CV.")}</span></div>`)}finally{J(f,!1)}};f==null||f.addEventListener("click",y),h==null||h.addEventListener("submit",M=>{M.preventDefault(),y()})},$=(b=null)=>{var f,E,T;const g=!!b,o=new st({title:g?"Thay thế tệp CV đính kèm":"Tải lên CV (PDF / DOC / DOCX)",size:"sm",closeOnBackdrop:!1,content:`
        <form data-upload-cv-form novalidate>
          <div data-upload-alert></div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-title">Tiêu đề CV<span class="form-required">*</span></label>
            <input id="upload-cv-title" name="title" type="text" class="form-control" maxlength="180" value="${e((b==null?void 0:b.title)||"")}" placeholder="VD: CV Nguyễn Minh Anh - PDF" required />
            <span class="form-error" data-error-for="title"></span>
          </div>

          <div class="form-group">
            <label class="form-label" for="upload-cv-file">
              ${g?"Chọn tệp CV mới thay thế":"Chọn tệp CV"}<span class="form-required">*</span>
            </label>
            <input
              id="upload-cv-file"
              name="file"
              type="file"
              class="form-control"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              required
            />
            <span class="form-hint">Chấp nhận PDF, DOC, DOCX. Dung lượng tối đa 5MB (kiểm tra chữ ký tệp).</span>
            <span class="form-error" data-error-for="file"></span>
          </div>

          ${g?"":`
                <div class="flex-col gap-2 mt-2">
                  <label class="form-checkbox">
                    <input type="checkbox" name="isDefault" ${l.length===0?"checked":""} />
                    <span>Đặt làm CV mặc định</span>
                  </label>
                  <label class="form-checkbox">
                    <input type="checkbox" name="isPublic" />
                    <span>Bật chế độ Đang tìm việc (cho NTD tìm kiếm)</span>
                  </label>
                </div>
              `}
        </form>
      `,footer:`
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        <button type="button" class="btn btn-primary" data-upload-submit>
          ${m("upload","icon-sm")}
          <span>${g?"Cập nhật tệp":"Tải lên CV"}</span>
        </button>
      `}).open(),r=(f=o.dialogEl)==null?void 0:f.querySelector("[data-upload-cv-form]"),u=(E=o.dialogEl)==null?void 0:E.querySelector("[data-upload-alert]"),h=(T=o.dialogEl)==null?void 0:T.querySelector("[data-upload-submit]"),p=async()=>{var K;if(!(r instanceof HTMLFormElement))return;lt(r),u&&(u.innerHTML="");const y=r.elements.namedItem("title"),w=r.elements.namedItem("file"),C=y&&"value"in y?y.value.trim():"",P=w instanceof HTMLInputElement?(K=w.files)==null?void 0:K[0]:null,M={};if(C||(M.title="Vui lòng nhập tiêu đề CV."),P?P.size>on?M.file="Kích thước tệp không được vượt quá 5MB.":P.type&&!cn.includes(P.type)&&(M.file="Chỉ chấp nhận tệp định dạng PDF, DOC hoặc DOCX."):M.file="Vui lòng chọn tệp PDF, DOC hoặc DOCX.",Object.keys(M).length>0){W(r,M);return}const q=new FormData;if(q.append("title",C),q.append("file",P),!g){const B=r.elements.namedItem("isDefault"),A=r.elements.namedItem("isPublic");q.append("isDefault",String(!!(B instanceof HTMLInputElement&&B.checked))),q.append("isPublic",String(!!(A instanceof HTMLInputElement&&A.checked)))}J(h,!0,"Đang tải lên...");try{g?(await D.patch(`/seeker/cvs/${b.id}/settings`,q),N.success("Đã thay thế tệp CV mới thành công.")):(await D.post("/seeker/cvs/upload",q),N.success("Tải lên tệp CV thành công.")),o.close(),x()}catch(B){u&&(u.innerHTML=`<div class="form-alert form-alert-error">${m("alertCircle","icon-sm")}<span>${e((B==null?void 0:B.message)||"Không thể tải lên tệp CV.")}</span></div>`)}finally{J(h,!1)}};h==null||h.addEventListener("click",p),r==null||r.addEventListener("submit",y=>{y.preventDefault(),p()})},v=_(s,"click","[data-cvs-action], [data-cv-action], [data-action]",async(b,g)=>{const o=g.getAttribute("data-action");if(o==="retry-cvs"){x();return}if(o==="open-create"){k(null);return}const r=g.getAttribute("data-cvs-action");if(r==="open-create"){k(null);return}if(r==="open-upload"){$(null);return}const u=g.getAttribute("data-cv-action"),h=Number(g.getAttribute("data-cv-id")),p=l.find(f=>f.id===h);if(!(!u||!p)){if(u==="preview"){Jt(p,{onSaveTemplate:async f=>{const{data:E}=await D.patch(`/seeker/cvs/${p.id}/settings`,{templateCode:f}),T=l.findIndex(y=>y.id===p.id);T!==-1&&(l[T]=E),c()}});return}if(u==="edit"){k(p);return}if(u==="replace-file"){$(p);return}if(u==="set-default"){try{await D.patch(`/seeker/cvs/${p.id}/settings`,{isDefault:!0}),N.success(`Đã đặt "${p.title}" làm CV mặc định.`),x()}catch(f){N.error((f==null?void 0:f.message)||"Không thể đặt CV mặc định.")}return}if(u==="toggle-public"){const f=!p.isPublic;try{await D.patch(`/seeker/cvs/${p.id}/settings`,{isPublic:f}),N.success(f?`Đã bật chế độ Đang tìm việc cho "${p.title}".`:`Đã chuyển "${p.title}" sang chế độ riêng tư.`),x()}catch(E){N.error((E==null?void 0:E.message)||"Không thể cập nhật trạng thái hiển thị.")}return}if(u==="delete"){if(!await pt({title:"Xóa CV vào Thùng rác",message:`Bạn có chắc chắn muốn chuyển "${p.title}" vào Thùng rác? (Không thể xóa nếu CV đang gắn với đơn ứng tuyển đang xử lý.)`,confirmLabel:"Xóa CV",variant:"danger"}))return;try{await D.delete(`/seeker/cvs/${p.id}`),N.success("Đã chuyển CV vào Thùng rác."),x()}catch(E){N.error((E==null?void 0:E.message)||"Không thể xóa CV này.")}}}});return x(),()=>{n=!0,v(),i()}}const un=5*1024*1024,mn=/\.(pdf|doc|docx)$/i;function Ae(t,{onSuccess:a,onGoToCvs:n}={}){var nt;const l=t.jobId??t.id,s=t.companyName||((nt=t.company)==null?void 0:nt.companyName)||"Doanh nghiệp";let i=!1,d=!1,c="existing",x=[],k=null,$=null,v=null,b=null;const g=new st({title:"Nộp hồ sơ ứng tuyển",size:"md",content:`
      <div class="apply-job-banner mb-4">
        <div class="font-semibold" style="color: var(--tx); line-height: 1.35;">${e(t.title)}</div>
        <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
          <span>${e(s)}</span>
          ${t.salaryMin!=null||t.salaryMax!=null?`<span>·</span><span style="color: var(--pr); font-weight: 600;">${e(vt(t.salaryMin,t.salaryMax))}</span>`:""}
          ${t.deadline?`<span>·</span><span>Hạn nộp: ${e(ct(t.deadline))}</span>`:""}
        </div>
      </div>

      <div id="apply-form-alert" class="hidden"></div>

      <form id="apply-job-form" novalidate>
        <div class="form-group">
          <label class="form-label">Chọn phương thức nộp CV <span class="required">*</span></label>
          <div class="role-switch-grid" data-apply-mode-group>
            <label class="role-switch-card is-selected" data-apply-mode-card="existing">
              <input type="radio" name="applyMode" value="existing" checked />
              ${m("fileText","icon-sm")}
              <div>
                <div class="role-switch-title">CV có sẵn</div>
                <div class="role-switch-sub">Ưu tiên CV mặc định</div>
              </div>
            </label>
            <label class="role-switch-card" data-apply-mode-card="upload">
              <input type="radio" name="applyMode" value="upload" />
              ${m("upload","icon-sm")}
              <div>
                <div class="role-switch-title">Tải lên CV mới</div>
                <div class="role-switch-sub">PDF, DOC, DOCX ≤ 5MB</div>
              </div>
            </label>
          </div>
        </div>

        <div id="apply-existing-section" class="form-group">
          <label class="form-label">Chọn CV của bạn <span class="required">*</span></label>
          <div id="apply-cv-list">${j({variant:"lines",count:3})}</div>
          <div class="form-error hidden" id="apply-cv-error"></div>
        </div>

        <div id="apply-upload-section" class="hidden">
          <div class="form-group">
            <label class="form-label" for="apply-cv-title">Tiêu đề CV (tùy chọn)</label>
            <input
              type="text"
              id="apply-cv-title"
              name="cvTitle"
              class="form-control"
              maxlength="180"
              placeholder="VD: CV Backend Developer - 2026 (để trống sẽ lấy theo tên tệp)"
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="apply-cv-file">Tệp CV đính kèm <span class="required">*</span></label>
            <input
              type="file"
              id="apply-cv-file"
              name="file"
              class="form-control"
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            />
            <div class="form-hint" id="apply-file-hint">
              Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB.
            </div>
            <div class="form-error hidden" id="apply-file-error"></div>
          </div>
        </div>

        <div class="form-group">
          <div class="flex items-center justify-between">
            <label class="form-label" for="apply-cover-letter">Thư giới thiệu (tùy chọn)</label>
            <span class="text-xs text-muted" id="apply-cover-counter">0 / 3000</span>
          </div>
          <textarea
            id="apply-cover-letter"
            name="coverLetter"
            class="form-textarea"
            rows="4"
            maxlength="3000"
            placeholder="Giới thiệu ngắn gọn về kinh nghiệm, thế mạnh và lý do bạn phù hợp với vị trí này..."
          ></textarea>
          <div class="form-error hidden" id="apply-cover-error"></div>
        </div>

        <div class="form-alert form-alert-info" style="margin-bottom: 0;">
          ${m("info","icon-sm")}
          <span>
            Hệ thống sẽ tự động chụp bản sao cố định (Snapshot) của CV tại thời điểm nộp. Việc chỉnh sửa CV sau này sẽ không làm thay đổi hồ sơ đã gửi cho Nhà tuyển dụng.
          </span>
        </div>
      </form>
    `,footer:`
      <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
      <button type="submit" form="apply-job-form" class="btn btn-primary" id="apply-submit-btn">
        ${m("send","icon-sm")}
        <span>Xác nhận ứng tuyển</span>
      </button>
    `,onClose:()=>{i=!0,v&&v(),b&&b()}}).open(),o=g.dialogEl,r=o==null?void 0:o.querySelector("#apply-job-form"),u=o==null?void 0:o.querySelector("#apply-form-alert"),h=o==null?void 0:o.querySelector("#apply-existing-section"),p=o==null?void 0:o.querySelector("#apply-upload-section"),f=o==null?void 0:o.querySelector("#apply-cv-list"),E=o==null?void 0:o.querySelector("#apply-cv-error");o==null||o.querySelector("#apply-cv-file");const T=o==null?void 0:o.querySelector("#apply-file-hint"),y=o==null?void 0:o.querySelector("#apply-file-error"),w=o==null?void 0:o.querySelector("#apply-cover-letter"),C=o==null?void 0:o.querySelector("#apply-cover-counter"),P=o==null?void 0:o.querySelector("#apply-cover-error"),M=o==null?void 0:o.querySelector("#apply-submit-btn"),q=()=>{u&&(u.className="hidden",u.innerHTML=""),[E,y,P].forEach(R=>{R&&(R.textContent="",R.classList.add("hidden"))})},K=R=>{u&&(u.className="form-alert form-alert-error",u.innerHTML=`${m("alertCircle","icon-sm")}<span>${e(R)}</span>`)},B=(R,O)=>{R&&(R.textContent=O,R.classList.remove("hidden"))},A=R=>{c=R,q(),o==null||o.querySelectorAll("[data-apply-mode-card]").forEach(O=>{const z=O.getAttribute("data-apply-mode-card")===c;O.classList.toggle("is-selected",z);const V=O.querySelector('input[type="radio"]');V&&(V.checked=z)}),h==null||h.classList.toggle("hidden",c!=="existing"),p==null||p.classList.toggle("hidden",c!=="upload")},L=()=>{if(!f)return;if(!x.length){f.innerHTML=`
        <div class="apply-empty-cv">
          <div class="text-sm font-semibold" style="color: var(--tx);">Bạn chưa có CV nào trong hệ thống</div>
          <div class="text-xs text-muted mt-1">
            Bạn có thể chuyển sang tab <strong>Tải lên CV mới</strong> ngay tại đây để ứng tuyển nhanh.
          </div>
          <div class="flex items-center gap-2 mt-3 flex-wrap">
            <button type="button" class="btn btn-primary btn-sm" data-apply-action="switch-upload">
              ${m("upload","icon-sm")}
              <span>Tải lên CV ngay</span>
            </button>
            ${typeof n=="function"?`<button type="button" class="btn btn-secondary btn-sm" data-apply-action="go-cvs">
                    ${m("fileText","icon-sm")}
                    <span>Tạo CV trực tuyến</span>
                  </button>`:""}
          </div>
        </div>
      `;return}const R=[...x].sort((O,X)=>+!!X.isDefault-+!!O.isDefault);(!k||!R.some(O=>O.id===k))&&(k=R[0].id),f.innerHTML=`
      <div class="apply-cv-list">
        ${R.map(O=>{const X=O.id===k,z=O.cvType==="ONLINE";return`
              <label class="apply-cv-option ${X?"is-selected":""}" data-apply-cv-option="${e(O.id)}">
                <input
                  type="radio"
                  name="selectedCvId"
                  value="${e(O.id)}"
                  ${X?"checked":""}
                />
                <div class="apply-cv-option-body">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-semibold text-sm" style="color: var(--tx);">${e(O.title)}</span>
                    ${O.isDefault?`<span class="badge badge-blue">${m("star","icon-sm")}<span>Mặc định</span></span>`:""}
                    <span class="badge ${z?"badge-green":"badge-slate"}">
                      ${e(z?"CV trực tuyến":"File tải lên")}
                    </span>
                  </div>
                  <div class="text-xs text-muted mt-1">
                    ${z?`Mẫu ${e(O.templateCode||"t0").toUpperCase()} · Cập nhật ${e(ct(O.updatedAt))}`:`${e(O.fileName||"Tệp đính kèm")} · Cập nhật ${e(ct(O.updatedAt))}`}
                  </div>
                </div>
              </label>
            `}).join("")}
      </div>
    `},U=async()=>{if(f){f.innerHTML=j({variant:"lines",count:3});try{const{data:R}=await D.get("/seeker/cvs");if(i)return;x=Array.isArray(R)?R:[],L()}catch(R){if(i)return;f.innerHTML=`
        <div class="form-alert form-alert-error" style="margin-bottom: 0;">
          ${m("alertCircle","icon-sm")}
          <span>${e((R==null?void 0:R.message)||"Không thể tải danh sách CV. Bạn có thể thử tải lại hoặc tải lên CV mới.")}</span>
        </div>
      `}}},F=R=>{d=R,M&&(M.disabled=R,M.innerHTML=R?"<span>Đang gửi hồ sơ...</span>":`${m("send","icon-sm")}<span>Xác nhận ứng tuyển</span>`)},rt=async R=>{var X;if(R.preventDefault(),d)return;q();const O=((w==null?void 0:w.value)||"").trim();if(O.length>3e3){B(P,"Thư giới thiệu tối đa 3000 ký tự.");return}if(c==="existing"){if(!k){B(E,"Vui lòng chọn một CV để ứng tuyển hoặc chuyển sang Tải lên CV mới.");return}}else{if(!$){B(y,"Vui lòng chọn tệp CV định dạng PDF, DOC hoặc DOCX.");return}if(!mn.test($.name)){B(y,"Chỉ chấp nhận tệp định dạng .pdf, .doc hoặc .docx.");return}if($.size>un){B(y,"Dung lượng tệp CV vượt quá giới hạn tối đa 5MB.");return}}F(!0);try{let z;if(c==="existing")z=await D.post("/applications",{jobId:l,cvId:k,coverLetter:O||null});else{const V=new FormData;V.append("jobId",String(l)),V.append("file",$);const I=(((X=o==null?void 0:o.querySelector("#apply-cv-title"))==null?void 0:X.value)||"").trim();I&&V.append("cvTitle",I),O&&V.append("coverLetter",O),z=await D.post("/applications",V)}if(i)return;N.success((z==null?void 0:z.message)||"Nộp hồ sơ ứng tuyển thành công!"),g.close(),typeof a=="function"&&a(z==null?void 0:z.data)}catch(z){if(i)return;F(!1),K((z==null?void 0:z.message)||"Không thể nộp hồ sơ ứng tuyển. Vui lòng thử lại."),N.error((z==null?void 0:z.message)||"Nộp hồ sơ ứng tuyển thất bại.")}};return r==null||r.addEventListener("submit",rt),w==null||w.addEventListener("input",()=>{C&&(C.textContent=`${w.value.length} / 3000`)}),o&&(v=_(o,"click","[data-apply-action]",(R,O)=>{const X=O.getAttribute("data-apply-action");if(X==="switch-upload"){A("upload");return}X==="go-cvs"&&(g.close(),typeof n=="function"&&n())}),b=_(o,"change",'input[name="applyMode"], input[name="selectedCvId"], #apply-cv-file',(R,O)=>{var X;if(O.name==="applyMode"){A(O.value);return}if(O.name==="selectedCvId"){k=Number(O.value),o.querySelectorAll("[data-apply-cv-option]").forEach(z=>{z.classList.toggle("is-selected",Number(z.getAttribute("data-apply-cv-option"))===k)});return}O.id==="apply-cv-file"&&O instanceof HTMLInputElement&&($=((X=O.files)==null?void 0:X[0])||null,T&&(T.textContent=$?`Đã chọn: ${$.name} (${($.size/1024/1024).toFixed(2)} MB)`:"Chấp nhận định dạng PDF, DOC, DOCX với dung lượng tối đa 5MB."),y&&(y.textContent="",y.classList.add("hidden")))})),U(),g}const hn={APPROVED:{label:"Đang tuyển",cls:"badge-green"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},DRAFT:{label:"Bản nháp",cls:"badge-slate"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}};function _t(t,{onOpenCompany:a,onLoaded:n,onSavedChange:l,onApplied:s,onNavigate:i}={}){var f,E,T;let d=!1,c=null,x=!1,k=null;const $=new st({title:"Chi tiết Tin tuyển dụng",size:"lg",content:`<div data-job-detail-body>${j({variant:"lines",count:7})}</div>`,footer:`
      <div class="job-detail-footer-actions" data-job-detail-footer>
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${m("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      </div>
    `,onClose:()=>{d=!0,k&&k()}}).open(),v=(f=$.dialogEl)==null?void 0:f.querySelector("[data-job-detail-body]"),b=(E=$.dialogEl)==null?void 0:E.querySelector(".modal-title"),g=(T=$.dialogEl)==null?void 0:T.querySelector("[data-job-detail-footer]"),o=()=>{if(!g)return;const{role:y}=tt(),w=y===S.SEEKER||y===S.GUEST;if(!c||!w){g.innerHTML=`
        <button type="button" class="btn btn-soft" data-job-action="share">
          ${m("share2","icon-sm")}
          <span>Chia sẻ</span>
        </button>
        <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
      `;return}const C=!!c.saved,P=!!c.expired,M=c.status==="APPROVED",q=!!c.alreadyApplied,K=P||!M||q;let B="Ứng tuyển ngay",A="send";q?(B="Đã ứng tuyển",A="checkCircle"):P?(B="Đã hết hạn",A="clock"):M||(B="Ngừng tuyển",A="lock"),g.innerHTML=`
      <button type="button" class="btn btn-soft" data-job-action="share">
        ${m("share2","icon-sm")}
        <span>Chia sẻ</span>
      </button>
      <button
        type="button"
        class="btn ${C?"btn-saved-active":"btn-secondary"}"
        data-job-action="toggle-save"
        ${x?"disabled":""}
      >
        ${m("bookmark","icon-sm")}
        <span>${C?"Đã lưu":"Lưu việc làm"}</span>
      </button>
      <button
        type="button"
        class="btn ${K?"btn-secondary":"btn-primary"}"
        data-job-action="apply"
        ${K?"disabled":""}
      >
        ${m(A,"icon-sm")}
        <span>${e(B)}</span>
      </button>
      <button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>
    `},r=y=>{if(!v)return;c=y,b&&(b.textContent=y.title||"Chi tiết Tin tuyển dụng");const w=y.company,C=Ne(w==null?void 0:w.website),P=hn[y.status]||{label:y.status,cls:"badge-slate"};v.innerHTML=`
      <div class="detail-header-row">
        ${xt({logoUrl:w==null?void 0:w.logoUrl,companyName:w==null?void 0:w.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <h3 style="line-height: 1.3;">${e(y.title)}</h3>
          ${w?`
                <button
                  type="button"
                  class="job-card-company-btn mt-2"
                  style="font-size: 0.875rem;"
                  data-job-action="open-company"
                  data-company-id="${e(w.id)}"
                >
                  <span>${e(w.companyName)}</span>
                  ${w.verified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${m("checkCircle","icon-sm")}</span>`:""}
                </button>
              `:""}
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${y.expired?`<span class="badge badge-red">
                    ${m("clock","icon-sm")}
                    <span>Đã hết hạn</span>
                  </span>`:`<span class="badge ${e(P.cls)}">
                    ${m("checkCircle","icon-sm")}
                    <span>${e(P.label)}</span>
                  </span>`}
            ${y.industryName?`<span class="badge badge-blue">${e(y.industryName)}</span>`:""}
            <span class="badge badge-slate">
              ${m("calendar","icon-sm")}
              <span>Hạn nộp: ${e(ct(y.deadline))}</span>
            </span>
            <span class="badge badge-slate">
              ${m("eye","icon-sm")}
              <span>${e(y.viewCount)} lượt xem</span>
            </span>
          </div>
        </div>
      </div>

      ${y.expired?`
            <div class="form-alert form-alert-warning mb-4">
              ${m("alertTriangle","icon-sm")}
              <span>Tin tuyển dụng này đã quá hạn nộp hồ sơ (${e(ct(y.deadline))}).</span>
            </div>
          `:""}

      <div class="detail-meta-grid">
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${m("dollarSign","icon-sm")}<span>Mức lương</span></div>
          <div class="detail-meta-value" style="color: var(--pr);">
            ${e(vt(y.salaryMin,y.salaryMax))}
          </div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${m("mapPin","icon-sm")}<span>Địa điểm</span></div>
          <div class="detail-meta-value">${e(y.location)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${m("briefcase","icon-sm")}<span>Hình thức</span></div>
          <div class="detail-meta-value">${e(y.workType)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${m("award","icon-sm")}<span>Cấp bậc</span></div>
          <div class="detail-meta-value">${e(y.level)}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${m("clock","icon-sm")}<span>Kinh nghiệm</span></div>
          <div class="detail-meta-value">${e(y.experienceReq||"Không yêu cầu")}</div>
        </div>
        <div class="detail-meta-tile">
          <div class="detail-meta-label">${m("users","icon-sm")}<span>Số lượng tuyển</span></div>
          <div class="detail-meta-value">${e(y.quantity)} ứng viên</div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Mô tả công việc</h4>
        <div class="detail-richtext">${Ht(y.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Yêu cầu ứng viên</h4>
        <div class="detail-richtext">${Ht(y.requirements)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Quyền lợi được hưởng</h4>
        <div class="detail-richtext">${Ht(y.benefits)}</div>
      </div>

      ${w?`
            <div class="detail-section">
              <h4 class="detail-section-title">Thông tin doanh nghiệp</h4>
              <div class="company-mini-card">
                <div class="flex items-center gap-3" style="min-width: 0; flex: 1;">
                  ${xt({logoUrl:w.logoUrl,companyName:w.companyName})}
                  <div style="min-width: 0;">
                    <div class="font-semibold flex items-center gap-1" style="color: var(--tx);">
                      <span class="truncate">${e(w.companyName)}</span>
                      ${w.verified?`<span class="verified-inline-icon" title="Đã xác minh">${m("checkCircle","icon-sm")}</span>`:""}
                    </div>
                    <div class="text-xs text-muted mt-1">
                      ${e([w.companySize,w.address].filter(Boolean).join(" · ")||"Thông tin doanh nghiệp trên JobWeb")}
                    </div>
                    ${C?`<a href="${e(C)}" target="_blank" rel="noopener noreferrer" class="text-xs flex items-center gap-1 mt-1">
                            <span>${e(C)}</span>
                            ${m("externalLink","icon-sm")}
                          </a>`:""}
                  </div>
                </div>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-job-action="open-company"
                  data-company-id="${e(w.id)}"
                >
                  ${m("building","icon-sm")}
                  <span>Xem hồ sơ công ty</span>
                </button>
              </div>
            </div>
          `:""}
    `,o()},u=async()=>{if(!c||x)return;const{role:y}=tt();if(y===S.GUEST){N.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),ht({onSuccess:()=>{d||p()}});return}if(y!==S.SEEKER){N.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}x=!0,o();try{if(c.saved){if(await D.delete(`/seeker/saved-jobs/${encodeURIComponent(c.id)}`),d)return;c={...c,saved:!1},N.success("Đã bỏ lưu việc làm.")}else{if(await D.post(`/seeker/saved-jobs/${encodeURIComponent(c.id)}`),d)return;c={...c,saved:!0},N.success("Đã lưu việc làm vào danh sách của bạn.")}typeof l=="function"&&l(c.id,c.saved)}catch(w){d||N.error((w==null?void 0:w.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{x=!1,d||o()}},h=()=>{if(!c||c.expired||c.status!=="APPROVED"||c.alreadyApplied)return;const{role:y}=tt();if(y===S.GUEST){N.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để nộp hồ sơ ứng tuyển."),ht({onSuccess:()=>{d||p()}});return}if(y!==S.SEEKER){N.warning("Chỉ tài khoản Ứng viên mới có thể ứng tuyển.");return}Ae(c,{onSuccess:()=>{d||!c||(c={...c,alreadyApplied:!0},o(),typeof s=="function"&&s(c.id))},onGoToCvs:()=>{$.close(),typeof i=="function"&&i("/seeker/cvs")}})},p=async()=>{if(v){v.innerHTML=j({variant:"lines",count:7});try{const{data:y}=await D.get(`/jobs/${encodeURIComponent(t)}`);if(d)return;r(y),typeof n=="function"&&n(y)}catch(y){if(d)return;v.innerHTML=Z({title:"Không thể tải chi tiết việc làm",message:(y==null?void 0:y.message)||"Tin tuyển dụng không tồn tại hoặc đã ngừng hiển thị.",retryAction:"retry-job-detail"})}}};return $.dialogEl&&(k=_($.dialogEl,"click","[data-job-action], [data-action]",async(y,w)=>{var M;if(w.getAttribute("data-action")==="retry-job-detail"){p();return}const P=w.getAttribute("data-job-action");if(P==="share"){const q=(c==null?void 0:c.id)||t,K=`${window.location.origin}${window.location.pathname}#/?job=${encodeURIComponent(q)}`;await rn(K)?N.success("Đã sao chép đường dẫn tin tuyển dụng vào clipboard!"):N.info(`Đường dẫn chia sẻ: ${K}`);return}if(P==="toggle-save"){await u();return}if(P==="apply"){h();return}if(P==="open-company"){const q=Number(w.getAttribute("data-company-id")||((M=c==null?void 0:c.company)==null?void 0:M.id));Number.isFinite(q)&&($.close(),typeof a=="function"&&a(q))}})),p(),$}function Me(t,{onOpenJob:a}={}){var k,$;let n=!1,l=null;const s=new st({title:"Hồ sơ Doanh nghiệp",size:"lg",content:`<div data-company-modal-body>${j({variant:"lines",count:6})}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{n=!0,l&&l()}}).open(),i=(k=s.dialogEl)==null?void 0:k.querySelector("[data-company-modal-body]"),d=($=s.dialogEl)==null?void 0:$.querySelector(".modal-title"),c=v=>{if(!i)return;d&&(d.textContent=v.companyName||"Hồ sơ Doanh nghiệp");const b=Ne(v.website),g=Array.isArray(v.openJobs)?v.openJobs:[];i.innerHTML=`
      <div class="detail-header-row">
        ${xt({logoUrl:v.logoUrl,companyName:v.companyName,large:!0})}
        <div style="flex: 1; min-width: 0;">
          <div class="flex items-center gap-2 flex-wrap">
            <h3>${e(v.companyName)}</h3>
            ${v.verified?`<span class="badge badge-green">
                    ${m("checkCircle","icon-sm")}
                    <span>Đã xác minh</span>
                  </span>`:'<span class="badge badge-slate">Chưa xác minh</span>'}
          </div>
          <div class="flex items-center gap-2 flex-wrap mt-2">
            ${v.industryName?`<span class="badge badge-blue">${e(v.industryName)}</span>`:""}
            ${v.companySize?`<span class="badge badge-slate">
                    ${m("users","icon-sm")}
                    <span>${e(v.companySize)}</span>
                  </span>`:""}
            <span class="badge badge-slate">
              ${m("briefcase","icon-sm")}
              <span>${e(v.openJobCount)} vị trí đang tuyển</span>
            </span>
          </div>
        </div>
      </div>

      <div class="company-info-list">
        <div class="company-info-item">
          ${m("mapPin","icon-sm")}
          <span>${e(v.address||"Chưa cập nhật địa chỉ")}</span>
        </div>
        <div class="company-info-item">
          ${m("globe","icon-sm")}
          ${b?`<a href="${e(b)}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1 truncate">
                  <span class="truncate">${e(b)}</span>
                  ${m("externalLink","icon-sm")}
                </a>`:'<span class="text-muted">Chưa cập nhật website</span>'}
        </div>
        ${v.contactEmail?`<div class="company-info-item">
                ${m("mail","icon-sm")}
                <span class="truncate">${e(v.contactEmail)}</span>
              </div>`:""}
        ${v.contactPhone?`<div class="company-info-item">
                ${m("phone","icon-sm")}
                <span>${e(v.contactPhone)}</span>
              </div>`:""}
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Giới thiệu doanh nghiệp</h4>
        <div class="detail-richtext">${Ht(v.description)}</div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Vị trí đang tuyển (${e(g.length)})</h4>
        ${g.length===0?mt({iconName:"briefcase",title:"Hiện chưa có vị trí đang mở tuyển",description:"Doanh nghiệp này chưa có tin tuyển dụng nào đang hoạt động."}):`
              <div class="flex-col gap-2">
                ${g.map(o=>`
                  <div class="company-open-job-item">
                    <div style="flex: 1; min-width: 220px;">
                      <button
                        type="button"
                        class="job-card-title-btn"
                        data-company-open-job="${e(o.id)}"
                      >
                        ${e(o.title)}
                      </button>
                      <div class="job-card-meta-muted mt-2">
                        <span class="job-card-meta-item">
                          ${m("mapPin","icon-sm")}
                          <span>${e(o.location)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${m("briefcase","icon-sm")}
                          <span>${e(o.workType)}</span>
                        </span>
                        <span class="job-card-meta-item">
                          ${m("calendar","icon-sm")}
                          <span>Hạn nộp: ${e(ct(o.deadline))}</span>
                        </span>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="job-salary-tag">${e(vt(o.salaryMin,o.salaryMax))}</span>
                      <button
                        type="button"
                        class="btn btn-soft btn-sm"
                        data-company-open-job="${e(o.id)}"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            `}
      </div>
    `},x=async()=>{if(i){i.innerHTML=j({variant:"lines",count:6});try{const{data:v}=await D.get(`/companies/${encodeURIComponent(t)}`);if(n)return;c(v)}catch(v){if(n)return;i.innerHTML=Z({title:"Không thể tải hồ sơ doanh nghiệp",message:(v==null?void 0:v.message)||"Doanh nghiệp không tồn tại hoặc đã ngừng hoạt động.",retryAction:"retry-company"})}}};return s.dialogEl&&(l=_(s.dialogEl,"click","[data-action], [data-company-open-job]",(v,b)=>{if(b.getAttribute("data-action")==="retry-company"){x();return}const o=b.getAttribute("data-company-open-job");if(o){const r=Number(o);s.close(),typeof a=="function"&&Number.isFinite(r)&&a(r)}})),x(),s}function gn(t){if(!t)return"";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function vn(t,a){const n=a.has(t.jobId),l=!t.canApply||t.expired||t.alreadyApplied;let s="Ứng tuyển ngay",i="send";return t.alreadyApplied?(s="Đã ứng tuyển",i="checkCircle"):t.expired?(s="Đã hết hạn",i="clock"):t.canApply||(s="Ngừng tuyển",i="lock"),`
    <article class="job-card ${t.expired?"is-expired":""}" data-saved-job-id="${e(t.jobId)}">
      <div class="job-card-top">
        ${xt({logoUrl:t.companyLogoUrl,companyName:t.companyName})}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-saved-action="open-job"
            data-job-id="${e(t.jobId)}"
          >
            ${e(t.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-saved-action="open-company"
            data-company-id="${e(t.companyId)}"
          >
            <span class="truncate">${e(t.companyName||"Doanh nghiệp")}</span>
            ${t.companyVerified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${m("checkCircle","icon-sm")}</span>`:""}
          </button>
        </div>
        <span class="job-salary-tag">
          ${e(vt(t.salaryMin,t.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${m("mapPin","icon-sm")}
          <span>${e(t.location)}</span>
        </span>
        <span class="job-meta-pill">
          ${m("briefcase","icon-sm")}
          <span>${e(t.workType)}</span>
        </span>
        <span class="job-meta-pill">
          ${m("award","icon-sm")}
          <span>${e(t.level)}</span>
        </span>
        ${t.industryName?`<span class="job-meta-pill">${e(t.industryName)}</span>`:""}
        ${t.alreadyApplied?`<span class="badge badge-green">${m("checkCircle","icon-sm")}<span>Đã ứng tuyển</span></span>`:""}
        ${t.expired?`<span class="badge badge-red">${m("clock","icon-sm")}<span>Đã hết hạn</span></span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          <span class="job-card-meta-item">
            ${m("calendar","icon-sm")}
            <span>Hạn nộp: ${e(ct(t.deadline))}</span>
          </span>
          <span class="job-card-meta-item">
            ${m("bookmark","icon-sm")}
            <span>Đã lưu: ${e(gn(t.savedAt))}</span>
          </span>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            data-saved-action="unsave"
            data-job-id="${e(t.jobId)}"
            ${n?"disabled":""}
            title="Bỏ lưu việc làm này"
          >
            ${m("trash","icon-sm")}
            <span>${n?"Đang bỏ lưu...":"Bỏ lưu"}</span>
          </button>
          <button
            type="button"
            class="btn ${l?"btn-secondary":"btn-primary"} btn-sm"
            data-saved-action="apply"
            data-job-id="${e(t.jobId)}"
            ${l?"disabled":""}
          >
            ${m(i,"icon-sm")}
            <span>${e(s)}</span>
          </button>
        </div>
      </div>
    </article>
  `}function fn({appRoot:t,navigate:a}){let n=!1,l=[],s="",i="ALL";const d=new Set,c=w=>Tt(w,a),{mainEl:x,cleanup:k}=kt(t,{activePath:"/seeker/saved",onNavigate:w=>a(w),onOpenLogin:()=>ht({onSuccess:c}),onOpenRegister:()=>$t({onSuccess:c}),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Việc làm đã lưu</h1>
          <p class="page-header-subtitle">
            Theo dõi các cơ hội nghề nghiệp bạn quan tâm, lọc nhanh và ứng tuyển trước khi hết hạn nộp hồ sơ.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-saved-nav="/">
          ${m("search","icon-sm")}
          <span>Tìm thêm việc làm</span>
        </button>
      </section>

      <section class="card mb-6">
        <div class="card-body">
          <div class="saved-filter-bar">
            <div class="search-input-wrap" style="flex: 1; min-width: 220px;">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="saved-quick-search"
                class="form-control"
                placeholder="Lọc nhanh theo tiêu đề công việc, tên công ty, địa điểm..."
                aria-label="Lọc nhanh việc làm đã lưu"
              />
            </div>

            <div class="saved-status-pills" role="group" aria-label="Lọc theo trạng thái">
              <button type="button" class="btn btn-sm btn-primary" data-saved-status="ALL">Tất cả</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="ACTIVE">Còn hạn</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="EXPIRED">Đã hết hạn</button>
              <button type="button" class="btn btn-sm btn-secondary" data-saved-status="APPLIED">Đã ứng tuyển</button>
            </div>
          </div>
          <div class="text-xs text-muted mt-3" id="saved-summary-text">Đang tải danh sách việc làm đã lưu...</div>
        </div>
      </section>

      <section id="saved-jobs-container" aria-live="polite">
        ${j({variant:"cards",count:4})}
      </section>
    `}),$=H("#saved-quick-search",x),v=H("#saved-summary-text",x),b=H("#saved-jobs-container",x),g=()=>{const w=s.trim().toLowerCase();return l.filter(C=>i==="ACTIVE"&&(C.expired||C.status!=="APPROVED")||i==="EXPIRED"&&!C.expired||i==="APPLIED"&&!C.alreadyApplied?!1:w?[C.title,C.companyName,C.location,C.industryName,C.level].filter(Boolean).join(" ").toLowerCase().includes(w):!0)},o=()=>{x==null||x.querySelectorAll("[data-saved-status]").forEach(w=>{const P=w.getAttribute("data-saved-status")===i;w.classList.toggle("btn-primary",P),w.classList.toggle("btn-secondary",!P)})},r=()=>{if(!b)return;const w=g();if(v&&(v.textContent=l.length===0?"Bạn chưa lưu tin tuyển dụng nào.":`Đang hiển thị ${w.length} / ${l.length} việc làm đã lưu (sắp xếp mới lưu nhất).`),l.length===0){b.innerHTML=mt({iconName:"bookmark",title:"Chưa có việc làm đã lưu",description:"Nhấn nút Lưu trên các tin tuyển dụng để đánh dấu và quay lại ứng tuyển bất cứ lúc nào.",ctaLabel:"Khám phá việc làm ngay",ctaAction:"go-home"});return}if(w.length===0){b.innerHTML=mt({iconName:"search",title:"Không có việc làm khớp bộ lọc",description:"Thử thay đổi từ khóa hoặc chọn lại trạng thái lọc để xem toàn bộ danh sách đã lưu.",ctaLabel:"Đặt lại bộ lọc",ctaAction:"reset-saved-filter"});return}b.innerHTML=`<div class="job-grid">${w.map(C=>vn(C,d)).join("")}</div>`},u=async()=>{if(b){b.innerHTML=j({variant:"cards",count:4});try{const{data:w}=await D.get("/seeker/saved-jobs");if(n)return;l=Array.isArray(w)?w:[],r()}catch(w){if(n)return;v&&(v.textContent="Không thể tải danh sách việc làm đã lưu."),b.innerHTML=Z({title:"Không thể tải danh sách việc làm đã lưu",message:(w==null?void 0:w.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-saved"})}}},h=w=>{l=l.map(C=>C.jobId===w?{...C,alreadyApplied:!0,canApply:!1}:C),r()},p=async w=>{if(!d.has(w)){d.add(w),r();try{if(await D.delete(`/seeker/saved-jobs/${encodeURIComponent(w)}`),n)return;d.delete(w),l=l.filter(C=>C.jobId!==w),r(),N.success("Đã bỏ lưu việc làm.")}catch(C){if(n)return;d.delete(w),r(),N.error((C==null?void 0:C.message)||"Không thể bỏ lưu việc làm.")}}},f=w=>{_t(w,{onOpenCompany:C=>E(C),onNavigate:C=>a(C),onSavedChange:(C,P)=>{n||(P?u():(l=l.filter(M=>M.jobId!==C),r()))},onApplied:C=>{n||h(C)}})},E=w=>{Me(w,{onOpenJob:C=>f(C)})},T=w=>{var C;s=((C=w.target)==null?void 0:C.value)||"",r()};$==null||$.addEventListener("input",T);const y=_(x,"click","[data-saved-action], [data-saved-status], [data-saved-nav], [data-action]",(w,C)=>{const P=C.getAttribute("data-saved-nav");if(P){a(P);return}const M=C.getAttribute("data-saved-status");if(M){i=M,o(),r();return}const q=C.getAttribute("data-action");if(q==="retry-saved"){u();return}if(q==="go-home"){a("/");return}if(q==="reset-saved-filter"){s="",i="ALL",$&&($.value=""),o(),r();return}const K=C.getAttribute("data-saved-action"),B=Number(C.getAttribute("data-job-id"));if(K==="open-job"&&Number.isFinite(B)){f(B);return}if(K==="open-company"){const A=Number(C.getAttribute("data-company-id"));Number.isFinite(A)&&E(A);return}if(K==="unsave"&&Number.isFinite(B)){p(B);return}if(K==="apply"&&Number.isFinite(B)){const A=l.find(L=>L.jobId===B);if(!A||A.expired||!A.canApply||A.alreadyApplied)return;Ae(A,{onSuccess:()=>h(B),onGoToCvs:()=>a("/seeker/cvs")})}});return u(),()=>{n=!0,$==null||$.removeEventListener("input",T),y(),k()}}const Ot=Object.freeze({SUBMITTED:{label:"Đã nộp",cls:"badge-blue"},REVIEWING:{label:"Đang xem xét",cls:"badge-amber"},ACCEPTED:{label:"Phù hợp",cls:"badge-green"},INTERVIEW:{label:"Phỏng vấn",cls:"badge-blue"},REJECTED:{label:"Từ chối",cls:"badge-red"},WITHDRAWN:{label:"Đã rút hồ sơ",cls:"badge-slate"}}),Ut=["SUBMITTED","REVIEWING","ACCEPTED","INTERVIEW","REJECTED","WITHDRAWN"];function Kt(t){const a=Ot[t]||{label:t||"Không rõ",cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function gt(t){if(!t)return"—";const a=new Date(t);return Number.isNaN(a.getTime())?String(t):new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(a)}function bn(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return"";const n=l=>String(l).padStart(2,"0");return`${a.getFullYear()}-${n(a.getMonth()+1)}-${n(a.getDate())}T${n(a.getHours())}:${n(a.getMinutes())}`}function Xt(t,a){return!t&&!a?"":`
    <div class="interview-box">
      <div class="interview-box-head">
        ${m("calendar","icon-sm")}
        <span>Lịch phỏng vấn</span>
      </div>
      <div class="interview-box-grid">
        ${t?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">Thời gian</span>
            <strong>${e(gt(t))}</strong>
          </div>
        `:""}
        ${a?`
          <div class="interview-box-row">
            <span class="text-xs text-muted">Địa điểm / Link</span>
            <strong>${e(a)}</strong>
          </div>
        `:""}
      </div>
    </div>
  `}function De(t){const a=Array.isArray(t)?t:[];return a.length===0?'<p class="text-sm text-muted">Chưa có lịch sử cập nhật tiến trình.</p>':`
    <ol class="ats-timeline">
      ${a.map((n,l)=>{const s=l===a.length-1,i=Ot[n.toStatus]||{label:n.toStatus,cls:"badge-slate"};return`
            <li class="ats-timeline-item ${s?"is-latest":""}">
              <span class="ats-timeline-dot" aria-hidden="true"></span>
              <div class="ats-timeline-card">
                <div class="ats-timeline-head">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="badge ${e(i.cls)}">${e(i.label)}</span>
                    ${n.actorName?`<span class="text-xs text-muted">bởi <strong>${e(n.actorName)}</strong></span>`:""}
                  </div>
                  <span class="text-xs text-muted">${e(gt(n.createdAt))}</span>
                </div>
                ${n.note?`<p class="ats-timeline-note">${e(n.note)}</p>`:""}
              </div>
            </li>
          `}).join("")}
    </ol>
  `}function Wt(t){if(!t){N.warning("Không có dữ liệu CV snapshot.");return}if(t.cvType==="UPLOAD"){const a=At(t.fileUrl);a?window.open(a,"_blank","noopener,noreferrer"):N.warning("Tệp CV đính kèm không còn khả dụng.");return}Jt({title:`${t.title||"CV ứng tuyển"} (Bản chụp ứng tuyển)`,templateCode:t.templateCode||"t0",content:t.content||{}})}function yn(t,{onWithdrawn:a}={}){var x;let n=null,l=null;const s=new st({title:"Chi tiết hồ sơ ứng tuyển",size:"lg",content:`<div data-app-detail-body>${j(4)}</div>`,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>',onClose:()=>{l&&l()}}).open(),i=(x=s.dialogEl)==null?void 0:x.querySelector("[data-app-detail-body]"),d=()=>{if(!i||!n)return;const k=n.cvSnapshot||{},$=n.status==="SUBMITTED",v=n.jobDeleted||n.jobStatus==="CLOSED"||n.jobStatus==="HIDDEN";i.innerHTML=`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div class="flex items-start gap-3">
                ${xt({logoUrl:n.companyLogoUrl,companyName:n.companyName})}
                <div>
                  <h3 style="margin: 0; font-size: 1.05rem;">${e(n.jobTitle)}</h3>
                  <div class="text-sm text-muted mt-1">${e(n.companyName||"Doanh nghiệp")}</div>
                  <div class="flex items-center gap-2 flex-wrap mt-2">
                    ${Kt(n.status)}
                    ${n.location?`<span class="job-meta-pill">${m("mapPin","icon-sm")}<span>${e(n.location)}</span></span>`:""}
                    ${n.salaryMin||n.salaryMax?`<span class="job-meta-pill">${e(vt(n.salaryMin,n.salaryMax))}</span>`:""}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-detail-action="view-cv">
                  ${m(k.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                  <span>${k.cvType==="UPLOAD"?"Tải tệp CV đã nộp":"Xem CV snapshot"}</span>
                </button>
                ${$?`<button type="button" class="btn btn-danger btn-sm" data-detail-action="withdraw">
                        ${m("rotateCcw","icon-sm")}
                        <span>Rút hồ sơ</span>
                      </button>`:""}
              </div>
            </div>

            ${v?`
              <div class="form-alert form-alert-info mt-3">
                ${m("info","icon-sm")}
                <span>
                  Tin tuyển dụng gốc hiện đã <strong>${n.jobDeleted?"được gỡ bỏ":"đóng tuyển"}</strong>.
                  Hồ sơ ứng tuyển và bản chụp CV của bạn vẫn được lưu giữ nguyên vẹn để tra cứu.
                </span>
              </div>
            `:""}
          </div>
        </div>

        ${Xt(n.interviewTime,n.interviewLocation)}

        ${n.employerFeedback?`
          <div class="feedback-box ${n.status==="REJECTED"?"is-rejected":""}">
            <div class="feedback-box-title">
              ${m(n.status==="REJECTED"?"alertCircle":"info","icon-sm")}
              <span>Phản hồi từ Nhà tuyển dụng</span>
            </div>
            <p class="feedback-box-text">${e(n.employerFeedback)}</p>
          </div>
        `:""}

        ${n.coverLetter?`
          <div class="card">
            <div class="card-body">
              <div class="text-xs font-semibold text-muted mb-2">Thư giới thiệu đã gửi</div>
              <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(n.coverLetter)}</p>
            </div>
          </div>
        `:""}

        <div class="card">
          <div class="card-body">
            <div class="flex items-center justify-between mb-3">
              <h4 style="margin: 0; font-size: 0.95rem;">Timeline tiến trình hồ sơ</h4>
              <span class="text-xs text-muted">Nộp lúc: ${e(gt(n.createdAt))}</span>
            </div>
            ${De(n.histories)}
          </div>
        </div>
      </div>
    `},c=async()=>{i&&(i.innerHTML=j(4));try{const k=await D.get(`/seeker/applications/${t}`);n=k==null?void 0:k.data,d()}catch(k){i&&(i.innerHTML=Z({title:"Không thể tải chi tiết hồ sơ ứng tuyển",message:(k==null?void 0:k.message)||"Vui lòng thử lại sau.",retryAttr:'data-detail-action="retry"'}))}};s.dialogEl&&(l=_(s.dialogEl,"click","[data-detail-action]",async(k,$)=>{const v=$.getAttribute("data-detail-action");if(v==="retry"){c();return}if(v==="view-cv"){Wt(n==null?void 0:n.cvSnapshot);return}if(v==="withdraw"){if(!await pt({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(n==null?void 0:n.jobTitle)||""}"? Sau khi rút, bạn có thể nộp lại nếu tin còn hạn.`}))return;const g=$ instanceof HTMLButtonElement?$:null;J(g,!0,"Đang rút...");try{const o=await D.patch(`/seeker/applications/${t}/withdraw`);n=o==null?void 0:o.data,N.success("Đã rút hồ sơ ứng tuyển thành công."),d(),typeof a=="function"&&a(n)}catch(o){N.error((o==null?void 0:o.message)||"Không thể rút hồ sơ ứng tuyển.")}finally{J(g,!1)}}})),c()}function $n({appRoot:t,navigate:a}){const n=g=>Tt(g,a),{mainEl:l,cleanup:s}=kt(t,{activePath:"/seeker/applications",onNavigate:g=>a(g),onOpenLogin:()=>ht({onSuccess:n}),onOpenRegister:()=>$t({onSuccess:n}),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Hồ sơ đã ứng tuyển</h1>
          <p class="page-header-subtitle">
            Theo dõi trạng thái xử lý hồ sơ, lịch phỏng vấn, phản hồi từ Nhà tuyển dụng và Timeline tiến trình.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-apps-nav="/">
          ${m("search","icon-sm")}
          <span>Tìm thêm việc làm</span>
        </button>
      </section>

      <div class="status-pill-bar mb-5" data-apps-pills></div>

      <div id="seeker-apps-list">
        ${j(4)}
      </div>
    `}),i=l==null?void 0:l.querySelector("[data-apps-pills]"),d=H("#seeker-apps-list",l);let c=[],x="ALL";const k=()=>{if(!i)return;const g={ALL:c.length};Ut.forEach(r=>{g[r]=c.filter(u=>u.status===r).length});const o=[{key:"ALL",label:"Tất cả"},...Ut.map(r=>({key:r,label:Ot[r].label}))];i.innerHTML=o.map(r=>`
        <button
          type="button"
          class="status-pill ${x===r.key?"is-active":""}"
          data-status-pill="${e(r.key)}"
        >
          <span>${e(r.label)}</span>
          <span class="status-pill-count">${e(g[r.key]??0)}</span>
        </button>
      `).join("")},$=()=>{if(!d)return;const g=x==="ALL"?c:c.filter(o=>o.status===x);if(g.length===0){d.innerHTML=mt({iconName:"send",title:x==="ALL"?"Bạn chưa ứng tuyển công việc nào":"Không có hồ sơ ở trạng thái này",description:x==="ALL"?"Khám phá hàng trăm cơ hội việc làm phù hợp và nộp CV ngay hôm nay.":"Hãy chọn trạng thái khác để xem các hồ sơ ứng tuyển của bạn."});return}d.innerHTML=`
      <div class="flex-col gap-3">
        ${g.map(o=>{const r=o.status==="SUBMITTED",u=o.jobDeleted||o.jobStatus==="CLOSED"||o.jobStatus==="HIDDEN";return`
              <article class="card app-card" data-app-id="${e(o.id)}">
                <div class="card-body">
                  <div class="app-card-row">
                    <div class="app-card-main">
                      ${xt({logoUrl:o.companyLogoUrl,companyName:o.companyName})}
                      <div class="app-card-info">
                        <div class="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            class="job-card-title-btn"
                            data-app-action="detail"
                            data-id="${e(o.id)}"
                          >
                            ${e(o.jobTitle)}
                          </button>
                          ${Kt(o.status)}
                          ${u?`<span class="badge badge-slate">Tin đã ${o.jobDeleted?"xóa":"đóng"}</span>`:""}
                        </div>
                        <div class="text-sm text-muted mt-1">${e(o.companyName||"Doanh nghiệp")}</div>
                        <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                          ${o.location?`<span class="inline-flex items-center gap-1">${m("mapPin","icon-sm")}<span>${e(o.location)}</span></span>`:""}
                          ${o.salaryMin||o.salaryMax?`<span class="inline-flex items-center gap-1">${m("dollarSign","icon-sm")}<span>${e(vt(o.salaryMin,o.salaryMax))}</span></span>`:""}
                          <span class="inline-flex items-center gap-1">
                            ${m("fileText","icon-sm")}
                            <span>CV: ${e(o.cvTitle||"CV ứng tuyển")}</span>
                          </span>
                          <span class="inline-flex items-center gap-1">
                            ${m("clock","icon-sm")}
                            <span>Nộp lúc: ${e(gt(o.createdAt))}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <div class="app-card-actions">
                      <button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-app-action="detail"
                        data-id="${e(o.id)}"
                      >
                        ${m("eye","icon-sm")}
                        <span>Chi tiết &amp; Timeline</span>
                      </button>
                      ${r?`<button
                              type="button"
                              class="btn btn-secondary btn-sm"
                              data-app-action="withdraw"
                              data-id="${e(o.id)}"
                            >
                              ${m("rotateCcw","icon-sm")}
                              <span>Rút hồ sơ</span>
                            </button>`:""}
                    </div>
                  </div>

                  ${o.interviewTime||o.interviewLocation?`<div class="mt-3">${Xt(o.interviewTime,o.interviewLocation)}</div>`:""}

                  ${o.employerFeedback?`
                    <div class="feedback-box mt-3 ${o.status==="REJECTED"?"is-rejected":""}">
                      <div class="feedback-box-title">
                        ${m("info","icon-sm")}
                        <span>Phản hồi từ Nhà tuyển dụng</span>
                      </div>
                      <p class="feedback-box-text">${e(o.employerFeedback)}</p>
                    </div>
                  `:""}
                </div>
              </article>
            `}).join("")}
      </div>
    `},v=async()=>{d&&(d.innerHTML=j(4));try{const g=await D.get("/seeker/applications");c=Array.isArray(g==null?void 0:g.data)?g.data:[],k(),$()}catch(g){d&&(d.innerHTML=Z({title:"Không thể tải danh sách hồ sơ đã ứng tuyển",message:(g==null?void 0:g.message)||"Vui lòng thử lại sau.",retryAttr:'data-app-action="retry"'}))}},b=_(l,"click","[data-status-pill], [data-app-action], [data-apps-nav]",async(g,o)=>{const r=o.getAttribute("data-apps-nav");if(r){a(r);return}const u=o.getAttribute("data-status-pill");if(u){x=u,k(),$();return}const h=o.getAttribute("data-app-action");if(h==="retry"){v();return}const p=o.getAttribute("data-id");if(p){if(h==="detail"){yn(p,{onWithdrawn:()=>v()});return}if(h==="withdraw"){const f=c.find(y=>String(y.id)===String(p));if(!await pt({title:"Xác nhận rút hồ sơ ứng tuyển",message:`Bạn có chắc muốn rút hồ sơ khỏi vị trí "${(f==null?void 0:f.jobTitle)||""}"?`}))return;const T=o instanceof HTMLButtonElement?o:null;J(T,!0,"Đang rút...");try{await D.patch(`/seeker/applications/${p}/withdraw`),N.success("Đã rút hồ sơ ứng tuyển thành công."),await v()}catch(y){N.error((y==null?void 0:y.message)||"Không thể rút hồ sơ.")}finally{J(T,!1)}}}});return v(),()=>{b(),s()}}const xn=3*1024*1024,kn=["image/jpeg","image/png","image/webp"],En=["Dưới 25 nhân sự","25-99 nhân sự","100-500 nhân sự","500-1000 nhân sự","Trên 1000 nhân sự"];function ce(t){switch(t){case"VERIFIED":return`<span class="badge badge-green">${m("checkCircle","icon-xs")} Đã xác minh</span>`;case"REJECTED":return`<span class="badge badge-red">${m("alertCircle","icon-xs")} Bị từ chối</span>`;default:return`<span class="badge badge-amber">${m("clock","icon-xs")} Chờ duyệt</span>`}}function wn(t){return t==="VERIFIED"?"":t==="REJECTED"?`
      <div class="form-alert form-alert-error mb-6" role="alert">
        ${m("alertCircle","icon-sm")}
        <span>
          Hồ sơ doanh nghiệp đang ở trạng thái <strong>Bị từ chối</strong>.
          Vui lòng rà soát lại thông tin pháp lý và Mã số thuế để được Quản trị viên xét duyệt lại.
        </span>
      </div>
    `:`
    <div class="form-alert form-alert-warning mb-6" role="status">
      ${m("alertTriangle","icon-sm")}
      <span>
        Hồ sơ doanh nghiệp đang ở trạng thái <strong>Chờ duyệt (PENDING)</strong>.
        Bạn chỉ có thể đăng tin tuyển dụng sau khi Quản trị viên xác minh doanh nghiệp.
      </span>
    </div>
  `}function Tn({appRoot:t,navigate:a}){let n=null,l=null,s=null,i=!1;const d=()=>{s&&(URL.revokeObjectURL(s),s=null)},{mainEl:c,cleanup:x}=ut(t,{workspaceType:S.EMPLOYER,pageTitle:"Hồ sơ Doanh nghiệp",activePath:"/employer/company",onNavigate:p=>a(p),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Hồ sơ Doanh nghiệp</h1>
          <p class="page-header-subtitle">
            Quản lý thông tin pháp lý, logo thương hiệu và trạng thái xác minh doanh nghiệp.
          </p>
        </div>
        <div id="company-status-slot"></div>
      </section>

      <div id="employer-company-body">
        ${j({variant:"cards",count:2})}
      </div>
    `}),k=H("#company-status-slot",c),$=H("#employer-company-body",c),v=()=>{if(!$||!n)return;k&&(k.innerHTML=ce(n.verificationStatus));const p=s||n.logoUrl,f=p?`<img src="${e(p)}" alt="Logo ${e(n.companyName)}" />`:m("building","icon-lg"),T=(Array.isArray(n.industries)?n.industries:[]).map(w=>`<option value="${e(w.id)}" ${String(n.industryId||"")===String(w.id)?"selected":""}>${e(w.name)}</option>`).join(""),y=En.map(w=>`<option value="${e(w)}" ${n.companySize===w?"selected":""}>${e(w)}</option>`).join("");$.innerHTML=`
      ${wn(n.verificationStatus)}

      <div class="profile-layout">
        <aside class="card">
          <div class="card-body avatar-upload-box">
            <div class="avatar-preview-frame is-square" data-logo-preview>
              ${f}
            </div>

            <div>
              <div class="font-semibold" style="color: var(--tx)">${e(n.companyName)}</div>
              <div class="text-xs text-muted mt-1">MST: ${e(n.taxCode)}</div>
            </div>

            ${l?'<div class="badge badge-blue">Logo mới đã chọn — bấm Lưu để cập nhật</div>':""}

            <label class="btn btn-secondary btn-sm w-full" style="cursor: pointer">
              ${m("upload","icon-sm")}
              <span>Chọn logo doanh nghiệp</span>
              <input
                type="file"
                class="sr-only-input"
                data-logo-input
                accept="image/jpeg,image/png,image/webp"
              />
            </label>

            <p class="form-hint">
              Định dạng JPG, PNG hoặc WebP. Dung lượng tối đa 3MB.
            </p>
          </div>
        </aside>

        <section class="card">
          <div class="card-header">
            <h3>Thông tin Doanh nghiệp</h3>
            ${ce(n.verificationStatus)}
          </div>
          <div class="card-body">
            <form data-employer-company-form novalidate>
              <div data-form-alert></div>

              <div class="form-group">
                <label class="form-label" for="ec-name">
                  Tên doanh nghiệp<span class="form-required">*</span>
                </label>
                <input
                  id="ec-name"
                  name="companyName"
                  type="text"
                  class="form-control"
                  value="${e(n.companyName||"")}"
                  required
                />
                <span class="form-error" data-error-for="companyName"></span>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="ec-tax">
                    Mã số thuế<span class="form-required">*</span>
                  </label>
                  <input
                    id="ec-tax"
                    name="taxCode"
                    type="text"
                    class="form-control"
                    value="${e(n.taxCode||"")}"
                    required
                  />
                  <span class="form-hint">Lưu ý: Thay đổi Mã số thuế sẽ tự động đặt lại trạng thái Chờ duyệt.</span>
                  <span class="form-error" data-error-for="taxCode"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-rep">Người đại diện</label>
                  <input
                    id="ec-rep"
                    name="representative"
                    type="text"
                    class="form-control"
                    value="${e(n.representative||"")}"
                  />
                  <span class="form-error" data-error-for="representative"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-industry">Lĩnh vực hoạt động</label>
                  <select id="ec-industry" name="industryId" class="form-select">
                    <option value="">-- Chọn ngành nghề --</option>
                    ${T}
                  </select>
                  <span class="form-error" data-error-for="industryId"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-size">Quy mô nhân sự</label>
                  <select id="ec-size" name="companySize" class="form-select">
                    <option value="">-- Chọn quy mô --</option>
                    ${y}
                  </select>
                  <span class="form-error" data-error-for="companySize"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-contact-email">Email liên hệ tuyển dụng</label>
                  <input
                    id="ec-contact-email"
                    name="contactEmail"
                    type="email"
                    class="form-control"
                    value="${e(n.contactEmail||"")}"
                  />
                  <span class="form-error" data-error-for="contactEmail"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-contact-phone">Số điện thoại liên hệ</label>
                  <input
                    id="ec-contact-phone"
                    name="contactPhone"
                    type="tel"
                    class="form-control"
                    value="${e(n.contactPhone||"")}"
                  />
                  <span class="form-error" data-error-for="contactPhone"></span>
                </div>
              </div>

              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="ec-address">Địa chỉ trụ sở</label>
                  <input
                    id="ec-address"
                    name="address"
                    type="text"
                    class="form-control"
                    value="${e(n.address||"")}"
                  />
                  <span class="form-error" data-error-for="address"></span>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ec-website">Website</label>
                  <input
                    id="ec-website"
                    name="website"
                    type="url"
                    class="form-control"
                    placeholder="https://company.vn"
                    value="${e(n.website||"")}"
                  />
                  <span class="form-error" data-error-for="website"></span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="ec-desc">Giới thiệu doanh nghiệp</label>
                <textarea
                  id="ec-desc"
                  name="description"
                  class="form-textarea"
                  placeholder="Mô tả về sản phẩm, văn hóa làm việc, phúc lợi nổi bật..."
                >${e(n.description||"")}</textarea>
                <span class="form-error" data-error-for="description"></span>
              </div>

              <div class="flex items-center justify-end gap-2 mt-4">
                <button type="submit" class="btn btn-primary" data-company-submit>
                  ${m("save","icon-sm")}
                  <span>Lưu hồ sơ doanh nghiệp</span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    `},b=async()=>{if($){$.innerHTML=j({variant:"cards",count:2});try{const{data:p}=await D.get("/employer/company");if(i)return;n=p,v()}catch(p){if(i)return;$.innerHTML=Z({title:"Không thể tải hồ sơ doanh nghiệp",message:(p==null?void 0:p.message)||"Đã xảy ra lỗi kết nối máy chủ.",retryAction:"retry-company"})}}},g=p=>{var T;const f=(T=p.files)==null?void 0:T[0];if(!f)return;if(!kn.includes(f.type)){N.error("Chỉ chấp nhận định dạng ảnh JPG, PNG hoặc WebP."),p.value="";return}if(f.size>xn){N.error("Kích thước logo không được vượt quá 3MB."),p.value="";return}d(),l=f,s=URL.createObjectURL(f);const E=c==null?void 0:c.querySelector("[data-logo-preview]");E&&(E.innerHTML=`<img src="${e(s)}" alt="Xem trước logo doanh nghiệp" />`),N.info('Đã xem trước logo mới. Bấm "Lưu hồ sơ doanh nghiệp" để tải lên.')},o=async p=>{lt(p);const f=p.querySelector("[data-form-alert]");f&&(f.innerHTML="");const E=new FormData(p),T=String(E.get("industryId")||"").trim(),y={companyName:String(E.get("companyName")||"").trim(),taxCode:String(E.get("taxCode")||"").trim(),representative:String(E.get("representative")||"").trim()||null,industryId:T?Number(T):null,companySize:String(E.get("companySize")||"").trim()||null,contactEmail:String(E.get("contactEmail")||"").trim()||null,contactPhone:String(E.get("contactPhone")||"").trim()||null,address:String(E.get("address")||"").trim()||null,website:String(E.get("website")||"").trim()||null,description:String(E.get("description")||"").trim()||null},w={};if(y.companyName||(w.companyName="Vui lòng nhập tên doanh nghiệp."),y.taxCode?/^[0-9A-Za-z-]{10,20}$/.test(y.taxCode)||(w.taxCode="Mã số thuế phải từ 10 đến 20 ký tự."):w.taxCode="Vui lòng nhập mã số thuế.",y.contactEmail&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(y.contactEmail)&&(w.contactEmail="Email liên hệ không hợp lệ."),y.contactPhone&&!/^[0-9]{9,15}$/.test(y.contactPhone)&&(w.contactPhone="Số điện thoại liên hệ phải gồm từ 9 đến 15 chữ số."),Object.keys(w).length>0){W(p,w);return}const C=n==null?void 0:n.taxCode,P=p.querySelector("[data-company-submit]");J(P,!0,"Đang lưu...");try{const{data:M}=await D.put("/employer/company",y);let q=M;if(l){const K=new FormData;K.append("file",l);const{data:B}=await D.post("/employer/company/logo",K);q=B,l=null,d()}n=q,ke({companyName:q.companyName,fullName:q.representative||q.companyName,verificationStatus:q.verificationStatus}),C&&C!==q.taxCode?N.warning("Đã cập nhật hồ sơ. Do Mã số thuế thay đổi, trạng thái xác minh đã chuyển về Chờ duyệt."):N.success("Cập nhật hồ sơ doanh nghiệp thành công."),v()}catch(M){M instanceof dt&&M.errors&&W(p,M.errors),f&&(f.innerHTML=`
          <div class="form-alert form-alert-error" role="alert">
            ${m("alertCircle","icon-sm")}
            <span>${e((M==null?void 0:M.message)||"Cập nhật hồ sơ doanh nghiệp thất bại.")}</span>
          </div>
        `)}finally{J(P,!1)}},r=_(c,"click",'[data-action="retry-company"]',()=>{b()}),u=p=>{const f=p.target;f instanceof HTMLInputElement&&f.hasAttribute("data-logo-input")&&g(f)},h=p=>{const f=p.target;f instanceof HTMLFormElement&&f.hasAttribute("data-employer-company-form")&&(p.preventDefault(),o(f))};return c==null||c.addEventListener("change",u),c==null||c.addEventListener("submit",h),b(),()=>{i=!0,d(),r(),c==null||c.removeEventListener("change",u),c==null||c.removeEventListener("submit",h),x()}}function Pe(t){if(!t||t.totalPages<=1)return t&&typeof t.totalElements=="number"?`<div class="table-footer"><span class="text-sm text-muted">Tổng cộng <strong>${e(t.totalElements)}</strong> bản ghi</span></div>`:"";const{page:a=0,totalPages:n=1,totalElements:l=0,size:s=10}=t,i=l===0?0:a*s+1,d=Math.min((a+1)*s,l),c=[],x=5;let k=Math.max(0,a-Math.floor(x/2)),$=Math.min(n-1,k+x-1);k=Math.max(0,$-x+1);for(let v=k;v<=$;v+=1)c.push(v);return`
    <div class="table-footer">
      <span class="text-sm text-muted">
        Hiển thị <strong>${i}–${d}</strong> trên <strong>${e(l)}</strong> bản ghi
      </span>
      <nav class="pagination" aria-label="Phân trang">
        <button
          type="button"
          class="page-btn"
          data-page="${a-1}"
          ${a<=0?"disabled":""}
          aria-label="Trang trước"
        >
          ${m("chevronLeft","icon-sm")}
        </button>
        ${c.map(v=>`
          <button
            type="button"
            class="page-btn ${v===a?"is-active":""}"
            data-page="${v}"
            ${v===a?'aria-current="page"':""}
          >
            ${v+1}
          </button>
        `).join("")}
        <button
          type="button"
          class="page-btn"
          data-page="${a+1}"
          ${a>=n-1?"disabled":""}
          aria-label="Trang tiếp"
        >
          ${m("chevronRight","icon-sm")}
        </button>
      </nav>
    </div>
  `}const Bt=new WeakMap;function ft(t={},a){const n=typeof Element<"u"&&t instanceof Element,l=n?t:null,s=n?a||{}:t||{},{columns:i=[],rows:d=[],loading:c=!1,error:x=null,empty:k={},emptyIconName:$="",emptyTitle:v="",emptyDescription:b="",emptyCtaLabel:g="",emptyCtaAction:o="",pagination:r=null}=s,u={iconName:k.iconName||$||"inbox",title:k.title||v||"Không có dữ liệu phù hợp",description:k.description||b||"Thử thay đổi bộ lọc hoặc thêm mới dữ liệu.",ctaLabel:k.ctaLabel||g||"",ctaAction:k.ctaAction||o||""};let h;if(c)h=j({variant:"table",count:5});else if(x)h=Z({message:x,retryAction:"table-retry"});else if(!d||d.length===0)h=mt(u);else{const p=f=>f==="right"?"table-cell-right":f==="center"?"table-cell-center":"";h=`
      <div class="table-card">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                ${i.map(f=>`<th class="${p(f.align)}" scope="col">${e(f.label)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${d.map(f=>`
                <tr>
                  ${i.map(E=>{const T=typeof E.render=="function"?E.render(f):e(f[E.key]??"—");return`<td class="${p(E.align)}">${T}</td>`}).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${r?Pe(r):""}
      </div>
    `}if(l){const p=Bt.get(l);if(typeof p=="function"&&(p(),Bt.delete(l)),l.innerHTML=h,r&&typeof r.onPageChange=="function"){const f=Ve(l,r.onPageChange);Bt.set(l,f)}}return h}function Ve(t,a){const n=l=>{const s=l.target instanceof Element?l.target.closest("[data-page]"):null;if(!s||s.hasAttribute("disabled"))return;const i=Number(s.getAttribute("data-page"));!Number.isNaN(i)&&i>=0&&a(i)};return t.addEventListener("click",n),()=>t.removeEventListener("click",n)}const Cn={DRAFT:{label:"Bản nháp",cls:"badge-slate"},PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"}},Ln=["Không yêu cầu","Dưới 1 năm","1-2 năm","2-3 năm","3-5 năm","Trên 5 năm"];function Sn(){const t=new Date,a=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),l=String(t.getDate()).padStart(2,"0");return`${a}-${n}-${l}`}function Nn(t){const a=Cn[t.status]||{label:t.status,cls:"badge-slate"};return`
    <div class="flex items-center gap-1 flex-wrap">
      <span class="badge ${e(a.cls)}">${e(a.label)}</span>
      ${t.expired&&t.status==="APPROVED"?`<span class="badge badge-red">${m("clock","icon-sm")}<span>Quá hạn</span></span>`:""}
    </div>
  `}function Lt(t,{valueKey:a="name",labelKey:n="name",selected:l="",placeholder:s="Chọn..."}={}){const i=[`<option value="">${e(s)}</option>`];let d=!1;return(t||[]).forEach(c=>{const x=typeof c=="string"?c:String(c[a]??""),k=typeof c=="string"?c:String(c[n]??""),$=String(l??"")===x;$&&(d=!0),i.push(`<option value="${e(x)}"${$?" selected":""}>${e(k)}</option>`)}),l&&!d&&i.push(`<option value="${e(l)}" selected>${e(l)}</option>`),i.join("")}function Dt({job:t=null,categories:a=null,onSaved:n}={}){const l=!!t,s=l&&t.status==="APPROVED";let i=!1,d="draft";const c=Sn(),x=(t==null?void 0:t.deadline)||c,k=new st({title:l?"Chỉnh sửa Tin tuyển dụng":"Đăng tin tuyển dụng mới",size:"lg",content:`
      ${s?`
            <div class="form-alert form-alert-warning mb-4" role="status">
              ${m("alertTriangle","icon-sm")}
              <span>
                Tin tuyển dụng này đang ở trạng thái <strong>Đang tuyển (APPROVED)</strong>.
                Khi lưu chỉnh sửa, tin sẽ tự động chuyển về <strong>Chờ duyệt (PENDING)</strong> để Quản trị viên kiểm duyệt lại.
              </span>
            </div>
          `:""}

      ${l&&t.moderationReason&&(t.status==="REJECTED"||t.status==="HIDDEN")?`
            <div class="form-alert form-alert-error mb-4" role="alert">
              ${m("alertCircle","icon-sm")}
              <span>
                <strong>Lý do ${t.status==="REJECTED"?"từ chối":"ẩn tin"}:</strong> ${e(t.moderationReason)}
              </span>
            </div>
          `:""}

      <div id="emp-job-form-alert" class="hidden"></div>

      <form id="employer-job-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="ej-title">Tiêu đề tin tuyển dụng <span class="required">*</span></label>
          <input
            type="text"
            id="ej-title"
            name="title"
            class="form-control"
            maxlength="200"
            value="${e((t==null?void 0:t.title)||"")}"
            placeholder="VD: Senior Java Spring Boot Developer"
            required
          />
          <div class="form-error hidden" data-error-for="title"></div>
        </div>

        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="ej-industry">Ngành nghề</label>
            <select id="ej-industry" name="industryId" class="form-select">
              ${Lt((a==null?void 0:a.industries)||[],{valueKey:"id",labelKey:"name",selected:(t==null?void 0:t.industryId)??"",placeholder:"-- Chọn ngành nghề --"})}
            </select>
            <div class="form-error hidden" data-error-for="industryId"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-location">Địa điểm làm việc <span class="required">*</span></label>
            <select id="ej-location" name="location" class="form-select" required>
              ${Lt((a==null?void 0:a.locations)||[],{valueKey:"name",labelKey:"name",selected:(t==null?void 0:t.location)||"",placeholder:"-- Chọn địa điểm --"})}
            </select>
            <div class="form-error hidden" data-error-for="location"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-work-type">Hình thức làm việc <span class="required">*</span></label>
            <select id="ej-work-type" name="workType" class="form-select" required>
              ${Lt((a==null?void 0:a.workTypes)||[],{valueKey:"name",labelKey:"name",selected:(t==null?void 0:t.workType)||"",placeholder:"-- Chọn hình thức --"})}
            </select>
            <div class="form-error hidden" data-error-for="workType"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-level">Cấp bậc <span class="required">*</span></label>
            <select id="ej-level" name="level" class="form-select" required>
              ${Lt((a==null?void 0:a.levels)||[],{valueKey:"name",labelKey:"name",selected:(t==null?void 0:t.level)||"",placeholder:"-- Chọn cấp bậc --"})}
            </select>
            <div class="form-error hidden" data-error-for="level"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-exp">Kinh nghiệm yêu cầu</label>
            <select id="ej-exp" name="experienceReq" class="form-select">
              ${Lt(Ln,{selected:(t==null?void 0:t.experienceReq)||"",placeholder:"-- Chọn kinh nghiệm --"})}
            </select>
            <div class="form-error hidden" data-error-for="experienceReq"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-quantity">Số lượng tuyển <span class="required">*</span></label>
            <input
              type="number"
              id="ej-quantity"
              name="quantity"
              class="form-control"
              min="1"
              step="1"
              value="${e((t==null?void 0:t.quantity)??1)}"
              required
            />
            <div class="form-error hidden" data-error-for="quantity"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-salary-min">Lương tối thiểu (VNĐ) <span class="required">*</span></label>
            <input
              type="number"
              id="ej-salary-min"
              name="salaryMin"
              class="form-control"
              min="1"
              step="500000"
              value="${e((t==null?void 0:t.salaryMin)!=null?Number(t.salaryMin):"")}"
              placeholder="VD: 15000000"
              required
            />
            <div class="form-error hidden" data-error-for="salaryMin"></div>
          </div>

          <div class="form-group">
            <label class="form-label" for="ej-salary-max">Lương tối đa (VNĐ) <span class="required">*</span></label>
            <input
              type="number"
              id="ej-salary-max"
              name="salaryMax"
              class="form-control"
              min="1"
              step="500000"
              value="${e((t==null?void 0:t.salaryMax)!=null?Number(t.salaryMax):"")}"
              placeholder="VD: 25000000"
              required
            />
            <div class="form-error hidden" data-error-for="salaryMax"></div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-deadline">Hạn nộp hồ sơ <span class="required">*</span></label>
          <input
            type="date"
            id="ej-deadline"
            name="deadline"
            class="form-control"
            min="${e(c)}"
            value="${e(x)}"
            required
          />
          <div class="form-error hidden" data-error-for="deadline"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-description">Mô tả công việc <span class="required">*</span></label>
          <textarea
            id="ej-description"
            name="description"
            class="form-textarea"
            rows="4"
            placeholder="Mô tả trách nhiệm, công việc chính và dự án ứng viên sẽ tham gia..."
            required
          >${e((t==null?void 0:t.description)||"")}</textarea>
          <div class="form-error hidden" data-error-for="description"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="ej-requirements">Yêu cầu ứng viên <span class="required">*</span></label>
          <textarea
            id="ej-requirements"
            name="requirements"
            class="form-textarea"
            rows="4"
            placeholder="Liệt kê kỹ năng chuyên môn, kinh nghiệm, bằng cấp yêu cầu..."
            required
          >${e((t==null?void 0:t.requirements)||"")}</textarea>
          <div class="form-error hidden" data-error-for="requirements"></div>
        </div>

        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="ej-benefits">Quyền lợi được hưởng</label>
          <textarea
            id="ej-benefits"
            name="benefits"
            class="form-textarea"
            rows="3"
            placeholder="Thưởng, bảo hiểm, chế độ đào tạo, làm việc linh hoạt..."
          >${e((t==null?void 0:t.benefits)||"")}</textarea>
          <div class="form-error hidden" data-error-for="benefits"></div>
        </div>
      </form>
    `,footer:`
      <div class="job-detail-footer-actions">
        <button type="button" class="btn btn-secondary" data-modal-close>Hủy</button>
        ${s?"":`<button type="button" class="btn btn-soft" data-ej-submit="draft">
                ${m("save","icon-sm")}
                <span>Lưu nháp</span>
              </button>`}
        <button type="button" class="btn btn-primary" data-ej-submit="review">
          ${m("send","icon-sm")}
          <span>${s?"Lưu & Gửi duyệt lại":"Gửi duyệt tin"}</span>
        </button>
      </div>
    `}).open(),$=k.dialogEl,v=$==null?void 0:$.querySelector("#employer-job-form"),b=$==null?void 0:$.querySelector("#emp-job-form-alert"),g=u=>{$==null||$.querySelectorAll("[data-ej-submit]").forEach(h=>{h.disabled=u})},o=u=>{b&&(b.className="form-alert form-alert-error",b.innerHTML=`${m("alertCircle","icon-sm")}<span>${e(u)}</span>`)},r=async u=>{if(!v||i)return;d=u,lt(v),b&&(b.className="hidden",b.innerHTML="");const h=new FormData(v),p=String(h.get("title")||"").trim(),f=String(h.get("industryId")||"").trim(),E=String(h.get("location")||"").trim(),T=String(h.get("workType")||"").trim(),y=String(h.get("level")||"").trim(),w=String(h.get("experienceReq")||"").trim(),C=Number(h.get("quantity")),P=Number(h.get("salaryMin")),M=Number(h.get("salaryMax")),q=String(h.get("deadline")||"").trim(),K=String(h.get("description")||"").trim(),B=String(h.get("requirements")||"").trim(),A=String(h.get("benefits")||"").trim(),L={};if(p||(L.title="Vui lòng nhập tiêu đề tin tuyển dụng."),E||(L.location="Vui lòng chọn địa điểm làm việc."),T||(L.workType="Vui lòng chọn hình thức làm việc."),y||(L.level="Vui lòng chọn cấp bậc."),(!Number.isInteger(C)||C<=0)&&(L.quantity="Số lượng tuyển phải lớn hơn 0."),(!Number.isFinite(P)||P<=0)&&(L.salaryMin="Mức lương tối thiểu phải lớn hơn 0."),!Number.isFinite(M)||M<=0?L.salaryMax="Mức lương tối đa phải lớn hơn 0.":Number.isFinite(P)&&M<P&&(L.salaryMax="Mức lương tối đa phải lớn hơn hoặc bằng mức lương tối thiểu."),q?q<c&&(L.deadline="Hạn nộp hồ sơ phải từ ngày hôm nay trở đi."):L.deadline="Vui lòng chọn hạn nộp hồ sơ.",K||(L.description="Vui lòng nhập mô tả công việc."),B||(L.requirements="Vui lòng nhập yêu cầu ứng viên."),Object.keys(L).length>0){W(v,L);return}const U={title:p,industryId:f?Number(f):null,location:E,workType:T,level:y,experienceReq:w||null,quantity:C,salaryMin:P,salaryMax:M,description:K,requirements:B,benefits:A||null,deadline:q,submitForReview:d==="review"};i=!0,g(!0);try{const F=l?await D.put(`/employer/jobs/${encodeURIComponent(t.id)}`,U):await D.post("/employer/jobs",U);N.success((F==null?void 0:F.message)||(l?"Đã cập nhật tin tuyển dụng.":"Đã tạo tin tuyển dụng.")),k.close(),typeof n=="function"&&n(F==null?void 0:F.data)}catch(F){i=!1,g(!1),F instanceof dt&&F.errors&&W(v,F.errors),o((F==null?void 0:F.message)||"Không thể lưu tin tuyển dụng. Vui lòng thử lại.")}};$&&_($,"click","[data-ej-submit]",(u,h)=>{const p=h.getAttribute("data-ej-submit")||"draft";r(p)})}function An({appRoot:t,navigate:a}){var B;let n=!1,l=[],s=null,i=((B=tt().user)==null?void 0:B.verificationStatus)||"PENDING",d="",c="ALL",x=null,k=!0;const{mainEl:$,cleanup:v}=ut(t,{workspaceType:S.EMPLOYER,pageTitle:"Quản lý Tin tuyển dụng",activePath:"/employer/jobs",onNavigate:A=>a(A),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý Tin tuyển dụng</h1>
          <p class="page-header-subtitle">
            Tạo mới, lưu nháp, gửi kiểm duyệt, chỉnh sửa hoặc đóng tin tuyển dụng của doanh nghiệp.
          </p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-create-job" data-emp-job-action="create">
          ${m("plus","icon-sm")}
          <span>Đăng tin mới</span>
        </button>
      </section>

      <div id="emp-verification-banner"></div>

      <section class="emp-kpi-grid mb-6" id="emp-jobs-kpis">
        <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">—</div></div>
        <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value">—</div></div>
      </section>

      <section class="card mb-4">
        <div class="card-body">
          <div class="saved-filter-bar">
            <div class="search-input-wrap" style="flex: 1; min-width: 220px;">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="emp-jobs-search"
                class="form-control"
                placeholder="Tìm theo tiêu đề tin, địa điểm, ngành nghề..."
                aria-label="Tìm kiếm tin tuyển dụng"
              />
            </div>

            <select id="emp-jobs-status-filter" class="form-select" style="width: auto; min-width: 190px;" aria-label="Lọc trạng thái tin">
              <option value="ALL">Tất cả trạng thái</option>
              <option value="DRAFT">Bản nháp</option>
              <option value="PENDING">Chờ duyệt</option>
              <option value="APPROVED">Đang tuyển</option>
              <option value="REJECTED">Bị từ chối</option>
              <option value="HIDDEN">Đang ẩn</option>
              <option value="CLOSED">Đã đóng</option>
            </select>
          </div>
        </div>
      </section>

      <section id="emp-jobs-table-container">
        ${j({variant:"table",count:5})}
      </section>
    `}),b=H("#emp-verification-banner",$),g=H("#emp-jobs-kpis",$),o=H("#emp-jobs-search",$),r=H("#emp-jobs-status-filter",$),u=H("#emp-jobs-table-container",$),h=H("#btn-create-job",$),p=()=>{const A=i==="VERIFIED";if(h&&(h.disabled=!A,h.title=A?"Đăng tin tuyển dụng mới":"Tài khoản doanh nghiệp cần được Quản trị viên xác minh trước khi đăng tin."),!!b){if(A){b.innerHTML="";return}b.innerHTML=`
      <div class="form-alert ${i==="REJECTED"?"form-alert-error":"form-alert-warning"} mb-6">
        ${m("alertTriangle","icon-sm")}
        <div class="flex items-center justify-between gap-3 flex-wrap" style="flex: 1;">
          <span>
            Hồ sơ doanh nghiệp hiện ở trạng thái <strong>${e(i)}</strong>.
            Bạn chỉ có thể tạo hoặc gửi duyệt tin tuyển dụng sau khi được Quản trị viên xác minh.
          </span>
          <button type="button" class="btn btn-secondary btn-sm" data-emp-job-nav="/employer/company">
            Xem hồ sơ doanh nghiệp
          </button>
        </div>
      </div>
    `}},f=()=>{if(!g)return;const A=l.length,L=l.filter(nt=>nt.status==="APPROVED").length,U=l.filter(nt=>nt.status==="PENDING").length,F=l.filter(nt=>nt.status==="DRAFT").length,rt=l.reduce((nt,R)=>nt+(Number(R.applicationCount)||0),0);g.innerHTML=`
      <div class="stat-card"><div class="text-xs text-muted">Tổng tin</div><div class="stat-card-value">${e(A)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Đang tuyển</div><div class="stat-card-value" style="color: var(--green);">${e(L)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Chờ duyệt</div><div class="stat-card-value" style="color: var(--amber);">${e(U)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Bản nháp</div><div class="stat-card-value">${e(F)}</div></div>
      <div class="stat-card"><div class="text-xs text-muted">Tổng hồ sơ nộp</div><div class="stat-card-value" style="color: var(--pr);">${e(rt)}</div></div>
    `},E=()=>{const A=d.trim().toLowerCase();return l.filter(L=>c!=="ALL"&&L.status!==c?!1:A?[L.title,L.location,L.industryName,L.level,L.workType].filter(Boolean).join(" ").toLowerCase().includes(A):!0)},T=()=>{if(!u)return;const A=E();u.innerHTML=ft({loading:k,error:x,rows:A,empty:{iconName:"briefcase",title:l.length===0?"Chưa có tin tuyển dụng nào":"Không có tin tuyển dụng khớp bộ lọc",description:l.length===0?"Tạo tin tuyển dụng đầu tiên để tiếp cận hàng nghìn ứng viên tiềm năng trên JobWeb.":"Thử thay đổi từ khóa tìm kiếm hoặc chọn trạng thái khác.",ctaLabel:l.length===0&&i==="VERIFIED"?"Đăng tin mới":"",ctaAction:l.length===0&&i==="VERIFIED"?"create-job-empty":""},columns:[{key:"title",label:"Tin tuyển dụng",render:L=>`
            <div style="min-width: 240px;">
              <button
                type="button"
                class="job-card-title-btn"
                data-emp-job-action="preview"
                data-job-id="${e(L.id)}"
              >
                ${e(L.title)}
              </button>
              <div class="text-xs text-muted mt-1 flex items-center gap-2 flex-wrap">
                <span>${e(L.location)}</span>
                <span>·</span>
                <span>${e(L.workType)}</span>
                <span>·</span>
                <span style="color: var(--pr); font-weight: 600;">${e(vt(L.salaryMin,L.salaryMax))}</span>
              </div>
              ${L.moderationReason&&(L.status==="REJECTED"||L.status==="HIDDEN")?`<div class="emp-moderation-reason mt-2">
                      ${m("alertCircle","icon-sm")}
                      <span><strong>Lý do:</strong> ${e(L.moderationReason)}</span>
                    </div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:L=>Nn(L)},{key:"deadline",label:"Hạn nộp",render:L=>`<span class="text-sm">${e(ct(L.deadline))}</span>`},{key:"metrics",label:"Lượt xem / Hồ sơ",align:"center",render:L=>`
            <div class="flex items-center justify-center gap-3 text-xs">
              <span class="badge badge-slate" title="Lượt xem">
                ${m("eye","icon-sm")}
                <span>${e(L.viewCount)}</span>
              </span>
              <span class="badge badge-blue" title="Hồ sơ đã nộp">
                ${m("users","icon-sm")}
                <span>${e(L.applicationCount)}</span>
              </span>
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:L=>{const U=i==="VERIFIED"&&(L.status==="DRAFT"||L.status==="REJECTED"),F=L.status==="APPROVED"||L.status==="PENDING"||L.status==="HIDDEN";return`
              <div class="flex items-center justify-end gap-1 flex-wrap">
                ${U?`<button
                        type="button"
                        class="btn btn-primary btn-sm"
                        data-emp-job-action="submit-review"
                        data-job-id="${e(L.id)}"
                        title="Gửi Quản trị viên duyệt tin"
                      >
                        ${m("send","icon-sm")}
                        <span>Gửi duyệt</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  data-emp-job-action="edit"
                  data-job-id="${e(L.id)}"
                >
                  ${m("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${F?`<button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        data-emp-job-action="close"
                        data-job-id="${e(L.id)}"
                      >
                        ${m("lock","icon-sm")}
                        <span>Đóng tin</span>
                      </button>`:""}
                <button
                  type="button"
                  class="btn btn-ghost btn-sm"
                  style="color: var(--red);"
                  data-emp-job-action="delete"
                  data-job-id="${e(L.id)}"
                  title="Xóa tin tuyển dụng"
                >
                  ${m("trash","icon-sm")}
                  <span>Xóa</span>
                </button>
              </div>
            `}}]})},y=async()=>{var A;k=!0,x=null,T();try{const[L,U,F]=await Promise.all([D.get("/employer/jobs"),s?Promise.resolve({data:s}):D.get("/categories").catch(()=>({data:null})),D.get("/employer/company").catch(()=>({data:null}))]);if(n)return;l=Array.isArray(L.data)?L.data:[],U!=null&&U.data&&(s=U.data),(A=F==null?void 0:F.data)!=null&&A.verificationStatus&&(i=F.data.verificationStatus),k=!1,p(),f(),T()}catch(L){if(n)return;k=!1,x=(L==null?void 0:L.message)||"Không thể tải danh sách tin tuyển dụng.",T()}},w=async A=>{if(A.expired){N.warning("Tin đã quá hạn nộp hồ sơ. Vui lòng cập nhật hạn nộp mới trước khi gửi duyệt."),Dt({job:A,categories:s,onSaved:()=>y()});return}try{const L=await D.put(`/employer/jobs/${encodeURIComponent(A.id)}`,{title:A.title,industryId:A.industryId,location:A.location,workType:A.workType,level:A.level,experienceReq:A.experienceReq,quantity:A.quantity,salaryMin:A.salaryMin,salaryMax:A.salaryMax,description:A.description,requirements:A.requirements,benefits:A.benefits,deadline:A.deadline,submitForReview:!0});N.success((L==null?void 0:L.message)||"Đã gửi tin tuyển dụng chờ kiểm duyệt."),y()}catch(L){N.error((L==null?void 0:L.message)||"Không thể gửi duyệt tin tuyển dụng.")}},C=async A=>{if(await pt({title:"Đóng tin tuyển dụng?",message:`Tin "${A.title}" sẽ chuyển sang trạng thái Đã đóng (CLOSED) và ngừng hiển thị trên cổng tìm kiếm. Bạn có chắc chắn muốn đóng?`,confirmLabel:"Đóng tin",variant:"primary"}))try{const U=await D.patch(`/employer/jobs/${encodeURIComponent(A.id)}/close`);N.success((U==null?void 0:U.message)||"Đã đóng tin tuyển dụng."),y()}catch(U){N.error((U==null?void 0:U.message)||"Không thể đóng tin tuyển dụng.")}},P=async A=>{const L=Number(A.applicationCount)>0;if(await pt({title:L?"Đóng tin có hồ sơ ứng tuyển?":"Xóa tin tuyển dụng?",message:L?`Tin "${A.title}" đã có ${A.applicationCount} hồ sơ ứng tuyển. Để bảo toàn dữ liệu ứng viên, hệ thống sẽ tự động chuyển tin sang trạng thái Đã đóng (CLOSED) thay vì xóa.`:`Tin "${A.title}" chưa có hồ sơ ứng tuyển và sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày). Bạn có chắc chắn?`,confirmLabel:L?"Chuyển sang Đã đóng":"Chuyển vào Thùng rác",variant:L?"primary":"danger"}))try{const F=await D.delete(`/employer/jobs/${encodeURIComponent(A.id)}`);N.success((F==null?void 0:F.message)||"Thao tác thành công."),y()}catch(F){N.error((F==null?void 0:F.message)||"Không thể xóa tin tuyển dụng.")}},M=A=>{var L;d=((L=A.target)==null?void 0:L.value)||"",T()},q=A=>{var L;c=((L=A.target)==null?void 0:L.value)||"ALL",T()};o==null||o.addEventListener("input",M),r==null||r.addEventListener("change",q);const K=_($,"click","[data-emp-job-action], [data-emp-job-nav], [data-action]",(A,L)=>{const U=L.getAttribute("data-emp-job-nav");if(U){a(U);return}const F=L.getAttribute("data-action");if(F==="table-retry"){y();return}if(F==="create-job-empty"){Dt({categories:s,onSaved:()=>y()});return}const rt=L.getAttribute("data-emp-job-action");if(rt==="create"){if(i!=="VERIFIED"){N.warning("Hồ sơ doanh nghiệp chưa được xác minh. Vui lòng chờ Quản trị viên duyệt.");return}Dt({categories:s,onSaved:()=>y()});return}const nt=Number(L.getAttribute("data-job-id")),R=l.find(O=>O.id===nt);if(R){if(rt==="preview"){_t(R.id);return}if(rt==="edit"){Dt({job:R,categories:s,onSaved:()=>y()});return}if(rt==="submit-review"){w(R);return}if(rt==="close"){C(R);return}rt==="delete"&&P(R)}});return p(),y(),()=>{n=!0,o==null||o.removeEventListener("input",M),r==null||r.removeEventListener("change",q),K(),v()}}const de=[{value:"REVIEWING",label:"Đang xem xét (REVIEWING)"},{value:"ACCEPTED",label:"Hồ sơ phù hợp (ACCEPTED)"},{value:"INTERVIEW",label:"Hẹn phỏng vấn (INTERVIEW)"},{value:"REJECTED",label:"Từ chối hồ sơ (REJECTED)"}];function Mn(t,{onUpdated:a}={}){const n=t.status==="WITHDRAWN",l=de.some(r=>r.value===t.status)?t.status:"REVIEWING",s=t.cvSnapshot||{};let i=null;const d=new st({title:`Xử lý hồ sơ — ${t.seekerName||"Ứng viên"}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="card">
          <div class="card-body">
            <div class="flex items-start justify-between flex-wrap gap-3">
              <div>
                <div class="flex items-center gap-2 flex-wrap">
                  <strong style="font-size: 1rem;">${e(t.seekerName||"Ứng viên")}</strong>
                  ${Kt(t.status)}
                </div>
                <div class="text-sm text-muted mt-1">
                  Vị trí: <strong style="color: var(--tx);">${e(t.jobTitle)}</strong>
                </div>
                <div class="flex items-center gap-3 flex-wrap mt-2 text-xs text-muted">
                  ${t.seekerEmail?`<span class="inline-flex items-center gap-1">${m("mail","icon-sm")}<span>${e(t.seekerEmail)}</span></span>`:""}
                  ${t.seekerPhone?`<span class="inline-flex items-center gap-1">${m("phone","icon-sm")}<span>${e(t.seekerPhone)}</span></span>`:""}
                  <span class="inline-flex items-center gap-1">${m("clock","icon-sm")}<span>Nộp lúc: ${e(gt(t.createdAt))}</span></span>
                </div>
              </div>
              <button type="button" class="btn btn-soft btn-sm" data-ats-action="view-cv">
                ${m(s.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>${s.cvType==="UPLOAD"?"Tải tệp CV snapshot":"Xem CV snapshot (A4)"}</span>
              </button>
            </div>

            ${t.coverLetter?`
              <div class="mt-3 pt-3" style="border-top: 1px solid var(--bd);">
                <div class="text-xs font-semibold text-muted mb-1">Thư giới thiệu của ứng viên</div>
                <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.coverLetter)}</p>
              </div>
            `:""}
          </div>
        </div>

        ${Xt(t.interviewTime,t.interviewLocation)}

        ${n?`
          <div class="form-alert form-alert-warning">
            ${m("alertTriangle","icon-sm")}
            <span>Ứng viên đã chủ động rút hồ sơ này. Không thể thay đổi trạng thái xử lý.</span>
          </div>
        `:`
          <div class="card">
            <div class="card-body">
              <h4 style="margin: 0 0 0.75rem; font-size: 0.95rem;">Cập nhật trạng thái xử lý ATS</h4>
              <div id="ats-form-alert" class="hidden"></div>
              <form id="ats-status-form" novalidate>
                <div class="form-group">
                  <label class="form-label" for="ats-status">Trạng thái mới <span class="required">*</span></label>
                  <select id="ats-status" name="status" class="form-select" required>
                    ${de.map(r=>`<option value="${e(r.value)}"${r.value===l?" selected":""}>${e(r.label)}</option>`).join("")}
                  </select>
                  <div class="form-error hidden" data-error-for="status"></div>
                </div>

                <div id="ats-interview-fields" class="form-grid-2 ${l==="INTERVIEW"?"":"hidden"}">
                  <div class="form-group">
                    <label class="form-label" for="ats-interview-time">Thời gian phỏng vấn <span class="required">*</span></label>
                    <input
                      type="datetime-local"
                      id="ats-interview-time"
                      name="interviewTime"
                      class="form-control"
                      value="${e(bn(t.interviewTime))}"
                    />
                    <div class="form-error hidden" data-error-for="interviewTime"></div>
                  </div>
                  <div class="form-group">
                    <label class="form-label" for="ats-interview-location">Địa điểm / Link phỏng vấn <span class="required">*</span></label>
                    <input
                      type="text"
                      id="ats-interview-location"
                      name="interviewLocation"
                      class="form-control"
                      maxlength="255"
                      value="${e(t.interviewLocation||"")}"
                      placeholder="VD: Phòng họp A2 hoặc link Google Meet"
                    />
                    <div class="form-error hidden" data-error-for="interviewLocation"></div>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label" for="ats-feedback">
                    Phản hồi gửi tới ứng viên
                    <span id="ats-feedback-req" class="required ${l==="REJECTED"?"":"hidden"}">*</span>
                  </label>
                  <textarea
                    id="ats-feedback"
                    name="employerFeedback"
                    class="form-control"
                    rows="3"
                    maxlength="2000"
                    placeholder="Nhập nhận xét, hướng dẫn chuẩn bị phỏng vấn hoặc lý do từ chối..."
                  >${e(t.employerFeedback||"")}</textarea>
                  <div class="form-error hidden" data-error-for="employerFeedback"></div>
                </div>

                <div class="flex items-center justify-end gap-2 mt-3">
                  <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
                  <button type="submit" class="btn btn-primary btn-sm" data-ats-submit>
                    ${m("save","icon-sm")}
                    <span>Cập nhật &amp; Thông báo ứng viên</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        `}

        <div class="card">
          <div class="card-body">
            <h4 style="margin: 0 0 0.75rem; font-size: 0.95rem;">Timeline tiến trình hồ sơ</h4>
            ${De(t.histories)}
          </div>
        </div>
      </div>
    `,footer:n?'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>':"",onClose:()=>{i&&i()}}).open(),c=d.dialogEl;if(!c)return;i=_(c,"click",'[data-ats-action="view-cv"]',()=>{Wt(t.cvSnapshot)});const x=c.querySelector("#ats-status-form"),k=c.querySelector("#ats-status"),$=c.querySelector("#ats-interview-fields"),v=c.querySelector("#ats-feedback-req"),b=c.querySelector("#ats-form-alert"),g=c.querySelector("[data-ats-submit]"),o=()=>{const r=(k==null?void 0:k.value)||"";$==null||$.classList.toggle("hidden",r!=="INTERVIEW"),v==null||v.classList.toggle("hidden",r!=="REJECTED")};k==null||k.addEventListener("change",()=>{lt(x),o()}),x==null||x.addEventListener("submit",async r=>{var y,w,C,P,M,q;r.preventDefault(),lt(x),b&&(b.className="hidden",b.textContent="");const u=(k==null?void 0:k.value)||"",h=((w=(y=x.querySelector("#ats-interview-time"))==null?void 0:y.value)==null?void 0:w.trim())||"",p=((P=(C=x.querySelector("#ats-interview-location"))==null?void 0:C.value)==null?void 0:P.trim())||"",f=((q=(M=x.querySelector("#ats-feedback"))==null?void 0:M.value)==null?void 0:q.trim())||"",E={};if(u==="INTERVIEW"&&(h||(E.interviewTime="Vui lòng chọn thời gian phỏng vấn."),p||(E.interviewLocation="Vui lòng nhập địa điểm hoặc link phỏng vấn.")),u==="REJECTED"&&!f&&(E.employerFeedback="Vui lòng nhập lý do/phản hồi khi từ chối ứng viên."),Object.keys(E).length>0){W(x,E);return}const T={status:u,employerFeedback:f||null,interviewTime:u==="INTERVIEW"&&h?h:null,interviewLocation:u==="INTERVIEW"?p:null};J(g,!0,"Đang cập nhật...");try{const K=await D.patch(`/employer/applications/${t.id}/status`,T);N.success("Đã cập nhật trạng thái hồ sơ và gửi thông báo cho ứng viên."),d.close(),typeof a=="function"&&a(K==null?void 0:K.data)}catch(K){K instanceof dt&&K.fieldErrors&&Object.keys(K.fieldErrors).length>0?W(x,K.fieldErrors):b&&(b.className="form-alert form-alert-error mb-3",b.textContent=(K==null?void 0:K.message)||"Không thể cập nhật trạng thái hồ sơ.")}finally{J(g,!1)}})}function Dn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:l}=ut(t,{workspaceType:S.EMPLOYER,pageTitle:"Hồ sơ Ứng viên (ATS)",activePath:"/employer/candidates",onNavigate:y=>a(y),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Hồ sơ Ứng viên (ATS)</h1>
          <p class="page-header-subtitle">
            Tiếp nhận, xem CV snapshot, hẹn lịch phỏng vấn và gửi phản hồi trực tiếp cho ứng viên.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-cand-action="refresh">
          ${m("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="stat-grid mb-5" id="ats-kpi-grid"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="ats-search-input"
                class="form-control"
                placeholder="Tìm theo tên ứng viên, email, tiêu đề CV..."
              />
            </div>
            <select id="ats-job-filter" class="form-select ats-filter-select">
              <option value="">Tất cả tin tuyển dụng</option>
            </select>
            <select id="ats-status-filter" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái</option>
              ${Ut.map(y=>`<option value="${e(y)}">${e(Ot[y].label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="ats-table-wrap">
        ${j(5)}
      </div>
    `}),s=H("#ats-kpi-grid",n),i=H("#ats-search-input",n),d=H("#ats-job-filter",n),c=H("#ats-status-filter",n),x=H("#ats-table-wrap",n);let k=[],$=[],v="",b="",g="";const o=()=>{if(!s)return;const y=$.length,w=$.filter(q=>q.status==="SUBMITTED"||q.status==="REVIEWING").length,C=$.filter(q=>q.status==="INTERVIEW").length,P=$.filter(q=>q.status==="ACCEPTED").length,M=[{label:"Tổng hồ sơ",value:y,iconName:"users"},{label:"Chờ xử lý / Xem xét",value:w,iconName:"clock"},{label:"Đã hẹn phỏng vấn",value:C,iconName:"calendar"},{label:"Đánh giá phù hợp",value:P,iconName:"checkCircle"}];s.innerHTML=M.map(q=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${e(q.label)}</span>
            <span class="stat-card-icon">${m(q.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${e(q.value)}</div>
        </div>
      `).join("")},r=()=>{if(!x)return;const y=v.trim().toLowerCase(),w=$.filter(C=>y?(C.seekerName||"").toLowerCase().includes(y)||(C.seekerEmail||"").toLowerCase().includes(y)||(C.cvTitle||"").toLowerCase().includes(y)||(C.jobTitle||"").toLowerCase().includes(y):!0);ft(x,{columns:[{key:"seekerName",label:"Ứng viên",render:C=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(C.seekerName||"Ứng viên")}</div>
              <div class="text-xs text-muted">${e(C.seekerEmail||"")} ${C.seekerPhone?`· ${e(C.seekerPhone)}`:""}</div>
            </div>
          `},{key:"jobTitle",label:"Vị trí ứng tuyển",render:C=>`
            <div>
              <div class="font-medium">${e(C.jobTitle)}</div>
              <div class="text-xs text-muted">CV: ${e(C.cvTitle||"CV ứng tuyển")}</div>
            </div>
          `},{key:"createdAt",label:"Ngày nộp",render:C=>`<span class="text-sm text-muted">${e(gt(C.createdAt))}</span>`},{key:"status",label:"Trạng thái",render:C=>`
            <div class="flex-col gap-1">
              ${Kt(C.status)}
              ${C.status==="INTERVIEW"&&C.interviewTime?`<span class="text-xs text-muted">${e(gt(C.interviewTime))}</span>`:""}
            </div>
          `},{key:"actions",label:"Thao tác",align:"right",render:C=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-soft btn-sm"
                data-cand-action="view-cv"
                data-id="${e(C.id)}"
              >
                ${m(C.cvType==="UPLOAD"?"download":"eye","icon-sm")}
                <span>Xem CV</span>
              </button>
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-cand-action="process"
                data-id="${e(C.id)}"
              >
                ${m("edit","icon-sm")}
                <span>Xử lý</span>
              </button>
            </div>
          `}],rows:w,emptyTitle:"Chưa có hồ sơ ứng tuyển nào",emptyDescription:b||g||y?"Không tìm thấy hồ sơ nào khớp bộ lọc hiện tại.":"Khi ứng viên nộp hồ sơ vào các tin tuyển dụng của bạn, danh sách sẽ hiển thị tại đây."})},u=async()=>{x&&(x.innerHTML=j(5));try{const y=new URLSearchParams;b&&y.set("jobId",b),g&&y.set("status",g);const w=y.toString()?`?${y.toString()}`:"",C=await D.get(`/employer/applications${w}`);$=Array.isArray(C==null?void 0:C.data)?C.data:[],o(),r()}catch(y){x&&(x.innerHTML=Z({title:"Không thể tải danh sách hồ sơ ứng viên",message:(y==null?void 0:y.message)||"Vui lòng thử lại sau.",retryAttr:'data-cand-action="refresh"'}))}},h=async()=>{try{const y=await D.get("/employer/jobs");k=Array.isArray(y==null?void 0:y.data)?y.data:[],d&&(d.innerHTML=['<option value="">Tất cả tin tuyển dụng</option>',...k.map(w=>`<option value="${e(w.id)}">${e(w.title)} (${e(w.applicationCount??0)})</option>`)].join(""))}catch{}},p=()=>{v=(i==null?void 0:i.value)||"",r()},f=()=>{b=(d==null?void 0:d.value)||"",u()},E=()=>{g=(c==null?void 0:c.value)||"",u()};i==null||i.addEventListener("input",p),d==null||d.addEventListener("change",f),c==null||c.addEventListener("change",E);const T=_(n,"click","[data-cand-action]",(y,w)=>{const C=w.getAttribute("data-cand-action");if(C==="refresh"){u();return}const P=w.getAttribute("data-id"),M=$.find(q=>String(q.id)===String(P));if(M){if(C==="view-cv"){Wt(M.cvSnapshot);return}C==="process"&&Mn(M,{onUpdated:()=>u()})}});return h(),u(),()=>{i==null||i.removeEventListener("input",p),d==null||d.removeEventListener("change",f),c==null||c.removeEventListener("change",E),T(),l()}}function Pn(t){return t?t.trim().split(/\s+/).slice(0,2).map(a=>a[0]).join("").toUpperCase():"UV"}function Vn(t){var s,i,d;const a=Array.isArray((s=t.content)==null?void 0:s.skills)?t.content.skills.slice(0,6):[],n=((i=t.content)==null?void 0:i.headline)||t.title,l=t.cvType==="UPLOAD";return`
    <article class="card talent-card" data-talent-cv-id="${e(t.cvId)}">
      <div class="card-body flex-col gap-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3" style="min-width: 0;">
            <span class="talent-avatar">
              ${t.seekerAvatarUrl?`<img src="${e(t.seekerAvatarUrl)}" alt="${e(t.seekerName)}" />`:e(Pn(t.seekerName))}
            </span>
            <div style="min-width: 0;">
              <h3 style="margin: 0; font-size: 1rem;">${e(t.seekerName)}</h3>
              <div class="text-sm font-medium mt-1" style="color: var(--pr);">${e(n)}</div>
              <div class="text-xs text-muted mt-1">${e(t.title)}</div>
            </div>
          </div>
          <span class="badge ${l?"badge-slate":"badge-blue"}">
            ${l?"File tải lên":"CV trực tuyến"}
          </span>
        </div>

        ${(d=t.content)!=null&&d.objective?`<p class="text-sm text-muted talent-summary">${e(t.content.objective)}</p>`:""}

        ${a.length>0?`
          <div class="flex items-center gap-1 flex-wrap">
            ${a.map(c=>`<span class="job-meta-pill">${e(c.name)} ${Number.isFinite(Number(c.level))?`(${e(c.level)}%)`:""}</span>`).join("")}
          </div>
        `:""}

        <div class="flex items-center gap-3 flex-wrap text-xs text-muted">
          ${t.seekerEmail?`<span class="inline-flex items-center gap-1">${m("mail","icon-sm")}<span>${e(t.seekerEmail)}</span></span>`:""}
          ${t.seekerPhone?`<span class="inline-flex items-center gap-1">${m("phone","icon-sm")}<span>${e(t.seekerPhone)}</span></span>`:""}
          ${t.seekerAddress?`<span class="inline-flex items-center gap-1">${m("mapPin","icon-sm")}<span>${e(t.seekerAddress)}</span></span>`:""}
        </div>

        <div class="flex items-center justify-between flex-wrap gap-2 pt-3" style="border-top: 1px solid var(--bd);">
          <span class="text-xs text-muted">Cập nhật: ${e(gt(t.updatedAt))}</span>
          ${l?At(t.fileUrl)?`<a
                    href="${e(At(t.fileUrl))}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-primary btn-sm"
                  >
                    ${m("download","icon-sm")}
                    <span>Xem / Tải CV</span>
                  </a>`:'<span class="text-xs text-muted">Tệp CV không khả dụng</span>':`<button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-talent-action="preview"
                  data-cv-id="${e(t.cvId)}"
                >
                  ${m("eye","icon-sm")}
                  <span>Xem CV chuẩn A4</span>
                </button>`}
        </div>
      </div>
    </article>
  `}function Hn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:l}=ut(t,{workspaceType:S.EMPLOYER,pageTitle:"Kho CV Công khai",activePath:"/employer/talents",onNavigate:o=>a(o),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Kho CV Công khai (Talent Pool)</h1>
          <p class="page-header-subtitle">
            Chủ động tìm kiếm các ứng viên đang bật trạng thái tìm việc công khai theo kỹ năng, vị trí hoặc chuyên ngành.
          </p>
        </div>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <form id="talent-search-form" class="ats-filter-bar" novalidate>
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="talent-keyword"
                class="form-control"
                placeholder="Tìm theo kỹ năng (Java, React...), chức danh, tên ứng viên, trường học..."
              />
            </div>
            <select id="talent-type-filter" class="form-select ats-filter-select">
              <option value="">Tất cả loại CV</option>
              <option value="ONLINE">CV trực tuyến</option>
              <option value="UPLOAD">File tải lên (PDF/DOCX)</option>
            </select>
            <button type="submit" class="btn btn-primary btn-sm">
              ${m("search","icon-sm")}
              <span>Tìm kiếm</span>
            </button>
          </form>
        </div>
      </div>

      <div id="talent-grid-wrap">
        ${j(4)}
      </div>
    `}),s=H("#talent-search-form",n),i=H("#talent-keyword",n),d=H("#talent-type-filter",n),c=H("#talent-grid-wrap",n);let x=[];const k=()=>{if(c){if(x.length===0){c.innerHTML=mt({iconName:"users",title:"Chưa tìm thấy CV công khai phù hợp",description:"Hãy thử từ khóa rộng hơn hoặc đặt lại bộ lọc để xem toàn bộ ứng viên đang tìm việc."});return}c.innerHTML=`
      <div class="text-xs text-muted mb-3">Tìm thấy <strong>${e(x.length)}</strong> hồ sơ ứng viên công khai.</div>
      <div class="talent-grid">
        ${x.map(Vn).join("")}
      </div>
    `}},$=async()=>{var o;c&&(c.innerHTML=j(4));try{const r=new URLSearchParams,u=((o=i==null?void 0:i.value)==null?void 0:o.trim())||"",h=(d==null?void 0:d.value)||"";u&&r.set("keyword",u),h&&r.set("cvType",h);const p=r.toString()?`?${r.toString()}`:"",f=await D.get(`/employer/talents${p}`);x=Array.isArray(f==null?void 0:f.data)?f.data:[],k()}catch(r){c&&(c.innerHTML=Z({title:"Không thể tải Kho CV công khai",message:(r==null?void 0:r.message)||"Vui lòng thử lại sau.",retryAttr:'data-talent-action="retry"'}))}},v=o=>{o.preventDefault(),$()},b=()=>$();s==null||s.addEventListener("submit",v),d==null||d.addEventListener("change",b);const g=_(n,"click","[data-talent-action]",(o,r)=>{const u=r.getAttribute("data-talent-action");if(u==="retry"){$();return}if(u==="reset"){i&&(i.value=""),d&&(d.value=""),$();return}if(u==="preview"){const h=r.getAttribute("data-cv-id"),p=x.find(f=>String(f.cvId)===String(h));p&&Jt({title:`${p.title} — ${p.seekerName}`,templateCode:p.templateCode||"t0",content:p.content||{}})}});return $(),()=>{s==null||s.removeEventListener("submit",v),d==null||d.removeEventListener("change",b),g(),l()}}const Rn={SEEKER:{label:"Ứng viên",cls:"badge-blue"},EMPLOYER:{label:"Nhà tuyển dụng",cls:"badge-amber"},ADMIN:{label:"Quản trị viên",cls:"badge-slate"}};function qn(t){const a=Rn[t]||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function In(t){return t==="LOCKED"?'<span class="badge badge-red">Đã khóa</span>':'<span class="badge badge-green">Hoạt động</span>'}function On(t,{onSaved:a}={}){var x,k,$;const n=t.role==="EMPLOYER",l=t.role==="SEEKER",s=new st({title:`Chỉnh sửa tài khoản — ${t.username}`,size:"md",content:`
      <div id="admin-edit-user-alert" class="hidden"></div>
      <form id="admin-edit-user-form" novalidate>
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label" for="au-email">Email <span class="required">*</span></label>
            <input type="email" id="au-email" name="email" class="form-control" value="${e(t.email||"")}" required />
            <div class="form-error hidden" data-error-for="email"></div>
          </div>
          <div class="form-group">
            <label class="form-label" for="au-phone">Số điện thoại <span class="required">*</span></label>
            <input type="text" id="au-phone" name="phone" class="form-control" value="${e(t.phone||"")}" required />
            <div class="form-error hidden" data-error-for="phone"></div>
          </div>
        </div>

        ${l?`
          <div class="form-group">
            <label class="form-label" for="au-fullname">Họ và tên</label>
            <input type="text" id="au-fullname" name="fullName" class="form-control" value="${e(t.fullName||"")}" />
            <div class="form-error hidden" data-error-for="fullName"></div>
          </div>
        `:""}

        ${n?`
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label" for="au-company">Tên doanh nghiệp</label>
              <input type="text" id="au-company" name="companyName" class="form-control" value="${e(t.companyName||"")}" />
              <div class="form-error hidden" data-error-for="companyName"></div>
            </div>
            <div class="form-group">
              <label class="form-label" for="au-rep">Người đại diện</label>
              <input type="text" id="au-rep" name="representative" class="form-control" value="${e(t.representative||"")}" />
              <div class="form-error hidden" data-error-for="representative"></div>
            </div>
          </div>
        `:""}

        <div class="form-group">
          <label class="form-label" for="au-address">Địa chỉ</label>
          <input type="text" id="au-address" name="address" class="form-control" value="${e(t.address||"")}" />
          <div class="form-error hidden" data-error-for="address"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="au-reason">Ghi chú / Lý do cập nhật (Audit Log)</label>
          <input type="text" id="au-reason" name="reason" class="form-control" placeholder="VD: Hỗ trợ người dùng cập nhật email liên hệ" />
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary btn-sm" data-au-submit>
            ${m("save","icon-sm")}
            <span>Lưu thay đổi</span>
          </button>
        </div>
      </form>
    `}).open(),i=(x=s.dialogEl)==null?void 0:x.querySelector("#admin-edit-user-form"),d=(k=s.dialogEl)==null?void 0:k.querySelector("#admin-edit-user-alert"),c=($=s.dialogEl)==null?void 0:$.querySelector("[data-au-submit]");i==null||i.addEventListener("submit",async v=>{var u,h,p,f,E,T,y,w,C,P,M,q,K,B;v.preventDefault(),lt(i),d&&(d.className="hidden",d.textContent="");const b=((h=(u=i.querySelector("#au-email"))==null?void 0:u.value)==null?void 0:h.trim())||"",g=((f=(p=i.querySelector("#au-phone"))==null?void 0:p.value)==null?void 0:f.trim())||"",o={};if(b||(o.email="Email không được để trống."),g||(o.phone="Số điện thoại không được để trống."),Object.keys(o).length>0){W(i,o);return}const r={email:b,phone:g,fullName:((T=(E=i.querySelector("#au-fullname"))==null?void 0:E.value)==null?void 0:T.trim())??null,companyName:((w=(y=i.querySelector("#au-company"))==null?void 0:y.value)==null?void 0:w.trim())??null,representative:((P=(C=i.querySelector("#au-rep"))==null?void 0:C.value)==null?void 0:P.trim())??null,address:((q=(M=i.querySelector("#au-address"))==null?void 0:M.value)==null?void 0:q.trim())??null,reason:((B=(K=i.querySelector("#au-reason"))==null?void 0:K.value)==null?void 0:B.trim())||null};J(c,!0,"Đang lưu...");try{await D.put(`/admin/users/${t.id}`,r),N.success("Đã cập nhật thông tin tài khoản."),s.close(),typeof a=="function"&&a()}catch(A){A instanceof dt&&A.fieldErrors&&Object.keys(A.fieldErrors).length>0?W(i,A.fieldErrors):d&&(d.className="form-alert form-alert-error mb-3",d.textContent=(A==null?void 0:A.message)||"Không thể cập nhật tài khoản.")}finally{J(c,!1)}})}function Kn({appRoot:t,navigate:a}){const n=tt().user,{mainEl:l,cleanup:s}=ut(t,{workspaceType:S.ADMIN,pageTitle:"Quản lý Người dùng",activePath:"/admin/users",onNavigate:r=>a(r),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý Người dùng</h1>
          <p class="page-header-subtitle">
            Tra cứu, chỉnh sửa, khóa/mở khóa và xóa mềm tài khoản người dùng toàn hệ thống (ghi nhận tự động Audit Log).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-users-action="refresh">
          ${m("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-users-search"
                class="form-control"
                placeholder="Tìm theo username, email, SĐT, họ tên, tên công ty..."
              />
            </div>
            <select id="admin-users-role" class="form-select ats-filter-select">
              <option value="">Tất cả vai trò</option>
              <option value="SEEKER">Ứng viên (SEEKER)</option>
              <option value="EMPLOYER">Nhà tuyển dụng (EMPLOYER)</option>
              <option value="ADMIN">Quản trị viên (ADMIN)</option>
            </select>
            <select id="admin-users-status" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái</option>
              <option value="ACTIVE">Đang hoạt động</option>
              <option value="LOCKED">Đã khóa</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-users-table">
        ${j(5)}
      </div>
    `}),i=H("#admin-users-search",l),d=H("#admin-users-role",l),c=H("#admin-users-status",l),x=H("#admin-users-table",l);let k=[];const $=()=>{x&&ft(x,{columns:[{key:"username",label:"Tài khoản",render:r=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">
                ${e(r.fullName||r.companyName||r.username)}
              </div>
              <div class="text-xs text-muted">@${e(r.username)} · ${e(r.email)} · ${e(r.phone)}</div>
            </div>
          `},{key:"role",label:"Vai trò",render:r=>qn(r.role)},{key:"status",label:"Trạng thái",render:r=>In(r.status)},{key:"createdAt",label:"Ngày tạo",render:r=>`<span class="text-sm text-muted">${e(gt(r.createdAt))}</span>`},{key:"actions",label:"Thao tác",align:"right",render:r=>{const u=n&&String(n.id)===String(r.id),h=r.status==="LOCKED";return`
              <div class="flex items-center justify-end gap-2 flex-wrap">
                <button type="button" class="btn btn-soft btn-sm" data-users-action="edit" data-id="${e(r.id)}">
                  ${m("edit","icon-sm")}
                  <span>Sửa</span>
                </button>
                ${u?'<span class="badge badge-slate">Đang đăng nhập</span>':`
                  <button
                    type="button"
                    class="btn ${h?"btn-secondary":"btn-danger"} btn-sm"
                    data-users-action="toggle-lock"
                    data-id="${e(r.id)}"
                  >
                    ${m("lock","icon-sm")}
                    <span>${h?"Mở khóa":"Khóa"}</span>
                  </button>
                  <button
                    type="button"
                    class="btn btn-ghost btn-sm"
                    data-users-action="delete"
                    data-id="${e(r.id)}"
                    title="Xóa mềm vào Thùng rác"
                  >
                    ${m("trash","icon-sm")}
                  </button>
                `}
              </div>
            `}}],rows:k,emptyTitle:"Không tìm thấy tài khoản nào",emptyDescription:"Thử điều chỉnh từ khóa hoặc bộ lọc vai trò/trạng thái."})},v=async()=>{var r;x&&(x.innerHTML=j(5));try{const u=new URLSearchParams,h=((r=i==null?void 0:i.value)==null?void 0:r.trim())||"",p=(d==null?void 0:d.value)||"",f=(c==null?void 0:c.value)||"";h&&u.set("keyword",h),p&&u.set("role",p),f&&u.set("status",f);const E=u.toString()?`?${u.toString()}`:"",T=await D.get(`/admin/users${E}`);k=Array.isArray(T==null?void 0:T.data)?T.data:[],$()}catch(u){x&&(x.innerHTML=Z({title:"Không thể tải danh sách người dùng",message:(u==null?void 0:u.message)||"Vui lòng thử lại sau.",retryAttr:'data-users-action="refresh"'}))}};let b=null;const g=()=>{clearTimeout(b),b=setTimeout(v,250)};i==null||i.addEventListener("input",g),d==null||d.addEventListener("change",v),c==null||c.addEventListener("change",v);const o=_(l,"click","[data-users-action]",async(r,u)=>{const h=u.getAttribute("data-users-action");if(h==="refresh"){v();return}const p=u.getAttribute("data-id"),f=k.find(E=>String(E.id)===String(p));if(f){if(h==="edit"){On(f,{onSaved:v});return}if(h==="toggle-lock"){const E=f.status!=="LOCKED";let T=null;if(E){if(T=await Rt({title:`Khóa tài khoản @${f.username}`,description:"Tài khoản bị khóa sẽ không thể đăng nhập và tin tuyển dụng liên quan sẽ ngừng hiển thị công khai.",label:"Lý do khóa tài khoản",confirmLabel:"Khóa tài khoản",variant:"danger"}),!T)return}else if(!await pt({title:`Mở khóa tài khoản @${f.username}`,message:"Cho phép tài khoản này đăng nhập và hoạt động trở lại?"}))return;try{await D.patch(`/admin/users/${f.id}/lock`,{locked:E,reason:T}),N.success(E?"Đã khóa tài khoản.":"Đã mở khóa tài khoản."),v()}catch(y){N.error((y==null?void 0:y.message)||"Không thể thay đổi trạng thái tài khoản.")}return}if(h==="delete")try{const E=await D.get(`/admin/users/${f.id}`),T=(E==null?void 0:E.data)||f,y=[];T.relatedJobsCount>0&&y.push(`${T.relatedJobsCount} tin tuyển dụng`),T.relatedApplicationsCount>0&&y.push(`${T.relatedApplicationsCount} hồ sơ ứng tuyển`),T.relatedCvsCount>0&&y.push(`${T.relatedCvsCount} CV`);const w=y.length>0?`Cảnh báo: Tài khoản này hiện có ${y.join(", ")} liên quan.`:"Tài khoản sẽ được chuyển vào Thùng rác (lưu giữ 30 ngày trước khi xóa vĩnh viễn).";if(!await pt({title:`Xóa mềm tài khoản @${f.username}`,message:w,confirmText:"Chuyển vào Thùng rác",danger:!0}))return;const P=await D.delete(`/admin/users/${f.id}`);N.warning((P==null?void 0:P.message)||"Đã chuyển tài khoản vào Thùng rác."),v()}catch(E){N.error((E==null?void 0:E.message)||"Không thể xóa tài khoản.")}}});return v(),()=>{clearTimeout(b),i==null||i.removeEventListener("input",g),d==null||d.removeEventListener("change",v),c==null||c.removeEventListener("change",v),o(),s()}}const Bn={PENDING:{label:"Chờ xác minh",cls:"badge-amber"},VERIFIED:{label:"Đã xác minh",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"}};function jn(t){const a=Bn[t]||{label:t||"Chưa rõ",cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function Fn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:l}=ut(t,{workspaceType:S.ADMIN,pageTitle:"Quản lý Doanh nghiệp",activePath:"/admin/employers",onNavigate:r=>a(r),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý Doanh nghiệp &amp; Xác minh NTD</h1>
          <p class="page-header-subtitle">
            Kiểm tra mã số thuế, xác minh hoặc từ chối hồ sơ doanh nghiệp và gửi thông báo tự động cho Nhà tuyển dụng.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-emp-action="refresh">
          ${m("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="stat-grid mb-5" id="admin-emp-kpi"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-emp-search"
                class="form-control"
                placeholder="Tìm theo tên doanh nghiệp, mã số thuế, email, SĐT..."
              />
            </div>
            <select id="admin-emp-verify" class="form-select ats-filter-select">
              <option value="">Tất cả trạng thái xác minh</option>
              <option value="PENDING">Chờ xác minh</option>
              <option value="VERIFIED">Đã xác minh</option>
              <option value="REJECTED">Bị từ chối</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-emp-table">
        ${j(5)}
      </div>
    `}),s=H("#admin-emp-kpi",n),i=H("#admin-emp-search",n),d=H("#admin-emp-verify",n),c=H("#admin-emp-table",n);let x=[];const k=()=>{if(!s)return;const r=[{label:"Tổng doanh nghiệp",value:x.length,iconName:"building"},{label:"Chờ xác minh",value:x.filter(u=>u.verificationStatus==="PENDING").length,iconName:"clock"},{label:"Đã xác minh",value:x.filter(u=>u.verificationStatus==="VERIFIED").length,iconName:"checkCircle"},{label:"Bị từ chối",value:x.filter(u=>u.verificationStatus==="REJECTED").length,iconName:"alertCircle"}];s.innerHTML=r.map(u=>`
        <div class="stat-card">
          <div class="stat-card-head">
            <span class="stat-card-label">${e(u.label)}</span>
            <span class="stat-card-icon">${m(u.iconName,"icon-sm")}</span>
          </div>
          <div class="stat-card-value">${e(u.value)}</div>
        </div>
      `).join("")},$=()=>{c&&ft(c,{columns:[{key:"companyName",label:"Doanh nghiệp",render:r=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(r.companyName||r.username)}</div>
              <div class="text-xs text-muted">MST: <strong>${e(r.taxCode||"—")}</strong> · @${e(r.username)}</div>
            </div>
          `},{key:"contact",label:"Liên hệ & Đại diện",render:r=>`
            <div class="text-sm">
              <div>${e(r.representative||"—")}</div>
              <div class="text-xs text-muted">${e(r.email)} · ${e(r.phone)}</div>
            </div>
          `},{key:"verificationStatus",label:"Xác minh",render:r=>jn(r.verificationStatus)},{key:"status",label:"Tài khoản",render:r=>r.status==="LOCKED"?'<span class="badge badge-red">Đã khóa</span>':'<span class="badge badge-green">Hoạt động</span>'},{key:"actions",label:"Thao tác",align:"right",render:r=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              ${r.verificationStatus!=="VERIFIED"?`<button type="button" class="btn btn-primary btn-sm" data-emp-action="verify" data-id="${e(r.id)}">
                      ${m("checkCircle","icon-sm")}
                      <span>Xác minh</span>
                    </button>`:`<button type="button" class="btn btn-secondary btn-sm" data-emp-action="unverify" data-id="${e(r.id)}">
                      ${m("rotateCcw","icon-sm")}
                      <span>Hủy xác minh</span>
                    </button>`}
              ${r.verificationStatus!=="REJECTED"?`<button type="button" class="btn btn-danger btn-sm" data-emp-action="reject" data-id="${e(r.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
            </div>
          `}],rows:x,emptyTitle:"Không có doanh nghiệp nào",emptyDescription:"Không tìm thấy nhà tuyển dụng khớp với tiêu chí lọc hiện tại."})},v=async()=>{var r;c&&(c.innerHTML=j(5));try{const u=new URLSearchParams({role:"EMPLOYER"}),h=((r=i==null?void 0:i.value)==null?void 0:r.trim())||"",p=(d==null?void 0:d.value)||"";h&&u.set("keyword",h),p&&u.set("verificationStatus",p);const f=await D.get(`/admin/users?${u.toString()}`);x=Array.isArray(f==null?void 0:f.data)?f.data:[],k(),$()}catch(u){c&&(c.innerHTML=Z({title:"Không thể tải danh sách doanh nghiệp",message:(u==null?void 0:u.message)||"Vui lòng thử lại sau.",retryAttr:'data-emp-action="refresh"'}))}};let b=null;const g=()=>{clearTimeout(b),b=setTimeout(v,250)};i==null||i.addEventListener("input",g),d==null||d.addEventListener("change",v);const o=_(n,"click","[data-emp-action]",async(r,u)=>{const h=u.getAttribute("data-emp-action");if(h==="refresh"){v();return}const p=u.getAttribute("data-id"),f=x.find(E=>String(E.id)===String(p));if(f){if(h==="verify"){if(!await pt({title:`Xác minh doanh nghiệp "${f.companyName||f.username}"`,message:`Xác nhận Mã số thuế ${f.taxCode||"—"} hợp lệ và cấp quyền đăng tin tuyển dụng?`}))return;try{await D.patch(`/admin/users/${f.id}/verify`,{verificationStatus:"VERIFIED",reason:"Đã đối chiếu thông tin doanh nghiệp hợp lệ."}),N.success("Đã xác minh doanh nghiệp và gửi thông báo cho NTD."),v()}catch(T){N.error((T==null?void 0:T.message)||"Không thể xác minh doanh nghiệp.")}return}if(h==="unverify"){const E=await Rt({title:`Hủy xác minh "${f.companyName||f.username}"`,description:"Doanh nghiệp sẽ chuyển về trạng thái Chờ xác minh và tạm ngừng quyền đăng tin mới.",label:"Lý do hủy xác minh",confirmLabel:"Hủy xác minh",variant:"danger"});if(!E)return;try{await D.patch(`/admin/users/${f.id}/verify`,{verificationStatus:"PENDING",reason:E}),N.success("Đã đặt lại trạng thái Chờ xác minh."),v()}catch(T){N.error((T==null?void 0:T.message)||"Không thể cập nhật trạng thái xác minh.")}return}if(h==="reject"){const E=await Rt({title:`Từ chối xác minh "${f.companyName||f.username}"`,description:"Vui lòng nêu rõ lý do để doanh nghiệp cập nhật lại thông tin.",label:"Lý do từ chối",confirmLabel:"Từ chối xác minh",variant:"danger"});if(!E)return;try{await D.patch(`/admin/users/${f.id}/verify`,{verificationStatus:"REJECTED",reason:E}),N.success("Đã từ chối xác minh doanh nghiệp và gửi thông báo."),v()}catch(T){N.error((T==null?void 0:T.message)||"Không thể từ chối xác minh.")}}}});return v(),()=>{clearTimeout(b),i==null||i.removeEventListener("input",g),d==null||d.removeEventListener("change",v),o(),l()}}const He={PENDING:{label:"Chờ duyệt",cls:"badge-amber"},APPROVED:{label:"Đang tuyển",cls:"badge-green"},REJECTED:{label:"Bị từ chối",cls:"badge-red"},HIDDEN:{label:"Đang ẩn",cls:"badge-slate"},CLOSED:{label:"Đã đóng",cls:"badge-slate"},DRAFT:{label:"Bản nháp",cls:"badge-slate"}},Un=["ALL","PENDING","APPROVED","REJECTED","HIDDEN","CLOSED","DRAFT"];function Re(t){const a=He[t]||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function zn(t){new st({title:`Chi tiết tin tuyển dụng — #${t.id}`,size:"lg",content:`
      <div class="flex-col gap-4">
        <div class="flex items-start justify-between flex-wrap gap-3">
          <div>
            <h3 style="margin: 0; font-size: 1.1rem;">${e(t.title)}</h3>
            <div class="text-sm text-muted mt-1">
              ${e(t.companyName||"Doanh nghiệp")} · ${e(t.location)} · ${e(t.workType)} · ${e(t.level)}
            </div>
          </div>
          ${Re(t.status)}
        </div>

        <div class="flex items-center gap-3 flex-wrap text-sm">
          <span class="job-meta-pill">${e(vt(t.salaryMin,t.salaryMax))}</span>
          ${t.industryName?`<span class="job-meta-pill">${e(t.industryName)}</span>`:""}
          <span class="job-meta-pill">Số lượng: ${e(t.quantity)}</span>
          <span class="job-meta-pill">Hạn nộp: ${e(ct(t.deadline))}</span>
        </div>

        ${t.moderationReason?`
          <div class="form-alert form-alert-error">
            ${m("alertCircle","icon-sm")}
            <span><strong>Lý do kiểm duyệt:</strong> ${e(t.moderationReason)}</span>
          </div>
        `:""}

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Mô tả công việc</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.description||"—")}</p>
        </div>

        <div>
          <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Yêu cầu ứng viên</h4>
          <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.requirements||"—")}</p>
        </div>

        ${t.benefits?`
          <div>
            <h4 style="margin: 0 0 0.4rem; font-size: 0.9rem;">Quyền lợi</h4>
            <p class="text-sm" style="white-space: pre-wrap; margin: 0;">${e(t.benefits)}</p>
          </div>
        `:""}
      </div>
    `,footer:'<button type="button" class="btn btn-secondary" data-modal-close>Đóng</button>'}).open()}function Jn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:l}=ut(t,{workspaceType:S.ADMIN,pageTitle:"Kiểm duyệt Tin tuyển dụng",activePath:"/admin/moderation",onNavigate:g=>a(g),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Kiểm duyệt Tin tuyển dụng</h1>
          <p class="page-header-subtitle">
            Phê duyệt, từ chối, ẩn hoặc hiển thị lại tin tuyển dụng. Mọi thao tác Từ chối / Ẩn đều bắt buộc nhập lý do và ghi Audit Log.
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-mod-action="refresh">
          ${m("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="status-pill-bar mb-4" id="admin-mod-pills"></div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-mod-search"
                class="form-control"
                placeholder="Tìm theo tiêu đề tin, tên công ty, địa điểm, ngành nghề..."
              />
            </div>
          </div>
        </div>
      </div>

      <div id="admin-mod-table">
        ${j(5)}
      </div>
    `}),s=H("#admin-mod-pills",n),i=H("#admin-mod-search",n),d=H("#admin-mod-table",n);let c=[],x="ALL";const k=()=>{s&&(s.innerHTML=Un.map(g=>{var u;const o=g==="ALL"?c.length:c.filter(h=>h.status===g).length,r=g==="ALL"?"Tất cả":((u=He[g])==null?void 0:u.label)||g;return`
        <button
          type="button"
          class="status-pill ${x===g?"is-active":""}"
          data-mod-pill="${e(g)}"
        >
          <span>${e(r)}</span>
          <span class="status-pill-count">${e(o)}</span>
        </button>
      `}).join(""))},$=()=>{if(!d)return;const g=((i==null?void 0:i.value)||"").trim().toLowerCase(),o=c.filter(r=>x!=="ALL"&&r.status!==x?!1:g?(r.title||"").toLowerCase().includes(g)||(r.companyName||"").toLowerCase().includes(g)||(r.location||"").toLowerCase().includes(g)||(r.industryName||"").toLowerCase().includes(g):!0);ft(d,{columns:[{key:"title",label:"Tin tuyển dụng",render:r=>`
            <div>
              <button type="button" class="job-card-title-btn" data-mod-action="inspect" data-id="${e(r.id)}">
                ${e(r.title)}
              </button>
              <div class="text-xs text-muted mt-1">
                ${e(r.companyName||"Doanh nghiệp")} · ${e(r.location)} · ${e(vt(r.salaryMin,r.salaryMax))}
              </div>
              ${r.moderationReason?`<div class="emp-moderation-reason mt-1">${m("alertCircle","icon-sm")}<span>${e(r.moderationReason)}</span></div>`:""}
            </div>
          `},{key:"status",label:"Trạng thái",render:r=>Re(r.status)},{key:"metrics",label:"Hạn nộp / Lượt xem",render:r=>`
            <div class="text-xs text-muted">
              <div>Hạn: <strong style="color: var(--tx);">${e(ct(r.deadline))}</strong></div>
              <div>${e(r.viewCount)} xem · ${e(r.applicationCount)} hồ sơ</div>
            </div>
          `},{key:"actions",label:"Kiểm duyệt",align:"right",render:r=>`
            <div class="flex items-center justify-end gap-2 flex-wrap">
              <button type="button" class="btn btn-ghost btn-sm" data-mod-action="inspect" data-id="${e(r.id)}" title="Xem chi tiết">
                ${m("eye","icon-sm")}
              </button>
              ${r.status==="PENDING"||r.status==="REJECTED"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="approve" data-id="${e(r.id)}">
                      ${m("checkCircle","icon-sm")}
                      <span>Duyệt</span>
                    </button>`:""}
              ${r.status==="PENDING"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="reject" data-id="${e(r.id)}">
                      <span>Từ chối</span>
                    </button>`:""}
              ${r.status==="APPROVED"?`<button type="button" class="btn btn-danger btn-sm" data-mod-action="hide" data-id="${e(r.id)}">
                      <span>Ẩn tin</span>
                    </button>`:""}
              ${r.status==="HIDDEN"?`<button type="button" class="btn btn-primary btn-sm" data-mod-action="unhide" data-id="${e(r.id)}">
                      <span>Hiện lại</span>
                    </button>`:""}
            </div>
          `}],rows:o,emptyTitle:"Không có tin tuyển dụng nào",emptyDescription:"Chưa có tin tuyển dụng nào khớp trạng thái hoặc từ khóa tìm kiếm."})},v=async()=>{d&&(d.innerHTML=j(5));try{const g=await D.get("/admin/jobs");c=Array.isArray(g==null?void 0:g.data)?g.data:[],k(),$()}catch(g){d&&(d.innerHTML=Z({title:"Không thể tải danh sách tin tuyển dụng",message:(g==null?void 0:g.message)||"Vui lòng thử lại sau.",retryAttr:'data-mod-action="refresh"'}))}};i==null||i.addEventListener("input",$);const b=_(n,"click","[data-mod-pill], [data-mod-action]",async(g,o)=>{const r=o.getAttribute("data-mod-pill");if(r){x=r,k(),$();return}const u=o.getAttribute("data-mod-action");if(u==="refresh"){v();return}const h=o.getAttribute("data-id"),p=c.find(f=>String(f.id)===String(h));if(p){if(u==="inspect"){zn(p);return}if(u==="approve"){if(!await pt({title:"Phê duyệt tin tuyển dụng",message:`Duyệt và cho phép hiển thị công khai tin "${p.title}"?`}))return;try{await D.patch(`/admin/jobs/${p.id}/moderate`,{action:"APPROVE"}),N.success("Đã duyệt tin tuyển dụng và thông báo cho NTD."),v()}catch(E){N.error((E==null?void 0:E.message)||"Không thể duyệt tin.")}return}if(u==="unhide"){if(!await pt({title:"Hiển thị lại tin tuyển dụng",message:`Mở hiển thị công khai trở lại cho tin "${p.title}"?`}))return;try{await D.patch(`/admin/jobs/${p.id}/moderate`,{action:"UNHIDE"}),N.success("Đã mở hiển thị lại tin tuyển dụng."),v()}catch(E){N.error((E==null?void 0:E.message)||"Không thể mở hiển thị lại tin.")}return}if(u==="reject"||u==="hide"){const f=u==="reject",E=await Rt({title:f?"Từ chối tin tuyển dụng":"Ẩn tin tuyển dụng",description:`Vui lòng nhập lý do rõ ràng cho tin "${p.title}". Lý do sẽ được gửi tới Nhà tuyển dụng và lưu vào Audit Log.`,label:f?"Lý do từ chối":"Lý do ẩn tin",confirmLabel:f?"Xác nhận từ chối":"Xác nhận ẩn tin",variant:"danger"});if(!E)return;try{await D.patch(`/admin/jobs/${p.id}/moderate`,{action:f?"REJECT":"HIDE",reason:E}),N.success(f?"Đã từ chối tin tuyển dụng.":"Đã ẩn tin tuyển dụng."),v()}catch(T){N.error((T==null?void 0:T.message)||"Không thể thực hiện thao tác kiểm duyệt.")}}}});return v(),()=>{i==null||i.removeEventListener("input",$),b(),l()}}const Yt=[{value:"INDUSTRY",label:"Ngành nghề",cls:"badge-blue"},{value:"LOCATION",label:"Địa điểm",cls:"badge-green"},{value:"WORK_TYPE",label:"Hình thức làm việc",cls:"badge-amber"},{value:"LEVEL",label:"Cấp bậc",cls:"badge-slate"}];function _n(t){const a=Yt.find(n=>n.value===t)||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function pe({category:t=null,onSaved:a}={}){var c,x,k;const n=!!t,l=new st({title:n?"Chỉnh sửa Danh mục":"Thêm Danh mục mới",size:"sm",content:`
      <div id="cat-form-alert" class="hidden"></div>
      <form id="admin-cat-form" novalidate>
        <div class="form-group">
          <label class="form-label" for="cat-type">Nhóm danh mục <span class="required">*</span></label>
          <select id="cat-type" name="type" class="form-select" required>
            ${Yt.map($=>`<option value="${e($.value)}"${((t==null?void 0:t.type)||"INDUSTRY")===$.value?" selected":""}>${e($.label)} (${e($.value)})</option>`).join("")}
          </select>
          <div class="form-error hidden" data-error-for="type"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cat-name">Tên hiển thị <span class="required">*</span></label>
          <input
            type="text"
            id="cat-name"
            name="name"
            class="form-control"
            maxlength="120"
            value="${e((t==null?void 0:t.name)||"")}"
            placeholder="VD: Trí tuệ nhân tạo (AI)"
            required
          />
          <div class="form-error hidden" data-error-for="name"></div>
        </div>

        <div class="form-group">
          <label class="form-label" for="cat-slug">Slug (để trống để tự sinh)</label>
          <input
            type="text"
            id="cat-slug"
            name="slug"
            class="form-control"
            maxlength="140"
            value="${e((t==null?void 0:t.slug)||"")}"
            placeholder="VD: industry-tri-tue-nhan-tao"
          />
          <div class="form-error hidden" data-error-for="slug"></div>
        </div>

        <div class="form-group">
          <label class="inline-flex items-center gap-2 text-sm" style="cursor: pointer;">
            <input type="checkbox" id="cat-active" name="active" ${t?t.active?"checked":"":"checked"} />
            <span>Kích hoạt hiển thị trên bộ lọc công khai</span>
          </label>
        </div>

        <div class="flex items-center justify-end gap-2 mt-4">
          <button type="button" class="btn btn-secondary btn-sm" data-modal-close>Hủy</button>
          <button type="submit" class="btn btn-primary btn-sm" data-cat-submit>
            ${m("save","icon-sm")}
            <span>${n?"Lưu thay đổi":"Thêm danh mục"}</span>
          </button>
        </div>
      </form>
    `}).open(),s=(c=l.dialogEl)==null?void 0:c.querySelector("#admin-cat-form"),i=(x=l.dialogEl)==null?void 0:x.querySelector("#cat-form-alert"),d=(k=l.dialogEl)==null?void 0:k.querySelector("[data-cat-submit]");s==null||s.addEventListener("submit",async $=>{var u,h,p,f,E,T;$.preventDefault(),lt(s),i&&(i.className="hidden",i.textContent="");const v=((u=s.querySelector("#cat-type"))==null?void 0:u.value)||"",b=((p=(h=s.querySelector("#cat-name"))==null?void 0:h.value)==null?void 0:p.trim())||"",g=((E=(f=s.querySelector("#cat-slug"))==null?void 0:f.value)==null?void 0:E.trim())||"",o=!!((T=s.querySelector("#cat-active"))!=null&&T.checked);if(!b){W(s,{name:"Tên danh mục không được để trống."});return}const r={type:v,name:b,slug:g||null,active:o};J(d,!0,"Đang lưu...");try{n?(await D.put(`/admin/categories/${t.id}`,r),N.success("Đã cập nhật danh mục.")):(await D.post("/admin/categories",r),N.success("Đã thêm danh mục mới.")),l.close(),typeof a=="function"&&a()}catch(y){y instanceof dt&&y.fieldErrors&&Object.keys(y.fieldErrors).length>0?W(s,y.fieldErrors):i&&(i.className="form-alert form-alert-error mb-3",i.textContent=(y==null?void 0:y.message)||"Không thể lưu danh mục.")}finally{J(d,!1)}})}function Xn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:l}=ut(t,{workspaceType:S.ADMIN,pageTitle:"Quản lý Danh mục động",activePath:"/admin/categories",onNavigate:g=>a(g),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Quản lý Danh mục động</h1>
          <p class="page-header-subtitle">
            Mở rộng ngành nghề, địa điểm, hình thức làm việc và cấp bậc hiển thị trên Cổng Tìm kiếm &amp; Form đăng tin.
          </p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-cat-action="create">
          ${m("plus","icon-sm")}
          <span>Thêm danh mục</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-cat-search"
                class="form-control"
                placeholder="Tìm theo tên danh mục hoặc slug..."
              />
            </div>
            <select id="admin-cat-type" class="form-select ats-filter-select">
              <option value="">Tất cả nhóm danh mục</option>
              ${Yt.map(g=>`<option value="${e(g.value)}">${e(g.label)}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <div id="admin-cat-table">
        ${j(5)}
      </div>
    `}),s=H("#admin-cat-search",n),i=H("#admin-cat-type",n),d=H("#admin-cat-table",n);let c=[];const x=()=>{d&&ft(d,{columns:[{key:"type",label:"Nhóm",render:g=>_n(g.type)},{key:"name",label:"Tên danh mục",render:g=>`<strong style="color: var(--tx);">${e(g.name)}</strong>`},{key:"slug",label:"Slug",render:g=>`<code class="text-xs">${e(g.slug)}</code>`},{key:"active",label:"Trạng thái",render:g=>g.active?'<span class="badge badge-green">Đang bật</span>':'<span class="badge badge-slate">Đang tắt</span>'},{key:"actions",label:"Thao tác",align:"right",render:g=>`
            <div class="flex items-center justify-end gap-2">
              <button type="button" class="btn btn-soft btn-sm" data-cat-action="edit" data-id="${e(g.id)}">
                ${m("edit","icon-sm")}
                <span>Sửa</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-cat-action="delete" data-id="${e(g.id)}" title="Xóa danh mục">
                ${m("trash","icon-sm")}
              </button>
            </div>
          `}],rows:c,emptyTitle:"Chưa có danh mục nào",emptyDescription:'Nhấn "Thêm danh mục" để bổ sung giá trị cho bộ lọc tìm kiếm.'})},k=async()=>{var g;d&&(d.innerHTML=j(5));try{const o=new URLSearchParams,r=((g=s==null?void 0:s.value)==null?void 0:g.trim())||"",u=(i==null?void 0:i.value)||"";r&&o.set("keyword",r),u&&o.set("type",u);const h=o.toString()?`?${o.toString()}`:"",p=await D.get(`/admin/categories${h}`);c=Array.isArray(p==null?void 0:p.data)?p.data:[],x()}catch(o){d&&(d.innerHTML=Z({title:"Không thể tải danh sách danh mục",message:(o==null?void 0:o.message)||"Vui lòng thử lại sau.",retryAttr:'data-cat-action="retry"'}))}};let $=null;const v=()=>{clearTimeout($),$=setTimeout(k,250)};s==null||s.addEventListener("input",v),i==null||i.addEventListener("change",k);const b=_(n,"click","[data-cat-action]",async(g,o)=>{const r=o.getAttribute("data-cat-action");if(r==="retry"){k();return}if(r==="create"){pe({onSaved:k});return}const u=o.getAttribute("data-id"),h=c.find(p=>String(p.id)===String(u));if(h){if(r==="edit"){pe({category:h,onSaved:k});return}if(r==="delete"){if(!await pt({title:`Xóa danh mục "${h.name}"`,message:"Bạn có chắc muốn xóa danh mục này khỏi hệ thống?"}))return;try{await D.delete(`/admin/categories/${h.id}`),N.success("Đã xóa danh mục."),k()}catch(f){N.error((f==null?void 0:f.message)||"Không thể xóa danh mục.")}}}});return k(),()=>{clearTimeout($),s==null||s.removeEventListener("input",v),i==null||i.removeEventListener("change",k),b(),l()}}const Pt=["#1d4ed8","#059669","#d97706","#dc2626","#64748b","#334155"];function Wn(t=[]){const a=Array.isArray(t)?t:[];if(a.length===0)return'<p class="text-sm text-muted">Chưa có dữ liệu chuỗi thời gian.</p>';const n=760,l=260,s=42,i=16,d=18,c=38,x=n-s-i,k=l-d-c,$=Math.max(4,...a.map(u=>Math.max(Number(u.jobs)||0,Number(u.applications)||0))),v=Math.ceil($/4)*4,b=x/a.length,g=Math.max(6,Math.min(18,b*.32)),o=[0,.25,.5,.75,1].map(u=>{const h=d+k*(1-u),p=Math.round(v*u);return`
        <line x1="${s}" y1="${h.toFixed(1)}" x2="${n-i}" y2="${h.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
        <text x="${s-8}" y="${(h+4).toFixed(1)}" text-anchor="end" font-size="11" fill="#64748b">${p}</text>
      `}).join(""),r=a.map((u,h)=>{const p=s+b*h+b/2,f=Number(u.jobs)||0,E=Number(u.applications)||0,T=f/v*k,y=E/v*k,w=d+k-T,C=d+k-y,P=String(u.month||""),M=P.replace(/^(\d{2})\/\d{2}(\d{2})$/,"$1/$2")||P;return`
        <g>
          <rect
            x="${(p-g-2).toFixed(1)}"
            y="${w.toFixed(1)}"
            width="${g.toFixed(1)}"
            height="${Math.max(0,T).toFixed(1)}"
            rx="3"
            fill="#1d4ed8"
          >
            <title>${e(u.month)} — Tin tuyển dụng: ${f}</title>
          </rect>
          <rect
            x="${(p+2).toFixed(1)}"
            y="${C.toFixed(1)}"
            width="${g.toFixed(1)}"
            height="${Math.max(0,y).toFixed(1)}"
            rx="3"
            fill="#059669"
          >
            <title>${e(u.month)} — Hồ sơ ứng tuyển: ${E}</title>
          </rect>
          <text
            x="${p.toFixed(1)}"
            y="${l-14}"
            text-anchor="middle"
            font-size="10.5"
            fill="#64748b"
          >${e(M)}</text>
        </g>
      `}).join("");return`
    <div class="chart-wrap">
      <div class="chart-legend mb-3">
        <span class="chart-legend-item"><span class="chart-dot" style="background: #1d4ed8"></span>Tin tuyển dụng</span>
        <span class="chart-legend-item"><span class="chart-dot" style="background: #059669"></span>Hồ sơ ứng tuyển</span>
      </div>
      <svg class="chart-svg" viewBox="0 0 ${n} ${l}" role="img" aria-label="Biểu đồ 12 tháng">
        ${o}
        ${r}
      </svg>
    </div>
  `}function ue(t=[],{centerLabel:a="Tổng"}={}){const n=Array.isArray(t)?t:[],l=n.reduce(($,v)=>$+(Number(v.count)||0),0),s=58,i=20,d=2*Math.PI*s;let c=0;const x=l===0?`<circle cx="80" cy="80" r="${s}" fill="none" stroke="#e2e8f0" stroke-width="${i}" />`:n.map(($,v)=>{const b=Number($.count)||0;if(b<=0)return"";const g=b/l,o=g*d,r=-c*d;c+=g;const u=Pt[v%Pt.length];return`
              <circle
                cx="80"
                cy="80"
                r="${s}"
                fill="none"
                stroke="${u}"
                stroke-width="${i}"
                stroke-dasharray="${o.toFixed(2)} ${d.toFixed(2)}"
                stroke-dashoffset="${r.toFixed(2)}"
                transform="rotate(-90 80 80)"
              >
                <title>${e($.label)}: ${b} (${Math.round(g*100)}%)</title>
              </circle>
            `}).join(""),k=n.map(($,v)=>{const b=Number($.count)||0,g=l>0?Math.round(b/l*100):0;return`
        <div class="donut-legend-row">
          <span class="donut-legend-left">
            <span class="chart-dot" style="background: ${Pt[v%Pt.length]}"></span>
            <span>${e($.label)}</span>
          </span>
          <span class="donut-legend-val"><strong>${e(b)}</strong> <span class="text-muted">(${g}%)</span></span>
        </div>
      `}).join("");return`
    <div class="donut-layout">
      <svg class="donut-svg" viewBox="0 0 160 160" role="img" aria-label="${e(a)}">
        ${x}
        <text x="80" y="76" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a">${l}</text>
        <text x="80" y="96" text-anchor="middle" font-size="11" fill="#64748b">${e(a)}</text>
      </svg>
      <div class="donut-legend">
        ${k}
      </div>
    </div>
  `}function Yn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:l}=ut(t,{workspaceType:S.ADMIN,pageTitle:"Thống kê Hệ thống",activePath:"/admin/stats",onNavigate:u=>a(u),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Thống kê &amp; Phân tích Hệ thống</h1>
          <p class="page-header-subtitle">
            Theo dõi KPI tổng quan, tỷ lệ tiếp nhận &amp; phỏng vấn, xu hướng 12 tháng và xuất báo cáo CSV / PDF.
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap no-print">
          <button type="button" class="btn btn-secondary btn-sm" data-stats-action="print">
            ${m("printer","icon-sm")}
            <span>In PDF</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-stats-action="export-csv">
            ${m("download","icon-sm")}
            <span>Xuất CSV (Excel)</span>
          </button>
        </div>
      </section>

      <div class="card mb-5 no-print">
        <div class="card-body">
          <form id="stats-filter-form" class="stats-filter-grid" novalidate>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-period">Kỳ thống kê nhanh</label>
              <select id="stats-period" name="period" class="form-select">
                <option value="7D">7 ngày gần nhất</option>
                <option value="30D">30 ngày gần nhất</option>
                <option value="90D">90 ngày gần nhất</option>
                <option value="12M" selected>12 tháng gần nhất</option>
                <option value="ALL">Toàn thời gian</option>
              </select>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-from">Từ ngày (tùy chọn)</label>
              <input type="date" id="stats-from" name="fromDate" class="form-control" />
              <div class="form-error hidden" data-error-for="fromDate"></div>
            </div>
            <div class="form-group" style="margin: 0;">
              <label class="form-label" for="stats-to">Đến ngày (tùy chọn)</label>
              <input type="date" id="stats-to" name="toDate" class="form-control" />
              <div class="form-error hidden" data-error-for="toDate"></div>
            </div>
            <div class="flex items-end gap-2">
              <button type="submit" class="btn btn-primary btn-sm">
                ${m("filter","icon-sm")}
                <span>Áp dụng</span>
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-stats-action="reset">
                Đặt lại
              </button>
            </div>
          </form>
        </div>
      </div>

      <div id="admin-stats-body">
        ${j(6)}
      </div>
    `}),s=H("#stats-filter-form",n),i=H("#stats-period",n),d=H("#stats-from",n),c=H("#stats-to",n),x=H("#admin-stats-body",n),k=()=>{var f,E;const u=new URLSearchParams,h=((f=d==null?void 0:d.value)==null?void 0:f.trim())||"",p=((E=c==null?void 0:c.value)==null?void 0:E.trim())||"";return h||p?(h&&u.set("fromDate",h),p&&u.set("toDate",p)):i!=null&&i.value&&u.set("period",i.value),u},$=u=>{if(!x||!u)return;const h=[{label:"Tổng người dùng mới",value:u.totalUsers,sub:`${u.totalSeekers} Ứng viên · ${u.totalEmployers} NTD (${u.verifiedEmployers} xác minh)`,iconName:"users"},{label:"Tổng tin tuyển dụng",value:u.totalJobs,sub:`${u.approvedJobs} đang tuyển · ${u.pendingJobs} chờ duyệt`,iconName:"briefcase"},{label:"Tổng hồ sơ ứng tuyển",value:u.totalApplications,sub:`${u.acceptedApplications} phù hợp · ${u.interviewApplications} phỏng vấn`,iconName:"send"},{label:"Tỷ lệ tiếp nhận / Phỏng vấn",value:`${u.acceptRatePercent}% / ${u.interviewRatePercent}%`,sub:`Khoảng: ${u.fromDate} → ${u.toDate}`,iconName:"barChart"}];x.innerHTML=`
      <div class="stat-grid mb-5">
        ${h.map(p=>`
          <div class="stat-card">
            <div class="stat-card-head">
              <span class="stat-card-label">${e(p.label)}</span>
              <span class="stat-card-icon">${m(p.iconName,"icon-sm")}</span>
            </div>
            <div class="stat-card-value">${e(p.value)}</div>
            <div class="text-xs text-muted mt-1">${e(p.sub)}</div>
          </div>
        `).join("")}
      </div>

      <div class="card mb-5">
        <div class="card-body">
          <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
            <h3 style="margin: 0; font-size: 1rem;">Xu hướng Tin tuyển dụng &amp; Hồ sơ 12 tháng</h3>
            <span class="text-xs text-muted">Đơn vị: số lượng bản ghi theo tháng</span>
          </div>
          ${Wn(u.monthlySeries)}
        </div>
      </div>

      <div class="charts-donut-grid">
        <div class="card">
          <div class="card-body">
            <h3 style="margin: 0 0 1rem; font-size: 1rem;">Cơ cấu Trạng thái Tin tuyển dụng</h3>
            ${ue(u.jobStatusBreakdown,{centerLabel:"Tin tuyển dụng"})}
          </div>
        </div>
        <div class="card">
          <div class="card-body">
            <h3 style="margin: 0 0 1rem; font-size: 1rem;">Cơ cấu Trạng thái Hồ sơ Ứng tuyển</h3>
            ${ue(u.applicationStatusBreakdown,{centerLabel:"Hồ sơ"})}
          </div>
        </div>
      </div>
    `},v=async()=>{var p,f;lt(s);const u=((p=d==null?void 0:d.value)==null?void 0:p.trim())||"",h=((f=c==null?void 0:c.value)==null?void 0:f.trim())||"";if(u&&h&&u>h){W(s,{fromDate:"Ngày bắt đầu không được lớn hơn ngày kết thúc.",toDate:"Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu."});return}x&&(x.innerHTML=j(6));try{const E=k().toString(),T=await D.get(`/admin/stats${E?`?${E}`:""}`);$(T==null?void 0:T.data)}catch(E){E instanceof dt&&E.errors&&Object.keys(E.errors).length>0&&W(s,E.errors),x&&(x.innerHTML=Z({title:"Không thể tải dữ liệu thống kê",message:(E==null?void 0:E.message)||"Vui lòng thử lại sau.",retryAttr:'data-stats-action="retry"'}))}},b=async u=>{J(u,!0,"Đang xuất...");try{const h=k().toString(),p=tt().accessToken,f=await fetch(`/api/v1/admin/stats/export${h?`?${h}`:""}`,{method:"GET",credentials:"include",headers:p?{Authorization:`Bearer ${p}`}:{}});if(!f.ok)throw new Error("Không thể xuất tệp CSV thống kê.");const E=await f.blob(),T=URL.createObjectURL(E),y=document.createElement("a");y.href=T,y.download=`jobweb-stats-${new Date().toISOString().slice(0,10)}.csv`,document.body.appendChild(y),y.click(),y.remove(),URL.revokeObjectURL(T),N.success("Đã tải xuống báo cáo CSV chuẩn UTF-8 cho Excel.")}catch(h){N.error((h==null?void 0:h.message)||"Xuất CSV thất bại.")}finally{J(u,!1)}},g=u=>{u.preventDefault(),v()},o=()=>{d&&(d.value=""),c&&(c.value=""),v()};s==null||s.addEventListener("submit",g),i==null||i.addEventListener("change",o);const r=_(n,"click","[data-stats-action]",(u,h)=>{const p=h.getAttribute("data-stats-action");p==="retry"?v():p==="reset"?(i&&(i.value="12M"),d&&(d.value=""),c&&(c.value=""),v()):p==="print"?window.print():p==="export-csv"&&b(h instanceof HTMLButtonElement?h:null)});return v(),()=>{s==null||s.removeEventListener("submit",g),i==null||i.removeEventListener("change",o),r(),l()}}function Gn({appRoot:t,navigate:a}){const{mainEl:n,cleanup:l}=ut(t,{workspaceType:S.ADMIN,pageTitle:"Nhật ký Audit Log",activePath:"/admin/logs",onNavigate:g=>a(g),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>Nhật ký Audit Log</h1>
          <p class="page-header-subtitle">
            Tra cứu lịch sử toàn bộ thao tác quản trị (người thực hiện, hành động, đối tượng, lý do và địa chỉ IP).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-logs-action="refresh">
          ${m("refreshCw","icon-sm")}
          <span>Làm mới</span>
        </button>
      </section>

      <div class="card mb-5">
        <div class="card-body">
          <div class="ats-filter-bar">
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="admin-logs-search"
                class="form-control"
                placeholder="Tìm theo hành động, lý do, username, IP..."
              />
            </div>
            <select id="admin-logs-target" class="form-select ats-filter-select">
              <option value="">Tất cả đối tượng</option>
              <option value="USER">USER (Người dùng)</option>
              <option value="EMPLOYER">EMPLOYER (Doanh nghiệp)</option>
              <option value="JOB">JOB (Tin tuyển dụng)</option>
              <option value="CATEGORY">CATEGORY (Danh mục)</option>
              <option value="CV">CV (Hồ sơ CV)</option>
            </select>
          </div>
        </div>
      </div>

      <div id="admin-logs-table">
        ${j(6)}
      </div>
    `}),s=H("#admin-logs-search",n),i=H("#admin-logs-target",n),d=H("#admin-logs-table",n);let c=0;const x=15,k=async(g=0)=>{var o;c=Math.max(0,g),d&&(d.innerHTML=j(6));try{const r=new URLSearchParams({page:String(c),size:String(x)}),u=((o=s==null?void 0:s.value)==null?void 0:o.trim())||"",h=(i==null?void 0:i.value)||"";u&&r.set("keyword",u),h&&r.set("targetType",h);const p=await D.get(`/admin/logs?${r.toString()}`),f=Array.isArray(p==null?void 0:p.data)?p.data:[],E=(p==null?void 0:p.meta)||null;if(!d)return;ft(d,{columns:[{key:"createdAt",label:"Thời gian",render:T=>`<span class="text-xs text-muted">${e(gt(T.createdAt))}</span>`},{key:"actor",label:"Người thực hiện",render:T=>`
              <div>
                <div class="font-semibold text-sm">@${e(T.actorUsername||"system")}</div>
                <div class="text-xs text-muted">${e(T.ipAddress||"—")}</div>
              </div>
            `},{key:"action",label:"Hành động",render:T=>`<span class="badge badge-blue">${e(T.action)}</span>`},{key:"target",label:"Đối tượng",render:T=>`
              <span class="badge badge-slate">${e(T.targetType)}${T.targetId?` #${e(T.targetId)}`:""}</span>
            `},{key:"reason",label:"Lý do / Chi tiết",render:T=>`<span class="text-sm">${e(T.reason||"—")}</span>`}],rows:f,pagination:E?{page:E.page,size:E.size,totalElements:E.totalElements,totalPages:E.totalPages,onPageChange:T=>k(T)}:null,emptyTitle:"Chưa có nhật ký Audit Log nào",emptyDescription:"Mọi thao tác quản trị (khóa tài khoản, kiểm duyệt tin, xác minh NTD, quản lý danh mục, thùng rác) sẽ tự động ghi nhận tại đây."})}catch(r){d&&(d.innerHTML=Z({title:"Không thể tải nhật ký Audit Log",message:(r==null?void 0:r.message)||"Vui lòng thử lại sau.",retryAttr:'data-logs-action="refresh"'}))}};let $=null;const v=()=>{clearTimeout($),$=setTimeout(()=>k(0),250)};s==null||s.addEventListener("input",v),i==null||i.addEventListener("change",()=>k(0));const b=_(n,"click",'[data-logs-action="refresh"]',()=>{k(c)});return k(0),()=>{clearTimeout($),s==null||s.removeEventListener("input",v),b(),l()}}const Qn={CV:{label:"Hồ sơ CV",cls:"badge-blue"},JOB:{label:"Tin tuyển dụng",cls:"badge-amber"},USER:{label:"Tài khoản",cls:"badge-slate"}};function Zn(t){const a=Qn[t]||{label:t,cls:"badge-slate"};return`<span class="badge ${e(a.cls)}">${e(a.label)}</span>`}function ta({appRoot:t,navigate:a}){const{role:n}=tt(),l=n===S.SEEKER,s=n===S.ADMIN,i=`
    <section class="page-header">
      <div>
        <h1>Thùng rác (Lưu giữ 30 ngày)</h1>
        <p class="page-header-subtitle">
          Các dữ liệu đã xóa mềm được lưu trữ an toàn trong 30 ngày trước khi hệ thống tự động dọn dẹp vào 02:00 hàng ngày.
        </p>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-trash-action="refresh">
        ${m("refreshCw","icon-sm")}
        <span>Làm mới</span>
      </button>
    </section>

    ${s?`
      <div class="status-pill-bar mb-4" id="trash-type-pills">
        <button type="button" class="status-pill is-active" data-trash-type="">Tất cả</button>
        <button type="button" class="status-pill" data-trash-type="USER">Tài khoản</button>
        <button type="button" class="status-pill" data-trash-type="JOB">Tin tuyển dụng</button>
        <button type="button" class="status-pill" data-trash-type="CV">Hồ sơ CV</button>
      </div>
    `:""}

    <div id="trash-table-wrap">
      ${j(5)}
    </div>
  `,d=h=>Tt(h,a),c=l?kt(t,{activePath:"/trash",onNavigate:h=>a(h),onOpenLogin:()=>ht({onSuccess:d}),onOpenRegister:()=>$t({onSuccess:d}),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:i}):ut(t,{workspaceType:s?S.ADMIN:S.EMPLOYER,pageTitle:"Thùng rác (30 ngày)",activePath:"/trash",onNavigate:h=>a(h),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:i}),{mainEl:x,cleanup:k}=c,$=H("#trash-table-wrap",x),v=H("#trash-type-pills",x);let b=[],g="";const o=()=>{$&&ft($,{columns:[{key:"type",label:"Loại",render:h=>Zn(h.type)},{key:"title",label:"Đối tượng đã xóa",render:h=>`
            <div>
              <div class="font-semibold" style="color: var(--tx);">${e(h.title)}</div>
              <div class="text-xs text-muted">${e(h.subtitle||"")} ${s&&h.ownerLabel?`· ${e(h.ownerLabel)}`:""}</div>
            </div>
          `},{key:"deletedAt",label:"Thời điểm xóa",render:h=>`<span class="text-xs text-muted">${e(gt(h.deletedAt))}</span>`},{key:"daysRemaining",label:"Thời hạn lưu giữ",render:h=>`<span class="badge ${h.daysRemaining<=5?"badge-red":"badge-slate"}">Còn ${e(h.daysRemaining)} ngày</span>`},{key:"actions",label:"Thao tác",align:"right",render:h=>`
            <div class="flex items-center justify-end gap-2">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                data-trash-action="restore"
                data-type="${e(h.type)}"
                data-id="${e(h.id)}"
              >
                ${m("rotateCcw","icon-sm")}
                <span>Khôi phục</span>
              </button>
              <button
                type="button"
                class="btn btn-danger btn-sm"
                data-trash-action="purge"
                data-type="${e(h.type)}"
                data-id="${e(h.id)}"
              >
                ${m("trash","icon-sm")}
                <span>Xóa vĩnh viễn</span>
              </button>
            </div>
          `}],rows:b,emptyTitle:"Thùng rác đang trống",emptyDescription:"Không có bản ghi nào đã xóa mềm trong phạm vi quyền của bạn."})},r=async()=>{$&&($.innerHTML=j(5));try{const h=g?`?type=${encodeURIComponent(g)}`:"",p=await D.get(`/trash${h}`);b=Array.isArray(p==null?void 0:p.data)?p.data:[],o()}catch(h){$&&($.innerHTML=Z({title:"Không thể tải dữ liệu Thùng rác",message:(h==null?void 0:h.message)||"Vui lòng thử lại sau.",retryAttr:'data-trash-action="refresh"'}))}},u=_(x,"click","[data-trash-type], [data-trash-action]",async(h,p)=>{const f=p.getAttribute("data-trash-type");if(f!==null){g=f,v==null||v.querySelectorAll("[data-trash-type]").forEach(C=>{C.classList.toggle("is-active",C.getAttribute("data-trash-type")===g)}),r();return}const E=p.getAttribute("data-trash-action");if(E==="refresh"){r();return}const T=p.getAttribute("data-type"),y=p.getAttribute("data-id");if(!T||!y)return;const w=b.find(C=>C.type===T&&String(C.id)===String(y));if(E==="restore"){if(!await pt({title:`Khôi phục ${(w==null?void 0:w.title)||""}`,message:"Hệ thống sẽ kiểm tra ràng buộc khóa ngoại & tính duy nhất trước khi khôi phục bản ghi này."}))return;try{await D.post(`/trash/${T}/${y}/restore`),N.success("Đã khôi phục dữ liệu thành công."),r()}catch(P){N.error((P==null?void 0:P.message)||"Không thể khôi phục dữ liệu.")}return}if(E==="purge"){if(!await pt({title:`Xóa vĩnh viễn "${(w==null?void 0:w.title)||""}"`,message:"Hành động này không thể hoàn tác và sẽ xóa cả tệp đính kèm vật lý (nếu có). Bạn chắc chắn muốn tiếp tục?"}))return;try{await D.delete(`/trash/${T}/${y}`),N.success("Đã xóa vĩnh viễn bản ghi."),r()}catch(P){N.error((P==null?void 0:P.message)||"Không thể xóa vĩnh viễn bản ghi.")}}});return r(),()=>{u(),k()}}const me=12;function he(){return{keyword:"",location:"",industryId:"",workType:"",experienceReq:"",salaryRange:"",level:"",sort:"newest",page:0}}function jt(t){let a=0;return t.keyword.trim()&&(a+=1),t.location&&(a+=1),t.industryId&&(a+=1),t.workType&&(a+=1),t.experienceReq&&(a+=1),t.salaryRange&&(a+=1),t.level&&(a+=1),a}function ea(t,{valueKey:a="name",labelKey:n="name",selected:l="",placeholder:s="Tất cả"}={}){const i=[`<option value="">${e(s)}</option>`];return(t||[]).forEach(d=>{const c=typeof d=="string"?d:String(d[a]??""),x=typeof d=="string"?d:String(d[n]??""),k=String(l)===c?" selected":"";i.push(`<option value="${e(c)}"${k}>${e(x)}</option>`)}),i.join("")}function na(t,{isSaved:a=!1,isSaving:n=!1,showSaveBtn:l=!0}={}){return`
    <article class="job-card" data-job-card-id="${e(t.id)}">
      <div class="job-card-top">
        ${xt({logoUrl:t.companyLogoUrl,companyName:t.companyName})}
        <div class="job-card-head">
          <button
            type="button"
            class="job-card-title-btn"
            data-home-action="open-job"
            data-job-id="${e(t.id)}"
          >
            ${e(t.title)}
          </button>
          <button
            type="button"
            class="job-card-company-btn"
            data-home-action="open-company"
            data-company-id="${e(t.companyId)}"
          >
            <span class="truncate">${e(t.companyName||"Doanh nghiệp")}</span>
            ${t.companyVerified?`<span class="verified-inline-icon" title="Doanh nghiệp đã xác minh">${m("checkCircle","icon-sm")}</span>`:""}
          </button>
        </div>
        <span class="job-salary-tag">
          ${e(vt(t.salaryMin,t.salaryMax))}
        </span>
      </div>

      <div class="job-card-tags">
        <span class="job-meta-pill">
          ${m("mapPin","icon-sm")}
          <span>${e(t.location)}</span>
        </span>
        <span class="job-meta-pill">
          ${m("briefcase","icon-sm")}
          <span>${e(t.workType)}</span>
        </span>
        <span class="job-meta-pill">
          ${m("award","icon-sm")}
          <span>${e(t.level)}</span>
        </span>
        ${t.experienceReq?`<span class="job-meta-pill">
                ${m("clock","icon-sm")}
                <span>${e(t.experienceReq)}</span>
              </span>`:""}
        ${t.industryName?`<span class="job-meta-pill">${e(t.industryName)}</span>`:""}
      </div>

      <div class="job-card-footer">
        <div class="job-card-meta-muted">
          ${t.expired?`<span class="badge badge-red">${m("clock","icon-sm")}<span>Đã hết hạn</span></span>`:`<span class="job-card-meta-item">
                  ${m("calendar","icon-sm")}
                  <span>Hạn nộp: ${e(ct(t.deadline))}</span>
                </span>`}
          <span class="job-card-meta-item" data-job-views="${e(t.id)}">
            ${m("eye","icon-sm")}
            <span>${e(t.viewCount)} lượt xem</span>
          </span>
        </div>

        <div class="flex items-center gap-2">
          ${l?`<button
                  type="button"
                  class="btn ${a?"btn-saved-active":"btn-secondary"} btn-sm"
                  data-home-action="toggle-save"
                  data-job-id="${e(t.id)}"
                  aria-pressed="${a?"true":"false"}"
                  title="${a?"Bỏ lưu việc làm":"Lưu việc làm"}"
                  ${n?"disabled":""}
                >
                  ${m("bookmark","icon-sm")}
                  <span>${a?"Đã lưu":"Lưu"}</span>
                </button>`:""}
          <button
            type="button"
            class="btn btn-soft btn-sm"
            data-home-action="open-job"
            data-job-id="${e(t.id)}"
          >
            Xem chi tiết
          </button>
        </div>
      </div>
    </article>
  `}function aa({appRoot:t,query:a,navigate:n}){let l=!1,s=he(),i=null,d=[],c=null,x=0;const k=new Set,$=new Set,v=V=>Tt(V,n),b=()=>{const{role:V}=tt();return V===S.SEEKER||V===S.GUEST},{mainEl:g,cleanup:o}=kt(t,{activePath:"/",onNavigate:V=>n(V),onOpenLogin:()=>ht({onSuccess:v}),onOpenRegister:()=>$t({onSuccess:v}),onOpenChangePassword:()=>G(),onLogout:()=>et(n),content:`
      <section class="portal-hero" aria-label="Tổng quan Cổng Việc làm">
        <div class="portal-hero-head">
          <div>
            <span class="portal-hero-eyebrow">
              ${m("briefcase","icon-sm")}
              <span>JobWeb · Cổng Tuyển dụng Chuẩn Production</span>
            </span>
            <h1>Tìm kiếm cơ hội nghề nghiệp phù hợp với bạn</h1>
            <p class="portal-hero-sub">
              Khám phá các vị trí tuyển dụng đã qua kiểm duyệt từ những doanh nghiệp uy tín trên toàn quốc.
            </p>
          </div>
        </div>

        <div class="hero-stats-grid" id="portal-hero-stats">
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Việc làm đang tuyển</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Doanh nghiệp đang tuyển</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Tin mới trong 7 ngày</div>
          </div>
          <div class="hero-stat-item">
            <div class="hero-stat-value">—</div>
            <div class="hero-stat-label">Nhóm ngành nghề</div>
          </div>
        </div>
      </section>

      <section class="search-panel" aria-label="Tìm kiếm và lọc việc làm">
        <form id="job-search-form" novalidate>
          <div class="search-bar-row">
            <div class="search-input-wrap">
              <span class="search-input-icon">${m("search","icon-sm")}</span>
              <input
                type="search"
                id="filter-keyword"
                name="keyword"
                class="form-control"
                maxlength="100"
                placeholder="Tìm theo chức danh, kỹ năng, mô tả công việc hoặc tên công ty..."
                aria-label="Từ khóa tìm kiếm việc làm"
              />
            </div>
            <button type="submit" class="btn btn-primary btn-lg">
              ${m("search","icon-sm")}
              <span>Tìm kiếm</span>
            </button>
          </div>

          <div class="filter-grid-6">
            <div class="filter-field">
              <label for="filter-location">Địa điểm</label>
              <select id="filter-location" name="location" class="form-select">
                <option value="">Tất cả địa điểm</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-industry">Ngành nghề</label>
              <select id="filter-industry" name="industryId" class="form-select">
                <option value="">Tất cả ngành nghề</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-work-type">Hình thức làm việc</label>
              <select id="filter-work-type" name="workType" class="form-select">
                <option value="">Tất cả hình thức</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-experience">Kinh nghiệm</label>
              <select id="filter-experience" name="experienceReq" class="form-select">
                <option value="">Tất cả kinh nghiệm</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-salary">Mức lương</label>
              <select id="filter-salary" name="salaryRange" class="form-select">
                <option value="">Tất cả mức lương</option>
              </select>
            </div>

            <div class="filter-field">
              <label for="filter-level">Cấp bậc</label>
              <select id="filter-level" name="level" class="form-select">
                <option value="">Tất cả cấp bậc</option>
              </select>
            </div>
          </div>

          <div class="search-toolbar">
            <div class="flex items-center gap-2 flex-wrap" id="search-summary">
              <span class="text-sm text-muted">Đang tải danh sách việc làm...</span>
            </div>

            <div class="search-toolbar-right">
              <label for="filter-sort" class="text-xs text-muted font-semibold">Sắp xếp:</label>
              <select id="filter-sort" name="sort" class="form-select sort-select" aria-label="Sắp xếp kết quả">
                <option value="newest">Mới nhất</option>
                <option value="salary_desc">Lương cao đến thấp</option>
                <option value="salary_asc">Lương thấp đến cao</option>
                <option value="deadline">Hạn nộp gần nhất</option>
              </select>

              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-action="reset-filters"
                id="btn-reset-filters"
                disabled
              >
                ${m("rotateCcw","icon-sm")}
                <span>Đặt lại bộ lọc</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      <section id="job-results-section" aria-live="polite">
        <div id="job-results-body">${j({variant:"cards",count:6})}</div>
        <div id="job-results-pagination"></div>
      </section>
    `}),r=H("#portal-hero-stats",g),u=H("#job-search-form",g),h=H("#search-summary",g),p=H("#btn-reset-filters",g),f=H("#job-results-body",g),E=H("#job-results-pagination",g),T=H("#job-results-section",g),y=()=>{if(!f||d.length===0)return;const V=b();f.innerHTML=`<div class="job-grid">${d.map(I=>na(I,{isSaved:k.has(I.id),isSaving:$.has(I.id),showSaveBtn:V})).join("")}</div>`},w=async()=>{const{role:V}=tt();if(V===S.SEEKER)try{const{data:I}=await D.get("/seeker/saved-jobs");if(l||!Array.isArray(I))return;k.clear(),I.forEach(Y=>{(Y==null?void 0:Y.jobId)!=null&&k.add(Y.jobId)}),y()}catch{}},C=async V=>{if($.has(V))return;const{role:I}=tt();if(I===S.GUEST){N.info("Vui lòng đăng nhập bằng tài khoản Ứng viên để lưu việc làm."),ht({onSuccess:v});return}if(I!==S.SEEKER){N.warning("Chỉ tài khoản Ứng viên mới có thể lưu việc làm.");return}const Y=k.has(V);$.add(V),y();try{if(Y){if(await D.delete(`/seeker/saved-jobs/${encodeURIComponent(V)}`),l)return;k.delete(V),N.success("Đã bỏ lưu việc làm.")}else{if(await D.post(`/seeker/saved-jobs/${encodeURIComponent(V)}`),l)return;k.add(V),N.success("Đã lưu việc làm vào danh sách của bạn.")}}catch(it){l||N.error((it==null?void 0:it.message)||"Không thể cập nhật trạng thái lưu việc làm.")}finally{$.delete(V),l||y()}},P=V=>{_t(V,{onOpenCompany:I=>M(I),onNavigate:I=>n(I),onSavedChange:(I,Y)=>{l||(Y?k.add(I):k.delete(I),y())},onLoaded:I=>{if(l||!I)return;const Y=g==null?void 0:g.querySelector(`[data-job-views="${CSS.escape(String(I.id))}"]`);Y&&(Y.innerHTML=`${m("eye","icon-sm")}<span>${e(I.viewCount)} lượt xem</span>`)}})},M=V=>{Me(V,{onOpenJob:I=>P(I)})},q=()=>{if(!u)return;const V=(I,Y)=>{const it=u.elements.namedItem(I);it&&"value"in it&&(it.value=Y??"")};V("keyword",s.keyword),V("location",s.location),V("industryId",s.industryId),V("workType",s.workType),V("experienceReq",s.experienceReq),V("salaryRange",s.salaryRange),V("level",s.level),V("sort",s.sort),p&&(p.disabled=jt(s)===0&&s.sort==="newest")},K=()=>{if(!u||!i)return;const V=(I,Y,it)=>{const ot=H(I,u);ot&&(ot.innerHTML=ea(Y,it))};V("#filter-location",i.locations,{valueKey:"name",labelKey:"name",selected:s.location,placeholder:"Tất cả địa điểm"}),V("#filter-industry",i.industries,{valueKey:"id",labelKey:"name",selected:s.industryId,placeholder:"Tất cả ngành nghề"}),V("#filter-work-type",i.workTypes,{valueKey:"name",labelKey:"name",selected:s.workType,placeholder:"Tất cả hình thức"}),V("#filter-experience",i.experiences,{selected:s.experienceReq,placeholder:"Tất cả kinh nghiệm"}),V("#filter-salary",i.salaryRanges,{valueKey:"code",labelKey:"label",selected:s.salaryRange,placeholder:"Tất cả mức lương"}),V("#filter-level",i.levels,{valueKey:"name",labelKey:"name",selected:s.level,placeholder:"Tất cả cấp bậc"})},B=()=>{if(!h)return;const V=jt(s),I=(c==null?void 0:c.totalElements)??d.length;h.innerHTML=`
      <span class="text-sm text-secondary">
        Tìm thấy <strong>${e(I)}</strong> việc làm đang tuyển
      </span>
      ${V>0?`<span class="badge badge-blue">
              ${m("filter","icon-sm")}
              <span>${e(V)} bộ lọc đang áp dụng</span>
            </span>`:""}
    `,p&&(p.disabled=V===0&&s.sort==="newest")},A=async()=>{try{const{data:V}=await D.get("/jobs/stats");if(l||!r||!V)return;r.innerHTML=`
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(V.openJobs)}</div>
          <div class="hero-stat-label">Việc làm đang tuyển</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(V.hiringCompanies)}</div>
          <div class="hero-stat-label">Doanh nghiệp đang tuyển</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(V.newJobsLast7Days)}</div>
          <div class="hero-stat-label">Tin mới trong 7 ngày</div>
        </div>
        <div class="hero-stat-item">
          <div class="hero-stat-value">${e(V.activeIndustries)}</div>
          <div class="hero-stat-label">Nhóm ngành nghề</div>
        </div>
      `}catch{}},L=async()=>{try{const{data:V}=await D.get("/categories");if(l)return;i=V,K()}catch{}},U=async()=>{if(!f||!E)return;const V=++x;f.innerHTML=j({variant:"cards",count:6}),E.innerHTML="";try{const{data:I,meta:Y}=await D.get("/jobs",{keyword:s.keyword.trim()||void 0,location:s.location||void 0,industryId:s.industryId||void 0,workType:s.workType||void 0,experienceReq:s.experienceReq||void 0,salaryRange:s.salaryRange||void 0,level:s.level||void 0,sort:s.sort||"newest",page:s.page,size:me});if(l||V!==x)return;if(d=Array.isArray(I)?I:[],c=Y||{page:s.page,size:me,totalElements:d.length,totalPages:1},B(),d.length===0){const ot=jt(s)>0;f.innerHTML=mt({iconName:"search",title:"Không tìm thấy việc làm phù hợp",description:ot?"Không có tin tuyển dụng nào khớp với bộ lọc hiện tại. Hãy thử từ khóa khác hoặc đặt lại bộ lọc.":"Hiện chưa có tin tuyển dụng nào đang mở. Vui lòng quay lại sau.",ctaLabel:ot?"Đặt lại bộ lọc":"",ctaAction:ot?"reset-filters":""}),E.innerHTML="";return}y();const it=Pe(c);E.innerHTML=it?`<div class="portal-pagination-card">${it}</div>`:""}catch(I){if(l||V!==x)return;d=[],c=null,h&&(h.innerHTML='<span class="text-sm text-danger">Không thể tải dữ liệu việc làm</span>'),f.innerHTML=Z({title:"Không thể tải danh sách việc làm",message:(I==null?void 0:I.message)||"Đã xảy ra lỗi khi kết nối máy chủ. Vui lòng thử lại.",retryAction:"retry-jobs"}),E.innerHTML=""}},F=()=>{s=he(),q(),U()},rt=V=>{if(V.preventDefault(),!u)return;const I=u.elements.namedItem("keyword");s.keyword=I&&"value"in I?I.value:"",s.page=0,U()},nt=V=>{const I=V.target;if(!(I instanceof HTMLSelectElement))return;const Y=I.name;Y in s&&(s[Y]=I.value,s.page=0,U())};u==null||u.addEventListener("submit",rt),u==null||u.addEventListener("change",nt);const R=_(g,"click","[data-action], [data-home-action]",(V,I)=>{const Y=I.getAttribute("data-action");if(Y==="reset-filters"){F();return}if(Y==="retry-jobs"){U();return}const it=I.getAttribute("data-home-action");if(it==="toggle-save"){const ot=Number(I.getAttribute("data-job-id"));Number.isFinite(ot)&&C(ot);return}if(it==="open-job"){const ot=Number(I.getAttribute("data-job-id"));Number.isFinite(ot)&&P(ot);return}if(it==="open-company"){const ot=Number(I.getAttribute("data-company-id"));Number.isFinite(ot)&&M(ot)}}),O=E?Ve(E,V=>{s.page=V,U(),T==null||T.scrollIntoView({behavior:"smooth",block:"start"})}):()=>{};A(),L(),w(),U();const X=Number(a==null?void 0:a.get("job")),z=Number(a==null?void 0:a.get("company"));return Number.isInteger(X)&&X>0?P(X):Number.isInteger(z)&&z>0&&M(z),()=>{l=!0,u==null||u.removeEventListener("submit",rt),u==null||u.removeEventListener("change",nt),R(),O(),o()}}const at=H("#app");function sa({path:t,navigate:a}){const{user:n,role:l,isAuthenticated:s}=tt(),i=b=>Tt(b,a),c={"/":"Cổng Việc làm JobWeb","/seeker/cvs":"Quản lý CV cá nhân","/seeker/saved":"Việc làm đã lưu","/seeker/applications":"Hồ sơ đã ứng tuyển","/seeker/profile":"Hồ sơ cá nhân"}[t]||"Cổng Việc làm JobWeb",x=s?`
      <div class="card mb-6">
        <div class="card-body flex items-center justify-between flex-wrap gap-4">
          <div class="flex items-center gap-3">
            <span class="stat-card-icon">${m("checkCircle")}</span>
            <div>
              <div class="font-semibold" style="color: var(--tx)">
                Xin chào, ${e((n==null?void 0:n.fullName)||(n==null?void 0:n.username))}
                <span class="badge badge-blue" style="margin-left: 0.4rem">${e(l)}</span>
              </div>
              <div class="text-xs text-muted mt-1">
                ${e(n==null?void 0:n.email)} · ${e((n==null?void 0:n.phone)||"")}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            ${l===S.EMPLOYER?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/employer/jobs">
                    ${m("building","icon-sm")}
                    <span>Vào Không gian NTD</span>
                  </button>`:""}
            ${l===S.ADMIN?`<button type="button" class="btn btn-primary btn-sm" data-portal-nav="/admin/stats">
                    ${m("shield","icon-sm")}
                    <span>Vào Quản trị Hệ thống</span>
                  </button>`:""}
            <button type="button" class="btn btn-secondary btn-sm" data-auth-action="password">
              ${m("key","icon-sm")}
              <span>Đổi mật khẩu</span>
            </button>
          </div>
        </div>
      </div>
    `:`
      <div class="card mb-6">
        <div class="card-body flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3>Kết nối cơ hội nghề nghiệp chuẩn Production</h3>
            <p class="text-sm text-muted mt-2">
              Đăng nhập bằng Email, Số điện thoại hoặc Tên đăng nhập (tài khoản demo:
              <code>uv@demo.vn</code>, <code>nt@demo.vn</code>, <code>admin@demo.vn</code> — mật khẩu <code>123456</code>).
            </p>
          </div>
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" class="btn btn-secondary btn-sm" data-auth-action="login">
              ${m("logIn","icon-sm")}
              <span>Đăng nhập</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-auth-action="register">
              <span>Đăng ký tài khoản</span>
            </button>
          </div>
        </div>
      </div>
    `,{mainEl:k,cleanup:$}=kt(at,{activePath:t,onNavigate:b=>a(b),onOpenLogin:()=>ht({onSuccess:i}),onOpenRegister:()=>$t({onSuccess:i}),onOpenChangePassword:()=>G(),onLogout:()=>et(a),content:`
      <section class="page-header">
        <div>
          <h1>${e(c)}</h1>
          <p class="page-header-subtitle">
            Phase 2 — Hệ thống Xác thực JWT, RBAC &amp; Chống Brute-force (FR1.1 – FR1.2).
          </p>
        </div>
      </section>

      ${x}

      ${mt({iconName:"briefcase",title:t==="/"?"Cổng Tìm kiếm Việc làm sẽ được kích hoạt tại Phase 4":`${c} sẽ được hoàn thiện ở Phase kế tiếp`,description:"Xác thực JWT (Access Token 15 phút + Refresh Cookie 7 ngày), phân quyền RBAC và Đổi mật khẩu đã hoạt động hoàn chỉnh."})}
    `}),v=_(k,"click","[data-auth-action], [data-portal-nav]",(b,g)=>{const o=g.getAttribute("data-portal-nav");if(o){a(o);return}const r=g.getAttribute("data-auth-action");r==="login"&&ht({onSuccess:i}),r==="register"&&$t({onSuccess:i}),r==="password"&&G()});return()=>{v(),$()}}function ge({workspaceType:t,activePath:a,navigate:n}){const{user:l}=tt(),s=t===S.ADMIN,d={"/employer/jobs":"Quản lý Tin tuyển dụng","/employer/candidates":"Hồ sơ Ứng viên","/employer/talents":"Kho CV Công khai","/employer/company":"Hồ sơ Doanh nghiệp","/admin/stats":"Thống kê Hệ thống","/admin/logs":"Nhật ký Audit Log","/admin/moderation":"Kiểm duyệt Tin tuyển dụng","/admin/users":"Quản lý Người dùng","/admin/employers":"Quản lý Doanh nghiệp","/admin/categories":"Quản lý Danh mục động","/trash":"Thùng rác (30 ngày)"}[a]||(s?"Quản trị Hệ thống":"Không gian Nhà tuyển dụng"),c=!s&&(l!=null&&l.verificationStatus)&&l.verificationStatus!=="VERIFIED"?`
        <div class="form-alert form-alert-info mb-6">
          ${m("info","icon-sm")}
          <span>
            Hồ sơ doanh nghiệp <strong>${e(l.companyName||"")}</strong> đang ở trạng thái
            <strong>${e(l.verificationStatus)}</strong>. Tài khoản cần được Quản trị viên xác minh trước khi đăng tin tuyển dụng.
          </span>
        </div>
      `:"",{mainEl:x,cleanup:k}=ut(at,{workspaceType:t,pageTitle:d,activePath:a,onNavigate:v=>n(v),onOpenChangePassword:()=>G(),onLogout:()=>et(n),content:`
      <section class="page-header">
        <div>
          <h1>${e(d)}</h1>
          <p class="page-header-subtitle">
            Phiên làm việc đã được xác thực JWT (${e((l==null?void 0:l.email)||"")}).
          </p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-ws-password>
          ${m("key","icon-sm")}
          <span>Đổi mật khẩu</span>
        </button>
      </section>

      ${c}

      ${mt({iconName:s?"shield":"building",title:`Đã điều hướng đúng ${s?"Workspace Quản trị viên":"Workspace Nhà tuyển dụng"}`,description:"Nội dung nghiệp vụ chi tiết của màn hình này sẽ được nối API ở các Phase tiếp theo theo đúng lộ trình Blueprint."})}
    `}),$=_(x,"click","[data-ws-password]",()=>{G()});return()=>{$(),k()}}const ia=ze({routes:[{path:"/",roles:[S.GUEST,S.SEEKER,S.EMPLOYER,S.ADMIN],render:t=>aa({appRoot:at,...t})},{path:"/seeker/profile",roles:[S.SEEKER],render:t=>sn({appRoot:at,...t})},{path:"/seeker/cvs",roles:[S.SEEKER],render:t=>pn({appRoot:at,...t})},{path:"/seeker/saved",roles:[S.SEEKER],render:t=>fn({appRoot:at,...t})},{path:"/seeker/applications",roles:[S.SEEKER],render:t=>$n({appRoot:at,...t})},{path:"/seeker/:section",roles:[S.SEEKER],render:t=>sa(t)},{path:"/employer/company",roles:[S.EMPLOYER],render:t=>Tn({appRoot:at,...t})},{path:"/employer/jobs",roles:[S.EMPLOYER],render:t=>An({appRoot:at,...t})},{path:"/employer/candidates",roles:[S.EMPLOYER],render:t=>Dn({appRoot:at,...t})},{path:"/employer/talents",roles:[S.EMPLOYER],render:t=>Hn({appRoot:at,...t})},{path:"/employer/:section",roles:[S.EMPLOYER],render:t=>ge({...t,workspaceType:S.EMPLOYER,activePath:t.path})},{path:"/admin/stats",roles:[S.ADMIN],render:t=>Yn({appRoot:at,...t})},{path:"/admin/logs",roles:[S.ADMIN],render:t=>Gn({appRoot:at,...t})},{path:"/admin/users",roles:[S.ADMIN],render:t=>Kn({appRoot:at,...t})},{path:"/admin/employers",roles:[S.ADMIN],render:t=>Fn({appRoot:at,...t})},{path:"/admin/moderation",roles:[S.ADMIN],render:t=>Jn({appRoot:at,...t})},{path:"/admin/categories",roles:[S.ADMIN],render:t=>Xn({appRoot:at,...t})},{path:"/admin/:section",roles:[S.ADMIN],render:t=>ge({...t,workspaceType:S.ADMIN,activePath:t.path})},{path:"/trash",roles:[S.SEEKER,S.EMPLOYER,S.ADMIN],render:t=>ta({appRoot:at,...t})}],onForbidden:({role:t,navigate:a})=>{t===S.GUEST?(N.warning("Vui lòng đăng nhập để truy cập khu vực này."),ht({onSuccess:n=>Tt(n,a)})):N.warning("Bạn không có quyền truy cập khu vực này.")},onNotFound:({navigate:t})=>{t("/",{replace:!0})}});(async function(){await je(),ia.start()})();
