import{j as e}from"./jsx-runtime-DR9Q75dM.js";import{k as r,G as n,R as i,C as l,P as a,I as T}from"./Breadcrumb-BWO9G337.js";import"./index-DRjF_FHU.js";import"./global-Bg4T8zex.js";import"./index-DqsfaJzi.js";const A={title:"Input",component:r,tags:["autodocs"]},s=()=>e.jsx(n,{fluid:!0,children:e.jsxs(i,{children:[e.jsx(l,{xs:12,children:e.jsx(a,{margin:"1rem 0 1rem 0",children:"Basic input text"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"text",placeholder:"Input text",label:"Basic input text",id:"basic_input"})})]})}),t=()=>e.jsx(n,{fluid:!0,children:e.jsxs(i,{children:[e.jsx(l,{xs:12,children:e.jsx(a,{margin:"1rem 0 1rem 0",children:"Input search in two cell"})}),e.jsx(l,{xs:6,children:e.jsx(r,{type:"text",placeholder:"Search text",icon:"search",label:"Search text",ariaLabel:"Search",isItToSearch:!0,id:"search_input"})})]})}),p=()=>e.jsx(n,{fluid:!0,children:e.jsxs(i,{children:[e.jsx(l,{xs:12,children:e.jsx(a,{margin:"1rem 0 1rem 0",children:"Input search with loading prop"})}),e.jsx(l,{xs:8,xsOffset:2,children:e.jsx(r,{type:"text",placeholder:"Search text",icon:"search",isLoading:!0,label:"Search text",id:"loading_input"})})]})}),o=()=>e.jsx(n,{fluid:!0,children:e.jsxs(i,{children:[e.jsx(l,{xs:12,children:e.jsx(a,{margin:"1rem 0 1rem 0",children:"Disabled input, both placeholders and values"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"text",value:"Value Text",disabled:!0,label:"Value"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"text",placeholder:"Placeholder text",disabled:!0,label:"Disabled input",id:"disabled_input"})})]})}),d=()=>e.jsx(n,{fluid:!0,children:e.jsxs(i,{children:[e.jsx(l,{xs:12,children:e.jsx(a,{margin:"1rem 0 1rem 0",children:"Input types must be 'text', 'email', 'number', 'tel', 'password', 'url' or 'file'"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"text",value:"Hi, I am Rob",label:"Greeting",id:"greeting_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"email",value:"user@inputtest.com",label:"Email",autoComplete:"email",id:"email_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"number",placeholder:"Enter your number",label:"Age",autoComplete:"age",id:"age_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"password",placeholder:"Enter your password",label:"Password",autoComplete:"password",id:"password_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"tel",placeholder:"Phone number",label:"Phone number",autoComplete:"tel",id:"phone_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"url",placeholder:"URL",label:"URL",autoComplete:"url",id:"url_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"file",placeholder:"Choose a file",label:"File",autoComplete:"file",id:"file_input"})})]})}),u=()=>e.jsx(n,{fluid:!0,children:e.jsxs(i,{children:[e.jsx(l,{xs:12,children:e.jsx(a,{margin:"1rem 0 1rem 0",children:"Prefix and suffix render inside the input box (any text, icon or element)"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"number",placeholder:"Type...",suffix:"m²",label:"Area",id:"suffix_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"number",placeholder:"Type...",prefix:"€",label:"Price",id:"prefix_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"text",placeholder:"Type...",prefix:e.jsx(T,{name:"search",size:16,color:"gray500",ariaLabel:"search icon"}),label:"Search",id:"prefix_icon_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"number",placeholder:"Type...",icon:"search",prefix:"€",label:"Icon and prefix",id:"icon_prefix_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"number",placeholder:"Type...",suffix:"m²",isLoading:!0,label:"Loading",id:"loading_suffix_input"})}),e.jsx(l,{xs:12,children:e.jsx(r,{type:"number",prefix:"€",suffix:"m²",disabled:!0,value:"1250",label:"Disabled",id:"disabled_affix_input"})}),e.jsxs(l,{xs:12,children:[e.jsx(a,{margin:"1rem 0 1rem 0",children:"Narrow (96px): the affix stays on one line, the input shrinks"}),e.jsx("div",{style:{width:96},children:e.jsx(r,{type:"number",suffix:"kWh/m²",label:"Narrow",id:"narrow_input"})})]})]})});var x,c,h;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Basic input text</Paragraph>
            </Cell>
            <Cell xs={12}>
                <Input type='text' placeholder='Input text' label='Basic input text' id='basic_input' />
            </Cell>
        </Row>
    </Grid>`,...(h=(c=s.parameters)==null?void 0:c.docs)==null?void 0:h.source}}};var m,b,f;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Input search in two cell</Paragraph>
            </Cell>
            <Cell xs={6}>
                <Input type='text' placeholder='Search text' icon='search' label='Search text' ariaLabel='Search' isItToSearch id='search_input' />
            </Cell>
        </Row>
    </Grid>`,...(f=(b=t.parameters)==null?void 0:b.docs)==null?void 0:f.source}}};var j,C,g;p.parameters={...p.parameters,docs:{...(j=p.parameters)==null?void 0:j.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Input search with loading prop</Paragraph>
            </Cell>
            <Cell xs={8} xsOffset={2}>
                <Input type='text' placeholder='Search text' icon='search' isLoading label='Search text' id='loading_input' />
            </Cell>
        </Row>
    </Grid>`,...(g=(C=p.parameters)==null?void 0:C.docs)==null?void 0:g.source}}};var y,_,I;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Disabled input, both placeholders and values</Paragraph>
            </Cell>
            <Cell xs={12}>
                <Input type='text' value='Value Text' disabled label='Value' />
            </Cell>
            <Cell xs={12}>
                <Input type='text' placeholder='Placeholder text' disabled label='Disabled input' id='disabled_input' />
            </Cell>
        </Row>
    </Grid>`,...(I=(_=o.parameters)==null?void 0:_.docs)==null?void 0:I.source}}};var w,P,S;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>
                    Input types must be &apos;text&apos;, &apos;email&apos;, &apos;number&apos;, &apos;tel&apos;, &apos;password&apos;, &apos;url&apos; or &apos;file&apos;
                </Paragraph>
            </Cell>
            <Cell xs={12}>
                <Input type='text' value='Hi, I am Rob' label='Greeting' id='greeting_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='email' value='user@inputtest.com' label='Email' autoComplete='email' id='email_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='number' placeholder='Enter your number' label='Age' autoComplete='age' id='age_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='password' placeholder='Enter your password' label='Password' autoComplete='password' id='password_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='tel' placeholder='Phone number' label='Phone number' autoComplete='tel' id='phone_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='url' placeholder='URL' label='URL' autoComplete='url' id='url_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='file' placeholder='Choose a file' label='File' autoComplete='file' id='file_input' />
            </Cell>
        </Row>
    </Grid>`,...(S=(P=d.parameters)==null?void 0:P.docs)==null?void 0:S.source}}};var R,G,L;u.parameters={...u.parameters,docs:{...(R=u.parameters)==null?void 0:R.docs,source:{originalSource:`() => <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Prefix and suffix render inside the input box (any text, icon or element)</Paragraph>
            </Cell>
            <Cell xs={12}>
                <Input type='number' placeholder='Type...' suffix='m²' label='Area' id='suffix_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='number' placeholder='Type...' prefix='€' label='Price' id='prefix_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='text' placeholder='Type...' prefix={<Icon name='search' size={16} color='gray500' ariaLabel='search icon' />} label='Search' id='prefix_icon_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='number' placeholder='Type...' icon='search' prefix='€' label='Icon and prefix' id='icon_prefix_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='number' placeholder='Type...' suffix='m²' isLoading label='Loading' id='loading_suffix_input' />
            </Cell>
            <Cell xs={12}>
                <Input type='number' prefix='€' suffix='m²' disabled value='1250' label='Disabled' id='disabled_affix_input' />
            </Cell>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Narrow (96px): the affix stays on one line, the input shrinks</Paragraph>
                <div style={{
        width: 96
      }}>
                    <Input type='number' suffix='kWh/m²' label='Narrow' id='narrow_input' />
                </div>
            </Cell>
        </Row>
    </Grid>`,...(L=(G=u.parameters)==null?void 0:G.docs)==null?void 0:L.source}}};const N=["Basic","Search","Loading","Disabled","Types","PrefixSuffix"];export{s as Basic,o as Disabled,p as Loading,u as PrefixSuffix,t as Search,d as Types,N as __namedExportsOrder,A as default};
