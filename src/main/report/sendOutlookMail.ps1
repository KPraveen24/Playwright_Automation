# Path to existing log file (adjust this path as per your framework)
$logFile = ".\test-results\logs\full_console_log.txt"

function Log-Message {
    param([string]$Message)
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    Add-Content -Path $logFile -Value "[$timestamp] $Message"
}

try {
    Log-Message "Starting automation mail process."

    $Outlook = New-Object -ComObject Outlook.Application
    $Mail = $Outlook.CreateItem(0)

    $Mail.To = "rsiva@lntecc.com;alskrishna@lntecc.com"
    $Mail.CC = "praveen.k2@lntecc.com;sneha.g@lntecc.com;PANDALA@lntecc.com;varshini.s-cnt@lntecc.com"
    $Mail.Subject = "Playwright Automation Test Report - Control Exceptions (FAS)"

    $Mail.HTMLBody = @"
<html>
  <body>
    <p>Hi Team,</p>
    <p>Please find the attached automation report and log file.</p>
    <p><b><span style='color:blue;'>Note: This is an auto generated Mail. Please do not reply.</span></b></p>
    <p>Thanks / Regards,<br/>QA-Team</p>
  </body>
</html>
"@

    $scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Definition
    $reportPath = Join-Path $scriptDir "..\..\..\Report\Automation_Report.html"
    $zipPath = Join-Path $scriptDir "..\..\..\Report\Automation_Report.zip"
    $logFilePath = Resolve-Path $logFile

    if (!(Test-Path $reportPath)) {
        $msg = "Report not found: $reportPath"
        Log-Message $msg
        throw $msg
    }

    if (Test-Path $zipPath) {
        Remove-Item $zipPath -Force
        Log-Message "Old ZIP removed: $zipPath"
    }

    Compress-Archive -Path $reportPath -DestinationPath $zipPath
    Log-Message "Report compressed to ZIP: $zipPath"

    if (!(Test-Path $zipPath)) {
        $msg = "Failed to create ZIP attachment: $zipPath"
        Log-Message $msg
        throw $msg
    }

    # Attach both the zipped report and the log file
    $Mail.Attachments.Add((Resolve-Path $zipPath).Path)
    Log-Message "Attachment added: $zipPath"

    if (Test-Path $logFilePath) {
        $Mail.Attachments.Add($logFilePath.Path)
        Log-Message "Log file attached: $($logFilePath.Path)"
    } else {
        Log-Message "Log file not found: $logFilePath"
    }

    $Mail.Send()
    Log-Message "Mail sent successfully."

} catch {
    Log-Message "ERROR: $_"
    Write-Error $_
}
