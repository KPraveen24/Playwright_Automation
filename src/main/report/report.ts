const report = require("multiple-cucumber-html-reporter");

try {
    report.generate({
        jsonDir: "test-results",
        reportPath: "test-results/reports/",
        reportName: "Playwright Automation Report",
        pageTitle: "Instership Automation",
        displayDuration: true,
        metadata: {
            browser: {
                name: "chromium" ,
                version: "123",
            },
            device: "Praveen.k",
            platform: {
                name: "Windows",
                version: "11",
            },
            metadata: [
                { name: "Environment", value: "QA Environmental" },
                
              ],
        },
        customData: {
            title: "Test Information",
            data: [
                { label: "Project", value: "EIP4.O"},
                { label: "Release", value: "1" },
                { label: "Cycle", value: "Smoke" },
                { label: "Execution Start Time", value: (new Date)},
                { label: "Execution End Time", value: (new Date)}
            ],
        },
        
    });
} catch (error) {
    console.log('')
}