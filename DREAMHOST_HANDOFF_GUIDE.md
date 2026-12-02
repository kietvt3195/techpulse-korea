# TechPulse Korea (`techpulsekorea.com`) — DreamHost WordPress Hand-Off Guide

## 1. Full WordPress Installation on DreamHost
1. Sign into **panel.dreamhost.com** &rarr; **Websites &rarr; Manage Websites** &rarr; select **`techpulsekorea.com`**.
2. Enable free **Let's Encrypt SSL** (`HTTPS Redirect: On`) and select **PHP 8.2+**.
3. Run DreamHost's clean **WordPress Installer** and activate the lightweight editorial theme (**Kadence** or **GeneratePress**), keeping **County IDX Map disabled/omitted**.
4. Configure recommended lightweight plugins:
   - **Smart Slider 3 / Real3D FlipBook** (Homepage Digital Paper Slideshow + On-page Reader)
   - **WPForms / Fluent Forms** (Company + Individual Registration with Multi-File Upload, plus Paper Subscription form)
   - **WP Mail SMTP** (Connects WordPress notifications to your `@techpulsekorea.com` mailbox)

---

## 2. How to Create & Use Custom `@techpulsekorea.com` Email on DreamHost
1. Open **panel.dreamhost.com** &rarr; **Mail &rarr; Manage Email** &rarr; click **Create New Email Address**.
2. Select **`techpulsekorea.com`** from the domain dropdown.
3. Enter your desired mailbox (for example, `info@techpulsekorea.com` or `editor@techpulsekorea.com`), create a strong password, and click **Create Address**.
4. **Access Webmail anywhere:** Visit **`https://webmail.dreamhost.com`** and sign in with your full `@techpulsekorea.com` address and password.
5. **Add to Gmail / Outlook / Apple Mail:**
   - **Incoming (IMAP):** `imap.dreamhost.com` · Port `993` · Security `SSL/TLS`
   - **Outgoing (SMTP):** `smtp.dreamhost.com` · Port `465` (`SSL`) or `587` (`STARTTLS`)
   - **Username:** Full email address (`info@techpulsekorea.com`)

---

## 3. Self-Editing & Content Upload Guide
- **Upload Weekly Digital Newspaper Issues:** Go to **WordPress Dashboard &rarr; Digital Papers &rarr; Add New Issue**, upload the PDF & cover thumbnail, set Volume # (`VOL. 118`), and click **Publish**.
- **Edit or Publish Posting Columns:** Go to **Posts &rarr; Add New**, type/paste your real Korean/English column, pick a category, and click **Publish** (zero code needed).
- **Review Registrations & Uploaded Files:** Every Registration and Paper Subscription triggers an instant email to your inbox and saves a copy under **WPForms &rarr; Entries** with direct file download links.
