// Page Component - Renders the account deletion instructions for the mobile app

// Package Imports
import Head from 'next/head'
import React, {useEffect, useState} from "react";
import {connect} from 'react-redux';
import {bindActionCreators} from 'redux';
import {Container, Link as MuiLink, Typography, styled} from "@mui/material";

// Component Imports
import Footer from "../components/modules/footer";
import MyNavbar from "../components/modules/navbar";
import LanguageToggle from "../components/elements/languageToggle";

// State MGMT Imports
import {changeLanguage} from "../store/actions";

// Style Imports
import styles from '../styles/modules/Home.module.css'
import uiText from "../data/ui-text";

const text = uiText.deleteAccountPage;

// Renders one paragraph or list item from ui-text segments: a string, {text, bold} or {text, href}
const renderSegments = (segments) => segments.map((segment, i) => {
    if (typeof segment === 'string') return segment;
    if (segment.bold) return <strong key={i}>{segment.text}</strong>;
    // mailto links stay in the tab; a new tab would be left blank while the mail app opens
    const external = segment.href.startsWith('http');
    return (
        <MuiLink key={i} href={segment.href} {...(external && {target: '_blank', rel: 'noopener noreferrer'})}>
            {segment.text}
        </MuiLink>
    );
});

const DeleteAccount = (props) => {

    const language = props.toggleLanguage.language;
    const {changeLanguage} = props;
    const [pageLoaded, setPageLoaded] = useState(false);

    // Same as the other pages: Portuguese on the "dados" domain, English elsewhere
    useEffect(() => {
        if (!pageLoaded) {
            changeLanguage(window.location.hostname.includes('dados') ? 'br' : 'en')
            setPageLoaded(true)
        }
    }, [pageLoaded, changeLanguage])

    useEffect(() => {
        document.title = text.title[language];
    }, [language])

    return (
        <div className={styles.container}>
            <Head>
                <title>{text.title[language]}</title>
            </Head>

            <main className={styles.main}>
                <MyNavbar/>
                <LanguageToggle language={language}/>

                <PageContainer maxWidth={'md'}>
                    <Typography variant={'h1'} sx={{fontSize: {xs: `28px`, md: `40px`}, fontWeight: (theme) => (theme.typography.fontWeightBold)}}>
                        {text.title[language]}<span className={'bluePunctuation'}>.</span>
                    </Typography>
                    <Paragraph>{renderSegments(text.intro[language])}</Paragraph>

                    <SectionHeading variant={'h2'}>{text.howToHeading[language]}</SectionHeading>
                    <ol>{text.howToSteps[language].map((item, i) => <ListItem key={i}>{renderSegments(item)}</ListItem>)}</ol>

                    <SectionHeading variant={'h2'}>{text.deletedHeading[language]}</SectionHeading>
                    <ul>{text.deletedItems[language].map((item, i) => <ListItem key={i}>{renderSegments(item)}</ListItem>)}</ul>

                    <SectionHeading variant={'h2'}>{text.keptHeading[language]}</SectionHeading>
                    <ul>{text.keptItems[language].map((item, i) => <ListItem key={i}>{renderSegments(item)}</ListItem>)}</ul>

                    <Paragraph>{renderSegments(text.seeAlso[language])}</Paragraph>
                </PageContainer>

                <Footer/>
            </main>
        </div>
    )
}

const PageContainer = styled(Container)(({theme}) => ({
    marginTop: theme.spacing(16),
    marginBottom: theme.spacing(10),
}))

const SectionHeading = styled(Typography)(({theme}) => ({
    fontSize: `22px`,
    fontWeight: theme.typography.fontWeightBold,
    marginTop: theme.spacing(5),
}))

const Paragraph = styled(Typography)(({theme}) => ({
    marginTop: theme.spacing(3),
    lineHeight: 1.6,
}))

const ListItem = styled('li')(({theme}) => ({
    marginTop: theme.spacing(1),
    lineHeight: 1.6,
}))

const mapDispatchToProps = (dispatch) => {
    return {
        changeLanguage: bindActionCreators(changeLanguage, dispatch)
    }
}

export default connect((state) => state, mapDispatchToProps)(DeleteAccount)
