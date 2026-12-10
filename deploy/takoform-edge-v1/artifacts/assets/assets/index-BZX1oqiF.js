import{r as d,j as a}from"./index-ZVFVNKO1.js";import{T as R}from"./ToolTextInput-DBugTwUa.js";import{T as x}from"./ToolTextResult-Dua3Io-L.js";import{S as f}from"./SimpleRadio-DLMBro3w.js";import{C as h}from"./CheckboxWithDesc-cw6ITIpf.js";import{T as g}from"./ToolContent-C6G8nFIc.js";import"./ContentPaste-D00H7Qwh.js";import"./InputFooter-Ckdbx1TW.js";import"./TextField-CzTP0Wt7.js";import"./ResultFooter-CVkO4urL.js";import"./index-Djc6_I7M.js";import"./Radio-2B8DQKqg.js";import"./SwitchBase-Cyazf0x1.js";import"./FormControlLabel-C6aBp0ff.js";import"./Checkbox-DS2t_t10.js";function v(m,s){let n=m.split(`
`);s.newlines==="delete"&&(n=n.filter(e=>e.trim()!=="")),s.trimTextLines&&(n=n.map(e=>e.trim()));const c=s.newlines==="preserve",o=e=>c&&e.trim()==="";let r=[];if(s.mode==="all"){const e=new Set;r=n.filter(t=>o(t)?!0:e.has(t)?!1:(e.add(t),!0))}else if(s.mode==="consecutive")r=n.filter((e,t,i)=>o(e)?!0:t===0||e!==i[t-1]);else if(s.mode==="unique"){const e=new Map;n.forEach(t=>{o(t)||e.set(t,(e.get(t)||0)+1)}),r=n.filter(t=>o(t)||e.get(t)===1)}if(s.sortLines)if(c){const e=r.filter(i=>!o(i)).sort();let t=0;r=r.map(i=>o(i)?i:e[t++])}else r.sort();return r.join(`
`)}const p={mode:"all",newlines:"filter",sortLines:!1,trimTextLines:!1},L=[{title:"Remove All Duplicate Lines",description:"If this option is selected, then all repeated lines across entire text are removed, starting from the second occurrence.",value:"all"},{title:"Remove Consecutive Duplicate Lines",description:"If this option is selected, then only consecutive repeated lines are removed.",value:"consecutive"},{title:"Leave Absolutely Unique Text Lines",description:"If this option is selected, then all lines that appear more than once are removed.",value:"unique"}],C=[{title:"Preserve All Newlines",description:"Leave all empty lines in the output.",value:"preserve"},{title:"Filter All Newlines",description:"Process newlines as regular lines.",value:"filter"},{title:"Delete All Newlines",description:"Before filtering uniques, remove all newlines.",value:"delete"}],T=[{title:"Remove Duplicate Items from List",description:"Removes duplicate items from a shopping list, keeping only the first occurrence of each item.",sampleText:`Apples
Bananas
Milk
Eggs
Bread
Milk
Cheese
Apples
Yogurt`,sampleResult:`Apples
Bananas
Milk
Eggs
Bread
Cheese
Yogurt`,sampleOptions:{...p,mode:"all",newlines:"filter",sortLines:!1,trimTextLines:!1}},{title:"Clean Consecutive Duplicates",description:"Removes consecutive duplicates from log entries, which often happen when a system repeatedly logs the same error.",sampleText:`[INFO] Application started
[ERROR] Connection failed
[ERROR] Connection failed
[ERROR] Connection failed
[INFO] Retrying connection
[ERROR] Authentication error
[ERROR] Authentication error
[INFO] Connection established`,sampleResult:`[INFO] Application started
[ERROR] Connection failed
[INFO] Retrying connection
[ERROR] Authentication error
[INFO] Connection established`,sampleOptions:{...p,mode:"consecutive",newlines:"filter",sortLines:!1,trimTextLines:!1}},{title:"Extract Unique Entries Only",description:"Filters a list to keep only entries that appear exactly once, removing any duplicated items entirely.",sampleText:`Red
Blue
Green
Blue
Yellow
Purple
Red
Orange`,sampleResult:`Green
Yellow
Purple
Orange`,sampleOptions:{...p,mode:"unique",newlines:"filter",sortLines:!1,trimTextLines:!1}},{title:"Sort and Clean Data",description:"Removes duplicate items from a list, trims whitespace, and sorts the results alphabetically.",sampleText:`  Apple
Banana
 Cherry
Apple
   Banana
Dragonfruit
 Elderberry `,sampleResult:`Apple
Banana
Cherry
Dragonfruit
Elderberry`,sampleOptions:{...p,mode:"all",newlines:"filter",sortLines:!0,trimTextLines:!0}}];function F({title:m}){const[s,n]=d.useState(""),[c,o]=d.useState(""),r=(e,t)=>{o(v(t,e))};return a.jsx(g,{title:m,input:s,inputComponent:a.jsx(R,{value:s,onChange:n}),resultComponent:a.jsx(x,{title:"Text without duplicates",value:c}),initialValues:p,getGroups:({values:e,updateField:t})=>[{title:"Operation Mode",component:L.map(({title:i,description:u,value:l})=>a.jsx(f,{checked:l===e.mode,title:i,description:u,onClick:()=>t("mode",l)},l))},{title:"Newlines, Tabs and Spaces",component:[...C.map(({title:i,description:u,value:l})=>a.jsx(f,{checked:l===e.newlines,title:i,description:u,onClick:()=>t("newlines",l)},l)),a.jsx(h,{checked:e.trimTextLines,title:"Trim Text Lines",description:"Before filtering uniques, remove tabs and spaces from the beginning and end of all lines.",onChange:i=>t("trimTextLines",i)},"trimTextLines")]},{title:"Sort Lines",component:[a.jsx(h,{checked:e.sortLines,title:"Sort the Output Lines",description:"After removing the duplicates, sort the unique lines.",onChange:i=>t("sortLines",i)},"sortLines")]}],compute:r,setInput:n,exampleCards:T})}export{F as default};
