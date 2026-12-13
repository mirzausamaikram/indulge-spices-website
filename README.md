# IS Burgers & Wraps

A two-page website for IS Burgers & Wraps, also known as Indulge Spices, in
Hong Kong. It includes a home page and a menu with 49 dishes, prices, and
category filters. The business has five customer-facing branches and one
delivery-only kitchen.

## Built with

- HTML, CSS, and JavaScript
- Bootstrap, jQuery, Swiper, GSAP, and Font Awesome
- Google Fonts for Barlow Condensed and DM Sans

The styles and scripts are in `css/` and `js/`. The page-specific styles and
language and menu-filter code are in `css/site.css` and `js/site.js`.

## Run locally

Open `index.html` in a browser. The pages are static and do not need a server
or database. Google Fonts are loaded from Google, so those fonts need an
internet connection.

## Project files

- `index.html` is the home page.
- `our-menu.html` contains the full menu.
- `assets/` contains the logo and other page artwork.
- `foodpanda-photos/` contains restaurant menu photos.
- `ai-placeholders/` contains AI-generated illustrative images. These are not
  photos of the restaurant's prepared dishes.

To update a menu price, edit its price in `our-menu.html`. To change a dish
photo, replace the referenced file or update its path. Branch details appear
on both pages and should be kept in sync when they change.

## Why I made it

I built this as freelance work for a local business. I wanted to make a site
the business could use and gain experience delivering a real client project.

## Credits and licensing

Website by Usama Ikram. The project includes the Foodking theme by Modina
Theme and third-party libraries. `css/font-awesome.css` identifies Font
Awesome Pro 5.14.0 and links to its commercial license. Confirm that the
licenses allow you to publish and redistribute these files before pushing
the repository publicly. Also confirm that you have permission to publish
the restaurant photos currently in `foodpanda-photos/`.

The Font Awesome stylesheet refers to font files in a `fonts/` directory,
but that directory is not included. Restore the licensed files or replace
the icon set before deployment.

- GitHub: https://github.com/mirzausamaikram
- Portfolio: https://portfolio-website-six-xi-50.vercel.app
