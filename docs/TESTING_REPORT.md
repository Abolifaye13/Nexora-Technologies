\# Nexora Technologies - Testing Report



\## 1. Project Information



\*\*Project Name:\*\* Nexora Technologies  

\*\*Project Type:\*\* Responsive Business Website  

\*\*Frontend:\*\* React and JavaScript  

\*\*Build Tool:\*\* Vite  

\*\*Hosting Platform:\*\* Vercel  

\*\*Repository:\*\* https://github.com/Abolifaye13/Nexora-Technologies  

\*\*Live URL:\*\* https://nexora-technologies-woad-kappa.vercel.app/



\## 2. Testing Objectives



The purpose of testing was to verify website functionality, navigation, responsive behavior, theme switching, form validation, and production build stability.



\## 3. Functional Testing



| Test Case | Expected Result | Observed Result | Status |

|---|---|---|---|

| Homepage loading | Homepage loads correctly | Loaded successfully | Pass |

| Navigation links | Navigate to correct sections | Working | Pass |

| Services button | Opens Services section | Working | Pass |

| Portfolio filters | Filter project categories | Working | Pass |

| Project modal | Opens project details | Working | Pass |

| Modal close | Closes project details | Working | Pass |

| About section | Displays company information | Working | Pass |

| Contact form validation | Validates required fields | Working | Pass |

| Contact success feedback | Displays success message | Working | Pass |

| Theme toggle | Switches dark and light themes | Working | Pass |

| Theme persistence | Retains selected theme after refresh | Working | Pass |

| Mobile navigation | Opens and closes mobile menu | Working | Pass |

| Footer | Displays footer content and links | Working | Pass |



\## 4. Responsive Testing



The website was manually checked using Chrome responsive device mode.



| Test Area | Result |

|---|---|

| Desktop layout | Pass |

| Mobile layout | Pass |

| Navigation



&#x20;| Pass |

| Services section | Pass |

| Portfolio section | Pass |

| Contact section | Pass |

| Footer layout | Pass |



\## 5. Accessibility Testing



Previously recorded Lighthouse Accessibility score: 100.



Accessibility improvements include:



\- Semantic HTML structure.

\- Navigation accessibility attributes.

\- Form labels and validation feedback.

\- Keyboard support for closing the project modal.

\- Improved color contrast.



\## 6. Lighthouse Performance Audit



Previously recorded Lighthouse results:



| Category | Score |

|---|---:|

| Performance | 99 |

| Accessibility | 100 |

| Best Practices | 100 |

| SEO | 100 |



Scores may vary depending on the testing environment.



\## 7. Production Build Verification



Command:



```bash

npm run build

```



\*\*Result:\*\* Successful.



Vite transformed 29 modules and generated production assets in the `dist` directory.



\## 8. Installation Verification



Command:



```bash

npm install

```



\*\*Result:\*\* Installation completed successfully. The package audit reported zero vulnerabilities during the installation.



\## 9. Production Deployment Verification



\- Deployment status: Ready.

\- GitHub branch: main.

\- Latest verified application commit: a8c2fc3.

\- Hosting platform: Vercel.

\- Production website loaded successfully.



\## 10. Known Limitations



\- Contact form performs frontend validation and displays success feedback only. It does not send emails.

\- No backend database or authentication is integrated.

\- Portfolio content is demonstration content.

\- Manual testing does not replace automated cross-browser testing.



\## 11. Conclusion



The website passed the documented manual functional checks, responsive checks, and production build verification.



Nexora Technologies is successfully deployed and available through its production URL.



\*\*Project:\*\* The Developers Arena Full Stack Java Internship - Month 1 Assignment.

