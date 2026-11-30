import { Input, Grid, Row, Cell, Paragraph, Icon } from '@components';

export default {
    title: 'Input',
    component: Input,
    tags: ['autodocs'],
};

export const Basic = () => (
    <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Basic input text</Paragraph>
            </Cell>
            <Cell xs={12}>
                <Input type='text' placeholder='Input text' label='Basic input text' id='basic_input' />
            </Cell>
        </Row>
    </Grid>
);

export const Search = () => (
    <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Input search in two cell</Paragraph>
            </Cell>
            <Cell xs={6}>
                <Input type='text' placeholder='Search text' icon='search' label='Search text' ariaLabel='Search' isItToSearch id='search_input' />
            </Cell>
        </Row>
    </Grid>
);

export const Loading = () => (
    <Grid fluid>
        <Row>
            <Cell xs={12}>
                <Paragraph margin='1rem 0 1rem 0'>Input search with loading prop</Paragraph>
            </Cell>
            <Cell xs={8} xsOffset={2}>
                <Input type='text' placeholder='Search text' icon='search' isLoading label='Search text' id='loading_input' />
            </Cell>
        </Row>
    </Grid>
);

export const Disabled = () => (
    <Grid fluid>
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
    </Grid>
);

export const Types = () => (
    <Grid fluid>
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
    </Grid>
);

export const PrefixSuffix = () => (
    <Grid fluid>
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
                <div style={{ width: 96 }}>
                    <Input type='number' suffix='kWh/m²' label='Narrow' id='narrow_input' />
                </div>
            </Cell>
        </Row>
    </Grid>
);
