\# Nexora Technologies - Project Documentation



\## 1. Project Overview



Nexora Technologies is a modern, responsive business website developed using React, JavaScript, CSS3, and Vite.



The website showcases digital services, portfolio projects, company information, and contact options through a professional user interface.



\## 2. Project Objectives



\- Build a professional business website.

\- Create responsive desktop and mobile layouts.

\- Showcase digital services and portfolio projects.

\- Implement interactive React functionality.

\- Provide dark and light themes.

\- Improve accessibility and usability.



\## 3. Technology Stack



| Technology | Purpose |

|---|---|

| React | Component-based user interface |

| JavaScript | Application functionality |

| Vite | Development and production build |

| HTML5 | Page structure |

| CSS3 | Styling and responsive layouts |

| CSS Grid and Flexbox | Responsive layouts |

| localStorage | Theme preference persistence |

| Git and GitHub | Version control |

| Vercel | Website deployment |



\## 4. Application Architecture



The application follows a component-based frontend architecture.



\### Main Components



\- \*\*Navbar:\*\* Navigation, mobile menu, and theme toggle.

\- \*\*Footer:\*\* Footer links and contact information.

\- \*\*Services:\*\* Displays digital services.

\- \*\*Portfolio:\*\* Project cards, category filters, and details modal.

\- \*\*About:\*\* Company information, mission, vision, and values.

\- \*\*Contact:\*\* Contact form with frontend validation.

\- \*\*App:\*\* Main website layout and section coordination.


flowchart TD
    A["App.jsx"] --> B["BrowserRouter"]
    B --> C["Navbar"]
    B --> D["Routes"]
    B --> E["Footer"]

    D --> F["Home"]
    D --> G["Services"]
    D --> H["Portfolio"]
    D --> I["About"]
    D --> J["Contact"]

    C --> K["Mobile Menu"]
    C --> L["Theme Toggle"]
    H --> M["Category Filters"]
    H --> N["Project Details Modal"]
    J --> O["Contact Form Validation"]


flowchart TD
    A["User"] --> B["Navbar"]
    B --> C["React Router"]
    C --> D["Home Route"]
    C --> E["Services Route"]
    C --> F["Portfolio Route"]
    C --> G["About Route"]
    C --> H["Contact Route"]

    A --> I["Theme Toggle"]
    I --> J["App Theme State"]
    J --> K["Update Theme"]
    K --> L["CSS Theme Classes"]
    L --> M["Updated Website Appearance"]
    J --> N["localStorage"]
    N --> J


\## 5. Design Decisions



\- Modern dark theme with purple accents.

\- Consistent typography and spacing.

\- Card-based service and portfolio layouts.

\- Clear navigation structure.

\- Interactive feedback.

\- Dark and light theme options.



\## 6. Responsive Design Strategy



CSS Grid, Flexbox, and responsive CSS rules are used to adapt the layout to different screen sizes.



The responsive strategy includes:



\- Mobile hamburger navigation.

\- Responsive service and portfolio cards.

\- Flexible content layouts.

\- Mobile-friendly spacing and typography.



Mobile layout was manually checked using Chrome responsive device mode.



\## 7. Interactive Functionality



The implemented interactions include:



1\. Responsive navigation menu.

2\. Dark and light theme toggle.

3\. Theme persistence using localStorage.

4\. Portfolio category filtering.

5\. Project details modal.

6\. Modal close button.

7\. Modal outside-click handling.

8\. Modal Escape-key handling.

9\. Contact form validation.

10\. Contact form success feedback.



\## 8. Accessibility



Accessibility considerations include:



\- Semantic HTML structure.

\- Accessible navigation attributes.

\- Form labels and validation feedback.

\- Keyboard support for closing the project modal.

\- Improved color contrast.

\- Responsive content layouts.



Previously recorded Lighthouse Accessibility score: 100.



\## 9. Performance Optimization



The project uses Vite to generate optimized production assets.



Production build command:



```bash

npm run build

```



Previously recorded Lighthouse scores:



| Category | Score |

|---|---:|

| Performance | 99 |

| Accessibility | 100 |

| Best Practices | 100 |

| SEO | 100 |



Scores may vary depending on the testing environment.



\## 10. Testing and Validation



The following functionality was manually tested:



\- Homepage rendering.

\- Navigation links.

\- Services section.

\- Portfolio filters and modal.

\- About section.

\- Contact form validation.

flowchart TD
    A["User enters form details"] --> B["Submit Form"]
    B --> C{"Input valid?"}
    C -->|No| D["Display validation errors"]
    C -->|Yes| E["Display success message"]
    D --> F["User corrects details"]
    F --> B


\- Theme switching and persistence.

\- Mobile navigation.

\- Responsive layout.

\- Footer.

\- Production build.

\- Fresh dependency installation.



\## 11. Deployment



\*\*GitHub Repository:\*\*



https://github.com/Abolifaye13/Nexora-Technologies



\*\*Live Website:\*\*



https://nexora-technologies-woad-kappa.vercel.app/



\*\*Hosting Platform:\*\* Vercel



The production deployment is connected to the GitHub main branch.



\## 12. Current Limitations



\- The contact form performs frontend validation and displays success feedback. It does not send emails or store submissions.




- Portfolio content is demonstration content.
- No backend database or authentication service is integrated.

## 13. Conclusion

Nexora Technologies demonstrates a modern React-based business website with responsive layouts, reusable components, interactive functionality, theme switching, and production deployment.

Developed as part of The Developers Arena Full Stack Java Internship - Month 1 Assignment.
