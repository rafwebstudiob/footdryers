# FootDryers.com

Independent buyer's guide to commercial foot dryers for business and public venues. These devices dry people's feet after showers, pools or washing. They are not shoe or boot dryers.

**This is a preview.** footdryers.com has been purchased at VentraIP. The site is published at https://rafwebstudiob.github.io/footdryers/ without a custom domain until launch.

## Preview indexing restrictions — remove at launch

Every HTML page currently contains `<meta name="robots" content="noindex">`, and `robots.txt` disallows all crawling. Both must be changed when the live domain launches.

Note: search engines read robots.txt only at the root of a host. The preview's `/footdryers/robots.txt` therefore does not control crawling of `rafwebstudiob.github.io`; the noindex meta tags keep the preview pages out of search results.

## Quote handling

Forms use FormSubmit and post to **quotes@footdryers.com** (https://formsubmit.co/quotes@footdryers.com), following the same `quotes@<domain>` pattern as the other lead sites.

That address will not receive mail until footdryers.com is registered and email forwarding is set up. On the existing sites, VentraIP forwards `quotes@<domain>` to the site owner's business email, which forwards to the owner's main Gmail inbox. The site owner receives the enquiry and passes it to Veltia. Forms do not send directly to Veltia.

After submission, FormSubmit redirects to `https://rafwebstudiob.github.io/footdryers/thanks.html?lead=1` in the preview. On footdryers.com, `form.js` changes that redirect to `https://footdryers.com/thanks.html?lead=1`. No test submission was sent while building this preview.

## Analytics

All pages contain the GA4 placeholder `G-XXXXXXXXXX`. Analytics does not load while the placeholder remains. `thanks.html` fires the GA4 `generate_lead` event synchronously once a real measurement ID is set.

## Pages

1. `/` — Home
2. `/hotels/`, `/airports/`, `/spas/`, `/gyms/`, `/swimming-pools/`, `/care-homes/`, `/mosques/`
3. `/distributors/`
4. `/buying-guide/`
5. `/request-a-quote/`
6. `/contact/`
7. `privacy.html`
8. `thanks.html`
9. `404.html`

## Ready-to-flip launch

The preview remains noindex and robots.txt disallows all crawling.

1. `launch/robots.txt` is the production robots file: allow all crawlers and list `https://footdryers.com/sitemap.xml`.
2. `launch/CNAME` contains `footdryers.com`. It is deliberately not in the repository root. Adding the root `CNAME` activates the custom domain on GitHub Pages, and GitHub redirects the github.io preview to that domain. Until DNS works, that would make the preview unavailable.
3. `launch/go-live.py` prepares the files for launch. Run it from the repository root only after DNS is live:
   ```bash
   python3 launch/go-live.py
   ```
   It copies the production robots file and CNAME into the root, removes noindex from indexable pages (keeping it on thanks and 404 pages), and changes form redirects to `https://footdryers.com/thanks.html?lead=1`. Review the changes, then commit and push.

## Launch checklist

1. Confirm footdryers.com is active at VentraIP; it was purchased on 1 January 2027.
2. In VentraIP DNS for footdryers.com, add the GitHub Pages records:
   - Apex (`@`) A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Optional apex AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` CNAME: `rafwebstudiob.github.io`
   - MX for VentraIP email forwarding: `10 mx1.nameserver.net.au`, `10 mx2.nameserver.net.au`, `20 mx3.nameserver.net.au`
3. Set the GitHub Pages custom domain to `footdryers.com` (this creates a `CNAME` file containing `footdryers.com`) and enable Enforce HTTPS once the certificate is available.
4. Set up forwarding for `quotes@footdryers.com` to the same inbox as the other lead sites. Ensure those emails stay in the main Gmail inbox. With the owner's approval, send and confirm a FormSubmit activation submission, then change every form's hidden `_next` value to `https://footdryers.com/thanks.html?lead=1`.
5. Remove `<meta name="robots" content="noindex">` from all indexable pages. Keep `thanks.html` and `404.html` as noindex if desired.
6. Replace `robots.txt` with `launch/robots.txt`, which contains:
   ```text
   User-agent: *
   Allow: /

   Sitemap: https://footdryers.com/sitemap.xml
   ```
7. Update the `/footdryers/` paths in `404.html` to root paths `/` for the live domain.
8. Create a GA4 property if approved, replace `G-XXXXXXXXXX` on every page with its measurement ID, and mark `generate_lead` as a key event.
9. Add and verify footdryers.com in Google Search Console, then submit `https://footdryers.com/sitemap.xml`.
10. Get Miquel’s approval to use Veltia product images before launch.
11. Recheck product facts against Veltia’s current pages and confirm the arrangement for passing enquiries to Veltia.

## Product information sources

Checked 1 January 2027.

1. https://veltia.com/en/family/foot-dryer-en/
2. https://veltia.com/en/product/foot-dryer/
3. https://veltia.com/en/product/foot-dryer-ultraviolet/
4. https://veltia.com/en/product/foot-dryer-inox/
5. https://veltia.com/wp-content/uploads/2020/05/AF_03_Veltia_FootDryer_A4.pdf
6. https://veltia.com/en/empresa-sobre-veltia/

## Image sources — Veltia (get Miquel's OK before launch)

Official images from Veltia’s foot dryer category page, https://veltia.com/en/family/foot-dryer-en/, where each image links to the corresponding foot dryer model. These images remain Veltia’s property.

1. **VFusion Foot Dryer** — `img/veltia-vfusion-foot-dryer.webp`. Source: https://veltia.com/wp-content/uploads/2020/05/001_Veltia_Web_Secadores_VFusionFootDryer_Turquoise.png . Used on: /, /buying-guide/, /care-homes/, /distributors/, /gyms/, /hotels/, /mosques/, /spas/, /swimming-pools/.
2. **Foot Dryer Ultraviolet** — `img/veltia-foot-dryer-ultraviolet.webp`. Source: https://veltia.com/wp-content/uploads/2022/12/001_Veltia_Web_Secadores_VFusionFootDryer_WHITE.png . Used on: /, /airports/, /buying-guide/, /care-homes/, /distributors/, /hotels/, /mosques/, /spas/, /swimming-pools/.
3. **Foot Dryer Inox** — `img/veltia-foot-dryer-inox.webp`. Source: https://veltia.com/wp-content/uploads/2022/12/001_Veltia_Web_Secadores_VFusionFootDryer_Inox.png . Used on: /, /airports/, /buying-guide/, /distributors/, /gyms/, /mosques/, /swimming-pools/.

## Image sources — venue and hero photos

Venue images are AI-generated illustrations created for this website on 1 January 2027. They do not show customers, products or installations.

1. **Home hero** — `img/hero-luxury-hotel-spa.webp`, `img/hero-luxury-hotel-spa-800.webp`, `img/hero-luxury-hotel-spa-640.webp`, `img/hero-luxury-hotel-spa-v2.webp` and `img/hero-luxury-hotel-spa-phone.webp`. Used on: /, and as the social sharing image on pages without a venue photo.
2. **Hotels** — `img/luxury-hotels.webp` and `img/luxury-hotels-480.webp`. Used on: /, /hotels/.
3. **Airports** — `img/luxury-airports.webp` and `img/luxury-airports-480.webp`. Used on: /, /airports/.
4. **Spas** — `img/luxury-spas.webp` and `img/luxury-spas-480.webp`. Used on: /, /spas/.
5. **Gyms** — `img/luxury-gyms.webp` and `img/luxury-gyms-480.webp`. Used on: /, /gyms/.
6. **Swimming Pools** — `img/luxury-swimming-pools.webp` and `img/luxury-swimming-pools-480.webp`. Used on: /, /swimming-pools/.
7. **Care Homes** — `img/luxury-care-homes.webp` and `img/luxury-care-homes-480.webp`. Used on: /, /care-homes/.
8. **Mosques** — `img/luxury-mosques.webp` and `img/luxury-mosques-480.webp`. Used on: /, /mosques/.

9. **Buying guide** — `img/luxury-buying-guide-changing-room.webp` and `img/luxury-buying-guide-changing-room-640.webp`. Used on: /buying-guide/.
10. **Distributors** — `img/luxury-distributors-wellness-reception.webp` and `img/luxury-distributors-wellness-reception-640.webp`. Used on: /distributors/.

## Fonts

Inter and Instrument Serif are self-hosted under the SIL Open Font License. License files are in `fonts/`.
