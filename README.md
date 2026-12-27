# Mesh Gradient Generator

This application generates customizable mesh gradients using overlapping colored blur elements.

## Features

- Interactive color node adjustment
- Real time visual preview update
- Random gradient generation
- CSS export functionality

## How it works

The application manages an array of color and position nodes that render as absolutely positioned blurred elements inside a container. Changing control sliders updates the DOM elements and regenerates the corresponding stylesheet rules.

## Run

Open `index.html` in a browser. No install or build step.

## Files

- `index.html`: Main markup structure and layout containers
- `style.css`: Styles using system design variables
- `script.js`: Dynamic mesh rendering and controls logic
