export type LegalSection = { heading: string; body?: string[]; items?: string[]; after?: string[] }
export type LegalDoc = { title: string; updated: string; version: string; intro: string; sections: LegalSection[] }

// Date and version of every policy revised in the December 2026 review.
export const UPDATED = '24 December 2026'
export const VERSION = '2.0'
export const EMAIL = 'odylytics@gmail.com'

// TODO(content): have these documents reviewed by a qualified lawyer before relying on them.
// docs/LEGAL_BASIS.md lists the law behind each promise and what in the code keeps it true.
// The Legal Notice still needs the registered company details.

export const PRIVACY: LegalDoc = {
  title: 'Privacy Policy',
  updated: UPDATED,
  version: VERSION,
  intro: `This policy explains, in plain language, what personal data Odylytics (“Odylytics”, “we”, “us”, “our”) collects when you use this website and the member dashboard (together, “the Site”), why we collect it, what we do with it, who we share it with, how long we keep it, how we protect it and the rights you have. We keep data collection to the minimum needed to run the Site and to reply to you, and we never sell personal data.`,
  sections: [
    {
      heading: 'The short version',
      items: [
        'We collect very little: what you choose to email us, account details if you are an invited member, standard request logs and, only if you agree, anonymous visit counts. Your display choices stay on your own device.',
        'We do not sell your personal data, we do not run advertising, and we do not build advertising profiles.',
        'We do not use data collected through this Site to make decisions about you by automated means, and we do not use it to train machine-learning models.',
        'A few service providers help us host the Site, receive email and run member sign-in. They are named below.',
        `You can ask us at any time to see, correct, delete or receive your data. We reply within 2 working days: ${EMAIL}.`,
      ],
      after: [
        'The sections below give the full detail. If anything is unclear, ask us and we will explain.',
      ],
    },
    {
      heading: 'Who we are and what this policy covers',
      body: [
        'Odylytics is a team of student founders in Ho Chi Minh City, Vietnam, that builds digital products and works with universities, public bodies and companies. For the personal data described in this policy we are the controller: we decide why and how the data is used. The Legal Notice says who operates the Site.',
        'This policy covers the public website, the contact form and the member dashboard. It does not cover our products (for example AquaGuard, EnableCode, Includio, Innate and Movago) or any pilot, demo or partner project. Each of those has its own notice, shown before it collects personal data, and that notice applies in addition to this one.',
        `You can reach us about anything in this policy at ${EMAIL}.`,
      ],
    },
    {
      heading: 'Key terms',
      items: [
        '“Personal data” means any information that identifies you or can reasonably be used to identify you, alone or combined with other information.',
        '“Processing” means anything we do with personal data: collecting, storing, using, sharing, deleting and so on.',
        '“Service provider” means a company that processes personal data on our behalf and under our instructions to help us run the Site.',
        '“Sensitive personal data” means the kinds of data the law protects more strictly, such as health, biometric data, precise location, political or religious views, bank details and data that tracks what a person does online.',
        '“Member” means a person who has been invited to hold an account on the member dashboard.',
      ],
    },
    {
      heading: 'The data we collect',
      body: [
        'We collect data in the following ways.',
      ],
      items: [
        'Data you send us. The contact form does not send anything to a server. When you press send, your own email app opens with a message addressed to us, and we receive only what you decide to send: usually your name, email address, organisation and message, plus anything you add or attach. If you email us directly, the same applies.',
        'Member account data. If you are an invited member, we process your email address, your role, a securely hashed password (we cannot read your password), your sign-in sessions and the content you create or edit in the dashboard, such as news posts, testimonials, photos, links and the names or quotes they contain.',
        'Technical data recorded by our host. Our hosting provider records standard request information such as IP address, browser and device type, operating system, language, the pages requested, the referring page and the time. It is needed to deliver the Site, keep it secure and find faults.',
        'Visit counts, only if you agree. If you accept analytics, Vercel Web Analytics records the page address, the referring page, the approximate country or region, the browser, operating system and device type, and counts unique visitors with a short-lived value that is not used to identify you. It does not use cookies and does not follow you across other websites. Nothing is counted before you agree.',
        'Choices kept on your device. Your theme, language, motion and cookie choices are saved in your browser. They stay there and are not sent to us.',
        'Information from you at events or through partners. If we meet you at an event, a competition or through a partner organisation and you give us your contact details, we use them only to follow up on that conversation.',
      ],
      after: [
        'We do not ask for payment details, identity numbers, health data, biometric data, precise location or other sensitive personal data through this Site, and we ask that you do not send them to us. If you send sensitive data by mistake, tell us and we will delete it.',
        'Vietnamese rules also list data that tracks a person’s online behaviour as sensitive. The visit counts are not meant to identify anyone, but we treat them with the same care: they are off until you turn them on.',
        'Providing data is voluntary. If you do not want to provide it, you can still read the whole public Site; we simply will not be able to reply to you or open a member account.',
      ],
    },
    {
      heading: 'Why we use your data and our legal bases',
      body: [
        'We use personal data only for the purposes below. Vietnamese law works with consent and with a short list of cases that do not need it (Articles 9 and 19 of the Law on Personal Data Protection). Where the EU or UK GDPR applies to you, the matching basis is in brackets.',
      ],
      items: [
        'To read and answer what you send us. Basis: your consent, given by writing to us for that purpose (GDPR: steps taken at your request, or our legitimate interest in answering).',
        'To create and run member accounts and let members manage Site content. Basis: our agreement with the member (GDPR: contract).',
        'To deliver the Site and protect it and its visitors against abuse, attacks and faults. Basis: what is necessary to protect legitimate rights and interests against such harm (GDPR: legitimate interest).',
        'To count visits and improve the content and speed of the Site. Basis: your consent, which is optional and off by default.',
        'To remember your display choices. Basis: you make the choice, and it stays on your device.',
        'To show people on the Site, such as team members, advisers and people we quote. Basis: their consent or our agreement with them.',
        'To keep records the law asks for, and to establish or defend legal claims. Basis: legal duty and the protection of legitimate rights.',
      ],
      after: [
        'We do not use personal data collected through the Site for advertising, and we do not sell, rent or trade it.',
        'If you apply to join us, we ask only for what we need to consider your application. If you do not join, we delete it, unless you agree that we keep it.',
        'If we want to use your data for a new purpose, we tell you first and ask for your consent where the law requires it.',
      ],
    },
    {
      heading: 'Automated decisions and artificial intelligence',
      body: [
        'We build AI-based solutions, but this Site does not make decisions about you through automated processing that has legal or similarly significant effects. We do not use enquiry emails, member data or analytics collected through this Site to train, fine-tune or evaluate machine-learning models.',
        'If we ever introduce an AI-assisted feature on the Site that processes personal data, we will describe it here before it goes live and give you the choices the law requires.',
      ],
    },
    {
      heading: 'Cookies, local storage and analytics',
      body: [
        'The Site does not use advertising or tracking cookies. It keeps a few settings in your browser’s storage and, for members, a sign-in session. Analytics stays off until you accept it in the banner or in Cookie settings, and you can turn it off again there.',
        'Exactly what is stored, why, for how long and how to control it is set out in our Cookie Policy, which forms part of this policy.',
      ],
    },
    {
      heading: 'Who we share data with',
      body: ['We share personal data only where needed and only with the following categories of recipients:'],
      items: [
        'Vercel Inc., which hosts and delivers the Site, keeps request logs and, if you agree, provides Vercel Web Analytics.',
        'Supabase, which provides member sign-in and the database for content that members manage. It receives data only once member sign-in is in use.',
        'Google, whose Gmail service holds our mailbox, and your own email provider. Both carry the messages you send us.',
        'Professional advisers such as lawyers, accountants and insurers, under duties of confidentiality.',
        'Public authorities, courts and law-enforcement bodies where we are legally required to disclose data or need to do so to protect our rights, our members, our users or the public.',
        'A successor organisation, if Odylytics is reorganised, merged, transferred or wound up. The protections in this policy continue to apply, and you are told before anything changes.',
        'Anyone else you ask us to share your data with, or where you have given your consent.',
      ],
      after: [
        'Service providers act on our instructions or under their own privacy terms, and we do not allow them to use your data for their own marketing through us. We do not share personal data with data brokers.',
      ],
    },
    {
      heading: 'International transfers',
      body: [
        'Our providers run their services mainly outside Vietnam, including in the United States and the European Union. When you open the Site or write to us, your data is therefore processed outside Vietnam and possibly outside your own country.',
        'We limit what is transferred to the data described in this policy, use providers that publish data protection terms, and do not ask for sensitive data through the Site. Vietnamese law requires an impact assessment file for certain transfers (Article 20 of the Law on Personal Data Protection), and we prepare and file it where that duty applies to us. You can ask us which provider holds your data and where.',
      ],
    },
    {
      heading: 'How long we keep data',
      items: [
        'Enquiry emails: kept for as long as needed to answer you and keep a record of the conversation, normally up to 24 months after the last message, unless a longer period is needed for a continuing partnership, a contract or a legal reason.',
        'Applications to join us: deleted when you are not selected, unless you agree that we keep them.',
        'Member accounts and member-created content: kept while the account is active. When an account is closed we delete or anonymise its personal data within 90 days, except content already published as part of the public Site, which we may keep with your name removed on request, and records we must keep by law.',
        'Hosting request logs: kept by Vercel for the limited period set by its service. We do not copy them, except the part needed to investigate abuse or a security incident.',
        'Visit counts, if you agreed to them: kept in aggregate form for as long as they are useful for understanding trends. They contain nothing that identifies you directly.',
        'Choices saved in your browser: stay on your device until you clear them.',
        'Records of a personal data breach: at least 5 years where the law asks for it.',
        'Backups: deleted data may remain in encrypted backups for a limited time until they are overwritten in the normal cycle.',
      ],
      after: ['When we no longer need personal data we delete it or irreversibly anonymise it.'],
    },
    {
      heading: 'How we protect data',
      body: [
        'We take reasonable technical and organisational steps to protect personal data against loss, misuse and unauthorised access, alteration or disclosure.',
      ],
      items: [
        'Encrypted connections (HTTPS) on the whole Site.',
        'Passwords stored only in hashed form by our sign-in provider.',
        'Database access rules that let only invited members with the right role change content, and only administrators delete it.',
        'Limiting which team members can read enquiry emails and member data, on a need-to-know basis.',
        'Keeping software dependencies up to date and reviewing access when team members change.',
      ],
      after: [
        'No system is completely secure and we cannot guarantee absolute security. If a personal data breach could harm someone’s life, health, honour, dignity or property, we report it to the competent authority within 72 hours of finding it, as Vietnamese law requires. If it is likely to put you at high risk, we also tell you without undue delay what happened, what data is involved and what you can do.',
        'You help protect your data by using a strong, unique password and keeping it confidential.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        'You can ask us to:',
      ],
      items: [
        'tell you whether we hold personal data about you, what we do with it, and give you a copy;',
        'correct data that is inaccurate or incomplete;',
        'delete your data;',
        'restrict how we use it, or stop a use you object to;',
        'withdraw consent you gave us, without affecting what we did before;',
        'give you the data you gave us in a commonly used format and, where possible, send it to another organisation;',
        'have a person look at any decision made about you only by automated means (we do not make such decisions through this Site).',
      ],
      after: [
        `To use any of these rights, email ${EMAIL} and tell us what you want. We may need to confirm your identity first. We do not charge a fee unless a request is clearly unfounded or excessive and the law allows it.`,
        'We reply within 2 working days to confirm your request and explain the next steps. We then act within 10 days on requests to see, correct or receive data, within 15 days on requests to withdraw consent, restrict or object, and within 20 days on requests to delete. If a provider has to act too, those times are 15, 20 and 30 days. If a request is complex we may extend the time once, by no more than 10, 15 or 20 days in the same order, and we tell you why. These are the times set by Vietnamese law, and we use them for everyone.',
        'In Vietnam, Law No. 91/2025/QH15 on Personal Data Protection and Decree No. 356/2025/ND-CP apply from 1 January 2026. Besides the rights above, they let you complain, report a breach, take legal action and claim compensation, and ask for measures that protect your data. The competent authority is the specialised personal data protection body of the Ministry of Public Security.',
        'If you are in the European Economic Area or the United Kingdom, you can complain to your local supervisory authority. Elsewhere, you can contact the data protection authority of your country. We would appreciate the chance to resolve your concern first, but you do not have to come to us before you go to them.',
        'We may refuse or limit a request where the law allows, for example where it would reveal another person’s data, where we must keep the data by law, or where we need it to establish or defend legal claims. We explain our reasons.',
      ],
    },
    {
      heading: 'Consent and withdrawing it',
      body: [
        'Where we rely on your consent, you give it by a clear action, such as writing to us or accepting analytics. We ask for each purpose separately. Optional choices are off by default, and we never treat silence or continued browsing as consent. Refusing does not limit what you can read.',
        'You can withdraw consent at any time: for analytics, through Cookie settings at the foot of every page; for anything else, by email. Withdrawing consent does not make earlier processing unlawful.',
      ],
    },
    {
      heading: 'Member content, testimonials and public information',
      body: [
        'Content that members publish on the Site, such as news posts, testimonials, photos and team information, is public. Anything you publish or allow us to publish there can be seen, copied and shared by anyone, and search engines may index it.',
        'We publish a person’s name, photograph or quotation only with their permission. If you appear on the Site and want your information corrected or removed, email us and we will act on it promptly.',
      ],
    },
    {
      heading: 'Children',
      body: [
        'This Site is written for partners, institutions, students and the general public. It is not directed at children under 16, and we do not knowingly collect their personal data. If you believe a child has sent us personal data, contact us and we will delete it.',
        'Under Vietnamese law a parent or other legal representative acts for a child. We do not publish information about a child’s private life without the consent of the legal representative and, from the age of 7, of the child as well.',
      ],
    },
    {
      heading: 'Links to other sites',
      body: [
        'The Site links to news articles, partner websites, competition organisers and social profiles such as LinkedIn. Those sites are run by other organisations with their own privacy practices. This policy does not cover them, and we are not responsible for how they handle your data. Please read their policies before you share information with them.',
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'We may update this policy when our practices, our providers or the law change. The date and version are shown on this page. If a change is significant we highlight it on the Site, and where the law requires your consent to a change we ask for it.',
        'Version 2.0 replaces version 1.0 of 14 October 2026. It refers to the data protection law in force since 1 January 2026, sets shorter reply times, states that visits are counted only with consent, and names every provider and everything kept on your device.',
      ],
    },
    {
      heading: 'Contact and complaints',
      body: [
        `Questions, requests or complaints about privacy: ${EMAIL}. Please put “Privacy” in the subject line and tell us which country you are in so we can apply the right rules.`,
        'We will acknowledge your message, look into it and tell you what we found and what we will do. If you are not satisfied, you can contact the data protection authority that applies to you.',
      ],
    },
  ],
}

