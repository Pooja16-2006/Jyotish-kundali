---
name: Cosmic Observatory
colors:
  surface: '#101221'
  surface-dim: '#101221'
  surface-bright: '#363848'
  surface-container-lowest: '#0b0d1b'
  surface-container-low: '#191b29'
  surface-container: '#1d1f2d'
  surface-container-high: '#272938'
  surface-container-highest: '#323443'
  on-surface: '#e1e1f6'
  on-surface-variant: '#c6c5d3'
  inverse-surface: '#e1e1f6'
  inverse-on-surface: '#2d2f3f'
  outline: '#8f909d'
  outline-variant: '#454651'
  surface-tint: '#bac3ff'
  primary: '#bac3ff'
  on-primary: '#15267b'
  primary-container: '#5c6bc0'
  on-primary-container: '#f8f6ff'
  inverse-primary: '#4858ab'
  secondary: '#f0c052'
  on-secondary: '#402d00'
  secondary-container: '#b58a1f'
  on-secondary-container: '#372700'
  tertiary: '#cfbcff'
  on-tertiary: '#391680'
  tertiary-container: '#7c5fc6'
  on-tertiary-container: '#fbf5ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dee0ff'
  primary-fixed-dim: '#bac3ff'
  on-primary-fixed: '#00105b'
  on-primary-fixed-variant: '#2f3f92'
  secondary-fixed: '#ffdf9f'
  secondary-fixed-dim: '#f0c052'
  on-secondary-fixed: '#261a00'
  on-secondary-fixed-variant: '#5c4300'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#cfbcff'
  on-tertiary-fixed: '#22005c'
  on-tertiary-fixed-variant: '#503297'
  background: '#101221'
  on-background: '#e1e1f6'
  surface-variant: '#323443'
typography:
  sacred-numeral:
    fontFamily: Playfair Display
    fontSize: 80px
    fontWeight: '700'
    lineHeight: 100px
    letterSpacing: -0.02em
  sacred-numeral-mobile:
    fontFamily: Playfair Display
    fontSize: 60px
    fontWeight: '700'
    lineHeight: 72px
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-margin: 24px
  gutter: 16px
  unit-xs: 4px
  unit-sm: 8px
  unit-md: 16px
  unit-lg: 32px
  unit-xl: 64px
---

## Brand & Style
The design system embodies the "Ancient observatory at midnight." It bridges the gap between millennial-old Vedic wisdom and contemporary digital interfaces. The brand personality is mystical, authoritative, and tranquil, aiming to evoke a sense of cosmic scale and personal introspection.

The design style is a hybrid of **Minimalism** and **Glassmorphism**, utilizing deep depth of field and translucent layers to simulate a view through a telescope or a crystal lens. Visuals are anchored by high-quality typography and ethereal glow effects that suggest divine energy without cluttering the functional interface.

## Colors
The palette is rooted in the deep spectrum of the night sky. 
- **Core Surfaces:** The background is an expansive deep space blue (#080a18), with elevated surfaces using a slightly lighter dark navy (#0f1128).
- **Accents:** Indigo serves as the functional primary color for interactive elements. Gold is reserved for sacred elements, highlights, and spiritual significance. Violet provides a "spiritual aura" used for planet-specific data and iconography.
- **Glass:** Overlays use a high-transparency white (4% opacity) combined with a structural backdrop blur to maintain legibility while preserving the sense of depth.

## Typography
The system uses a high-contrast typographic pairing to reflect the "Ancient vs. Modern" narrative. 
- **Playfair Display** provides an editorial, sophisticated feel for headings and "Sacred Numerals." These large numerals are the focal point of the charts.
- **Inter** ensures that dense astrological data and interpretive text remain highly readable and accessible.
- **Label-caps** should be used for secondary metadata or categorizing planetary houses.

## Layout & Spacing
This design system uses a **Fluid Grid** with generous vertical rhythm to allow the "cosmic" background to breathe. 
- **Desktop:** 12-column grid with 32px gutters.
- **Mobile:** 4-column grid with 16px gutters and 24px side margins.
- **Rhythm:** Spacing follows an 8px base unit. Use larger `unit-xl` gaps between major sections to emphasize the "astronomical" distance between content blocks. Elements should often be centered to evoke a sense of balance and alignment with the cosmos.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Tonal Layering** rather than traditional shadows.
- **Level 0:** Background (#080a18).
- **Level 1:** Surface containers (#0f1128) with no blur.
- **Level 2 (Glass):** Floating cards using `rgba(255, 255, 255, 0.04)` with a 12px backdrop-blur and a subtle 1px border of `rgba(255, 255, 255, 0.08)`.
- **Glows:** Interactive elements (like the active planet or a selected house) feature a soft 20px Gaussian blur "aura" in either Violet or Gold, placed behind the element to simulate light emission.

## Shapes
The shape language is primarily **Rounded**. 
- Standard cards and buttons use a 0.5rem (8px) radius. 
- Interactive chips and special "Sacred Elements" (like the Kundali chart segments) should use softer, more organic curves or perfect circles. 
- Use the small gold ✦ (star) icon as a repeating motif for list bullets and decorative separators between text sections.

## Components
- **Buttons:** Primary buttons use the Indigo gradient (#5c6bc0 to #3949ab) with white text. Secondary buttons are "Ghost" style with an ultra-thin gold border and gold text.
- **Glass Cards:** The primary container for all data. They must have the 1px `rgba(255,255,255,0.08)` border to define their edges against the dark background.
- **Chips:** Used for zodiac signs or planetary aspects. These should be semi-transparent with a 1px border matching the text color (Violet or Gold).
- **Input Fields:** Dark navy fill (#0f1128) with a bottom-only gold border that glows slightly when focused.
- **Kundali Chart:** A custom component using thin gold lines to represent the 12 houses. Active houses should have a faint Violet glow shimmer animation.
- **Ornaments:** Use a horizontal line with a ✦ star in the center to divide major content sections.