const report = require('cucumber-html-reporter');
const { readdirSync } = require('fs');
const path = require('path');

let testStartTime;
let testEndTime;
let totalSteps = 0; // Variable to store the total number of steps executed

let projectStartTime;
let projectEndTime;

const options = {
  theme: 'bootstrap',
  jsonFile: './test-results/Automation_Report.json',
  output: './Report/Automation_Report.html',
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: true,
  metadata: {
    'App Version': '4.0',
    'Test Environment': 'QA',
    'Start Time': '',
    'End Time': '',
    'Duration': '',
    'Total Steps': 0, // Placeholder for total steps
  },
  customData: {
    title: 'Run Information',
    data: [
      { label: 'Project', value: 'Your Project Name' },
      { label: 'Test Start Time', value: '' },
      { label: 'Test End Time', value: '' },
      { label: 'Test Duration', value: '' },
    ],
  },
  brandTitle: 'Finance Automation Report',
};

function startProject() {
  projectStartTime = new Date().toLocaleString();
  options.metadata['Start Time'] = projectStartTime;
}

function endProject() {
  projectEndTime = new Date().toLocaleString();
  options.metadata['End Time'] = projectEndTime;
  options.metadata['Duration'] = calculateProjectDuration();
  options.metadata['Total Steps'] = totalSteps; // Update total steps in metadata
}

function calculateProjectDuration() {
  const startTime = new Date(projectStartTime).getTime();
  const endTime = new Date(projectEndTime).getTime();

  const durationInMillis = endTime - startTime;
  const seconds = Math.floor(durationInMillis / 1000);
  const minutes = Math.floor(seconds / 60);

  return `${minutes}m ${seconds % 60}s`;
}

function startTest() {
  testStartTime = new Date().toLocaleString();
}

function endTest() {
  testEndTime = new Date().toLocaleString();
  options.customData.data.find((item) => item.label === 'Test Start Time').value = testStartTime;
  options.customData.data.find((item) => item.label === 'Test End Time').value = testEndTime;
  options.customData.data.find((item) => item.label === 'Test Duration').value = calculateTestDuration();
}

function calculateTestDuration() {
  const startTime = new Date(testStartTime).getTime();
  const endTime = new Date(testEndTime).getTime();

  const durationInMillis = endTime - startTime;
  const seconds = Math.floor(durationInMillis / 1000);
  const minutes = Math.floor(seconds / 60);

  return `${minutes}m ${seconds % 60}s`;
}

// Increment total steps for each step executed
function countSteps() {
  totalSteps++;
}

startProject();
startTest();

// Assume your tests are executed here, call countSteps() for each step executed
// For demonstration, let's increment the totalSteps variable by a random number between 1 and 10
const randomSteps = Math.floor(Math.random() * 10) + 1;
for (let i = 0; i < randomSteps; i++) {
  countSteps();
}

endTest();
endProject();

report.generate(options);
