# Insights Overview – Test Plan and Test Design

## 1. Test Plan

### 1.1 Understanding of the Feature

The Insights Overview page provides managers and executives with a quick view of important business metrics.
The page contains multiple overview cards. Each card displays a KPI headline along with related information boxes. Users can change the time frame from the settings available at the top of the page. Based on the selected period, the application calculates and displays the relevant information.
Users can also click on KPI data to navigate to the corresponding detailed report.
One important requirement is that conversation-related calculations should consider active channels only.
From a testing perspective, the main focus will be on the accuracy of the displayed data, time-frame handling, channel filtering and navigation to the correct reports.

### 1.2 Testing Objectives

I would focus on validating the following areas:

- Verify that all configured overview cards are displayed with the correct KPI headlines and information boxes.
- Validate the displayed KPI values against expected results calculated using the approved business rules.
- Check whether changing the time frame updates the KPI information correctly.
- Verify that conversations from inactive channels are excluded from conversation-related calculations.
- Check that selecting a KPI value opens the correct detailed report.
- Compare the overview information with the corresponding report to identify any data mismatch.

Since this dashboard is intended for business decision-making, accuracy of the displayed numbers is a high priority.

### 1.3 Scope

**In Scope**

- Overview card display and KPI information.
- KPI value accuracy.
- Time-frame selection and recalculation.
- Conversation data filtering based on active channels.
- Navigation from KPI values to detailed reports.
- Consistency between overview data and report data.
- Basic UI validation of cards, labels and information boxes.

**Out of Scope**

- Internal implementation of calculation algorithms.
- Testing unrelated application features.
- Third-party integrations outside the feature scope.
- Detailed performance benchmarking without defined performance requirements.

### 1.4 Test Approach

I would follow a risk-based functional testing approach, with more focus on data accuracy because incorrect dashboard values could affect business decisions.

| Area | What I would validate |
|---|---|
| Overview Cards | Check whether configured cards, KPI headlines and information boxes are displayed correctly. |
| KPI Data | Prepare test data and compare the displayed values with expected results based on approved calculation rules. |
| Time-frame Selection | Change the selected period and verify that the KPI values are recalculated correctly. |
| Channel Filtering | Create or identify conversations across active and inactive channels and verify that inactive-channel data is excluded. |
| Report Navigation | Click on KPI values and verify that the corresponding report opens. |
| Data Consistency | Compare overview values with the relevant detailed report. |
| UI Validation | Check card layout, labels, information boxes and basic usability. |

### 1.5 Test Environment

Testing will be performed in the QA or staging environment.

The following should be available:

- Valid user credentials with access to Insights Overview.
- Configured overview cards.
- Active and inactive channels.
- Conversations associated with different channels.
- Conversation records across different dates and statuses.
- Access to the corresponding detailed reports.

### 1.6 Test Data Preparation

I would prepare controlled test data before validating the KPI calculations.

| Test Data | Purpose |
|---|---|
| Conversations from active channels | Validate that eligible conversations are included. |
| Conversations from inactive channels | Validate that these conversations are excluded. |
| Resolved and unresolved conversations | Validate status-based KPI calculations, wherever applicable. |
| Conversations from different dates | Validate the selected time-frame calculation. |
| Conversations from different customers | Validate customer-related KPI information, wherever applicable. |
| Conversations at time-frame boundaries | Check how records at the beginning and end of the selected period are handled. |

Expected KPI values should be calculated using the business rules confirmed by the product team. I would not assume the calculation formula without clarification.

### 1.7 Entry Criteria

- Feature is deployed in the QA/staging environment.
- User access is available.
- Overview cards are configured.
- Required test data is available.
- KPI calculation rules and time-frame behavior are understood.
- Corresponding reports are accessible.

### 1.8 Exit Criteria

- All planned test cases are executed.
- KPI calculations and channel filtering are validated.
- Time-frame changes and report navigation are verified.
- No critical or high-severity defects remain open without an agreed decision.
- Defects and execution results are documented and shared.

### 1.9 Risks and Dependencies

| Risk | Impact | Action |
|---|---|---|
| KPI calculation formulas are not documented. | Expected values cannot be confirmed accurately. | Clarify the formulas with the product/business team. |
| Time-frame boundaries are not defined. | Records may be included or excluded incorrectly. | Confirm start date, end date and timezone rules. |
| Active-channel behavior is unclear. | Conversation calculations may produce unexpected results. | Confirm how channel status is evaluated during calculation. |
| On-demand calculation takes longer than expected. | Dashboard may appear slow to users. | Agree on expected response time and validate it. |
| Overview and report values do not match. | Users may lose confidence in the dashboard. | Verify report filters and calculation consistency. |

