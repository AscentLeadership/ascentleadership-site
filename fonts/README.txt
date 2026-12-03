FONTS ON THIS SITE (all free, SIL Open Font License, self-hosted; nothing loads from Google)

Included now
  poppins-300, 400, 400-italic, 500, 700 (.woff)   Latin subset
  libre-baskerville-400.woff                          Latin subset

Not included yet (could not be downloaded when the site was built)
  1. Libre Baskerville 600 (headings on talklikeitmatters.com). Headings use the 400 weight until this is added.
  2. Poppins 600 (SemiBold). The 700 Bold file stands in for 600 for now.
  3. Oswald 500 (small uppercase label). Falls back to Arial Narrow for now.

To add them
  1. Go to https://gwfh.mranftl.com/fonts (google-webfonts-helper) or fonts.google.com.
  2. Pick Libre Baskerville (600), Poppins (600) and Oswald (500), charset latin, and download the woff2 files.
  3. Put them in this folder as libre-baskerville-600.woff2, poppins-600.woff2, oswald-500.woff2.
  4. In css/styles.css, add an @font-face for each (copy an existing one, set font-weight and the file name),
     and uncomment the Oswald block. For the two 600 files, remove the 600 from the weight ranges
     now declared on the stand-in Bold and Regular files.
  5. Keep the OFL license files in this folder.
