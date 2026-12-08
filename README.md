# A Guide to a Better Doctor's Visit

## My Visit Preparation Tool

**Developer:** John Ronnie Hernandez  
**Course:** BHI 503: eHealth Systems  
**Institution:** State University of New York at Oswego  
**Semester:** Fall 2026  
**Development Approach:** Option B - WordPress + GitHub Pages

## 1. Project Overview

A Guide to a Better Doctor's Visit is a healthcare education
website designed to help patients and caregivers prepare for
medical appointments and communicate their concerns more
effectively.

Visiting a doctor can sometimes be overwhelming, especially
when patients have several symptoms, concerns, or questions
they want to discuss within a limited amount of time.

The purpose of this project is to provide educational
information and an interactive tool that helps users organize
their concerns and prepare questions before a medical
consultation.

This final project builds upon the JavaScript and WordPress
activities completed in previous BHI 503 laboratory assignments.

## 2. Website Access

### Main WordPress Website

https://betterconsultation.wordpress.com/

### Interactive Visit Preparation Tool

https://jrhernandez-osedu.github.io/visit-preparation-tool/

### GitHub Source Code Repository

https://github.com/jrhernandez-OsEdu/visit-preparation-tool

## 3. Development Technologies

- HTML5 - Website structure, input fields, and content
- CSS3 - Website styling, responsive layout, and accessibility
- JavaScript - User interaction and information processing
- WordPress.com - Content management and healthcare education
- GitHub - Source code management
- GitHub Pages - Website hosting and deployment
- Visual Studio Code - Source code development

## 4. WordPress Implementation

The main website was developed using WordPress.com and the
Twenty Twenty-Four theme.

The website contains four main pages:

- Home
- About
- Health Resources
- Blog

The website also includes two educational blog posts about
appointment preparation and patient-provider communication.

The final project extends the existing WordPress website by
adding a new homepage section, a Start Your Visit Preparation
button, and a Visit Prep Tool navigation link.

Both links are intended to direct visitors to the interactive
webpage hosted through GitHub Pages.

The interactive webpage also contains a Return to Main Website
link that connects users back to WordPress.

## 5. Interactive Webpage Features

### Appointment Tips

Users can select before, during, or after their appointment.
JavaScript displays four educational tips based on the
selected appointment stage.

### Appointment Preparation Checklist

Users can check four appointment preparation items.

JavaScript calculates the number of completed items and
updates the progress bar and completion percentage.

### Patient Questionnaire

The questionnaire allows users to organize information about:

- Primary concern
- Reported onset
- Additional concerns
- Impact on daily activities
- Priority for the appointment
- Questions for the healthcare provider

### Patient Visit Summary

JavaScript retrieves and organizes the questionnaire responses
into a structured and readable appointment summary.

The main concern is required before generating a summary.

Empty optional fields are displayed as "Not provided."

When questionnaire responses or checklist selections change,
the previous summary is hidden to prevent outdated information
from being presented.

### Print and Reset Functions

The Print Summary button opens the browser's print dialog.

Print-specific CSS displays the appointment summary without
the website navigation, questionnaire, and footer.

The Reset Tool button allows users to clear their responses
after confirming the reset.

## 6. Source Code Organization

visit-preparation-tool/
- index.html
- style.css
- script.js
- README.md

### index.html

Contains the website structure, navigation, appointment tips,
preparation checklist, questionnaire, and summary section.

### style.css

Contains the website colors, typography, spacing, layout,
keyboard focus styling, responsive design, and print styling.

### script.js

Contains the event listeners, conditional statements, functions,
input validation, checklist calculations, summary generation,
print functionality, and reset functionality.

### README.md

Contains the project description, website URLs, technical
documentation, and instructions.

## 7. Local Launch Instructions

1. Download or clone the GitHub repository.
2. Keep index.html, style.css, and script.js in the same folder.
3. Open index.html using a web browser.
4. Explore the appointment tips and preparation checklist.
5. Enter fictional information into the patient questionnaire.
6. Generate, review, print, or reset the appointment summary.

No additional software packages, database, or backend server
are required to run the interactive webpage.

## 8. GitHub Pages Deployment

The custom webpage is hosted through GitHub Pages using the
following configuration:

- Repository visibility: Public
- Deployment source: Deploy from a branch
- Branch: main
- Publishing directory: / (root)
- HTTPS: Enabled

The WordPress website connects to the published interactive
webpage through hyperlinks.

## 9. Accessibility and Usability

The website incorporates several design features to support
accessibility and usability:

- Semantic HTML elements
- Descriptive headings and form labels
- Readable typography and contrasting colors
- Visible keyboard focus outlines
- Responsive CSS for mobile devices
- Clear validation messages
- Text-based checklist progress indicators
- Reduced-motion support
- Print-friendly patient summary

These features support usability but do not establish full
accessibility compliance.

## 10. Privacy and Health Informatics Considerations

This project is an educational prototype and is not intended
for actual clinical use.

The interactive webpage processes questionnaire responses
within the user's browser. It does not intentionally transmit
questionnaire responses to a server, store them in a database,
or integrate with an electronic health record system.

Users should enter fictional information only and should not
provide names, medical record numbers, or other confidential
health information.

The generated summary contains user-reported information.
It does not provide medical advice, diagnoses, treatment
recommendations, or emergency assistance.

## 11. Limitations and Future Development

The current application is limited to browser-based information
processing and does not include user authentication, clinical
validation, secure patient data storage, or EHR integration.

Future development could explore more comprehensive patient
questionnaires, multilingual support, formal usability testing,
and secure integration with healthcare information systems.

Any future clinical implementation would require appropriate
privacy safeguards, security evaluation, clinical review,
and healthcare professional oversight.

## 12. Acknowledgments and Resources

This project builds upon previous BHI 503 laboratory activities
and course materials provided by Dr. Xiaoliang Wang.

Healthcare educational resources are available through the
Health Resources page of the main WordPress website.

Technical resources:

- WordPress Documentation: https://wordpress.com/support/
- GitHub Pages Documentation: https://docs.github.com/en/pages
- MDN Web Docs: https://developer.mozilla.org/

The main WordPress homepage includes an image by SHVETS
production from Pexels, with attribution provided on the page.
