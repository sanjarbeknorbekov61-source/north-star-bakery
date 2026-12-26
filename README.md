# North Star Bakery

Four-page HTML and CSS website for the North Star Bakery client.

- `index.html`: welcome, featured cookies and visiting information
- `products.html`: breads, pastries and cakes
- `about.html`: bakery story, team and welcome audio
- `contact.html`: location, opening hours and pre-order inquiry form
- `styles.css`: shared mobile-first stylesheet

Preview by opening `index.html` in a browser or serving this directory from your IDE. The contact form demonstrates HTML and JavaScript validation; it has no order-processing backend. Hours, prices and address are sample content.

## Touchstone 4
The products page lets visitors save and remove three bakery favorites. The favorites
list is saved in localStorage and can be added to the contact form as an editable
pre-order inquiry. JavaScript validates name, email, request type, pickup date (for
pre-orders), and details. Valid requests display an on-page confirmation only;
the demonstration does not send orders or store customer contact information.

To preview locally in an IDE, run `python3 -m http.server 8000` from this directory
and open port 8000. Test favorites by saving an item, refreshing, and using the
pre-order link. Test the form with invalid entries, then correct them.
