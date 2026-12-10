import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{r as w}from"./index-DRjF_FHU.js";import{K as o,G as d,R as c,C as n,P as i,v as ea,w as aa,N as Xe,O as Ze,Q as m,I as ta,U as na}from"./Breadcrumb-BWO9G337.js";import{c as O}from"./global-Bg4T8zex.js";import{d as p,c as v}from"./Table-CeU1Pbmn.js";import"./index-DqsfaJzi.js";const Pa={title:"TableV2",component:o,tags:["autodocs"],parameters:{docs:{description:{component:"In progress: the new Dexma table. To move a screen to it, change its import from `Table` to `TableV2`; `Table` itself is unchanged. Its look is fixed: `className`, `style` and app CSS written for `.ant-table…` don't reach it (its classes start with `dexma-table`). Pass `lang` (the DatePicker codes) to translate its labels."}}}},sa=na(),ra=()=>{const[a,t]=w.useState([]),[r,g]=w.useState(10),[h,s]=w.useState(1),[l,u]=w.useState(p.slice((h-1)*r,h*r)),y={selectedRowKeys:a,onChange:b=>{t(b)}},f=(b,W)=>{g(W),s(b),u(p.slice((b-1)*W,b*W))};return e.jsx("div",{children:e.jsx(sa,{rowSelection:y,columns:v,dataSource:l,currentPage:h,totalRegisters:p.length,pageSize:r,onPageChange:f,showSizeChanger:!0,showTotal:b=>`Total ${b} items`,rowsCanBeSelectAriaLabel:"Check to select row",selectAllRowsAriaLabel:"Select all"})})},k=()=>{const[a,t]=w.useState(10),[r,g]=w.useState(1),[h,s]=w.useState(p.slice((r-1)*a,r*a)),l=(u,x)=>{t(x),g(u),s(p.slice((u-1)*x,u*x))};return e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Tables allow arranging and organising data into rows and columns. A wrapper for Ant Design Table so check their documentation for further information."})}),e.jsx(n,{xs:12,children:e.jsx(o,{dataSource:h,columns:v,totalRegisters:p.length,pageSize:a,currentPage:r,showSizeChanger:!0,showTotal:u=>`Total ${u} items`,onPageChange:l,prevPageAriaLabel:"Previous page",nextPageAriaLabel:"Next page",prevDotsPageAriaLabel:"Jump to previous 5 pages",nextDotsPageAriaLabel:"Jump to next 5 pages"})})]})})},T=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Table loading"})}),e.jsx(n,{xs:12,children:e.jsx(o,{dataSource:p,columns:v,isLoading:!0,isPaginated:!1})})]})}),P=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Table error"})}),e.jsx(n,{xs:12,children:e.jsx(o,{dataSource:p,columns:v,isPaginated:!1,showError:!0,errorContent:e.jsx(ea,{variant:aa.ERROR,title:"Error data",info:"Please check and modify the following information before resubmitting."})})})]})}),I=()=>e.jsx(d,{fluid:!0,children:e.jsx(c,{children:e.jsx(n,{xs:12,children:e.jsx(ra,{})})})}),C=()=>{const a=[{title:"Component categorisation",dataIndex:"categorisation",key:"categorisation"},{title:"Devices",dataIndex:"devices",key:"devices"},{title:"Configuration",dataIndex:"configuration",key:"configuration"}],t=[{key:1,categorisation:"Electricity",description:"Electricity",children:[{key:11,categorisation:"Consumption",devices:"Device name",configuration:"Measured",children:[{key:111,categorisation:"HVAC",configuration:"Unmeasured",children:[{key:1111,categorisation:"Subtotals",devices:"device name, device name",configuration:"Partially measured"}]},{key:112,categorisation:"Heating system",configuration:"Calculated",children:[{key:1121,categorisation:"Subtotals",devices:"device name, device name",configuration:"Measured"}]},{key:113,categorisation:"Lighting",configuration:"Measured",children:[{key:1131,categorisation:"Subtotals",devices:"device name, device name",configuration:"Measured"}]},{key:114,categorisation:"Example",configuration:"Measured",children:[{key:1141,categorisation:"Subtotals",devices:"device name, device name",configuration:"Partially measured"}]}]}]},{key:2,categorisation:"Gas",description:"Gas",children:[{key:21,categorisation:"Consumption",devices:"device name",configuration:"Measured"}]},{key:3,categorisation:"Water",description:"Water",children:[{key:31,categorisation:"Consumption",devices:"device name",configuration:"Measured"}]}];return e.jsx(o,{columns:a,dataSource:t,expandable:{},isPaginated:!1})},S=()=>{const a=()=>{const g=[{title:"Project details",dataIndex:"project_details",key:"project_details",width:"25%"},{title:"Type",dataIndex:"type",key:"type",width:"20%"},{title:"Target",dataIndex:"target",key:"target",width:"11%"},{title:"Saved %",dataIndex:"saved",key:"saved",width:"14%"},{title:"Saved Total",dataIndex:"saved_total",key:"saved_total",width:"30%"}],h=[];for(let s=0;s<6;s+=1)h.push({key:s,project_details:s,type:"Standard",target:`${(s+Math.random()*100).toFixed(1)}%`,saved:`${(s*2+Math.random()*100).toFixed(2)}%`,saved_total:(s*1e3+Math.random()*1e3).toFixed(2)});return e.jsx(o,{isExpanded:!0,columns:g,dataSource:h,isPaginated:!1,bordered:!1})},t=[{title:"Group details",dataIndex:"group_details",key:"group_details"},{title:"Projects",dataIndex:"projects",key:"projects"},{title:"Target",dataIndex:"target",key:"target"},{title:"Saved %",dataIndex:"saved",key:"saved"},{title:"Saved Total",dataIndex:"saved_total",key:"saved_total"},{title:"Time Savings",dataIndex:"time_savings",key:"time_savings"}],r=[];for(let g=0;g<3;g+=1)r.push({key:g,group_details:"School",projects:g,target:"5.0%",saved:"0.41%",saved_total:"10.3.4.5654",time_savings:"asdasda",expandable:!0});return e.jsx(d,{fluid:!0,children:e.jsx(c,{children:e.jsx(n,{xs:12,children:e.jsx(o,{isExpanded:!0,columns:t,expandable:{expandedRowRender:a},dataSource:r,isPaginated:!1})})})})},J=[{size:"large",label:"Large (default): 16px vertical padding, 54px rows"},{size:"middle",label:"Medium: 12px vertical padding, 46px rows"},{size:"small",label:"Small: 8px vertical padding, 38px rows"}],R=()=>e.jsx(d,{fluid:!0,children:J.map(({size:a,label:t})=>e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:t})}),e.jsx(n,{xs:12,children:e.jsx(o,{size:a,dataSource:p.slice(0,3),columns:v,isPaginated:!1})})]},a))}),ia=[32,45,27,51,38],j=p.slice(0,5).map((a,t)=>({...a,age:ia[t]})),oa=[{title:"Name",dataIndex:"name",sorter:(a,t)=>a.name.localeCompare(t.name),defaultSortOrder:"descend"},{title:"Age",dataIndex:"age",sorter:(a,t)=>a.age-t.age},{title:"Address",dataIndex:"address"}],V=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Sorting: antd default. Click Name or Age to sort. The sorted column is a shade darker than its row, ticked rows included."})}),e.jsx(n,{xs:12,children:e.jsx(o,{dataSource:j,columns:oa,rowSelection:{defaultSelectedRowKeys:[j[1].key]},isPaginated:!1})})]})}),A=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Empty: no rows to show."})}),e.jsx(n,{xs:12,children:e.jsx(o,{dataSource:[],columns:v,isPaginated:!1})})]})}),L=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Inside a box, such as a dashboard widget (Figma 7142:16760, work in progress): showCard=false drops the table's own card, so the table sits straight in the box, 4px inside its border, as in the frame. The footer stays."})}),e.jsx(n,{xs:12,children:e.jsx("div",{style:{background:O.white,border:`1px solid ${O.gray200}`,borderRadius:8,padding:4},children:e.jsx(o,{dataSource:p.slice(0,5),columns:v,totalRegisters:p.length,pageSize:5,showTotal:a=>`Total ${a} items`,showCard:!1})})})]})}),la=[{title:"Name",dataIndex:"name",key:"name",info:"Full name, as registered",search:{placeholder:"Search name"},sorter:(a,t)=>a.name.localeCompare(t.name),onFilter:(a,t)=>t.name.toLowerCase().includes(String(a).toLowerCase())},{title:"Age",dataIndex:"age",sorter:(a,t)=>a.age-t.age},{title:"Age group",dataIndex:"age",key:"ageGroup",filters:[{text:"Under 40",value:"under"},{text:"40 and over",value:"over"}],onFilter:(a,t)=>a==="under"?t.age<40:t.age>=40},{title:"Address",dataIndex:"address",info:"Postal address"}],E=()=>e.jsx(d,{fluid:!0,children:J.map(({size:a,label:t})=>e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsxs(i,{margin:"1rem 0 1rem 0",children:[t,". Name has info, search and sorting; Age sorts; Age group filters; Address has info."]})}),e.jsx(n,{xs:12,children:e.jsx(o,{size:a,dataSource:j,columns:la,isPaginated:!1})})]},a))}),da=[{title:"Name",dataIndex:"name",ellipsis:!0},{title:"Age",dataIndex:"age",width:80},{title:"Address",dataIndex:"address",ellipsis:!0}],ca=[{title:"Name",dataIndex:"name"},{title:"Age",dataIndex:"age",width:80},{title:"Address",dataIndex:"address"}],z=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Truncation is opt-in: Name and Address set ellipsis: true. Unsized columns keep at least 60px (here 60 + 80 + 60 + 40 for the checkboxes = 240px), so this 220px box scrolls sideways instead of squeezing them."})}),e.jsx(n,{xs:12,children:e.jsx("div",{style:{maxWidth:220},children:e.jsx(o,{dataSource:j,columns:da,rowSelection:{},isPaginated:!1})})}),e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"The same columns without ellipsis size to their content."})}),e.jsx(n,{xs:12,children:e.jsx("div",{style:{maxWidth:220},children:e.jsx(o,{dataSource:j,columns:ca,rowSelection:{},isPaginated:!1})})})]})}),ua=[{key:"long",site:"Barcelona headquarters, main building",address:"Carrer de Pallars 193, 08005 Barcelona, Spain",energy:"1,204,567.89 kWh",change:"+12.4% vs the same month last year",late:!0,status:"Data is three days late",meter:"DEV-0042-ELEC-MAIN-FLOOR-03",report:"Open the full consumption report",reading:98765432101234},{key:"short",site:"Madrid",address:"Gran Vía 1",energy:"12 kWh",change:"+1%",late:!1,status:"On time",meter:"DEV-7",report:"View",reading:42}],ma=[{title:"Text",key:"site",width:130,ellipsis:!0,render:(a,t)=>e.jsx(m.Text,{secondLine:t.address,children:t.site})},{title:"Numeric",key:"energy",width:130,align:"right",ellipsis:!0,render:(a,t)=>e.jsx(m.Numeric,{value:t.energy,comparison:{value:t.change,direction:"up",tone:"bad"}})},{title:"Feedback",key:"status",width:130,ellipsis:!0,render:(a,t)=>e.jsx(m.Feedback,{status:t.late?"warning":"success",children:t.status})},{title:"Code",key:"meter",width:130,ellipsis:!0,render:(a,t)=>e.jsx(m.Code,{children:t.meter})},{title:"Action",key:"report",width:130,ellipsis:!0,render:(a,t)=>e.jsx(m.Action,{onClick:()=>{},children:t.report})},{title:"Plain text",dataIndex:"address",width:130,ellipsis:!0},{title:"Plain number",dataIndex:"reading",width:130,align:"right",ellipsis:!0}],G=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"In a column with ellipsis: true, text that doesn't fit ends in “…”. Hover it to read it in full in a tooltip; text that fits shows none. The first row is cut short in every column, the second fits. Plain text and numbers, from dataIndex or a render that returns them, get the same tooltip; other custom content doesn't."})}),e.jsx(n,{xs:12,children:e.jsx("div",{style:{maxWidth:920},children:e.jsx(o,{dataSource:ua,columns:ma,isPaginated:!1})})})]})}),ga=["2024-01-15","2025-03-02","2024-07-21","2025-11-30","2024-05-08"],U=j.map((a,t)=>({...a,joined:ga[t]})),_=()=>{const[a,t]=w.useState(["2024"]),[r,g]=w.useState(U.filter(s=>s.joined.startsWith("2024")).length),h=[{title:"Name",dataIndex:"name",key:"name",search:{placeholder:"Search name"},onFilter:(s,l)=>l.name.toLowerCase().includes(String(s).toLowerCase())},{title:"Age group",dataIndex:"age",key:"ageGroup",filters:[{text:"Under 40",value:"under"},{text:"40 and over",value:"over"}],onFilter:(s,l)=>s==="under"?l.age<40:l.age>=40},{title:"Joined",dataIndex:"joined",key:"joined",filters:[{text:"In 2024",value:"2024"},{text:"In 2025",value:"2025"}],filteredValue:a,onFilter:(s,l)=>l.joined.startsWith(String(s)),filterLabel:s=>`Joined in ${s.join(" or ")}`},{title:"Address",dataIndex:"address"}];return e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Filter bar: one chip per filtered column. Joined is controlled by the story and labelled with filterLabel; Name (search) and Age group are left to the table. Removing a chip clears that filter."})}),e.jsx(n,{xs:12,children:e.jsx(o,{dataSource:U,columns:h,filterSummary:`Showing ${r} of ${U.length} items`,onChange:(s,l,u,x)=>{t(l.joined??null),g(x.currentDataSource.length)},isPaginated:!1})})]})})},F=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Tree data: the arrows have their own column. Collapse-all sits in its header and closes every open row, at every level; it is disabled while none is open."})}),e.jsx(n,{xs:12,children:e.jsx(C,{})}),e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:"Detail rows: the same arrow column, with collapse-all in its header."})}),e.jsx(n,{xs:12,children:e.jsx(S,{})})]})}),ha=()=>{const[a,t]=w.useState(!0);return e.jsx(m.Favorite,{isFavorite:a,onChange:t,ariaLabel:"Favourite"})},pa=[{key:"text",type:"Text",example:e.jsx(m.Text,{secondLine:"Barcelona",leading:e.jsx(ta,{name:"star",size:24,ariaLabel:"","aria-hidden":!0}),children:"Main office"})},{key:"tags",type:"Tags",example:e.jsx(m.Tags,{tags:["Gas","Water"]})},{key:"numeric",type:"Numeric",example:e.jsx(m.Numeric,{value:"1,204 kWh",comparison:{value:"+12%",direction:"up",tone:"bad"}})},{key:"badge",type:"Badge",example:e.jsx(m.Badge,{color:"irisBlue",ariaLabel:"Online"})},{key:"mv",type:"M&V",example:e.jsx(m.MV,{rows:[{percent:50,tone:"neutral",label:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"618"})," / 7 30 days"]})},{percent:66,target:63,tone:"positive",label:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"-40.9%"})," / 70,0 %"]})}]})},{key:"feedback",type:"Feedback",example:e.jsx(m.Feedback,{status:"warning",children:"Feedback"})},{key:"action",type:"Action",example:e.jsx(m.Action,{onClick:()=>{},children:"View report"})},{key:"boolean",type:"Boolean",example:e.jsxs("span",{style:{display:"inline-flex",gap:16},children:[e.jsx(m.Boolean,{value:!0,trueLabel:"Yes",falseLabel:"No"}),e.jsx(m.Boolean,{value:!1,trueLabel:"Yes",falseLabel:"No"})]})},{key:"code",type:"Code",example:e.jsx(m.Code,{children:"DEV-0042"})},{key:"actions",type:"Actions",example:e.jsx(m.Actions,{ariaLabel:"Row actions",items:[{text:"Edit"},{text:"Delete"}]})},{key:"favorite",type:"Favorite",example:e.jsx(ha,{})},{key:"check",type:"Check",example:"The checkbox column (rowSelection)"},{key:"expand",type:"Expand",example:"The arrow column (expandable); open this row"},{key:"empty",type:"Empty",example:null},{key:"free",type:"Free",example:e.jsx(i,{margin:"0",children:"Any content, through render"})}],xa=()=>e.jsx(i,{margin:"0",children:"Expanded row content"}),wa={expandedRowRender:xa,rowExpandable:a=>a.key==="expand"},ya=[{title:"Type",dataIndex:"type",width:140},{title:"Example",dataIndex:"example",render:a=>a}],D=()=>e.jsx(d,{fluid:!0,children:J.map(({size:a,label:t})=>e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsxs(i,{margin:"1rem 0 1rem 0",children:[t,". All 15 Figma cell types: the 11 TableCell components, then Check, Expand, Empty and Free."]})}),e.jsx(n,{xs:12,children:e.jsx(o,{size:a,dataSource:pa,columns:ya,rowSelection:{},expandable:wa,isPaginated:!1})})]},a))}),$=[{title:"Name",dataIndex:"name",key:"name",search:{placeholder:"Search name"},onFilter:(a,t)=>t.name.toLowerCase().includes(String(a).toLowerCase())},{title:"Age",dataIndex:"age",key:"age"},{title:"Address",dataIndex:"address",key:"address"}],M=()=>e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsxs(i,{margin:"1rem 0 1rem 0",children:[e.jsx("code",{children:"columnView={{ title }}"})," adds the View button: untick a column to hide it, drag its handle (or press ↑/↓ on it) to move it. Hiding a filtered column clears its filter. The choice lasts while the table is mounted."]})}),e.jsx(n,{xs:12,children:e.jsx(o,{dataSource:p.slice(0,5),columns:$,columnView:{title:"Users"},isPaginated:!1})})]})}),N=()=>{const a=Xe($);return e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsxs(i,{margin:"1rem 0 1rem 0",children:["To put the View button anywhere in the page, hold the view yourself: ",e.jsxs("code",{children:["const view = useColumnView(columns, ","{ isLoading }",")"]}),", then"," ",e.jsx("code",{children:"<ColumnViewButton view={view} title='Users' />"})," where you want it and ",e.jsx("code",{children:"<TableV2 columns={columns} columnView={view} />"}),". Pass the same columns to both."]})}),e.jsxs(n,{xs:12,children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16},children:[e.jsx(i,{margin:"0",children:"Users"}),e.jsx(Ze,{view:a,title:"Users"})]}),e.jsx(o,{dataSource:p.slice(0,5),columns:$,columnView:a,isPaginated:!1})]})]})})},q=["London","Madrid","Paris"],fa=p.map((a,t)=>({...a,age:20+t*7%40,city:q[t%q.length]})),ba=({page:a,pageSize:t,filters:r,sorter:{field:g,order:h}})=>new Promise(s=>{setTimeout(()=>{const l=fa.filter(y=>{var f;return!((f=r.city)!=null&&f.length)||r.city.includes(y.city)}),u=g,x=h?[...l].sort((y,f)=>String(y[u]).localeCompare(String(f[u]),void 0,{numeric:!0})*(h==="descend"?-1:1)):l;s({rows:x.slice((a-1)*t,a*t),total:l.length})},800)}),H=[{title:"Name",dataIndex:"name",key:"name",sorter:!0},{title:"Age",dataIndex:"age",key:"age",sorter:!0},{title:"City",dataIndex:"city",key:"city",filters:q.map(a=>({text:a,value:a}))},{title:"Address",dataIndex:"address",key:"address"}],B=()=>{const[a,t]=w.useState({page:1,pageSize:10,filters:{},sorter:{}}),[r,g]=w.useState(),[h,s]=w.useState(!0);w.useEffect(()=>{let u=!0;return s(!0),ba(a).then(x=>{u&&(g(x),s(!1))}),()=>{u=!1}},[a]);const l=Xe(H,{isLoading:h});return e.jsx(d,{fluid:!0,children:e.jsxs(c,{children:[e.jsx(n,{xs:12,children:e.jsx(i,{margin:"1rem 0 1rem 0",children:'Every sort, filter, page or hidden column "calls the API" (800 ms here). Meanwhile the table keeps its last rows, dimmed and locked, and so does the View button.'})}),e.jsxs(n,{xs:12,children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16},children:[e.jsx(i,{margin:"0",children:"Users"}),e.jsx(Ze,{view:l,title:"Users"})]}),e.jsx(o,{dataSource:r==null?void 0:r.rows,columns:H,columnView:l,isLoading:h,totalRegisters:r==null?void 0:r.total,currentPage:a.page,pageSize:a.pageSize,onChange:(u,x,y)=>t(f=>({...f,page:1,filters:x,sorter:[].concat(y)[0]??{}})),onPageChange:(u,x)=>t(y=>({...y,page:u,pageSize:x}))})]})]})})};var Q,K,Y;k.parameters={...k.parameters,docs:{...(Q=k.parameters)==null?void 0:Q.docs,source:{originalSource:`() => {
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataSource, setDataSource] = useState(dataTable.slice((currentPage - 1) * pageSize, currentPage * pageSize));
  const onPageChange = (page: number, size: number) => {
    setPageSize(size);
    setCurrentPage(page);
    setDataSource(dataTable.slice((page - 1) * size, page * size));
  };
  return <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>
                    Tables allow arranging and organising data into rows and columns. A wrapper for Ant Design Table so check their documentation for further information.
                </Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={dataSource} columns={columnsTable} totalRegisters={dataTable.length} pageSize={pageSize} currentPage={currentPage} showSizeChanger showTotal={total => \`Total \${total} items\`} onPageChange={onPageChange} prevPageAriaLabel='Previous page' nextPageAriaLabel='Next page' prevDotsPageAriaLabel='Jump to previous 5 pages' nextDotsPageAriaLabel='Jump to next 5 pages' />
            </Cell>
        </Row>
    </Grid>;
}`,...(Y=(K=k.parameters)==null?void 0:K.docs)==null?void 0:Y.source}}};var X,Z,ee;T.parameters={...T.parameters,docs:{...(X=T.parameters)==null?void 0:X.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Table loading</Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={dataTable} columns={columnsTable} isLoading isPaginated={false} />
            </Cell>
        </Row>
    </Grid>`,...(ee=(Z=T.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,te,ne;P.parameters={...P.parameters,docs:{...(ae=P.parameters)==null?void 0:ae.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Table error</Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={dataTable} columns={columnsTable} isPaginated={false} showError errorContent={<Result variant={ResultVariants.ERROR} title='Error data' info='Please check and modify the following information before resubmitting.' />} />
            </Cell>
        </Row>
    </Grid>`,...(ne=(te=P.parameters)==null?void 0:te.docs)==null?void 0:ne.source}}};var se,re,ie;I.parameters={...I.parameters,docs:{...(se=I.parameters)==null?void 0:se.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Selection />
            </Cell>
        </Row>
    </Grid>`,...(ie=(re=I.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var oe,le,de;C.parameters={...C.parameters,docs:{...(oe=C.parameters)==null?void 0:oe.docs,source:{originalSource:`() => {
  const columns = [{
    title: 'Component categorisation',
    dataIndex: 'categorisation',
    key: 'categorisation'
  }, {
    title: 'Devices',
    dataIndex: 'devices',
    key: 'devices'
  }, {
    title: 'Configuration',
    dataIndex: 'configuration',
    key: 'configuration'
  }];
  const dataSources = [{
    key: 1,
    categorisation: 'Electricity',
    description: 'Electricity',
    children: [{
      key: 11,
      categorisation: 'Consumption',
      devices: 'Device name',
      configuration: 'Measured',
      children: [{
        key: 111,
        categorisation: 'HVAC',
        configuration: 'Unmeasured',
        children: [{
          key: 1111,
          categorisation: 'Subtotals',
          devices: 'device name, device name',
          configuration: 'Partially measured'
        }]
      }, {
        key: 112,
        categorisation: 'Heating system',
        configuration: 'Calculated',
        children: [{
          key: 1121,
          categorisation: 'Subtotals',
          devices: 'device name, device name',
          configuration: 'Measured'
        }]
      }, {
        key: 113,
        categorisation: 'Lighting',
        configuration: 'Measured',
        children: [{
          key: 1131,
          categorisation: 'Subtotals',
          devices: 'device name, device name',
          configuration: 'Measured'
        }]
      }, {
        key: 114,
        categorisation: 'Example',
        configuration: 'Measured',
        children: [{
          key: 1141,
          categorisation: 'Subtotals',
          devices: 'device name, device name',
          configuration: 'Partially measured'
        }]
      }]
    }]
  }, {
    key: 2,
    categorisation: 'Gas',
    description: 'Gas',
    children: [{
      key: 21,
      categorisation: 'Consumption',
      devices: 'device name',
      configuration: 'Measured'
    }]
  }, {
    key: 3,
    categorisation: 'Water',
    description: 'Water',
    children: [{
      key: 31,
      categorisation: 'Consumption',
      devices: 'device name',
      configuration: 'Measured'
    }]
  }];
  return <TableV2 columns={columns} dataSource={dataSources} expandable={{}} isPaginated={false} />;
}`,...(de=(le=C.parameters)==null?void 0:le.docs)==null?void 0:de.source}}};var ce,ue,me;S.parameters={...S.parameters,docs:{...(ce=S.parameters)==null?void 0:ce.docs,source:{originalSource:`() => {
  const expandedRowRender = () => {
    const columns = [{
      title: 'Project details',
      dataIndex: 'project_details',
      key: 'project_details',
      width: '25%'
    }, {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: '20%'
    }, {
      title: 'Target',
      dataIndex: 'target',
      key: 'target',
      width: '11%'
    }, {
      title: 'Saved %',
      dataIndex: 'saved',
      key: 'saved',
      width: '14%'
    }, {
      title: 'Saved Total',
      dataIndex: 'saved_total',
      key: 'saved_total',
      width: '30%'
    }];
    const data = [];
    for (let i = 0; i < 6; i += 1) {
      data.push({
        key: i,
        project_details: i,
        type: 'Standard',
        target: \`\${(i + Math.random() * 100).toFixed(1)}%\`,
        saved: \`\${(i * 2 + Math.random() * 100).toFixed(2)}%\`,
        saved_total: (i * 1000 + Math.random() * 1000).toFixed(2)
      });
    }
    return <TableV2 isExpanded columns={columns} dataSource={data} isPaginated={false} bordered={false} />;
  };
  const columns = [{
    title: 'Group details',
    dataIndex: 'group_details',
    key: 'group_details'
  }, {
    title: 'Projects',
    dataIndex: 'projects',
    key: 'projects'
  }, {
    title: 'Target',
    dataIndex: 'target',
    key: 'target'
  }, {
    title: 'Saved %',
    dataIndex: 'saved',
    key: 'saved'
  }, {
    title: 'Saved Total',
    dataIndex: 'saved_total',
    key: 'saved_total'
  }, {
    title: 'Time Savings',
    dataIndex: 'time_savings',
    key: 'time_savings'
  }];
  const data = [];
  for (let i = 0; i < 3; i += 1) {
    data.push({
      key: i,
      group_details: 'School',
      projects: i,
      target: '5.0%',
      saved: '0.41%',
      saved_total: '10.3.4.5654',
      time_savings: 'asdasda',
      expandable: true
    });
  }
  return <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <TableV2 isExpanded columns={columns} expandable={{
          expandedRowRender
        }} dataSource={data} isPaginated={false} />
                </Cell>
            </Row>
        </Grid>;
}`,...(me=(ue=S.parameters)==null?void 0:ue.docs)==null?void 0:me.source}}};var ge,he,pe;R.parameters={...R.parameters,docs:{...(ge=R.parameters)==null?void 0:ge.docs,source:{originalSource:`() => <Grid fluid>
        {sizes.map(({
    size,
    label
  }) => <Row key={size}>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>{label}</Paragraph>
                </Cell>
                <Cell xs={12}>
                    <TableV2 size={size} dataSource={dataTable.slice(0, 3)} columns={columnsTable} isPaginated={false} />
                </Cell>
            </Row>)}
    </Grid>`,...(pe=(he=R.parameters)==null?void 0:he.docs)==null?void 0:pe.source}}};var xe,we,ye;V.parameters={...V.parameters,docs:{...(xe=V.parameters)==null?void 0:xe.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Sorting: antd default. Click Name or Age to sort. The sorted column is a shade darker than its row, ticked rows included.</Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={sortableData} columns={sortableColumns} rowSelection={{
        defaultSelectedRowKeys: [sortableData[1].key]
      }} isPaginated={false} />
            </Cell>
        </Row>
    </Grid>`,...(ye=(we=V.parameters)==null?void 0:we.docs)==null?void 0:ye.source}}};var fe,be,ve;A.parameters={...A.parameters,docs:{...(fe=A.parameters)==null?void 0:fe.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Empty: no rows to show.</Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={[]} columns={columnsTable} isPaginated={false} />
            </Cell>
        </Row>
    </Grid>`,...(ve=(be=A.parameters)==null?void 0:be.docs)==null?void 0:ve.source}}};var je,Ce,Se;L.parameters={...L.parameters,docs:{...(je=L.parameters)==null?void 0:je.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>
                    Inside a box, such as a dashboard widget (Figma 7142:16760, work in progress): showCard=false drops the table&apos;s own card, so the table sits straight in the box, 4px inside its border, as in the frame. The footer stays.
                </Paragraph>
            </Cell>
            <Cell xs={12}>
                <div style={{
        background: color.white,
        border: \`1px solid \${color.gray200}\`,
        borderRadius: 8,
        padding: 4
      }}>
                    <TableV2 dataSource={dataTable.slice(0, 5)} columns={columnsTable} totalRegisters={dataTable.length} pageSize={5} showTotal={total => \`Total \${total} items\`} showCard={false} />
                </div>
            </Cell>
        </Row>
    </Grid>`,...(Se=(Ce=L.parameters)==null?void 0:Ce.docs)==null?void 0:Se.source}}};var ke,Te,Pe;E.parameters={...E.parameters,docs:{...(ke=E.parameters)==null?void 0:ke.docs,source:{originalSource:`() => <Grid fluid>
        {sizes.map(({
    size,
    label
  }) => <Row key={size}>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>
                        {label}. Name has info, search and sorting; Age sorts; Age group filters; Address has info.
                    </Paragraph>
                </Cell>
                <Cell xs={12}>
                    <TableV2 size={size} dataSource={sortableData} columns={headerIconColumns} isPaginated={false} />
                </Cell>
            </Row>)}
    </Grid>`,...(Pe=(Te=E.parameters)==null?void 0:Te.docs)==null?void 0:Pe.source}}};var Ie,Re,Ve;z.parameters={...z.parameters,docs:{...(Ie=z.parameters)==null?void 0:Ie.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>
                    Truncation is opt-in: Name and Address set ellipsis: true. Unsized columns keep at least 60px (here 60 + 80 + 60 + 40 for the checkboxes = 240px), so this 220px box scrolls sideways instead of squeezing them.
                </Paragraph>
            </Cell>
            <Cell xs={12}>
                <div style={{
        maxWidth: 220
      }}>
                    <TableV2 dataSource={sortableData} columns={truncatingColumns} rowSelection={{}} isPaginated={false} />
                </div>
            </Cell>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>The same columns without ellipsis size to their content.</Paragraph>
            </Cell>
            <Cell xs={12}>
                <div style={{
        maxWidth: 220
      }}>
                    <TableV2 dataSource={sortableData} columns={contentSizedColumns} rowSelection={{}} isPaginated={false} />
                </div>
            </Cell>
        </Row>
    </Grid>`,...(Ve=(Re=z.parameters)==null?void 0:Re.docs)==null?void 0:Ve.source}}};var Ae,Le,Ee;G.parameters={...G.parameters,docs:{...(Ae=G.parameters)==null?void 0:Ae.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>
                    In a column with ellipsis: true, text that doesn&apos;t fit ends in &ldquo;…&rdquo;. Hover it to read it in full in a tooltip; text that fits shows none. The first row is cut short in
                    every column, the second fits. Plain text and numbers, from dataIndex or a render that returns them, get the same tooltip; other custom content doesn&apos;t.
                </Paragraph>
            </Cell>
            <Cell xs={12}>
                {/* 7 columns x 130px, plus the card's 4px padding and 1px border each side: the columns don't widen with the canvas, so the first row stays cut short. */}
                <div style={{
        maxWidth: 920
      }}>
                    <TableV2 dataSource={siteReadings} columns={truncationTooltipColumns} isPaginated={false} />
                </div>
            </Cell>
        </Row>
    </Grid>`,...(Ee=(Le=G.parameters)==null?void 0:Le.docs)==null?void 0:Ee.source}}};var ze,Ge,_e;_.parameters={..._.parameters,docs:{...(ze=_.parameters)==null?void 0:ze.docs,source:{originalSource:`() => {
  const [joined, setJoined] = useState<FilterValue | null>(['2024']);
  const [visible, setVisible] = useState(memberData.filter(row => row.joined.startsWith('2024')).length);
  const columns: TableV2Column<Member>[] = [{
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    search: {
      placeholder: 'Search name'
    },
    onFilter: (value, row) => row.name.toLowerCase().includes(String(value).toLowerCase())
  }, {
    title: 'Age group',
    dataIndex: 'age',
    key: 'ageGroup',
    filters: [{
      text: 'Under 40',
      value: 'under'
    }, {
      text: '40 and over',
      value: 'over'
    }],
    onFilter: (value, row) => value === 'under' ? row.age < 40 : row.age >= 40
  }, {
    title: 'Joined',
    dataIndex: 'joined',
    key: 'joined',
    filters: [{
      text: 'In 2024',
      value: '2024'
    }, {
      text: 'In 2025',
      value: '2025'
    }],
    filteredValue: joined,
    onFilter: (value, row) => row.joined.startsWith(String(value)),
    filterLabel: values => \`Joined in \${values.join(' or ')}\`
  }, {
    title: 'Address',
    dataIndex: 'address'
  }];
  return <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>
                        Filter bar: one chip per filtered column. Joined is controlled by the story and labelled with filterLabel; Name (search) and Age group are left to the table. Removing a chip clears that filter.
                    </Paragraph>
                </Cell>
                <Cell xs={12}>
                    <TableV2 dataSource={memberData} columns={columns} filterSummary={\`Showing \${visible} of \${memberData.length} items\`} onChange={(_pagination, filters, _sorter, extra) => {
          setJoined(filters.joined ?? null);
          setVisible(extra.currentDataSource.length);
        }} isPaginated={false} />
                </Cell>
            </Row>
        </Grid>;
}`,...(_e=(Ge=_.parameters)==null?void 0:Ge.docs)==null?void 0:_e.source}}};var Fe,De,Me;F.parameters={...F.parameters,docs:{...(Fe=F.parameters)==null?void 0:Fe.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Tree data: the arrows have their own column. Collapse-all sits in its header and closes every open row, at every level; it is disabled while none is open.</Paragraph>
            </Cell>
            <Cell xs={12}>
                <ExpandableTable />
            </Cell>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Detail rows: the same arrow column, with collapse-all in its header.</Paragraph>
            </Cell>
            <Cell xs={12}>
                <NestedTable />
            </Cell>
        </Row>
    </Grid>`,...(Me=(De=F.parameters)==null?void 0:De.docs)==null?void 0:Me.source}}};var Ne,Be,We;D.parameters={...D.parameters,docs:{...(Ne=D.parameters)==null?void 0:Ne.docs,source:{originalSource:`() => <Grid fluid>
        {sizes.map(({
    size,
    label
  }) => <Row key={size}>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>{label}. All 15 Figma cell types: the 11 TableCell components, then Check, Expand, Empty and Free.</Paragraph>
                </Cell>
                <Cell xs={12}>
                    <TableV2 size={size} dataSource={cellTypeRows} columns={cellTypeColumns} rowSelection={{}} expandable={cellTypeExpandable} isPaginated={false} />
                </Cell>
            </Row>)}
    </Grid>`,...(We=(Be=D.parameters)==null?void 0:Be.docs)==null?void 0:We.source}}};var Ue,$e,qe;M.parameters={...M.parameters,docs:{...(Ue=M.parameters)==null?void 0:Ue.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>
                    <code>{'columnView={{ title }}'}</code> adds the View button: untick a column to hide it, drag its handle (or press ↑/↓ on it) to move it. Hiding a filtered column clears its filter. The choice lasts while the table is mounted.
                </Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={dataTable.slice(0, 5)} columns={columnViewColumns} columnView={{
        title: 'Users'
      }} isPaginated={false} />
            </Cell>
        </Row>
    </Grid>`,...(qe=($e=M.parameters)==null?void 0:$e.docs)==null?void 0:qe.source}}};var Je,Oe,He;N.parameters={...N.parameters,docs:{...(Je=N.parameters)==null?void 0:Je.docs,source:{originalSource:`() => {
  const view = useColumnView(columnViewColumns);
  return <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>
                        To put the View button anywhere in the page, hold the view yourself: <code>const view = useColumnView(columns, {'{ isLoading }'})</code>, then{' '}
                        <code>{"<ColumnViewButton view={view} title='Users' />"}</code> where you want it and <code>{'<TableV2 columns={columns} columnView={view} />'}</code>. Pass the same columns to both.
                    </Paragraph>
                </Cell>
                <Cell xs={12}>
                    <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16
        }}>
                        <Paragraph margin='0'>Users</Paragraph>
                        <ColumnViewButton view={view} title='Users' />
                    </div>
                    <TableV2 dataSource={dataTable.slice(0, 5)} columns={columnViewColumns} columnView={view} isPaginated={false} />
                </Cell>
            </Row>
        </Grid>;
}`,...(He=(Oe=N.parameters)==null?void 0:Oe.docs)==null?void 0:He.source}}};var Qe,Ke,Ye;B.parameters={...B.parameters,docs:{...(Qe=B.parameters)==null?void 0:Qe.docs,source:{originalSource:`() => {
  const [query, setQuery] = useState<Query>({
    page: 1,
    pageSize: 10,
    filters: {},
    sorter: {}
  });
  const [result, setResult] = useState<{
    rows: ServerRow[];
    total: number;
  }>();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    let current = true;
    setIsLoading(true);
    fetchRows(query).then(next => {
      if (!current) return;
      setResult(next);
      setIsLoading(false);
    });
    return () => {
      current = false;
    };
  }, [query]);
  const view = useColumnView(serverColumns, {
    isLoading
  });
  return <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>
                        Every sort, filter, page or hidden column &quot;calls the API&quot; (800 ms here). Meanwhile the table keeps its last rows, dimmed and locked, and so does the View button.
                    </Paragraph>
                </Cell>
                <Cell xs={12}>
                    <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 16
        }}>
                        <Paragraph margin='0'>Users</Paragraph>
                        <ColumnViewButton view={view} title='Users' />
                    </div>
                    <TableV2 dataSource={result?.rows} columns={serverColumns} columnView={view} isLoading={isLoading} totalRegisters={result?.total} currentPage={query.page} pageSize={query.pageSize} onChange={(_pagination, filters, sorter) => setQuery(prev => ({
          ...prev,
          page: 1,
          filters,
          sorter: ([] as SorterResult<ServerRow>[]).concat(sorter)[0] ?? {}
        }))} onPageChange={(page, pageSize) => setQuery(prev => ({
          ...prev,
          page,
          pageSize
        }))} />
                </Cell>
            </Row>
        </Grid>;
}`,...(Ye=(Ke=B.parameters)==null?void 0:Ke.docs)==null?void 0:Ye.source}}};const Ia=["Basic","Loading","ErrorState","TableSelection","ExpandableTable","NestedTable","Sizes","Sorting","Empty","InsideABox","HeaderIcons","EllipsisAndMinimumWidth","TruncationTooltips","FilterBar","CollapseAll","CellTypes","ColumnView","ColumnViewOutsideTheTable","ServerSide"];export{k as Basic,D as CellTypes,F as CollapseAll,M as ColumnView,N as ColumnViewOutsideTheTable,z as EllipsisAndMinimumWidth,A as Empty,P as ErrorState,C as ExpandableTable,_ as FilterBar,E as HeaderIcons,L as InsideABox,T as Loading,S as NestedTable,B as ServerSide,R as Sizes,V as Sorting,I as TableSelection,G as TruncationTooltips,Ia as __namedExportsOrder,Pa as default};