export const TERMS: LegalDoc = {
  title: 'Terms of Use',
  updated: UPDATED,
  version: VERSION,
  intro: `These terms govern your access to and use of the Odylytics website and member dashboard (together, “the Site”). They are a legal agreement between you and Odylytics (“Odylytics”, “we”, “us”, “our”). By using the Site you confirm that you have read, understood and agree to them, together with our Privacy Policy and Cookie Policy. If you do not agree, please do not use the Site.`,
  sections: [
    {
      heading: 'Agreement and acceptance',
      body: [
        'You accept these terms by browsing the Site, by sending us a message through it, by creating or using a member account, or by using any part of it in any other way. If you use the Site on behalf of an organisation, you confirm that you are authorised to bind that organisation, and “you” then includes the organisation.',
        'These terms apply to the Site only. Our solutions, pilots, demos and partner projects may be offered under separate agreements, which apply to those offerings in addition to these terms.',
        'Accepting these terms is not consent to the use of your personal data. Where we need that consent we ask for it separately, and refusing it does not stop you from reading the public Site.',
      ],
    },
    {
      heading: 'About the Site and who we are',
      body: [
        'Odylytics is a team of student founders in Ho Chi Minh City, Vietnam. The Site presents our products, research, team, partners, prizes and news. The Legal Notice says who operates it.',
        `Contact: ${EMAIL}.`,
      ],
    },
    {
      heading: 'Information only; no offer or advice',
      body: [
        'The Site is provided for general information. Nothing on it is a binding offer, a contract, a guarantee that a product or service is available in your location, or legal, financial, medical, safety, engineering or other professional advice. You should not rely on it as a substitute for advice from a qualified professional.',
        'A partnership, pilot, purchase or any other relationship with Odylytics exists only when both sides have agreed it in a signed written agreement.',
      ],
    },
    {
      heading: 'Eligibility',
      items: [
        'You must be able to form a binding agreement under the law that applies to you to use any part of the Site that involves an account or a commitment.',
        'If you are under 18 or the age of majority where you live, you may browse the Site, but you may not hold a member account or send us legally significant communications without the consent of a parent or guardian.',
        'You may not use the Site if you have been barred from doing so by law or by us.',
      ],
    },
    {
      heading: 'Your responsibilities',
      items: [
        'Provide accurate, current and complete information when you contact us.',
        'Use the Site only in line with these terms and with the law that applies to you.',
        'Keep your own device, software and connection secure. You are responsible for your internet costs and for any harm caused by your own equipment.',
        'Tell us promptly if you notice a security problem, inaccurate content or any misuse of the Site.',
      ],
    },
    {
      heading: 'Acceptable use',
      body: ['You agree not to:'],
      items: [
        'break the law or infringe anyone’s rights, including intellectual property, privacy and publicity rights, while using the Site;',
        'attempt to gain unauthorised access to the Site, its servers, member accounts, databases or data, or probe, scan or test their vulnerability except as allowed in the next section;',
        'introduce malware or anything harmful, or overload, disrupt or interfere with how the Site works;',
        'use bots, scrapers, crawlers or other automated means to copy the Site, collect data from it or send requests at a rate that harms its performance, except for ordinary search-engine indexing that respects our instructions;',
        'send spam, unsolicited commercial messages, phishing or misleading messages through or about the Site;',
        'harass, threaten, defame or discriminate against others, or post unlawful, hateful, obscene or deceptive content;',
        'impersonate any person or organisation or misrepresent your affiliation with Odylytics, our team, our partners or our prize organisers;',
        'use the Site or its content to build or train a competing product or any machine-learning model without our written permission;',
        'copy, modify, distribute, frame, mirror, sell, sublicense, decompile or reverse engineer any part of the Site, except where the law gives you that right despite this restriction;',
        'remove or alter any copyright, trademark or attribution notice;',
        'help or encourage anyone else to do any of these things.',
      ],
    },
    {
      heading: 'Responsible security reporting',
      body: [
        `If you find a security vulnerability, please report it privately to ${EMAIL} before telling anyone else, and give us a reasonable time to fix it. If you act in good faith, avoid accessing or changing other people’s data, avoid disrupting the Site and stop once you have shown the problem exists, we will not take legal action against you for that research. This section does not permit any activity that is unlawful or that breaches the acceptable-use rules in other ways.`,
      ],
    },
    {
      heading: 'Member accounts',
      body: ['Accounts are issued by invitation to members of the Odylytics team and approved collaborators.'],
      items: [
        'Keep your password confidential, use a strong and unique one, and tell us immediately if you suspect it has been compromised. You are responsible for all activity under your account.',
        'Do not share your account or let anyone else use it.',
        'We may refuse, suspend or close an account at any time, including if we believe these terms or the law have been breached, if the account is inactive, or to protect the Site, our team or others.',
        'When a person leaves the team or stops collaborating with us, their account will be closed.',
      ],
    },
    {
      heading: 'Content that members publish',
      items: [
        'Members may create and edit content such as news posts, testimonials, photos and links. You must have the right to publish everything you add, and you must have obtained the consent of anyone you quote or show, including consent to publish their name and image.',
        'If an image, a voice or a video was made or changed with AI and could be mistaken for a real person or event, label it clearly when you publish it.',
        'Content must be accurate, lawful and not misleading. Testimonials must be real, attributed with permission and must not be altered in a way that changes their meaning. Press and prize claims must be true and credited to the right organisation.',
        'You keep whatever rights you already have in your content. By publishing it on the Site you grant Odylytics a non-exclusive, worldwide, royalty-free, sublicensable licence to host, store, display, reproduce, adapt for formatting and promote it as part of the Site, our social channels and our materials, for as long as it remains on the Site and for a reasonable period afterwards to complete removal from backups and caches.',
        'We may review, edit, unpublish or delete any content at any time, without notice, and we are not obliged to monitor content.',
        'You are responsible for the content you publish and for any claim made about it.',
      ],
    },
    {
      heading: 'Intellectual property',
      body: [
        'The Site’s design, text, graphics, photographs we took or commissioned, software, layout, the Odylytics name and logo, and the names and logos of our solutions (AquaGuard, EnableCode, Includio, Innate, Movago, AirGuard, RooMie and HearWork) belong to Odylytics, its team or its licensors and are protected by intellectual property laws in Vietnam and around the world. All rights not expressly granted are reserved.',
        'Names, logos and marks of partners, universities, competition organisers and news publishers belong to their respective owners. They appear on the Site only to identify those organisations and the facts stated, and do not imply any endorsement, sponsorship or partnership beyond what is expressly said.',
        'Open-source software used to build the Site remains under its own licences.',
        'You may view the Site, and share links to it. You may quote short extracts with clear attribution and a link back. Any other use of our materials, including any commercial use of our names, logos, branding or photographs, needs our prior written permission.',
        'Nothing in these terms transfers any ownership of our intellectual property to you.',
      ],
    },
    {
      heading: 'Using our name and brand',
      body: [
        `You may not use the Odylytics name, our logos or the names and logos of our solutions in a way that suggests that we sponsor, endorse or are affiliated with you or your products, or in a domain name, company name, app name or social handle, without our written permission. If you would like to feature us, contact ${EMAIL}.`,
      ],
    },
    {
      heading: 'Feedback and ideas you send us',
      body: [
        'We welcome feedback. If you send us suggestions, ideas, comments or materials (“Feedback”), you agree that we may use them freely, for any purpose, without payment or credit, and that you grant us a perpetual, irrevocable, worldwide, royalty-free licence to do so.',
        'Please do not send us confidential, trade-secret or sensitive information through the Site or by email unless we have first signed a written confidentiality agreement with you. Without one, we treat what you send as non-confidential, although we will handle personal data as set out in the Privacy Policy.',
        'You confirm that your Feedback does not infringe anyone’s rights and that you have the right to send it.',
      ],
    },
    {
      heading: 'Solutions, pilots and prototypes',
      body: [
        'Some of our solutions are prototypes, student projects or in pilot stage. Descriptions, features, metrics, screenshots, photographs and availability on the Site may change or be withdrawn at any time, and statements about what a product does reflect its intended behaviour, not a guarantee of how it performs in every situation, location or condition.',
        'Mention of a solution on the Site does not mean it is available for purchase or use. Access to a pilot or a product is governed by a separate written agreement and, where applicable, the solution’s own terms and privacy notice.',
      ],
    },
    {
      heading: 'Safety-related solutions',
      body: [
        'Some of our solutions, such as flood rescue coordination tools and environmental monitoring tools, are designed to support human decision-making. They do not replace official warnings, emergency services, public-authority instructions or professional judgement, and they may be incomplete, delayed or unavailable.',
        'Never rely on anything on the Site, or on a prototype or pilot, as your only source of information in an emergency. In an emergency, contact your local emergency services immediately.',
      ],
    },
    {
      heading: 'Finance and security solutions',
      body: [
        'Innate and Movago are prototypes. Innate estimates how likely it is that the person typing a PIN is the owner of the wallet, and Movago points out differences between an invoice and its supporting documents. Neither moves, approves or blocks a payment. The wallet or the finance team that uses them makes that decision and is responsible for it.',
        'Neither is a payment, banking, credit, audit, tax or insurance service, and neither guarantees that fraud or an error will be found. Figures published about them come from the tests described next to the figure and are not a promise for another setting.',
      ],
    },
    {
      heading: 'AI-related content and accessibility solutions',
      body: [
        'Some of our solutions use artificial intelligence, for example to generate questions, simulate conversations or follow head movement. AI outputs can be wrong, incomplete or biased. They are practice and support tools, not guarantees of any result such as a job offer, an exam result or a safety outcome, and they are not a substitute for qualified human advice.',
        'Descriptions of how our solutions help particular groups of people, including people with disabilities or autistic candidates, describe our intent and design goals. They are not medical, therapeutic or clinical claims.',
      ],
    },
    {
      heading: 'Prizes, press, partners and impact figures',
      body: [
        'Prizes, rankings, certificates, endorsements and press coverage are reported in good faith and credited to the organisers and publishers. Their descriptions, dates and results are given as we understand them. If you believe something is inaccurate, tell us and we will review it promptly and correct it where needed.',
        'Figures such as people reached, users, organisations endorsing us and similar numbers are internal figures reported by the team, rounded for readability, measured in the way we describe at the time and not independently audited. They relate to the specific project named and may change, be restated or be retired. They are not a promise, forecast or guarantee of future results.',
        'References to universities, competitions, accelerators and companies show that we have worked with, attended or been recognised by them. They do not mean that those organisations approve, guarantee or are responsible for our solutions or this Site.',
      ],
    },
    {
      heading: 'Third-party links, content and services',
      body: [
        'The Site links to third-party websites and relies on third-party services for hosting, analytics and sign-in. We do not control them and are not responsible for their content, accuracy, availability, security or privacy practices. A link is not an endorsement. You use third-party sites and services at your own risk and under their own terms.',
      ],
    },
    {
      heading: 'Privacy and cookies',
      body: ['Our Privacy Policy and Cookie Policy explain how we handle personal data and browser storage. They form part of these terms.'],
    },
    {
      heading: 'Reporting content and takedown requests',
      body: [
        `If you believe content on the Site infringes your rights, is inaccurate or should not be published, email ${EMAIL} with the subject “Content notice” and include: your name and contact details; the exact page and the content concerned; why you believe it should be changed or removed (and, for an intellectual-property claim, proof that you own or are authorised to act for the owner of the right); and a statement that the information you give is accurate.`,
        'When a competent Vietnamese authority asks us to block or remove unlawful content, we act within 24 hours of the request.',
        'We will review any other notice promptly, normally within 14 days, and may remove or change the content, ask for more information or tell you why we are not acting. We may keep a record of notices and our responses.',
      ],
    },
    {
      heading: 'Disclaimer of warranties',
      body: [
        'The public Site is free and is provided “as is” and “as available”. To the extent the law allows, we give no warranty, express or implied, that it is accurate, complete, always available, free of errors or harmful components, or suited to a particular purpose.',
        'Information on the Site is general. Check it before you rely on it for a decision that matters.',
        'This section does not remove any responsibility or guarantee that the law does not let us remove.',
      ],
    },
    {
      heading: 'Limitation of liability',
      body: [
        'We are responsible for loss we cause where the law makes us responsible. Nothing in these terms excludes or limits that responsibility, in particular for death or personal injury, for intentional or grossly negligent acts, for fraud, for breaches of personal data law, or for any right you have as a consumer.',
        'Within those limits, we are not responsible for loss that we did not cause: for example loss that comes from using the Site against these terms, from treating general information as professional advice, from other people’s websites or services, from your own equipment, or from events outside our control.',
        'If you use the Site for an organisation or in the course of business, then to the extent the law allows we are also not liable for indirect or consequential loss or for loss of profit, revenue, business, data or goodwill, and our total liability for all claims about the Site is limited to one million Vietnamese dong (VND 1,000,000). A signed agreement for a pilot or project sets its own limits.',
      ],
    },
    {
      heading: 'Compensation if you break these terms',
      body: [
        'If you break these terms or the law and this causes us a loss, or leads someone else to make a claim against us, you compensate that loss as the law provides.',
        'If you act for an organisation, the organisation also agrees to defend and compensate Odylytics, its founders, team members and licensors for claims by others, including reasonable legal fees, that result from its breach of these terms, its misuse of the Site or an account, or content it publishes in breach of someone else’s rights.',
      ],
    },
    {
      heading: 'Suspension and termination',
      body: [
        'The public Site is free, so we may change, suspend or end all or part of it. We may restrict access at once if we reasonably believe that these terms or the law have been broken or that people or systems are at risk. Where a member is affected, we give notice and a reason when we can.',
        'You may stop using the Site at any time, and a member may ask us to close their account at any time, at no cost.',
        'Sections that by their nature should continue after termination will continue, including those on intellectual property, feedback, disclaimers, limitation of liability, compensation, governing law and disputes.',
      ],
    },
    {
      heading: 'Notices and electronic communications',
      body: [
        `You agree that we may give you notices by posting them on the Site or by email to an address you gave us, and that these count as written notice. You can give us notice by email to ${EMAIL}. A notice by email is treated as received on the next business day in Ho Chi Minh City.`,
      ],
    },
    {
      heading: 'Events beyond our control',
      body: [
        'We are not responsible for any failure or delay caused by something outside our reasonable control, including natural disasters, floods, power or internet failures, failures of hosting or other providers, cyber-attacks, changes in law, government action, epidemics or war.',
      ],
    },
    {
      heading: 'Governing law and disputes',
      body: [
        'These terms, and any dispute or claim connected with them or the Site (including non-contractual disputes), are governed by the laws of the Socialist Republic of Vietnam, without regard to conflict-of-law rules.',
        `If a dispute arises, please first email us at ${EMAIL} with the details. We will try in good faith to resolve it by discussion within 30 days of your notice. If that fails, either side may bring the dispute to the competent courts of Ho Chi Minh City, Vietnam, which will have jurisdiction, without affecting any mandatory consumer rights you have in the place where you live.`,
        'Claims can be brought within the time limits set by law. We do not shorten them.',
      ],
    },
    {
      heading: 'General',
      items: [
        'Entire agreement. These terms, with the Privacy Policy and the Cookie Policy, are the whole agreement between you and Odylytics about the Site and replace any earlier understanding about it.',
        'Severability. If any part of these terms is found unenforceable, the rest stays in effect and the unenforceable part will be replaced by an enforceable one that comes closest to its intent.',
        'No waiver. Our failure or delay to enforce a term is not a waiver of it or of any other term.',
        'Assignment. You may not transfer your rights or obligations under these terms without our written consent. We may transfer ours to an organisation that takes over the Site. We tell members before that happens, and it does not reduce your rights.',
        'No third-party rights. Only you and Odylytics (and the persons we expressly protect in the limitation of liability and compensation sections) can enforce these terms.',
        'Relationship. Nothing in these terms makes you our partner, agent, employee or representative.',
        'Language. We may provide a Vietnamese translation of parts of the Site for convenience. If the translation and the English text differ, the English text prevails, except where the law requires otherwise. If you are a consumer, unclear wording is read in your favour.',
        'Headings. Headings are for convenience only and do not affect interpretation.',
      ],
    },
    {
      heading: 'Changes to these terms',
      body: [
        'We may update these terms when the Site, our practices or the law change. The date and version are shown on this page, and we highlight a significant change on the Site. A change applies from the day it is published, not to anything that happened before. If you do not agree with it, you can stop using the Site or ask us to close your account, at no cost.',
        'Version 2.0 replaces version 1.0 of 14 October 2026. It adds a section on our finance and security products, limits the liability cap to organisations, and removes the one-year limit on claims.',
      ],
    },
    {
      heading: 'Contact',
      body: [`Questions about these terms: ${EMAIL}.`],
    },
  ],
}

