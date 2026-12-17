Feature: API Authentication

  Background:
    Given the API base URL is configured

  Scenario: Successfully retrieve an access token
    When I request an access token using valid client credentials
    Then the response status should be 200
    And the response should contain an access token

  Scenario: Reject invalid client credentials
    When I request an access token using invalid client credentials
    Then the response status should be 401
 
  Scenario: Invalid acces token
    When I access a protected endpoint without token
    Then the response status should be 401

@token200
  Scenario: Access protected endpoint with valid token
    When I request an access token using valid client credentials
    And I access a protected endpoint with a valid token
    Then the response status should be 200