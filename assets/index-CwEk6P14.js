import{r as c,j as e,c as x}from"./index-DI3Mw52D.js";import{S as m}from"./spanLoading-BKIxEtee.js";import{c as r}from"./createLucideIcon-CrTP4kgJ.js";/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",key:"1cjeqo"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",key:"19qd67"}]],f=r("link",p);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],u=r("mail",j);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],y=r("map-pin",g);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],v=r("phone",N);function w({name:s}){const t=(s||"?").split(" ").map(a=>a[0]).slice(0,2).join("").toUpperCase();return e.jsx("div",{className:"grid size-14 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 font-semibold text-white",children:t})}function n({iconField:s,classField:t,children:a}){const i=s||null;return e.jsx(e.Fragment,{children:e.jsxs("div",{className:x("relative flex gap-2 text-gray-600 hover:text-blue-500",t),children:[i&&e.jsx(i,{className:"mt-1 size-4"}),a]})})}const b=s=>s?s.startsWith("http://")||s.startsWith("https://")?s:`https://${s}`:"";function M(){const[s,t]=c.useState(""),[a,i]=c.useState(!0),l=b(s.website);return c.useEffect(()=>{async function d(){try{const h=await(await fetch("https://jsonplaceholder.typicode.com/users/1")).json();t(h)}catch(o){console.error("Lỗi fetch:",o)}finally{i(!1)}}d()},[]),e.jsx("div",{className:"mx-auto flex min-h-[calc(100vh-124px)] max-w-xl items-center",children:e.jsx("div",{className:"w-full max-w-xl",children:a?e.jsxs("div",{className:"flex justify-center gap-0",children:[e.jsx(m,{className:"mr- mt-1 size-4"}),e.jsx("p",{children:"Đang tải dữ liệu..."})]}):e.jsx("div",{className:"rounded-2xl bg-white p-6 shadow",children:e.jsxs("div",{className:"flex gap-4",children:[e.jsx(w,{name:s.name}),e.jsxs("div",{className:"flex flex-col space-y-1 text-gray-500 not-first:text-sm",children:[e.jsxs("div",{className:"flex flex-row justify-center gap-2 text-lg",children:[e.jsx("h1",{className:"font-bold text-gray-700",children:s.name}),e.jsx("p",{children:"•"}),e.jsxs("p",{className:"",children:["@",s.username]})]}),e.jsx(n,{iconField:v,children:e.jsx("a",{href:`tel:${s.phone}`,className:"hover:no-underline",children:s.phone})}),e.jsx(n,{iconField:u,children:e.jsx("a",{href:`mailto:${s.email}`,className:"hover:no-underline",children:s.email})}),e.jsxs(n,{iconField:y,children:[s.address?.street,", ",s.address?.city]}),e.jsx(n,{iconField:f,children:l?e.jsx("a",{href:l,target:"_blank",rel:"noreferrer",className:"cursor-pointer hover:no-underline",children:s.website}):"—"})]})]})})})})}export{M as default};
