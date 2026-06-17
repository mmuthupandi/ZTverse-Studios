import React from 'react';
import parse from 'html-react-parser';

const html = `
<section class="section hero">
<div class="container-1440">
<div class="hero-contant-wrapper" style="text-align: center; max-width: 800px; margin: 0 auto; padding: 100px 20px 40px 20px;">
<h1 class="heading-h1">Our Portfolio</h1>
<p class="text-regular" style="margin-top: 24px; font-size: 1.125rem;">Explore our latest case studies and
              see how we've helped leading brands achieve their digital goals.</p>
</div>
</div>
</section>
<section class="section" id="Resources">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global padding-none-bottom">
<div class="grow-content-wrapper bg-none">
<div class="grow-top-section">
<div class="grow-top-text-block">
<div class="grow-tag" data-w-id="675605b4-f27e-65b9-d7e5-6fb57a46830a" section-02="sub-title" style="opacity:0">
<div class="text-small">INNOVATION</div>
</div>
<div class="grow-title-block" data-w-id="8c34acc1-545e-1df0-6c51-77a23f9276ed" style="opacity:0">
<h2 class="grow-title" section-02="title">ZTverse Studios — Build bold digital products.</h2>
</div>
</div>
</div>
<div class="grow-content-wrap">
<div class="tab-block w-tabs" data-current="Tab 1" data-duration-in="600" data-duration-out="200" data-easing="ease">
<div class="tab-menu w-tab-menu"><a class="tab-link-block w-inline-block w-tab-link w--current" data-w-id="fe647990-a936-68ef-9884-dc855bb3c569" data-w-tab="Tab 1" style="opacity:0">
<div class="tab-link-inner">
<div class="tab-link-icon-block">
<div class="tab-link-icon-gray-block"><img alt="Tab Icon" class="tab-link-icon-gray _01" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82943b_Tab%20Link%20Icon%20(2).svg"><img alt="" class="tab-link-icon-gray a" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947b_Tab%20Link%20Icon%20Color.svg">
</div>
</div>
<div class="text-medium">Components</div>
</div>
</a><a class="tab-link-block w-inline-block w-tab-link" data-w-id="fe647990-a936-68ef-9884-dc855bb3c56c" data-w-tab="Tab 2" style="opacity:0">
<div class="tab-link-inner">
<div class="tab-link-icon-block">
<div class="tab-link-icon-gray-block"><img alt="Tab Icon" class="tab-link-icon-gray _01" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82943c_Tab%20Link%20Icon%20(3).svg"><img alt="" class="tab-link-icon-gray a" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829439_Tab%20Link%20Icon%20(4).svg">
</div>
</div>
<div class="text-medium">Services</div>
</div>
</a><a class="tab-link-block w-inline-block w-tab-link" data-w-id="fe647990-a936-68ef-9884-dc855bb3c56f" data-w-tab="Tab 3" style="opacity:0">
<div class="tab-link-inner">
<div class="tab-link-icon-block">
<div class="tab-link-icon-gray-block"><img alt="" class="tab-link-icon-gray _01" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829438_Tab%20Link%20Icon%20(1).svg"><img alt="Tab Icon" class="tab-link-icon-gray a" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82943a_Tab%20Link%20Icon%20(5).svg">
</div>
</div>
<div class="text-medium">Config</div>
</div>
</a></div>
<div class="tab-content-block w-tab-content">
<div class="tab-content-wrapper w-tab-pane w--tab-active" data-w-tab="Tab 1">
<div class="tab-content-wrap">
<div class="tab-grid">
<div class="tab-card">
<div class="tab-card-item">
<div class="tab-card-top">
<div class="tab-card-content" data-w-id="220c405e-7287-d126-03c8-14fbba7825b9" style="opacity:0">
<div class="tab-card-title-block">
<div class="text-mini">Components</div>
<h2 class="tab-card-title">Integrate modern technologies in a click</h2>
</div>
<div class="text-regular">We combine design systems, scalable engineering, automation,
                                    and AI tools to create future-ready digital experiences.</div>
<div class="text-regular">Scale instantly with infrastructure built for speed,
                                    flexibility, and real-world growth. Whether you’re onboarding your first 100 users
                                    or your next 1 million, our platform adapts in real time — no delays, no performance
                                    drops.</div>
<div class="text-regular">Launch faster, higher demand, and grow without worrying
                                    about technical limits.</div>
</div>
<div class="tab-button-group" data-w-id="cf833b22-7684-fde0-c85a-7f8cd6131af4" style="opacity:0"><a class="primary-button w-variant-6c6bbed0-de19-9830-c2c7-d5eb5215228a w-inline-block" data-wf--primary-button--variant="bg-black-and-shadow" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Explore All</div>
<div class="text-regular white-500">Explore All</div>
</div>
</a></div>
</div>
<div class="tab-fil"></div>
<div class="tab-logo-wrapper">
<div class="tab-logo-wrap">
<div class="brand-logo-flex" data-w-id="cbbc764c-04e6-4ad0-b609-c7db302358b2" style="opacity:0">
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-card bg-gray">
<div class="tab-card-bg">
<div class="tab-image-block" data-w-id="f9352862-8a15-2312-f5b5-26906b8d832f" style="opacity:0">
<div class="tab-bg-image-block d" data-w-id="d4fa63c2-a9cb-ddd1-4b36-d50315549da3"><img alt="" class="bg-image max-width" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_Analysis%20Card%20Image%20(3).png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_a838a0e34478c387c78b4ac0aefa9416_Analysis%2520Card%2520Image%2520%25283%2529-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_a838a0e34478c387c78b4ac0aefa9416_Analysis%2520Card%2520Image%2520%25283%2529-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82947a_Analysis%20Card%20Image%20(3).png 1040w">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-content-wrapper w-tab-pane" data-w-tab="Tab 2">
<div class="tab-content-wrap">
<div class="tab-grid">
<div class="tab-card" data-w-id="487601a6-f31a-f789-b166-e490f28f1d58" style="opacity:0">
<div class="tab-card-item">
<div class="tab-card-top">
<div class="tab-card-content">
<div class="tab-card-title-block">
<div class="text-mini">Services</div>
<h2 class="tab-card-title">Grow Without limits</h2>
</div>
<div class="text-regular">Deploy and scale without limits with ZTverse Studios'
                                    serverless infrastructure; you cut latency in half and handle millions of users
                                    automatically.</div>
<div class="text-regular">Scale instantly with infrastructure built for speed,
                                    flexibility, and real-world growth. Whether you’re onboarding your first 100 users
                                    or your next 1 million, our platform adapts in real time — no delays, no performance
                                    drops.</div>
<div class="text-regular">Launch faster, handle higher demand, and grow without
                                    worrying about technical limits.</div>
</div>
<div class="tab-button-group"><a class="primary-button w-variant-6c6bbed0-de19-9830-c2c7-d5eb5215228a w-inline-block" data-wf--primary-button--variant="bg-black-and-shadow" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Explore All</div>
<div class="text-regular white-500">Explore All</div>
</div>
</a></div>
</div>
<div class="tab-fil"></div>
<div class="tab-logo-wrapper">
<div class="tab-logo-wrap">
<div class="brand-logo-flex" data-w-id="8e7a60e3-9207-5c3a-db2c-d09b98bdae84">
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-card bg-gray" data-w-id="487601a6-f31a-f789-b166-e490f28f1d73" style="opacity:0">
<div class="tab-card-bg">
<div class="tab-image-block">
<div class="tab-bg-image-block"><img alt="" class="bg-image max-width" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Analycic.png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Frame%25201000008044%2520(3)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Frame%25201000008044%2520(3)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Frame%25201000008044%2520(3)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829446_Analycic.png 1600w">
</div>
<div class="analylsis-card-svg-wrap tab-analysis">
<div class="analylsis-card-svg-inner">
<div class="analylsis-card-svg-inner-left"><img alt="" class="surch-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829445_Circkle.svg">
<div class="text-small dem-gray">Project Deployed</div>
</div>
<div class="analylsis-card-svg-inner-right"><img alt="" class="microphone-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829447_Drop%20Down.svg">
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-content-wrapper w-tab-pane" data-w-tab="Tab 3">
<div class="tab-content-wrap">
<div class="tab-grid">
<div class="tab-card" data-w-id="5f479f80-6cca-3e5a-ec40-69ccc5c80448" style="opacity:0">
<div class="tab-card-item">
<div class="tab-card-top">
<div class="tab-card-content">
<div class="tab-card-title-block">
<div class="text-mini">Config</div>
<h2 class="tab-card-title">Stay reliable, even at scale.</h2>
</div>
<div class="text-regular">Get full visibility with real-time tracing, insights, and
                                    performance dashboards. Spot issues before customers do, and ensure every agent
                                    delivers results.</div>
<div class="text-regular">Scale instantly with infrastructure built for speed,
                                    flexibility, and real-world growth. Whether you’re onboarding your first 100 users
                                    or your next 1 million, our platform adapts in real time — no delays, no performance
                                    drops.</div>
<div class="text-regular">Launch faster, higher demand, and grow without worrying
                                    about technical limits.</div>
</div>
<div class="tab-button-group"><a class="primary-button w-variant-6c6bbed0-de19-9830-c2c7-d5eb5215228a w-inline-block" data-wf--primary-button--variant="bg-black-and-shadow" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Explore All</div>
<div class="text-regular white-500">Explore All</div>
</div>
</a></div>
</div>
<div class="tab-fil"></div>
<div class="tab-logo-wrapper">
<div class="tab-logo-wrap">
<div class="brand-logo-flex" data-w-id="f5c43e28-9175-f643-fbd3-3ce7bf4570e3">
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
<div class="brand-logo-marquee"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945a_Brand%20Logo%20(11).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944b_Brand%20Logo%20(12).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829459_Brand%20Logo%20(13).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82944c_Brand%20Logo%20(14).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829458_Brand%20Logo%20(15).svg"><img alt="" class="brand-logo" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c82945b_Brand%20Logo%20(16).svg">
</div>
</div>
</div>
</div>
</div>
</div>
<div class="tab-card bg-gray" data-w-id="5f479f80-6cca-3e5a-ec40-69ccc5c80463" style="opacity:0">
<div class="tab-card-bg l">
<div class="tab-image-block analylsis-card-svg-inner-right">
<div class="tab-card-flex">
<div class="text-extra-large">Agent Status</div>
<div class="tab-tag">
<div class="text-mini white-600">Error</div>
</div>
</div>
<div class="tab-card-info-block">
<div class="tab-inner-card border">
<div class="tab-icon-block"><img alt="" class="tab-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829477_Danger%20Triangle.svg">
</div>
<div class="tab-card-text-block">
<div class="text-regular">09:32 AM</div>
<div class="text-large">Issue detected in real time</div>
</div>
</div>
<div class="tab-inner-card rotate">
<div class="tab-icon-block success"><img alt="" class="tab-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829476_Tab%20Icon%20(1).svg">
</div>
<div class="tab-card-text-block">
<div class="text-regular">09:33 AM</div>
<div class="text-large">Fixed and tested automatically</div>
</div>
</div>
<div class="tab-inner-card border">
<div class="tab-icon-block error"><img alt="" class="tab-icon" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829475_Tab%20Icon%20(2).svg">
</div>
<div class="tab-card-text-block">
<div class="text-regular">09:34 AM</div>
<div class="text-large">Deployed with confidence</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
<section class="section hero" id="Contact">
<div class="w-layout-blockcontainer container w-container">
<div class="padding-global">
<div class="contact-fil"></div>
<div class="footer-content-wrapper">
<div class="footer-content">
<div class="hero-tag-wrapper" data-w-id="0dbcc27e-386b-097e-0820-b9dcd654a7e1" hero="tag" style="opacity:0">
<div class="section-tag-left">
<div class="text-regular white-500">Next Generation</div>
</div>
<div class="section-tag-right">
<div class="text-regular tomato-500">Digital Studio</div>
<div class="tomato-aro-icon-block"><img alt="" class="tomato-aro-icon v1" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)"><img alt="" class="tomato-aro-icon v2" loading="lazy" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829428_Tomato%20Aro%20Icon.svg" style="-webkit-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-moz-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);-ms-transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0);transform:translate3d(0px, 0px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)">
</div>
</div>
</div>
<div class="footer-title-block" data-w-id="a548a049-41e3-c024-ba30-2ac1811dfc8f" style="opacity:0">
<h1 class="hero-title" section="title">Let’s turn your ideas into unforgettable digital experiences
                  </h1>
</div>
<div class="footer-short-text-block" data-w-id="a548a049-41e3-c024-ba30-2ac1811dfc92" style="opacity:0">
<p class="text-regular mx" section="short-text">Book a discovery call and let’s build something
                    exceptional together.</p>
</div>
<div class="footer-hero-button-block" data-w-id="a548a049-41e3-c024-ba30-2ac1811dfc97" section="sub-title" style="opacity:0"><a class="primary-button w-variant-3b6254d7-a86c-91de-b81c-4767960b4bf1 w-inline-block" data-wf--primary-button--variant="box-shado" href="/contact">
<div class="primary-button-text-block">
<div class="text-regular white-500">Start Project</div>
<div class="text-regular white-500">Start Project</div>
</div>
</a></div>
</div><img alt="" class="footer-background-image" loading="lazy" sizes="100vw" src="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Bottom%20Bg.png" srcset="https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-500.png 500w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-800.png 800w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-1080.png 1080w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-1600.png 1600w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Vector%2520(6)-p-2000.png 2000w, https://cdn.prod.website-files.com/6a170127f862e8742c8293e5/6a170129f862e8742c829464_Bottom%20Bg.png 5464w">
</div>
<div class="contact-fil"></div>
</div>
</div>
</section>

`;

export default function Projects() {
  return (
    <>
      {parse(html)}
    </>
  );
}
