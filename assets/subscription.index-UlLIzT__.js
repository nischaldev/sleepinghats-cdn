import{dP as s}from"./mftsccs-browser-B4xpZ6Cz.js";import{m as e}from"./mainView.class-C4NLGCWW.js";import{y as n,f as o}from"./index-Cbaon3lA.js";import{N as a}from"./navbar.component-b2n_NKua.js";import"./codemirror-B6qdlLvx.js";import"./vendor-vUhUC0ZM.js";import"./ckeditor-Cw9bcqxY.js";import"./eslint4b-BLWGvIOa.js";import"./prettier-ClL2wQep.js";import"./loginModal.service-DKuO11Ux.js";class N extends e{constructor(t){super(t),this.setTitle("Subscription")}async getHtml(){const t=await n(),i=await new a(t).getHtml();return setTimeout(async()=>{const r=document.getElementById("subscription-render");await s(o.subscriptionId,r,"",!1)},0),`
    ${i}
        <div id="subscription-render"></div>
        `}}export{N as default};
