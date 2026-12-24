# ExpiryRegister

This power connects Kiro to the hosted ExpiryRegister service, which tracks dates that expire or renew and emails a named person before each one. If nobody acknowledges within 24 hours, the next contact is emailed.

## What it covers

- Subcontractor certificates of insurance and licenses, one item per policy or license date
- Any other renewal with an owner, such as a domain, contract or safety certificate
- Lists of what is due, overdue or waiting for an acknowledgement
- Imports from pasted spreadsheet rows

## Where to start

Kiro opens the ExpiryRegister sign-in in the browser on the first connection. No API key is used. Call `get_account_status` first. If the account needs setting up, send the developer to the page it returns.

The `expiryregister` skill lists every tool and when to use it.

## Take care

- Reminder emails go to real people. Use only addresses the developer gave you.
- Use `renew_item` when something has been renewed and `update_item` only to correct a mistake.
- Confirm before `remove_item`. It deletes the item's history and cannot be undone.
- The tools do not read PDFs or verify insurance coverage.
