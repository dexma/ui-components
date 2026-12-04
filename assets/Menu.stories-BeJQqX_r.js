import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{M as o,G as p,R as u,C as a,P as l,m as t}from"./Breadcrumb-MTMB3aPJ.js";import{r as x}from"./index-DRjF_FHU.js";import"./global-BZDqfSyg.js";import"./index-DqsfaJzi.js";const M={title:"Menu",component:o,tags:["autodocs"]},g=[{key:"all",label:"All widgets (12)"},{key:"charts",label:"Charts (5)"},{key:"chart-line",label:"Line (3)",className:t},{key:"chart-bar",label:"Bar (2)",className:t},{key:"tables",label:"Tables (7)"}],b={all:"All widgets",charts:"Charts","chart-line":"Line charts","chart-bar":"Bar charts",tables:"Tables"},s=d=>{const[r,m]=x.useState("all");return e.jsx(p,{fluid:!0,children:e.jsxs(u,{children:[e.jsx(a,{xs:12,children:e.jsx(l,{margin:"1rem 0 1rem 0",children:"Vertical navigation menu."})}),e.jsx(a,{xs:4,children:e.jsx(o,{...d,mode:"inline",items:g,selectedKeys:[r],onClick:({key:h})=>m(h)})}),e.jsx(a,{xs:8,children:e.jsxs(l,{children:["Showing: ",b[r]]})})]})})};var n,i,c;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`(args: MenuProps) => {
  const [selected, setSelected] = useState<string>('all');
  return <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>Vertical navigation menu.</Paragraph>
                </Cell>
                <Cell xs={4}>
                    <Menu {...args} mode='inline' items={items} selectedKeys={[selected]} onClick={({
          key
        }) => setSelected(key)} />
                </Cell>
                <Cell xs={8}>
                    <Paragraph>Showing: {labels[selected]}</Paragraph>
                </Cell>
            </Row>
        </Grid>;
}`,...(c=(i=s.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};const E=["Basic"];export{s as Basic,E as __namedExportsOrder,M as default};
