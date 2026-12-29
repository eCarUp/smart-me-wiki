---
title: 'Auto Export errors'
slug: '/stoerungsbehebung/auto-export-fehler'
description: 'This section describes known error messages related to Auto Export and possible solutions.'
sidebar_label: 'Auto Export errors'
---
This section describes known error messages related to Auto Export and possible solutions.

## General

The configuration of Auto Export is described here: [Auto Export](/schnittstellen/auto-export) 

If the Auto Export was successful, the status of each metering point can be checked under Setup --> Auto Export --> Assignment (Konfiguration --> Auto-Export --> Zuordnung) (on the right-hand side).

To refresh the display of the export status, click the Auto Export menu on the left-hand side.

Our system checks every 10 minutes whether a job is overdue.

![Auto Export errors – Figure 1](/img/stoerungsbehebung-auto-export-fehler/01.png)

## Status

The status provides information about the state of the export

- OK: Last export successful


![Auto Export errors – Figure 2](/img/stoerungsbehebung-auto-export-fehler/02.png)

<details id="waiting">
<summary>waiting...</summary>

Problem 1: Date is in the future

- The date is in the future


Solution:

- Wait until the configured date has fully elapsed.


Problem 2: Waiting

- The system has not yet carried out a successful export since the assignment was created / last changed.


Solution:

- Wait 15 minutes. After that, either OK or an error message is displayed.

</details>

<details id="meter-missing-data">
<summary>Meter 'xxx' is missing data</summary>

Problem:

- There is no data for this day.


Solution:

- In the menu Integrations / Auto export (Schnittstellen / Automatische Export)

- Note the date of the last export.

- In the menu Dashboard

- Select the station

- Report

- Set the from date (Datum von) to the "Last export" ("Letzen Export") from the Auto Export

- Set the to date (Datum bis) to the "Last export" ("Letzen Export") from the Auto Export

- Note the oldest date shown under Electricity time span (Elektrizität Zeitspanne).

- In the menu Integrations / Auto export (Schnittstellen / Automatische Export)

- Select the station 

- Edit

- Set Last export (Letzer Export) to "oldest date under Electricity time span (Elektrizität Zeitspanne)" +1. 

- It is important to set the date + 1, as we can only export whole days.

- Wait up to 45 minutes for the export to update the status.

</details>

<details id="waiting-for-meter-values">
<summary>Waiting for meter values of ".... Last values at "...." (UTC))</summary>

Problem 1: Meter offline

- The metering point is offline and no longer delivers any data. 


Solution

- The metering point must be brought back online.

- The Auto Export then restarts automatically.


Problem 2: Data for an entire day is missing

- The metering point does not have all the data for the period between the last export and the next export. For example, because the metering point was installed on 2.3.2024 at 12h37, no export can be carried out for 2.3.2024, as that day is incomplete.


Solution

- (optional) Manual reading in the downstream system, e.g. EDM, so that the day is fully recorded. (The reading can be taken, for example, with a report in the smart-me main overview).

- Edit the metering point and set Last export (Letzter Export) to the next date.


Problem 3: Meter was offline for an extended period and is back online

- The meter delivers the stored values retroactively. Until all values are in the cloud, the Auto Export waits and the message remains, even though the meter is already shown as online.


Solution

- Wait until all values have been delivered. This can take up to a day.

- When exporting virtual tariffs, also wait until the virtual tariffs have been fully calculated. The calculation can only continue once the values of all meters involved are available.

- The Auto Export then continues automatically. The meter does not need to be replaced.

</details>

<details id="ftps-upload-150">
<summary>FTPs Upload Error: The remote server returned an error: 150 Opening data channel for file upload to server of ....</summary>

Problem:

- The metering point ID has one or more leading spaces


Solution:

- Delete the spaces and save.


![Auto Export errors – Figure 3](/img/stoerungsbehebung-auto-export-fehler/03.png)

</details>

<details id="sftp-key-file">
<summary>SFTP upload: issue with key file: Invalide private key file.</summary>

Problem 1: Key file has not been entered.

- Key file is not correct


Solution 1

- Make sure that the key file is configured correctly as described in [Auto Export](/schnittstellen/auto-export) --> Upload type (Upload Art).

- Check whether the generated key file begins as follows:


\-----BEGIN RSA PRIVATE KEY-----
DEK-Info: DES-EDE3-CBC
Proc-Type: 4,ENCRYPTED,...

![Auto Export errors – Figure 4](/img/stoerungsbehebung-auto-export-fehler/04.png)

</details>

<details id="ftp-protocol-violation">
<summary>FTP Upload Error: The underlying connection was closed: The server committed a protocol violation for Server: ....</summary>

Problem:

- The FTP server rejects the connection. One possible cause is an incorrect password in an upload type (Upload Art): some FTP servers block the smart-me IP address for a few minutes after several failed logins. Exports with the correct password then fail as well.

- One indication of this is when the status is OK for some metering points while others show this error, even though they all use the same FTP server.


Solution:

- Check the FTP server log for failed logins (error 530) and for a blocked IP address. The operator of the FTP server has access to the log.

- Check the password in all upload types (Upload Arten) that use this FTP server. If several accounts send to the same FTP server, each account must be checked.

- For gold partners: maintain the upload type (Upload Art) only in the partner account, so that the password is stored in just one place. Here is how: [Functions for gold partners](/schnittstellen/auto-export#functions-for-gold-partners)

</details>

<details id="ftp-upload-550">
<summary>FTP upload Error: The remote server returned an error 550</summary>

Problem: smart-me does not have permission to write to the specified path.

Solution: Grant the permissions.

Problem 2: Special case when using MOVEit (as of 8.7.2024: #32171)

- Use the "key file" that was created with the two openssl commands. [Auto Export](/schnittstellen/auto-export) -->  Upload type (Upload Art)

- Establish an initial connection, which fails (an invalid certificate error is returned).

- In my "MOVEit" software, I receive a message (green in the image). I then have to reactivate the user (in blue) and accept the certificate (in red).

- Remove the "/" from the path so that the files can be stored in the "Export" folder. (Wrong: "/Export", Correct: "Export)


![Auto Export errors – Figure 5](/img/stoerungsbehebung-auto-export-fehler/05.png)

Image from MOVEit

![Auto Export errors – Figure 6](/img/stoerungsbehebung-auto-export-fehler/06.png)

Image of the Auto Export assignment

</details>

<details id="alte-exportdateien-erneut">
<summary>Old export files reappear in the target system</summary>

Problem:

- Export files from a past period arrive in the target system again, even though no export was started.


How to find out where the files come from (example IS-E):

- Open one of the XML files with a text editor and search for `transactionDate`. This is the date on which smart-me created the file.

- Do not rely on the creation date shown by the FTP server. It can change when a file is copied.


Case 1: `transactionDate` is old

- The file was not sent again by smart-me, but was copied back into the import folder on your FTP server.

- Solution: Check on the FTP server who or which process copied the files.


Case 2: `transactionDate` is recent

- smart-me created the file again, for example because the date of the last export was reset.

- Solution: Check the date of the last export in the assignment. More on this: [Triggering an export again](/schnittstellen/auto-export#bulk-change-triggering-the-export-again)

</details>
