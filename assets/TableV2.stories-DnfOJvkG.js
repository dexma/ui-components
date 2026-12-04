import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{r as h}from"./index-DRjF_FHU.js";import{K as i,G as l,R as d,C as t,P as o,v as De,w as Le,N as s,I as Me,O as Ne}from"./Breadcrumb-MTMB3aPJ.js";import{c as N}from"./global-BZDqfSyg.js";import{d as g,c as f}from"./Table-CeU1Pbmn.js";import"./index-DqsfaJzi.js";const la={title:"TableV2",component:i,tags:["autodocs"],parameters:{docs:{description:{component:"In progress: the new Dexma table. To move a screen to it, change its import from `Table` to `TableV2`; `Table` itself is unchanged. Its look is fixed: `className`, `style` and app CSS written for `.ant-table…` don't reach it (its classes start with `dexma-table`). Pass `lang` (the DatePicker codes) to translate its labels."}}}},We=Ne(),$e=()=>{const[a,n]=h.useState([]),[c,u]=h.useState(10),[p,r]=h.useState(1),[m,x]=h.useState(g.slice((p-1)*c,p*c)),Fe={selectedRowKeys:a,onChange:b=>{n(b)}},Ve=(b,D)=>{u(D),r(b),x(g.slice((b-1)*D,b*D))};return e.jsx("div",{children:e.jsx(We,{rowSelection:Fe,columns:f,dataSource:m,currentPage:p,totalRegisters:g.length,pageSize:c,onPageChange:Ve,showSizeChanger:!0,showTotal:b=>`Total ${b} items`,rowsCanBeSelectAriaLabel:"Check to select row",selectAllRowsAriaLabel:"Select all"})})},S=()=>{const[a,n]=h.useState(10),[c,u]=h.useState(1),[p,r]=h.useState(g.slice((c-1)*a,c*a)),m=(x,y)=>{n(y),u(x),r(g.slice((x-1)*y,x*y))};return e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Tables allow arranging and organising data into rows and columns. A wrapper for Ant Design Table so check their documentation for further information."})}),e.jsx(t,{xs:12,children:e.jsx(i,{dataSource:p,columns:f,totalRegisters:g.length,pageSize:a,currentPage:c,showSizeChanger:!0,showTotal:x=>`Total ${x} items`,onPageChange:m,prevPageAriaLabel:"Previous page",nextPageAriaLabel:"Next page",prevDotsPageAriaLabel:"Jump to previous 5 pages",nextDotsPageAriaLabel:"Jump to next 5 pages"})})]})})},C=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Table loading"})}),e.jsx(t,{xs:12,children:e.jsx(i,{dataSource:g,columns:f,isLoading:!0,isPaginated:!1})})]})}),k=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Table error"})}),e.jsx(t,{xs:12,children:e.jsx(i,{dataSource:g,columns:f,isPaginated:!1,showError:!0,errorContent:e.jsx(De,{variant:Le.ERROR,title:"Error data",info:"Please check and modify the following information before resubmitting."})})})]})}),T=()=>e.jsx(l,{fluid:!0,children:e.jsx(d,{children:e.jsx(t,{xs:12,children:e.jsx($e,{})})})}),v=()=>{const a=[{title:"Component categorisation",dataIndex:"categorisation",key:"categorisation"},{title:"Devices",dataIndex:"devices",key:"devices"},{title:"Configuration",dataIndex:"configuration",key:"configuration"}],n=[{key:1,categorisation:"Electricity",description:"Electricity",children:[{key:11,categorisation:"Consumption",devices:"Device name",configuration:"Measured",children:[{key:111,categorisation:"HVAC",configuration:"Unmeasured",children:[{key:1111,categorisation:"Subtotals",devices:"device name, device name",configuration:"Partially measured"}]},{key:112,categorisation:"Heating system",configuration:"Calculated",children:[{key:1121,categorisation:"Subtotals",devices:"device name, device name",configuration:"Measured"}]},{key:113,categorisation:"Lighting",configuration:"Measured",children:[{key:1131,categorisation:"Subtotals",devices:"device name, device name",configuration:"Measured"}]},{key:114,categorisation:"Example",configuration:"Measured",children:[{key:1141,categorisation:"Subtotals",devices:"device name, device name",configuration:"Partially measured"}]}]}]},{key:2,categorisation:"Gas",description:"Gas",children:[{key:21,categorisation:"Consumption",devices:"device name",configuration:"Measured"}]},{key:3,categorisation:"Water",description:"Water",children:[{key:31,categorisation:"Consumption",devices:"device name",configuration:"Measured"}]}];return e.jsx(i,{columns:a,dataSource:n,expandable:{},isPaginated:!1})},j=()=>{const a=()=>{const u=[{title:"Project details",dataIndex:"project_details",key:"project_details",width:"25%"},{title:"Type",dataIndex:"type",key:"type",width:"20%"},{title:"Target",dataIndex:"target",key:"target",width:"11%"},{title:"Saved %",dataIndex:"saved",key:"saved",width:"14%"},{title:"Saved Total",dataIndex:"saved_total",key:"saved_total",width:"30%"}],p=[];for(let r=0;r<6;r+=1)p.push({key:r,project_details:r,type:"Standard",target:`${(r+Math.random()*100).toFixed(1)}%`,saved:`${(r*2+Math.random()*100).toFixed(2)}%`,saved_total:(r*1e3+Math.random()*1e3).toFixed(2)});return e.jsx(i,{isExpanded:!0,columns:u,dataSource:p,isPaginated:!1,bordered:!1})},n=[{title:"Group details",dataIndex:"group_details",key:"group_details"},{title:"Projects",dataIndex:"projects",key:"projects"},{title:"Target",dataIndex:"target",key:"target"},{title:"Saved %",dataIndex:"saved",key:"saved"},{title:"Saved Total",dataIndex:"saved_total",key:"saved_total"},{title:"Time Savings",dataIndex:"time_savings",key:"time_savings"}],c=[];for(let u=0;u<3;u+=1)c.push({key:u,group_details:"School",projects:u,target:"5.0%",saved:"0.41%",saved_total:"10.3.4.5654",time_savings:"asdasda",expandable:!0});return e.jsx(l,{fluid:!0,children:e.jsx(d,{children:e.jsx(t,{xs:12,children:e.jsx(i,{isExpanded:!0,columns:n,expandable:{expandedRowRender:a},dataSource:c,isPaginated:!1})})})})},M=[{size:"large",label:"Large (default): 16px vertical padding, 54px rows"},{size:"middle",label:"Medium: 12px vertical padding, 46px rows"},{size:"small",label:"Small: 8px vertical padding, 38px rows"}],P=()=>e.jsx(l,{fluid:!0,children:M.map(({size:a,label:n})=>e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:n})}),e.jsx(t,{xs:12,children:e.jsx(i,{size:a,dataSource:g.slice(0,3),columns:f,isPaginated:!1})})]},a))}),Be=[32,45,27,51,38],w=g.slice(0,5).map((a,n)=>({...a,age:Be[n]})),Je=[{title:"Name",dataIndex:"name",sorter:(a,n)=>a.name.localeCompare(n.name),defaultSortOrder:"descend"},{title:"Age",dataIndex:"age",sorter:(a,n)=>a.age-n.age},{title:"Address",dataIndex:"address"}],I=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Sorting: antd default. Click Name or Age to sort. The sorted column is a shade darker than its row, ticked rows included."})}),e.jsx(t,{xs:12,children:e.jsx(i,{dataSource:w,columns:Je,rowSelection:{defaultSelectedRowKeys:[w[1].key]},isPaginated:!1})})]})}),R=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Empty: no rows to show."})}),e.jsx(t,{xs:12,children:e.jsx(i,{dataSource:[],columns:f,isPaginated:!1})})]})}),A=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Inside a box, such as a dashboard widget (Figma 7142:16760, work in progress): showCard=false drops the table's own card, so the table sits straight in the box, 4px inside its border, as in the frame. The footer stays."})}),e.jsx(t,{xs:12,children:e.jsx("div",{style:{background:N.white,border:`1px solid ${N.gray200}`,borderRadius:8,padding:4},children:e.jsx(i,{dataSource:g.slice(0,5),columns:f,totalRegisters:g.length,pageSize:5,showTotal:a=>`Total ${a} items`,showCard:!1})})})]})}),Oe=[{title:"Name",dataIndex:"name",key:"name",info:"Full name, as registered",search:{placeholder:"Search name"},sorter:(a,n)=>a.name.localeCompare(n.name),onFilter:(a,n)=>n.name.toLowerCase().includes(String(a).toLowerCase())},{title:"Age",dataIndex:"age",sorter:(a,n)=>a.age-n.age},{title:"Age group",dataIndex:"age",key:"ageGroup",filters:[{text:"Under 40",value:"under"},{text:"40 and over",value:"over"}],onFilter:(a,n)=>a==="under"?n.age<40:n.age>=40},{title:"Address",dataIndex:"address",info:"Postal address"}],E=()=>e.jsx(l,{fluid:!0,children:M.map(({size:a,label:n})=>e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsxs(o,{margin:"1rem 0 1rem 0",children:[n,". Name has info, search and sorting; Age sorts; Age group filters; Address has info."]})}),e.jsx(t,{xs:12,children:e.jsx(i,{size:a,dataSource:w,columns:Oe,isPaginated:!1})})]},a))}),He=[{title:"Name",dataIndex:"name",ellipsis:!0},{title:"Age",dataIndex:"age",width:80},{title:"Address",dataIndex:"address",ellipsis:!0}],Ue=[{title:"Name",dataIndex:"name"},{title:"Age",dataIndex:"age",width:80},{title:"Address",dataIndex:"address"}],z=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Truncation is opt-in: Name and Address set ellipsis: true. Unsized columns keep at least 60px (here 60 + 80 + 60 + 40 for the checkboxes = 240px), so this 220px box scrolls sideways instead of squeezing them."})}),e.jsx(t,{xs:12,children:e.jsx("div",{style:{maxWidth:220},children:e.jsx(i,{dataSource:w,columns:He,rowSelection:{},isPaginated:!1})})}),e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"The same columns without ellipsis size to their content."})}),e.jsx(t,{xs:12,children:e.jsx("div",{style:{maxWidth:220},children:e.jsx(i,{dataSource:w,columns:Ue,rowSelection:{},isPaginated:!1})})})]})}),qe=[{key:"long",site:"Barcelona headquarters, main building",address:"Carrer de Pallars 193, 08005 Barcelona, Spain",energy:"1,204,567.89 kWh",change:"+12.4% vs the same month last year",late:!0,status:"Data is three days late",meter:"DEV-0042-ELEC-MAIN-FLOOR-03",report:"Open the full consumption report",reading:98765432101234},{key:"short",site:"Madrid",address:"Gran Vía 1",energy:"12 kWh",change:"+1%",late:!1,status:"On time",meter:"DEV-7",report:"View",reading:42}],Ke=[{title:"Text",key:"site",width:130,ellipsis:!0,render:(a,n)=>e.jsx(s.Text,{secondLine:n.address,children:n.site})},{title:"Numeric",key:"energy",width:130,align:"right",ellipsis:!0,render:(a,n)=>e.jsx(s.Numeric,{value:n.energy,comparison:{value:n.change,direction:"up",tone:"bad"}})},{title:"Feedback",key:"status",width:130,ellipsis:!0,render:(a,n)=>e.jsx(s.Feedback,{status:n.late?"warning":"success",children:n.status})},{title:"Code",key:"meter",width:130,ellipsis:!0,render:(a,n)=>e.jsx(s.Code,{children:n.meter})},{title:"Action",key:"report",width:130,ellipsis:!0,render:(a,n)=>e.jsx(s.Action,{onClick:()=>{},children:n.report})},{title:"Plain text",dataIndex:"address",width:130,ellipsis:!0},{title:"Plain number",dataIndex:"reading",width:130,align:"right",ellipsis:!0}],G=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"In a column with ellipsis: true, text that doesn't fit ends in “…”. Hover it to read it in full in a tooltip; text that fits shows none. The first row is cut short in every column, the second fits. Plain text and numbers, from dataIndex or a render that returns them, get the same tooltip; other custom content doesn't."})}),e.jsx(t,{xs:12,children:e.jsx("div",{style:{maxWidth:920},children:e.jsx(i,{dataSource:qe,columns:Ke,isPaginated:!1})})})]})}),Ye=["2024-01-15","2025-03-02","2024-07-21","2025-11-30","2024-05-08"],L=w.map((a,n)=>({...a,joined:Ye[n]})),_=()=>{const[a,n]=h.useState(["2024"]),[c,u]=h.useState(L.filter(r=>r.joined.startsWith("2024")).length),p=[{title:"Name",dataIndex:"name",key:"name",search:{placeholder:"Search name"},onFilter:(r,m)=>m.name.toLowerCase().includes(String(r).toLowerCase())},{title:"Age group",dataIndex:"age",key:"ageGroup",filters:[{text:"Under 40",value:"under"},{text:"40 and over",value:"over"}],onFilter:(r,m)=>r==="under"?m.age<40:m.age>=40},{title:"Joined",dataIndex:"joined",key:"joined",filters:[{text:"In 2024",value:"2024"},{text:"In 2025",value:"2025"}],filteredValue:a,onFilter:(r,m)=>m.joined.startsWith(String(r)),filterLabel:r=>`Joined in ${r.join(" or ")}`},{title:"Address",dataIndex:"address"}];return e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Filter bar: one chip per filtered column. Joined is controlled by the story and labelled with filterLabel; Name (search) and Age group are left to the table. Removing a chip clears that filter."})}),e.jsx(t,{xs:12,children:e.jsx(i,{dataSource:L,columns:p,filterSummary:`Showing ${c} of ${L.length} items`,onChange:(r,m,x,y)=>{n(m.joined??null),u(y.currentDataSource.length)},isPaginated:!1})})]})})},F=()=>e.jsx(l,{fluid:!0,children:e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Tree data: the arrows have their own column. Collapse-all sits in its header and closes every open row, at every level; it is disabled while none is open."})}),e.jsx(t,{xs:12,children:e.jsx(v,{})}),e.jsx(t,{xs:12,children:e.jsx(o,{margin:"1rem 0 1rem 0",children:"Detail rows: the same arrow column, with collapse-all in its header."})}),e.jsx(t,{xs:12,children:e.jsx(j,{})})]})}),Qe=()=>{const[a,n]=h.useState(!0);return e.jsx(s.Favorite,{isFavorite:a,onChange:n,ariaLabel:"Favourite"})},Xe=[{key:"text",type:"Text",example:e.jsx(s.Text,{secondLine:"Barcelona",leading:e.jsx(Me,{name:"star",size:24,ariaLabel:"","aria-hidden":!0}),children:"Main office"})},{key:"tags",type:"Tags",example:e.jsx(s.Tags,{tags:["Gas","Water"]})},{key:"numeric",type:"Numeric",example:e.jsx(s.Numeric,{value:"1,204 kWh",comparison:{value:"+12%",direction:"up",tone:"bad"}})},{key:"badge",type:"Badge",example:e.jsx(s.Badge,{color:"irisBlue",ariaLabel:"Online"})},{key:"mv",type:"M&V",example:e.jsx(s.MV,{rows:[{percent:50,tone:"neutral",label:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"618"})," / 7 30 days"]})},{percent:66,target:63,tone:"positive",label:e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"-40.9%"})," / 70,0 %"]})}]})},{key:"feedback",type:"Feedback",example:e.jsx(s.Feedback,{status:"warning",children:"Feedback"})},{key:"action",type:"Action",example:e.jsx(s.Action,{onClick:()=>{},children:"View report"})},{key:"boolean",type:"Boolean",example:e.jsxs("span",{style:{display:"inline-flex",gap:16},children:[e.jsx(s.Boolean,{value:!0,trueLabel:"Yes",falseLabel:"No"}),e.jsx(s.Boolean,{value:!1,trueLabel:"Yes",falseLabel:"No"})]})},{key:"code",type:"Code",example:e.jsx(s.Code,{children:"DEV-0042"})},{key:"actions",type:"Actions",example:e.jsx(s.Actions,{ariaLabel:"Row actions",items:[{text:"Edit"},{text:"Delete"}]})},{key:"favorite",type:"Favorite",example:e.jsx(Qe,{})},{key:"check",type:"Check",example:"The checkbox column (rowSelection)"},{key:"expand",type:"Expand",example:"The arrow column (expandable); open this row"},{key:"empty",type:"Empty",example:null},{key:"free",type:"Free",example:e.jsx(o,{margin:"0",children:"Any content, through render"})}],Ze=()=>e.jsx(o,{margin:"0",children:"Expanded row content"}),ea={expandedRowRender:Ze,rowExpandable:a=>a.key==="expand"},aa=[{title:"Type",dataIndex:"type",width:140},{title:"Example",dataIndex:"example",render:a=>a}],V=()=>e.jsx(l,{fluid:!0,children:M.map(({size:a,label:n})=>e.jsxs(d,{children:[e.jsx(t,{xs:12,children:e.jsxs(o,{margin:"1rem 0 1rem 0",children:[n,". All 15 Figma cell types: the 11 TableCell components, then Check, Expand, Empty and Free."]})}),e.jsx(t,{xs:12,children:e.jsx(i,{size:a,dataSource:Xe,columns:aa,rowSelection:{},expandable:ea,isPaginated:!1})})]},a))});var W,$,B;S.parameters={...S.parameters,docs:{...(W=S.parameters)==null?void 0:W.docs,source:{originalSource:`() => {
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
}`,...(B=($=S.parameters)==null?void 0:$.docs)==null?void 0:B.source}}};var J,O,H;C.parameters={...C.parameters,docs:{...(J=C.parameters)==null?void 0:J.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Table loading</Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={dataTable} columns={columnsTable} isLoading isPaginated={false} />
            </Cell>
        </Row>
    </Grid>`,...(H=(O=C.parameters)==null?void 0:O.docs)==null?void 0:H.source}}};var U,q,K;k.parameters={...k.parameters,docs:{...(U=k.parameters)==null?void 0:U.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Table error</Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={dataTable} columns={columnsTable} isPaginated={false} showError errorContent={<Result variant={ResultVariants.ERROR} title='Error data' info='Please check and modify the following information before resubmitting.' />} />
            </Cell>
        </Row>
    </Grid>`,...(K=(q=k.parameters)==null?void 0:q.docs)==null?void 0:K.source}}};var Y,Q,X;T.parameters={...T.parameters,docs:{...(Y=T.parameters)==null?void 0:Y.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Selection />
            </Cell>
        </Row>
    </Grid>`,...(X=(Q=T.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Z,ee,ae;v.parameters={...v.parameters,docs:{...(Z=v.parameters)==null?void 0:Z.docs,source:{originalSource:`() => {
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
}`,...(ae=(ee=v.parameters)==null?void 0:ee.docs)==null?void 0:ae.source}}};var ne,te,re;j.parameters={...j.parameters,docs:{...(ne=j.parameters)==null?void 0:ne.docs,source:{originalSource:`() => {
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
}`,...(re=(te=j.parameters)==null?void 0:te.docs)==null?void 0:re.source}}};var se,ie,oe;P.parameters={...P.parameters,docs:{...(se=P.parameters)==null?void 0:se.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(oe=(ie=P.parameters)==null?void 0:ie.docs)==null?void 0:oe.source}}};var le,de,ce;I.parameters={...I.parameters,docs:{...(le=I.parameters)==null?void 0:le.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(ce=(de=I.parameters)==null?void 0:de.docs)==null?void 0:ce.source}}};var ue,me,ge;R.parameters={...R.parameters,docs:{...(ue=R.parameters)==null?void 0:ue.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Empty: no rows to show.</Paragraph>
            </Cell>
            <Cell xs={12}>
                <TableV2 dataSource={[]} columns={columnsTable} isPaginated={false} />
            </Cell>
        </Row>
    </Grid>`,...(ge=(me=R.parameters)==null?void 0:me.docs)==null?void 0:ge.source}}};var pe,he,xe;A.parameters={...A.parameters,docs:{...(pe=A.parameters)==null?void 0:pe.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(xe=(he=A.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var be,fe,ye;E.parameters={...E.parameters,docs:{...(be=E.parameters)==null?void 0:be.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(ye=(fe=E.parameters)==null?void 0:fe.docs)==null?void 0:ye.source}}};var we,ve,je;z.parameters={...z.parameters,docs:{...(we=z.parameters)==null?void 0:we.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(je=(ve=z.parameters)==null?void 0:ve.docs)==null?void 0:je.source}}};var Se,Ce,ke;G.parameters={...G.parameters,docs:{...(Se=G.parameters)==null?void 0:Se.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(ke=(Ce=G.parameters)==null?void 0:Ce.docs)==null?void 0:ke.source}}};var Te,Pe,Ie;_.parameters={..._.parameters,docs:{...(Te=_.parameters)==null?void 0:Te.docs,source:{originalSource:`() => {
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
}`,...(Ie=(Pe=_.parameters)==null?void 0:Pe.docs)==null?void 0:Ie.source}}};var Re,Ae,Ee;F.parameters={...F.parameters,docs:{...(Re=F.parameters)==null?void 0:Re.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(Ee=(Ae=F.parameters)==null?void 0:Ae.docs)==null?void 0:Ee.source}}};var ze,Ge,_e;V.parameters={...V.parameters,docs:{...(ze=V.parameters)==null?void 0:ze.docs,source:{originalSource:`() => <Grid fluid>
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
    </Grid>`,...(_e=(Ge=V.parameters)==null?void 0:Ge.docs)==null?void 0:_e.source}}};const da=["Basic","Loading","ErrorState","TableSelection","ExpandableTable","NestedTable","Sizes","Sorting","Empty","InsideABox","HeaderIcons","EllipsisAndMinimumWidth","TruncationTooltips","FilterBar","CollapseAll","CellTypes"];export{S as Basic,V as CellTypes,F as CollapseAll,z as EllipsisAndMinimumWidth,R as Empty,k as ErrorState,v as ExpandableTable,_ as FilterBar,E as HeaderIcons,A as InsideABox,C as Loading,j as NestedTable,P as Sizes,I as Sorting,T as TableSelection,G as TruncationTooltips,da as __namedExportsOrder,la as default};
