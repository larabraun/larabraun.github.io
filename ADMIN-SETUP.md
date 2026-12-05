# Website administration

The admin page uses Decap CMS and Decap Turbo with the GitHub repository
`larabraun/larabraun.github.io`. Turbo's free plan currently supports one site and one
editor account, which can be used on multiple devices.

## Set up the account

1. Sign up at https://turbo.decapcms.org/signup and create an organization on the Free plan.
2. Under **Git connection**, install the Turbo GitHub App on the account that owns the
   repository. Grant access only to `larabraun/larabraun.github.io`. The owner may need
   to approve the installation.
3. Create a site in Turbo with:
   - Repository: `larabraun/larabraun.github.io`
   - Branch: `master`
   - Config path: `public/admin/config.yml`
   - Admin interface URL: `https://larabraun.github.io/admin/`
4. The Site ID is already configured in `public/admin/config.yml`. If the Turbo site is
   recreated, replace it with the Site ID shown on the site's Overview tab. The Site ID is
   not a password; never put tokens or secrets in this file.
5. Commit and push the changes to `master`. Once the GitHub Actions deployment finishes,
   visit https://larabraun.github.io/admin/ and sign in with Turbo.

## Editing

Profile details, selected works, exhibitions and store items are editable in the admin. Saving
changes commits them directly to `master` and starts a GitHub Pages build; the public site
changes after that build succeeds. In Selected works, drag the handle beside a collapsed
project to change its order. Previews for selected works, exhibitions and the store show
unsaved changes; they approximate the site and are not fully interactive copies.
Exhibitions and store items can also be added, removed and reordered. Each product needs a
unique ID across both store lists; keep it unchanged after publishing so existing links and
cart entries continue to work. A duplicate or invalid ID prevents the website build.
Changing store content does not enable checkout or payment.
Use JPG, PNG, or WebP images. New images are resized in the browser to 2800 pixels wide,
keeping their proportions, and converted to WebP at quality 90 before upload. This does not change the
original on your device. The uploaded images are stored in the repository and publicly
accessible. If processing fails, Decap warns that it will try uploading the original instead.

Before making local edits after using the admin, run `git pull` in the portfolio folder.
Resolve any conflicts before committing and pushing local changes.
