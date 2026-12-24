# Appointment form backend

The appointment form posts to the deployed Google Apps Script web app. Keep the
required fields in `Code.gs` aligned with the website form: name, phone, and
consultation type are required; email and message are optional.

After editing `Code.gs`, deploy a new version of the existing web app from
Google Apps Script (**Deploy → Manage deployments → Edit → New version → Deploy**).
Keep the existing deployment URL so the website form continues to target it.
