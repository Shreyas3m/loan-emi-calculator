# Loan EMI Calculator

A responsive Loan EMI Calculator web application developed using React.js that helps users calculate their monthly loan instalments (EMI), total interest payable, and total repayment amount based on the loan amount, annual interest rate, and loan tenure.

This project was developed as part of the **Credit Samadhaan – QA Engineer Stage 2 Assessment**. It demonstrates frontend development skills along with a structured manual testing approach.

## 1. Project Overview

The Loan EMI Calculator allows users to enter loan details and calculate their monthly EMI and overall repayment amount.

The application provides an easy-to-use interface with input validation, accurate EMI calculations, clear result presentation, and reset functionality.

## 2. Project Objectives

- Develop a functional Loan EMI Calculator using React.js.
- Implement accurate EMI calculation logic.
- Validate user inputs and handle invalid values.
- Provide clear calculation results.
- Create a responsive user interface.
- Perform manual testing to verify application functionality.
- Demonstrate both development and software testing skills.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | EMI calculation and application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| Vite | Development server and build tool |
| VS Code | Code editor |
| Chrome | Application execution and testing |

## 4. Application Features

- Loan amount input in Indian Rupees (₹).
- Annual interest rate input.
- Loan tenure input in years.
- Automatic monthly EMI calculation.
- Total interest payable calculation.
- Total repayment calculation.
- Input validation for empty and invalid values.
- Support for zero-interest calculations.
- Support for decimal input values.
- Reset functionality to clear inputs and results.
- Responsive user interface.
- Clear presentation of calculated results.

## 5. EMI Calculation Logic

The application uses the standard EMI calculation formula:

**EMI = P × R × (1 + R)^N / [(1 + R)^N − 1]**

Where:

- P = Principal loan amount.
- R = Monthly interest rate (annual interest rate divided by 12 × 100).
- N = Total number of monthly instalments (loan tenure in years × 12).

For zero-interest loans, EMI is calculated separately:

**EMI = Principal Loan Amount / Total Number of Months**

The application also calculates:

- Total Repayment = Monthly EMI × Total Number of Months.
- Total Interest = Total Repayment − Principal Loan Amount.

## 6. QA and Testing Approach

Manual testing was performed to verify the functionality, accuracy, input validation, and responsiveness of the application.

The following testing approaches were used:

- Functional Testing
- Positive Testing
- Negative Testing
- Input Validation Testing
- Boundary Value Testing
- Calculation Verification
- Reset Functionality Testing
- Responsive UI Testing

## 7. Manual Test Cases and Results

| Test Case ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| TC_001 | Normal EMI calculation | Correct EMI and repayment results | Passed |
| TC_002 | Reset functionality | Inputs and results cleared | Passed |
| TC_003 | Empty input fields | Validation handled correctly | Passed |
| TC_004 | Negative interest rate | Invalid input handled | Passed |
| TC_005 | Zero interest rate | EMI calculated without interest | Passed |
| TC_006 | Zero loan tenure | Invalid input handled | Passed |
| TC_007 | Zero loan amount | Invalid input handled | Passed |
| TC_008 | Negative loan amount | Invalid input handled | Passed |
| TC_009 | Negative loan tenure | Invalid input handled | Passed |
| TC_010 | Decimal input values | Valid decimal values processed | Passed |
| TC_011 | Very large loan amount | Calculation completed without errors | Passed |
| TC_012 | Reset after calculation | Previous results cleared | Passed |
| TC_013 | Multiple calculations | Results updated correctly | Passed |
| TC_014 | Mobile responsiveness | Responsive layout checked | Completed |

**Total Test Cases:** 14

**Passed:** 13

**Completed:** 1

## 8. Calculation Verification Example

The following test data was used to verify the EMI calculation.

**Input Values:**

- Loan Amount: ₹5,00,000
- Annual Interest Rate: 10%
- Loan Tenure: 5 Years

**Expected and Observed Results:**

| Calculation | Result |
|---|---:|
| Monthly EMI | ₹10,623.52 |
| Total Interest | ₹1,37,411.34 |
| Total Repayment | ₹6,37,411.34 |

**Zero Interest Verification:**

- Loan Amount: ₹5,00,000
- Annual Interest Rate: 0%
- Loan Tenure: 5 Years

| Calculation | Result |
|---|---:|
| Monthly EMI | ₹8,333.33 |
| Total Interest | ₹0 |
| Total Repayment | ₹5,00,000 |

## 9. How to Run the Project Locally

Follow these steps to run the application on your computer.

**Prerequisites:**

- Node.js
- npm
- Visual Studio Code

**Step 1: Clone the repository**

```bash
git clone https://github.com/Shreyas3m/loan-emi-calculator.git
```

**Step 2: Navigate to the project directory**

```bash
cd loan-emi-calculator
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Start the development server**

```bash
npm run dev
```

**Step 5: Open the application**

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## 10. Project Folder Structure

```text
loan-emi-calculator/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## 11. Skills Demonstrated

**Frontend Development:**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- Component-based development
- EMI calculation logic
- State management
- Input handling and validation
- Responsive UI development

**Software Testing and QA:**
- Manual Testing
- Test Case Design and Execution
- Functional Testing
- Positive and Negative Testing
- Boundary Value Analysis
- Input Validation Testing
- Calculation Verification
- Regression Testing
- Defect Identification
- Responsive Testing

## 12. Project Information

| Detail | Information |
|---|---|
| Project Name | Loan EMI Calculator |
| Organization | Credit Samadhaan |
| Assessment | QA Engineer – Stage 2 |
| Developer | Shreyas Hiremath |
| Project Type | Frontend Web Application |
| Project Status | Development and Manual Testing Completed |
| Repository | GitHub |

---

**Developed by Shreyas Hiremath**

*This project demonstrates practical frontend development and manual software testing skills.*