# Legal basis of the policies

Which law each promise on the legal pages rests on, and what in the code keeps it true. Read this before you change a policy, or before the site starts to store, send or measure something new. It is a working note, not legal advice: a lawyer should review the policies before you rely on them.

Texts were read on 24 December 2026.

| Short name | Text |
|---|---|
| Data law | [Law No. 91/2025/QH15 on Personal Data Protection](https://congbaocdn.chinhphu.vn/CongBaoCP/VanBan/2025/6/45578/57730-1-2025971-97291-2025-qh15.pdf), in force since 1 January 2026 |
| Data decree | [Decree No. 356/2025/ND-CP](https://hethongphapluat.com/nghi-dinh-356-2025-nd-cp-huong-dan-luat-bao-ve-du-lieu-ca-nhan.html), in force since 1 January 2026, replaces Decree No. 13/2023/ND-CP |
| AI law | [Law No. 134/2025/QH15 on Artificial Intelligence](https://hethongphapluat.com/law-no-134-2025-qh15-dated-december-10-2025-on-artificial-intelligence.html), in force since 1 March 2026 |
| AI decree | [Decree No. 142/2026/ND-CP](https://hethongphapluat.com/nghi-dinh-142-2026-nd-cp-huong-dan-luat-tri-tue-nhan-tao.html), in force since 1 May 2026 |
| Civil Code | [Civil Code 2015](https://hethongphapluat.com/bo-luat-dan-su-2015.html) |
| Consumer law | [Law on Protection of Consumers’ Rights 2023](https://hethongphapluat.com/luat-bao-ve-quyen-loi-nguoi-tieu-dung-2023.html) |
| Website decree | [Decree No. 147/2024/ND-CP](https://hethongphapluat.com/nghi-dinh-147-2024-nd-cp-quan-ly-cung-cap-su-dung-dich-vu-internet-va-thong-tin-tren-mang.html) |

## Personal data

| What the policies say | Law | What keeps it true |
|---|---|---|
| Consent is asked per purpose, nothing is on by default, silence is not consent | Data law Art. 9; data decree Art. 6 | `layout/Consent.tsx` loads analytics only after a yes; the switch starts off |
| Taking consent back works at once | Data law Art. 10 | `analyticsAllowed()` is checked for every visit sent, and the script is not loaded next time |
| First reply in 2 working days; 10, 15 or 20 days to act; 15, 20 or 30 with a provider; one extension | Data decree Art. 5 | Someone has to read the mailbox every working day |
| A breach is reported within 72 hours | Data law Art. 23; data decree Art. 28 and 29 | Form 08 of the decree |
| Applications are deleted when a person is not selected | Data law Art. 25 | Done by hand in the mailbox |
| A child’s legal representative acts for them; from 7 the child agrees too | Data law Art. 24 | Checked before a photo or story goes online |
| An impact file for transfers abroad, where the duty applies | Data law Art. 20; data decree Art. 17 and 18 | Hosting, mailbox and database providers are all abroad |
| Everything kept in the browser is listed | Data law Art. 9 and 29 | Keys: `odylytics-theme`, `-lang`, `-motion`, `-consent`, `-reload`, `-member` |

## Terms of Use

| What the terms say | Law |
|---|---|
| No exclusion of the responsibility the law puts on us; the liability cap is for organisations only | Civil Code Art. 405(3) and 406(3); consumer law Art. 25(1): such a clause in standard terms has no effect |
| Claims can be brought within the legal time limits (3 years for contracts and for damage) | Civil Code Art. 149, 429 and 588; consumer law Art. 25(2) |
| After a change you can leave at no cost | Consumer law Art. 25(4) |
| Unclear wording is read in the consumer’s favour | Civil Code Art. 405(2); consumer law Art. 24 |
| Accepting the terms is not consent to data use | Data law Art. 9(4); consumer law Art. 25(14) |
| Unlawful content is removed within 24 hours of an authority’s request | Website decree Art. 24(4) |

The site presents our own activities, so it counts as an internal website and needs no licence (website decree Art. 3(21) and 24(2)). Republishing press articles would change that (Art. 24(3)): write about them in our own words and link.

## AI

| What the pages say | Law |
|---|---|
| A product is classified by risk before it goes into service; medium and high risk are notified to the Ministry of Science and Technology | AI law Art. 9 and 10; AI decree Art. 6 to 14; list of high-risk systems in Decision No. 33/2026/QD-TTg (not read in full) |
| People know when they are dealing with an AI system | AI law Art. 11(1) |
| Images, voices and videos made or changed with AI are labelled when they could be mistaken for real | AI law Art. 11(3) and (4); AI decree Art. 18 |
| A serious incident is reported within 72 hours or 5 working days | AI law Art. 12; AI decree Art. 19 |

## When something changes

1. Change the policy in the same pull request as the code.
2. Update `UPDATED` and `VERSION` in `src/data/legal.ts`, and say in “Changes to this policy” what is different.
3. If a new provider receives personal data, add it to Sub-processors and to “Who we share data with”.
4. If the change needs consent, ask for it separately, off by default, and make the new purpose part of `lib/consent.ts`.