export const COOKIES: LegalDoc = {
  title: 'Cookie Policy',
  updated: UPDATED,
  version: VERSION,
  intro: 'This policy explains what information the Odylytics website stores in your browser, what we measure about visits, what third-party requests the Site makes, why, and how you can control them. It forms part of our Privacy Policy.',
  sections: [
    {
      heading: 'What are cookies and local storage',
      body: [
        'Cookies are small text files that a website places on your device. Local storage and similar technologies are browser features that let a site save information on your device without sending it with every request. Both can make a site remember your choices or keep you signed in.',
        'In this policy “cookies” includes cookies, local storage, session storage and similar technologies.',
      ],
    },
    {
      heading: 'The short version',
      items: [
        'We do not use advertising, marketing or cross-site tracking cookies.',
        'We keep your theme, language, motion and cookie choices on your device, and a sign-in session if you are a member.',
        'We count visits with Vercel Web Analytics only if you agree. It is off until you turn it on, and refusing is as easy as accepting.',
        'You can change your choice at any time through Cookie settings at the foot of every page.',
      ],
    },
    {
      heading: 'What this Site stores on your device',
      body: [
        'The Site stores the following items in your browser. None of them is a cookie, and none is sent to us with your page requests.',
      ],
      items: [
        'odylytics-theme (local storage): the dark or light theme, once you choose one. Kept until you clear it.',
        'odylytics-lang (local storage): your chosen language. Kept until you clear it.',
        'odylytics-motion (local storage): whether you asked for reduced motion. Kept until you clear it.',
        'odylytics-consent (local storage): whether you accepted analytics, and when, so that we do not ask on every visit. Kept until you clear it or change your choice.',
        'odylytics-reload (session storage): the time of the last automatic reload after a site update, so that a page cannot reload in a loop. Gone when you close the tab.',
        'odylytics-member (local storage): only for members who sign in. It holds the session issued by our sign-in provider, Supabase, and is removed when you sign out.',
      ],
      after: [
        'These items remember choices you make, keep the page working or keep you signed in. They are needed for features you ask for, so they do not depend on your consent. You can remove them at any time (see below).',
      ],
    },
    {
      heading: 'How we measure visits',
      body: [
        'If you agree, we use Vercel Web Analytics to learn which pages are read, where visitors come from and which browsers and devices are used. It records the page address, the referring page, the approximate country or region, the browser, the operating system and the device type.',
        'It counts unique visitors without cookies, without keeping an identifier on your device and without following you across other websites. We do not use it for advertising and we do not combine it with data that identifies you.',
        'The analytics script is not loaded until you accept it. If you change your mind, it stops sending visits at once and is not loaded on your next visit.',
      ],
    },
    {
      heading: 'Third-party requests the Site makes',
      items: [
        'Fonts: the typefaces are served from our own domain, so your browser does not contact a font provider.',
        'Vercel: our hosting provider serves the pages and records standard request logs. Analytics requests are made only if you agreed to them.',
        'Supabase: contacted when a member signs in and, once members manage content, when a page loads news posts or testimonials. A visitor’s request carries no account data.',
        'LinkedIn, news websites and partner sites: opened only when you click a link. They are governed by their own cookie and privacy policies, and may set their own cookies once you visit them.',
      ],
      after: ['We do not embed social-media widgets, advertising networks, tag managers or video players that would set tracking cookies from this Site.'],
    },
    {
      heading: 'Our approach to consent',
      body: [
        'On your first visit a banner asks whether we may count your visit. “Accept all” and “Reject non-essential” sit side by side, nothing optional is ticked in advance, and nothing optional runs until you answer. If you ignore the banner, we treat that as no.',
        'If we ever add another optional technology, we update this policy first and ask for your consent to it separately.',
      ],
    },
    {
      heading: 'How to control or remove stored data',
      items: [
        'Open Cookie settings at the foot of any page to turn analytics on or off.',
        'Clear the Site’s stored data in your browser settings, under site data or cookies and site data. This resets your choices, signs you out and shows the banner again.',
        'Block or restrict third-party requests and trackers with your browser’s privacy settings or an extension. The Site continues to work.',
        'Use a private or incognito window; most browsers delete stored data when it is closed.',
        'If you are a member, sign out when you use a shared device.',
      ],
      after: ['Controls differ between browsers. Your browser’s help pages explain how to manage storage on your device.'],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'We may update this policy when the Site, our providers or the law change. The date and version are shown on this page, and we highlight significant changes on the Site.',
        'Version 2.0 replaces version 1.0 of 14 October 2026. It lists every item kept on your device and describes the consent banner.',
      ],
    },
    {
      heading: 'Contact',
      body: [`Questions about this policy: ${EMAIL}. See also our Privacy Policy and Terms of Use.`],
    },
  ],
}
