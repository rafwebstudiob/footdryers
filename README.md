# FootDryers.com

Independent buyer's guide to commercial foot dryers for business and public venues. These devices dry people's feet after showers, pools or washing. They are not shoe or boot dryers.

**This is a preview.** The footdryers.com domain has not been purchased yet. The site is published at https://rafwebstudiob.github.io/footdryers/ without a custom domain.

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

## Launch checklist

1. Purchase footdryers.com at VentraIP only with the owner's approval.
2. In VentraIP DNS for footdryers.com, add the GitHub Pages records:
   - Apex (`@`) A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Optional apex AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` CNAME: `rafwebstudiob.github.io`
   - MX for VentraIP email forwarding: `10 mx1.nameserver.net.au`, `10 mx2.nameserver.net.au`, `20 mx3.nameserver.net.au`
3. Set the GitHub Pages custom domain to `footdryers.com` (this creates a `CNAME` file containing `footdryers.com`) and enable Enforce HTTPS once the certificate is available.
4. Set up forwarding for `quotes@footdryers.com` to the same inbox as the other lead sites. Ensure those emails stay in the main Gmail inbox. With the owner's approval, send and confirm a FormSubmit activation submission, then change every form's hidden `_next` value to `https://footdryers.com/thanks.html?lead=1`.
5. Remove `<meta name="robots" content="noindex">` from all indexable pages. Keep `thanks.html` and `404.html` as noindex if desired.
6. Replace `robots.txt` with:
   ```text
   User-agent: *
   Allow: /

   Sitemap: https://footdryers.com/sitemap.xml
   ```
7. Update the `/footdryers/` paths in `404.html` to root paths `/` for the live domain.
8. Create a GA4 property if approved, replace `G-XXXXXXXXXX` on every page with its measurement ID, and mark `generate_lead` as a key event.
9. Add and verify footdryers.com in Google Search Console, then submit `https://footdryers.com/sitemap.xml`.
10. Recheck product facts against Veltia's current pages and confirm the arrangement for passing enquiries to Veltia.

## Product information sources

Checked 1 January 2027.

1. https://veltia.com/en/family/foot-dryer-en/
2. https://veltia.com/en/product/foot-dryer/
3. https://veltia.com/en/product/foot-dryer-ultraviolet/
4. https://veltia.com/en/product/foot-dryer-inox/
5. https://veltia.com/wp-content/uploads/2020/05/AF_03_Veltia_FootDryer_A4.pdf
6. https://veltia.com/en/empresa-sobre-veltia/