### 1.10 Assumptions and Clarifications Required

Before final execution, I would clarify the following points:

1. What is the exact calculation logic for each KPI?
2. What time-frame options are available?
3. Which timezone is used for date-based calculations?
4. Is channel eligibility determined by its current active status or its status when the conversation occurred?
5. What should the application display when there is no data for the selected period?
6. Does changing the time frame automatically trigger recalculation?
7. Should the selected time frame be carried forward when navigating to a detailed report?

These clarifications are important to avoid raising defects based on incorrect assumptions.

---

## 2. Test Design

The following test cases cover the main functional requirements identified from the feature specification.

### TC01 – Validate Overview Cards and Conversation Data

**Priority:** High

**Objective:** Verify that the overview cards display the expected information and that conversation calculations consider active channels only.

**Preconditions:**

- User has access to the Insights Overview page.
- Overview cards are configured.
- Test conversations are available across active and inactive channels.
- Expected KPI values are known based on approved business rules.

**Test Steps and Expected Results:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Log in to the application and open Insights Overview. | Insights Overview page should load successfully. |
| 2 | Check the overview cards displayed on the page. | All configured cards should be visible. |
| 3 | Verify the KPI headlines and information boxes in each card. | Correct KPI labels and related information should be displayed. |
| 4 | Identify the conversation-related card and note the displayed values. | Conversation KPI information should be displayed. |
| 5 | Compare the displayed values with the expected results using the prepared test data. | Displayed values should match the approved calculation rules. |
| 6 | Verify whether conversations from inactive channels are included in the calculation. | Conversations from inactive channels should be excluded according to the agreed channel-status rule. |

**Expected Result:**

All configured overview cards should display the correct KPI information. Conversation-related values should include eligible conversations from active channels only.

### TC02 – Validate KPI Recalculation When Changing the Time Frame

**Priority:** High

**Objective:** Verify that KPI values are updated correctly when the user selects a different time frame.

**Preconditions:**

- User has access to Insights Overview.
- Test conversations are available across multiple dates.
- Expected KPI values for the selected periods are established.

**Test Steps and Expected Results:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the Insights Overview page. | Overview page should load successfully. |
| 2 | Note the currently selected time frame and displayed KPI values. | Current selection and KPI values should be visible. |
| 3 | Open the time-frame settings. | Available time-frame options should be displayed. |
| 4 | Select a different time frame. | Newly selected time frame should be applied. |
| 5 | Wait for the application to complete the calculation. | KPI information should be refreshed based on the selected period. |
| 6 | Compare the updated values with the expected results for that period. | Values should match the approved calculation rules. |
| 7 | Select another time frame and repeat the validation. | KPI values should reflect the newly selected period rather than retaining stale values. |

**Additional Checks:**

- Verify conversations that fall outside the selected period are not included.
- Verify conversations at the start and end of the selected period according to the agreed boundary rules.
- Verify that switching between time frames updates all relevant KPI information boxes.

**Expected Result:**

Changing the time frame should trigger the required on-demand calculation and display accurate KPI values for the selected period.

### TC03 – Validate Navigation from KPI Values to Corresponding Reports

**Priority:** High

**Objective:** Verify that clicking a KPI value navigates to the correct detailed report.

**Preconditions:**

- User has access to Insights Overview.
- Corresponding detailed reports are available.
- Relevant KPI data exists for the selected time frame.

**Test Steps and Expected Results:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Open the Insights Overview page. | Overview page should load successfully. |
| 2 | Select a time frame and wait for the KPI values to update. | KPI values should reflect the selected period. |
| 3 | Identify a KPI value that supports navigation. | The KPI value should be available for interaction. |
| 4 | Click on the KPI value. | User should be redirected to the corresponding detailed report. |
| 5 | Verify the report title and displayed information. | Correct report should open with relevant data. |
| 6 | Compare the report context with the selected KPI and time frame. | Report data and applicable filters should be consistent with the overview selection, as defined in the requirements. |

**Expected Result:**

Clicking a KPI value should open the correct corresponding report, and the report should display relevant information consistent with the overview selection.

---

## 3. Conclusion

The testing approach focuses on the areas that matter most for the Insights Overview feature: correct KPI calculations, accurate time-frame handling, active-channel filtering and navigation to detailed reports.

I would start by validating the feature with controlled test data and then compare the displayed results against the approved business rules.

Any unclear calculation logic, date boundaries or channel-status behavior should be discussed with the product team before finalizing expected results.

The three test cases above cover the key functional areas identified from the provided specification and can be extended once the detailed business rules are available.
