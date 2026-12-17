
# Recipe with Adjustable Servings

A responsive and accessible recipe website built using HTML, CSS, and Vanilla JavaScript.

## Features

- Adjust recipe servings from 1 to 10.
- Automatically recalculate ingredient quantities.
- Responsive design for mobile, tablet, and desktop.
- Keyboard-accessible interactive controls.
- Visible focus indicators for keyboard users.
- Screen-reader announcements when serving quantities change.
- Mobile-friendly navigation between ingredients and method.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)

## How to Run

1. Clone or download this repository.
2. Open the project folder.
3. Open `index.html` in a web browser.

## Accessibility

- Semantic HTML elements are used to improve accessibility.
- All interactive controls can be accessed using a keyboard.
- Visible focus indicators help keyboard users identify the active element.
- ARIA live announcements communicate serving and ingredient updates to screen-reader users.

## Responsive Design


## Responsive Design and Narrow-Screen Handling

The website uses a responsive layout to provide a comfortable experience across desktop, tablet, and mobile devices.

### Desktop and Tablet Layout
- On wider screens, the Ingredients and Method sections are displayed side by side using CSS Grid.
- This allows users to view the ingredients and cooking instructions together.

### Narrow-Screen Layout
- On screens with a width of 600px or less, the layout changes to a single-column design.
- The Ingredients and Method sections are separated into two switchable panels.
- Two navigation buttons, "Ingredients" and "Method", allow users to switch between the sections without continuously scrolling through a long page.
- Only the selected section is displayed at a time, reducing unnecessary vertical scrolling.
- The serving adjustment controls remain accessible on smaller screens.
- Flexible widths, spacing, and responsive CSS rules prevent horizontal scrolling.

### Accessibility on Small Screens
- Both section navigation buttons are keyboard accessible.
- Visible focus indicators help users identify the currently focused control.
- Screen readers can announce updated serving quantities and ingredient measurements.

The layout was tested at 320px, 375px, 768px, and 1440px screen widths. The website remained usable without horizontal scrolling at the minimum tested width of 320px.


## Project Structure

recipe-with-adjustable-servings/
- index.html
- style.css
- script.js
- README.md
- images/
