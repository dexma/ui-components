import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{y as i,G as x,R as h,C as o,P as C}from"./Breadcrumb-BWO9G337.js";import{r as v}from"./index-DRjF_FHU.js";import{c as r}from"./global-Bg4T8zex.js";import"./index-DqsfaJzi.js";const R={title:"Segmented",component:i,tags:["autodocs"]},t=a=>{const[l,f]=v.useState("all");return e.jsx(x,{fluid:!0,children:e.jsxs(h,{children:[e.jsx(o,{xs:12,children:e.jsx(C,{margin:"1rem 0 1rem 0",children:"Segmented control to switch between a set of options. Component is a 1:1 port from AntD Component."})}),e.jsx(o,{xs:12,children:e.jsx(i,{...a,block:!0,options:[{label:"All",value:"all"},{label:"Critical",value:"critical"},{label:"Warning",value:"warning"}],value:l,onChange:b=>{f(b)}})})]})})},s=[{label:"All",value:"all"},{label:"Critical",value:"critical"},{label:"Warning",value:"warning"}],S=[{title:`Default: track Gray 200 (${r.gray200}), selected option white, option text Gray 900 (${r.gray900}). Hover an unselected option for Gray 100 (${r.gray100}); press it for Gray 300 (${r.gray300}).`},{title:`Disabled option: text Gray 500 (${r.gray500}).`,props:{options:[...s.slice(0,2),{...s[2],disabled:!0}]}},{title:"Disabled control.",props:{disabled:!0}}],n=()=>e.jsx(x,{fluid:!0,children:S.map(({title:a,props:l})=>e.jsx(h,{children:e.jsxs(o,{xs:12,children:[e.jsx(C,{margin:"1rem 0 0.5rem 0",children:a}),e.jsx(i,{defaultValue:"all",options:s,...l})]})},a))});var c,p,m;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`(args: SegmentedProps) => {
  const [value, setValue] = useState<string>('all');
  return <Grid fluid>
            <Row>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 1rem 0'>
                        Segmented control to switch between a set of options. Component is a 1:1 port from AntD Component.
                    </Paragraph>
                </Cell>
                <Cell xs={12}>
                    <Segmented {...args} block options={[{
          label: 'All',
          value: 'all'
        }, {
          label: 'Critical',
          value: 'critical'
        }, {
          label: 'Warning',
          value: 'warning'
        }]} value={value} onChange={next => {
          setValue(next as string);
        }} />
                </Cell>
            </Row>
        </Grid>;
}`,...(m=(p=t.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var d,u,g;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`() => <Grid fluid>
        {colorStates.map(({
    title,
    props
  }) => <Row key={title}>
                <Cell xs={12}>
                    <Paragraph margin='1rem 0 0.5rem 0'>{title}</Paragraph>
                    <Segmented defaultValue='all' options={colorOptions} {...props} />
                </Cell>
            </Row>)}
    </Grid>`,...(g=(u=n.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};const A=["Basic","Colors"];export{t as Basic,n as Colors,A as __namedExportsOrder,R as default};
