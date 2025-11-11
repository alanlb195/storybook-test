import{j as p}from"./jsx-runtime-u17CrQMm.js";const t=({label:l,size:o="normal",allCaps:n=!1,color:c,fontColor:i})=>p.jsx("span",{className:`
            ${o}
            ${c}
        `,style:{color:i},children:n?l.toUpperCase():l});t.__docgenInfo={description:"",methods:[],displayName:"MyLabel",props:{label:{required:!0,tsType:{name:"string"},description:"Text to display"},size:{required:!1,tsType:{name:"union",raw:"'normal' | 'h1' | 'h2' | 'h3'",elements:[{name:"literal",value:"'normal'"},{name:"literal",value:"'h1'"},{name:"literal",value:"'h2'"},{name:"literal",value:"'h3'"}]},description:"Label size",defaultValue:{value:"'normal'",computed:!1}},allCaps:{required:!1,tsType:{name:"boolean"},description:"Capitalize all letters",defaultValue:{value:"false",computed:!1}},color:{required:!1,tsType:{name:"union",raw:"'text-primary' | 'text-secondary' | 'text-tertiary'",elements:[{name:"literal",value:"'text-primary'"},{name:"literal",value:"'text-secondary'"},{name:"literal",value:"'text-tertiary'"}]},description:"Label color"},fontColor:{required:!1,tsType:{name:"string"},description:"Font color"}}};const u={title:"UI/labels/MyLabel",component:t,tags:["autodocs"],parameters:{layout:"centered"},argTypes:{}},e={args:{label:"Basic Label"}},a={args:{label:"All caps label",allCaps:!0}},r={args:{label:"Basic Label",color:"text-secondary"}},s={args:{label:"Basic Label",fontColor:"#ff0000ff"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Basic Label'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'All caps label',
    allCaps: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Basic Label',
    color: 'text-secondary'
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Basic Label',
    fontColor: '#ff0000ff'
  }
}`,...s.parameters?.docs?.source}}};const d=["Basic","AllCaps","Secondary","CustomColor"];export{a as AllCaps,e as Basic,s as CustomColor,r as Secondary,d as __namedExportsOrder,u as default};
